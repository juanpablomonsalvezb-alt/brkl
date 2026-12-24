// Servicio del Simulador de Examen Libre MINEDUC + Ruta de rescate automática (Punto 1).
// Arma ensayos balanceados por OA desde `question_versions`, respeta perfil neurodivergente
// (sin reloj y umbral 50 %) y genera la Fix-It Playlist priorizada apuntando directo al Aula.
import { eq } from "drizzle-orm";
import type { Client } from "@libsql/client";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "@shared/schema";
import { SIN_PREGUNTAS_DE_LECCION } from "./bancoPracticaPiloto";
import { userProfiles } from "@shared/schema";
import {
  decodificarPreguntaDesdeBd,
  evaluarRespuestaInteractiva,
  type RespuestaInteractiva,
} from "../shared/ejerciciosInteractivos";
import {
  clasificarPreparacion,
  notaEstimada,
  type EnsayoDisponibleDTO,
  type ItemRutaRescateDTO,
  type PreguntaSimuladorPublica,
  type ResultadoSimuladorDTO,
  type SesionSimuladorDTO,
} from "../shared/simuladorExamen";
import { listarDominiosConocimientoParaUsuario } from "./aulaUniversalDb";
import { leerProyeccion } from "./conocimiento";

type Db = LibSQLDatabase<typeof schema>;

async function perfilEstudiante(db: Db, userId: string): Promise<"regular" | "neurodivergente"> {
  const [p] = await db
    .select({ evalProfile: userProfiles.evaluationProfile })
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);
  return p?.evalProfile === "neurodivergente" ? "neurodivergente" : "regular";
}

export async function listarEnsayosDisponibles(
  db: Db,
  client: Pick<Client, "execute">,
  userId: string,
): Promise<EnsayoDisponibleDTO[]> {
  const dominios = await listarDominiosConocimientoParaUsuario(db, client, userId);
  const out: EnsayoDisponibleDTO[] = [];

  let dominadosPorItem = new Set<string>();
  try {
    const proyeccion = await leerProyeccion(client, userId);
    dominadosPorItem = new Set(
      proyeccion.filter((f) => f.state === "dominado").map((f) => f.itemId),
    );
  } catch {
    dominadosPorItem = new Set();
  }

  for (const dom of dominios) {
    const itemsRes = await client.execute({
      sql: `SELECT ki.id
            FROM knowledge_items ki
            INNER JOIN knowledge_item_versions kiv ON kiv.item_id = ki.id
            INNER JOIN knowledge_domain_versions dv ON dv.id = kiv.domain_version_id
            WHERE ki.domain_id = ? AND dv.status = 'publicada'`,
      args: [dom.dominioId],
    });
    const totalOas = itemsRes.rows.length;
    if (totalOas === 0) continue;

    const qCountRes = await client.execute({
      sql: `SELECT COUNT(*) AS total
            FROM question_versions qv
            INNER JOIN knowledge_items ki ON ki.id = qv.item_id
            WHERE ki.domain_id = ? AND qv.bank = 'practica' AND qv.status = 'aprobada' AND qv.${SIN_PREGUNTAS_DE_LECCION}
              AND NOT EXISTS (SELECT 1 FROM question_voids v WHERE v.question_version_id = qv.id)`,
      args: [dom.dominioId],
    });
    const totalPreguntasDisponibles = Number(qCountRes.rows[0]?.total ?? 0);
    if (totalPreguntasDisponibles === 0) continue;

    const oasDominados = itemsRes.rows.reduce(
      (acc, r) => acc + (dominadosPorItem.has(String(r.id)) ? 1 : 0),
      0,
    );

    const porcentajePreparacion = Math.round((oasDominados / totalOas) * 100);
    out.push({
      dominioId: dom.dominioId,
      nombre: dom.nombre,
      levelSubjectId: dom.levelSubjectId,
      nivel: dom.nivel,
      asignatura: dom.asignatura,
      totalOas,
      totalPreguntasDisponibles,
      porcentajePreparacion,
      nivelPreparacion: clasificarPreparacion(porcentajePreparacion),
      oasDominados,
    });
  }

  return out;
}

