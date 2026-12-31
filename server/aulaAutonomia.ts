import { SIN_PREGUNTAS_DE_LECCION } from "./bancoPracticaPiloto";
import { createHash } from "node:crypto";
import type { Client } from "@libsql/client";
import { envioAutonomiaSchema, MINIMO_AUTONOMIA, TOTAL_AUTONOMIA, type EstadoAutonomia } from "@shared/aulaAutonomia";
import type { AlternativaItem } from "@shared/aulaUniversal";
import { mezclarAlternativas } from "@shared/pruebaModulo";
import type { PerfilEstudiante } from "@shared/perfiles";
import { PRERREQUISITOS_PILOTO_MAT5_U3 } from "@shared/mapaConocimiento";
import { obtenerLeccionPrivadaPorOa, obtenerLeccionesPilotoPublicas } from "./aulaUniversalCatalogo";
import { BANCO_PRACTICA_INDEPENDIENTE_PILOTO } from "./bancoPracticaPiloto";

type Contexto = { userId: string; oaId: string; perfil: PerfilEstudiante };
type Respuesta =
  | { ok: true; value: EstadoAutonomia }
  | { ok: false; status: 400 | 404 | 409; reason: string };

interface PreguntaAutonomiaPrivada {
  id: string;
  enunciado: string;
  alternativas: readonly AlternativaItem[];
  respuestaCorrecta: string;
}

interface ContextoUnidadAutonomia {
  preguntas: PreguntaAutonomiaPrivada[];
  leccionesUnidad: string[];
  prerrequisitos: Array<{ oaId: string; prereqOaId: string }>;
}

function preguntasDelPiloto(oaId: string): PreguntaAutonomiaPrivada[] {
  const preguntas = BANCO_PRACTICA_INDEPENDIENTE_PILOTO.filter((q) => q.oaId === oaId);
  if (preguntas.length !== TOTAL_AUTONOMIA) {
    throw new Error("El tema debe tener diez ejercicios de autonomía.");
  }
  return preguntas;
}

async function resolverContextoAutonomia(
  client: Client,
  oaId: string,
): Promise<ContextoUnidadAutonomia | null> {
  if (obtenerLeccionPrivadaPorOa(oaId)) {
    return {
      preguntas: preguntasDelPiloto(oaId),
      leccionesUnidad: obtenerLeccionesPilotoPublicas().map((l) => l.oaId),
      prerrequisitos: PRERREQUISITOS_PILOTO_MAT5_U3.map((r) => ({ oaId: r.oaId, prereqOaId: r.prereqOaId })),
    };
  }

  // Ruta multi-curso: resuelve el ítem desde `universal_lessons` o `knowledge_items` y sus preguntas en `question_versions`.
  const norm = oaId.trim().toLowerCase();
  let knowledgeItemId: string | null = null;
  let levelSubjectId: string | null = null;
  let domainId: string | null = null;

  try {
    const ulRes = await client.execute({
      sql: "SELECT oa_id, level_subject_id, knowledge_item_id FROM universal_lessons WHERE lower(oa_id) = ? LIMIT 1",
      args: [norm],
    });
    if (ulRes.rows[0]) {
      levelSubjectId = String(ulRes.rows[0].level_subject_id);
      knowledgeItemId = ulRes.rows[0].knowledge_item_id ? String(ulRes.rows[0].knowledge_item_id) : null;
    }
  } catch {
    // Puede no existir universal_lessons en pruebas aisladas
  }

  if (!knowledgeItemId) {
    try {
      const kiRes = await client.execute({
        sql: "SELECT id, domain_id FROM knowledge_items WHERE lower(id) = ? OR lower(code) = ? LIMIT 1",
        args: [norm, norm],
      });
      if (kiRes.rows[0]) {
        knowledgeItemId = String(kiRes.rows[0].id);
        domainId = String(kiRes.rows[0].domain_id);
      }
    } catch {
      return null;
    }
  } else {
    try {
      const kiRes = await client.execute({
        sql: "SELECT domain_id FROM knowledge_items WHERE id = ? LIMIT 1",
        args: [knowledgeItemId],
      });
      if (kiRes.rows[0]) domainId = String(kiRes.rows[0].domain_id);
    } catch {
      // Sin dominio asociado
    }
  }

  if (!knowledgeItemId) return null;

  const qRes = await client.execute({
    sql: `SELECT id, stem, options_json, correct_option_id
          FROM question_versions
          WHERE item_id = ? AND bank = 'practica' AND status = 'aprobada' AND ${SIN_PREGUNTAS_DE_LECCION}
            AND json_type(options_json) = 'array' -- solo alternativas: esta pantalla no muestra los otros formatos
          ORDER BY id ASC
          LIMIT ?`,
    args: [knowledgeItemId, TOTAL_AUTONOMIA],
  });
  if (qRes.rows.length < TOTAL_AUTONOMIA) {
    return null;
  }

  const preguntas: PreguntaAutonomiaPrivada[] = qRes.rows.map((r) => ({
    id: String(r.id),
    enunciado: String(r.stem),
    alternativas: JSON.parse(String(r.options_json)) as AlternativaItem[],
    respuestaCorrecta: String(r.correct_option_id),
  }));

  let leccionesUnidad: string[] = [oaId];
  const itemIdToOaId = new Map<string, string>([[knowledgeItemId, oaId]]);

  if (levelSubjectId) {
    try {
      const lsLessons = await client.execute({
        sql: "SELECT oa_id, knowledge_item_id FROM universal_lessons WHERE level_subject_id = ? ORDER BY sort_order ASC",
        args: [levelSubjectId],
      });
      if (lsLessons.rows.length > 0) {
        leccionesUnidad = lsLessons.rows.map((r) => String(r.oa_id));
        for (const r of lsLessons.rows) {
          if (r.knowledge_item_id) itemIdToOaId.set(String(r.knowledge_item_id), String(r.oa_id));
        }
      }
    } catch {
      // Fallback a la lección actual
    }
  } else if (domainId) {
    const domItems = await client.execute({
      sql: "SELECT id FROM knowledge_items WHERE domain_id = ? ORDER BY code ASC",
      args: [domainId],
    });
    if (domItems.rows.length > 0) {
      leccionesUnidad = domItems.rows.map((r) => String(r.id));
      for (const r of domItems.rows) itemIdToOaId.set(String(r.id), String(r.id));
    }
  }

  const prerrequisitos: Array<{ oaId: string; prereqOaId: string }> = [];
  if (domainId) {
    try {
      const preRes = await client.execute({
        sql: `SELECT kp.item_id, kp.prerequisite_item_id
              FROM knowledge_prerequisites kp
              JOIN knowledge_domain_versions dv ON dv.id = kp.domain_version_id
              WHERE dv.domain_id = ? AND dv.status = 'publicada'`,
        args: [domainId],
      });
      for (const r of preRes.rows) {
        const dest = itemIdToOaId.get(String(r.item_id));
        const orig = itemIdToOaId.get(String(r.prerequisite_item_id));
        if (dest && orig) prerrequisitos.push({ oaId: dest, prereqOaId: orig });
      }
    } catch {
      // Sin prerrequisitos publicados
    }
  }

  return { preguntas, leccionesUnidad, prerrequisitos };
}

