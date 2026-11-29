import { createHash } from "node:crypto";
import type { Client } from "@libsql/client";
import { envioAutonomiaSchema, MINIMO_AUTONOMIA, TOTAL_AUTONOMIA, type EstadoAutonomia } from "@shared/aulaAutonomia";
import type { PerfilEstudiante } from "@shared/perfiles";
import { PRERREQUISITOS_PILOTO_MAT5_U3 } from "@shared/mapaConocimiento";
import { obtenerLeccionPrivadaPorOa, obtenerLeccionesPilotoPublicas } from "./aulaUniversalCatalogo";
import { BANCO_PRACTICA_INDEPENDIENTE_PILOTO } from "./bancoPracticaPiloto";

type Contexto = { userId: string; oaId: string; perfil: PerfilEstudiante };
type Respuesta =
  | { ok: true; value: EstadoAutonomia }
  | { ok: false; status: 400 | 404 | 409; reason: string };

function preguntasDelTema(oaId: string) {
  const preguntas = BANCO_PRACTICA_INDEPENDIENTE_PILOTO.filter((q) => q.oaId === oaId);
  if (preguntas.length !== TOTAL_AUTONOMIA) {
    throw new Error("El tema debe tener diez ejercicios de autonomía.");
  }
  return preguntas;
}

export async function cargarAutonomia(client: Client, contexto: Contexto): Promise<Respuesta> {
  const { userId, oaId, perfil } = contexto;
  if (!obtenerLeccionPrivadaPorOa(oaId)) return { ok: false, status: 404, reason: "Tema no encontrado" };
  const preguntas = preguntasDelTema(oaId).map(({ id, enunciado, alternativas }) => ({ id, enunciado, alternativas }));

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
  const lecciones = obtenerLeccionesPilotoPublicas().map((l) => l.oaId);
  const siguientes = resultado?.aprobado ? lecciones.filter((id) =>
    !aprobados.has(id) && PRERREQUISITOS_PILOTO_MAT5_U3.every(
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
  if (!obtenerLeccionPrivadaPorOa(oaId)) return { ok: false, status: 404, reason: "Tema no encontrado" };
  const parsed = envioAutonomiaSchema.safeParse(body);
  const preguntas = preguntasDelTema(oaId);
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