export async function iniciarSimuladorExamen(
  db: Db,
  client: Pick<Client, "execute">,
  userId: string,
  dominioId: string,
  cantidad: number,
): Promise<{ ok: true; value: SesionSimuladorDTO } | { ok: false; status: 404 | 400; reason: string }> {
  const domRes = await client.execute({
    sql: "SELECT id, name FROM knowledge_domains WHERE id = ? LIMIT 1",
    args: [dominioId],
  });
  if (!domRes.rows[0]) return { ok: false, status: 404, reason: "Dominio de examen no encontrado" };

  const qRes = await client.execute({
    sql: `SELECT qv.id, qv.item_id, qv.stem, qv.options_json, qv.correct_option_id,
                 ki.code AS oa_codigo,
                 COALESCE(kiv.name, ki.code) AS oa_titulo,
                 ul.oa_id AS ul_oa_id
          FROM question_versions qv
          INNER JOIN knowledge_items ki ON ki.id = qv.item_id
          INNER JOIN knowledge_domain_versions dv ON dv.domain_id = ki.domain_id AND dv.status = 'publicada'
          LEFT JOIN knowledge_item_versions kiv ON kiv.item_id = ki.id AND kiv.domain_version_id = dv.id
          LEFT JOIN universal_lessons ul ON ul.knowledge_item_id = ki.id
          WHERE ki.domain_id = ? AND qv.bank = 'practica' AND qv.status = 'aprobada' AND qv.${SIN_PREGUNTAS_DE_LECCION}
            AND NOT EXISTS (SELECT 1 FROM question_voids v WHERE v.question_version_id = qv.id)
          ORDER BY random()`, // cada ensayo trae otra selección
    args: [dominioId],
  });
  if (qRes.rows.length === 0) {
    return { ok: false, status: 400, reason: "Aún no hay preguntas aprobadas disponibles para este ensayo." };
  }

  // Selección balanceada por OA (round-robin) para cubrir todo el temario del curso/asignatura.
  const porItem = new Map<string, typeof qRes.rows>();
  for (const r of qRes.rows) {
    const id = String(r.item_id);
    const lista = porItem.get(id) ?? [];
    lista.push(r);
    porItem.set(id, lista);
  }

  const seleccionadas: typeof qRes.rows = [];
  const colas = Array.from(porItem.values()).map((arr) => [...arr]);
  while (seleccionadas.length < cantidad && colas.some((c) => c.length > 0)) {
    for (const cola of colas) {
      if (seleccionadas.length >= cantidad) break;
      const next = cola.shift();
      if (next) seleccionadas.push(next);
    }
  }

  const preguntas: PreguntaSimuladorPublica[] = seleccionadas.map((r) => {
    const { publico } = decodificarPreguntaDesdeBd({
      id: String(r.id),
      stem: String(r.stem),
      optionsJson: String(r.options_json),
      correctOptionId: String(r.correct_option_id),
    });
    return {
      preguntaId: String(r.id),
      itemId: String(r.item_id),
      oaId: r.ul_oa_id ? String(r.ul_oa_id) : String(r.item_id),
      oaCodigo: String(r.oa_codigo),
      oaTitulo: String(r.oa_titulo),
      ejercicio: publico,
    };
  });

  const perfil = await perfilEstudiante(db, userId);
  return {
    ok: true,
    value: {
      dominioId,
      nombre: String(domRes.rows[0].name),
      duracionSugeridaMin: Math.max(15, preguntas.length * 2),
      modoCalmo: perfil === "neurodivergente",
      preguntas,
    },
  };
}