export async function cargarAutonomia(client: Client, contexto: Contexto): Promise<Respuesta> {
  const { userId, oaId, perfil } = contexto;
  const unidadCtx = await resolverContextoAutonomia(client, oaId);
  if (!unidadCtx) return { ok: false, status: 404, reason: "Tema no encontrado" };
  const preguntas = unidadCtx.preguntas.map(({ id, enunciado, alternativas }) => ({ id, enunciado, alternativas: mezclarAlternativas(alternativas, id) }));

  // Una aprobación previa sigue disponible aunque se entregue después otro intento.
  const [tema, unidad] = await client.batch([
    {
      sql: `SELECT aciertos, minimo FROM aula_autonomia_intentos
        WHERE user_id = ? AND oa_id = ?
        ORDER BY (aciertos >= minimo) DESC, enviado_en DESC, rowid DESC LIMIT 1`,
      args: [userId, oaId],
    },
    {
      sql: "SELECT DISTINCT oa_id FROM aula_autonomia_intentos WHERE user_id = ? AND aciertos >= minimo",
      args: [userId],
    },
  ], "read");
  const fila = tema.rows[0];
  const resultado = fila ? {
    aciertos: Number(fila.aciertos),
    minimo: Number(fila.minimo),
    aprobado: Number(fila.aciertos) >= Number(fila.minimo),
  } : null;
  const aprobados = new Set(unidad.rows.map((r) => String(r.oa_id)));
  const lecciones = unidadCtx.leccionesUnidad;
  const siguientes = resultado?.aprobado ? lecciones.filter((id) =>
    !aprobados.has(id) && unidadCtx.prerrequisitos.every(
      (relacion) => relacion.oaId !== id || aprobados.has(relacion.prereqOaId),
    ),
  ) : [];

  return {
    ok: true,
    value: {
      preguntas,
      minimo: MINIMO_AUTONOMIA[perfil],
      resultado,
      siguientes,
      unidadTerminada: lecciones.every((id) => aprobados.has(id)),
    },
  };
}

export async function registrarAutonomia(client: Client, contexto: Contexto, body: unknown, ahora: Date): Promise<Respuesta> {
  const { userId, oaId, perfil } = contexto;
  const unidadCtx = await resolverContextoAutonomia(client, oaId);
  if (!unidadCtx) return { ok: false, status: 404, reason: "Tema no encontrado" };
  const parsed = envioAutonomiaSchema.safeParse(body);
  const preguntas = unidadCtx.preguntas;
  if (!parsed.success || Object.keys(parsed.data.respuestas).length !== preguntas.length || !preguntas.every(
    (p) => Object.hasOwn(parsed.data.respuestas, p.id) && p.alternativas.some((a) => a.id === parsed.data.respuestas[p.id]),
  )) {
    return { ok: false, status: 400, reason: "Responde los diez ejercicios del tema antes de enviar." };
  }
  const { envioId, respuestas } = parsed.data;
  const aciertos = preguntas.filter((p) => respuestas[p.id] === p.respuestaCorrecta).length;
  const hash = createHash("sha256").update(JSON.stringify(preguntas.map((p) => [p.id, respuestas[p.id]]))).digest("hex");
  const insertado = await client.execute({
    sql: `INSERT INTO aula_autonomia_intentos (user_id, oa_id, envio_id, respuestas_hash, aciertos, minimo, enviado_en)
          VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (user_id, oa_id, envio_id) DO NOTHING`,
    args: [userId, oaId, envioId, hash, aciertos, MINIMO_AUTONOMIA[perfil], ahora.getTime()],
  });
  if (!insertado.rowsAffected) {
    const previo = await client.execute({
      sql: "SELECT respuestas_hash FROM aula_autonomia_intentos WHERE user_id = ? AND oa_id = ? AND envio_id = ?",
      args: [userId, oaId, envioId],
    });
    if (previo.rows[0]?.respuestas_hash !== hash) {
      return { ok: false, status: 409, reason: "Este envío ya se registró con otras respuestas." };
    }
  }
  return cargarAutonomia(client, contexto);
}