export async function corregirSimuladorExamen(
  db: Db,
  client: Pick<Client, "execute">,
  userId: string,
  params: {
    dominioId: string;
    preguntaIds: string[];
    respuestas: Record<string, RespuestaInteractiva>;
  },
): Promise<{ ok: true; value: ResultadoSimuladorDTO } | { ok: false; status: 404 | 400; reason: string }> {
  const domRes = await client.execute({
    sql: "SELECT id, name FROM knowledge_domains WHERE id = ? LIMIT 1",
    args: [params.dominioId],
  });
  if (!domRes.rows[0]) return { ok: false, status: 404, reason: "Dominio de examen no encontrado" };

  const perfil = await perfilEstudiante(db, userId);
  const umbralAprobacion = perfil === "neurodivergente" ? 50 : 70;

  const placeholders = params.preguntaIds.map(() => "?").join(", ");
  const qRes = await client.execute({
    sql: `SELECT qv.id, qv.item_id, qv.stem, qv.options_json, qv.correct_option_id, qv.explanation,
                 ki.code AS oa_codigo,
                 COALESCE(kiv.name, ki.code) AS oa_titulo,
                 ul.oa_id AS ul_oa_id,
                 ul.payload_json AS ul_payload
          FROM question_versions qv
          INNER JOIN knowledge_items ki ON ki.id = qv.item_id
          INNER JOIN knowledge_domain_versions dv ON dv.domain_id = ki.domain_id AND dv.status = 'publicada'
          LEFT JOIN knowledge_item_versions kiv ON kiv.item_id = ki.id AND kiv.domain_version_id = dv.id
          LEFT JOIN universal_lessons ul ON ul.knowledge_item_id = ki.id
          WHERE ki.domain_id = ? AND qv.bank = 'practica' AND qv.status = 'aprobada' AND qv.${SIN_PREGUNTAS_DE_LECCION}
            AND NOT EXISTS (SELECT 1 FROM question_voids v WHERE v.question_version_id = qv.id)
            AND qv.id IN (${placeholders})`,
    args: [params.dominioId, ...params.preguntaIds],
  });

  if (qRes.rows.length === 0) {
    return { ok: false, status: 400, reason: "No se encontraron preguntas válidas para corregir." };
  }

  const porId = new Map(qRes.rows.map((r) => [String(r.id), r]));
  const detallePreguntas: ResultadoSimuladorDTO["detallePreguntas"] = [];
  const statsPorOa = new Map<string, {
    itemId: string;
    oaId: string;
    oaCodigo: string;
    oaTitulo: string;
    correctas: number;
    total: number;
    errorFrecuente: string | null;
  }>();

  let totalCorrectas = 0;

  for (const pid of params.preguntaIds) {
    const row = porId.get(pid);
    if (!row) continue;
    const { spec } = decodificarPreguntaDesdeBd({
      id: String(row.id),
      stem: String(row.stem),
      optionsJson: String(row.options_json),
      correctOptionId: String(row.correct_option_id),
    });
    const resp = params.respuestas[pid];
    const correcta = resp !== undefined ? evaluarRespuestaInteractiva(spec, resp) : false;
    if (correcta) totalCorrectas++;

    detallePreguntas.push({
      preguntaId: pid,
      oaCodigo: String(row.oa_codigo),
      correcta,
      explicacion: row.explanation ? String(row.explanation) : null,
    });

    const itemId = String(row.item_id);
    let st = statsPorOa.get(itemId);
    if (!st) {
      let errorFrecuente: string | null = null;
      if (row.ul_payload) {
        try {
          const parsed = JSON.parse(String(row.ul_payload));
          if (typeof parsed?.ejemploResuelto?.errorFrecuente === "string") {
            errorFrecuente = parsed.ejemploResuelto.errorFrecuente;
          }
        } catch {
          // Sin metadata extra
        }
      }
      st = {
        itemId,
        oaId: row.ul_oa_id ? String(row.ul_oa_id) : itemId,
        oaCodigo: String(row.oa_codigo),
        oaTitulo: String(row.oa_titulo),
        correctas: 0,
        total: 0,
        errorFrecuente,
      };
      statsPorOa.set(itemId, st);
    }
    st.total++;
    if (correcta) st.correctas++;
  }

  const total = detallePreguntas.length;
  const porcentaje = total > 0 ? Math.round((totalCorrectas / total) * 100) : 0;

  // Fix-It Playlist: ordenar por menor tasa de acierto primero, incluyendo solo OAs con fallos.
  const rutaRescate: ItemRutaRescateDTO[] = Array.from(statsPorOa.values())
    .filter((s) => s.correctas < s.total)
    .sort((a, b) => (a.correctas / a.total) - (b.correctas / b.total) || b.total - a.total)
    .map((s) => {
      const ratio = s.correctas / s.total;
      const prioridad: ItemRutaRescateDTO["prioridad"] =
        ratio < 0.5 ? "alta" : ratio < 0.8 ? "media" : "consolidar";
      return {
        itemId: s.itemId,
        oaId: s.oaId,
        oaCodigo: s.oaCodigo,
        oaTitulo: s.oaTitulo,
        correctas: s.correctas,
        total: s.total,
        prioridad,
        errorFrecuente: s.errorFrecuente,
        aulaHref: `/vortice/aula/${encodeURIComponent(s.oaId)}`,
      };
    });

  return {
    ok: true,
    value: {
      dominioId: params.dominioId,
      nombre: String(domRes.rows[0].name),
      correctas: totalCorrectas,
      total,
      porcentaje,
      umbralAprobacion,
      nota: notaEstimada(totalCorrectas, total),
      aprobado: porcentaje >= umbralAprobacion,
      nivelPreparacion: clasificarPreparacion(porcentaje),
      detallePreguntas,
      rutaRescate,
    },
  };
}
