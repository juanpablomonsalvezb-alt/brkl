// Persistencia por tramo y comprobación cualitativa para el Aula Universal UDL (Bloque A).
// Respeta el estándar universal: sin cronómetro ni porcentaje numérico en práctica/proceso,
// con guardado idempotente por (user_id, oa_id) para pausar y retomar real.
import { and, desc, eq } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import type { Client } from "@libsql/client";
import * as schema from "@shared/schema";
import { lessonStudyProgress, type LessonStudyProgressRow } from "@shared/schema";
import {
  guardarProgresoLeccionSchema,
  procesoRespuestasSchema,
  type PasoLeccion,
  type PuertaAprendizaje,
} from "@shared/aulaUniversal";
import {
  evaluarEjercicioPractica,
  evaluarProcesoSinPorcentaje,
  explicacionesAcertadasProceso,
  obtenerLeccionPrivadaPorOa,
} from "./aulaUniversalCatalogo";
import { obtenerLeccionAulaDesdeDb, obtenerMetaLeccionAulaDesdeDb } from "./aulaUniversalDb";
import { buscarClave5bServidor } from "./claves5bServidor";
import { buscarClave6bServidor } from "./claves6bServidor";
import { buscarClave4bServidor } from "./claves4bServidor";
import { buscarClave3bServidor } from "./claves3bServidor";
import { buscarClaveInglesServidor } from "./catalogoIngles1a4";
import { buscarClave7bServidor } from "./claves7bServidor";
import { buscarClave8bServidor } from "./claves8bServidor";
import { buscarClave1mServidor } from "./claves1mServidor";
import { buscarClave2mServidor } from "./claves2mServidor";
import { buscarClave3mServidor } from "./claves3mServidor";
import { buscarClave4mServidor } from "./claves4mServidor";
import { buscarClave2bServidor } from "./claves2bServidor";
import { buscarClave1bServidor } from "./claves1bServidor";

export interface ProgresoLeccionDTO {
  oaId: string;
  pasoActual: PasoLeccion;
  tramoActual: number;
  puertaPreferida: PuertaAprendizaje;
  pasoEjemploVisto: number;
  completadaPorYaLoSe: boolean;
  practicaLograda: boolean;
  updatedAt: Date;
}

type Res<T> = { ok: true; value: T } | { ok: false; status: 400 | 404; reason: string };

function serializeProgreso(row: LessonStudyProgressRow): ProgresoLeccionDTO {
  return {
    oaId: row.oaId,
    pasoActual: row.pasoActual,
    tramoActual: row.tramoActual,
    puertaPreferida: row.puertaPreferida,
    pasoEjemploVisto: row.pasoEjemploVisto,
    completadaPorYaLoSe: Boolean(row.completadaPorYaLoSe),
    practicaLograda: Boolean(row.practicaLograda),
    updatedAt: row.updatedAt instanceof Date ? row.updatedAt : new Date(row.updatedAt),
  };
}

export async function getProgresoLecciones(
  db: LibSQLDatabase<typeof schema>,
  userId: string,
): Promise<Record<string, ProgresoLeccionDTO>> {
  const rows = await db
    .select()
    .from(lessonStudyProgress)
    .where(eq(lessonStudyProgress.userId, userId));
  const out: Record<string, ProgresoLeccionDTO> = {};
  for (const r of rows) {
    out[r.oaId] = serializeProgreso(r);
  }
  return out;
}

export async function getProgresoLeccion(
  db: LibSQLDatabase<typeof schema>,
  userId: string,
  oaId: string,
): Promise<ProgresoLeccionDTO | null> {
  const [row] = await db
    .select()
    .from(lessonStudyProgress)
    .where(and(eq(lessonStudyProgress.userId, userId), eq(lessonStudyProgress.oaId, oaId)));
  return row ? serializeProgreso(row) : null;
}

export async function getUltimaLeccionEstudiada(db: LibSQLDatabase<typeof schema>, userId: string) {
  const [ultima] = await db
    .select({ oaId: lessonStudyProgress.oaId })
    .from(lessonStudyProgress)
    .innerJoin(schema.universalLessons, eq(schema.universalLessons.oaId, lessonStudyProgress.oaId))
    .where(eq(lessonStudyProgress.userId, userId))
    .orderBy(desc(lessonStudyProgress.updatedAt), lessonStudyProgress.oaId)
    .limit(1);
  return ultima?.oaId ?? null;
}

export async function saveProgresoLeccion(
  db: LibSQLDatabase<typeof schema>,
  params: { userId: string; oaId: string; body: unknown; now: Date },
): Promise<Res<ProgresoLeccionDTO>> {
  const leccion = obtenerLeccionPrivadaPorOa(params.oaId) ?? (await obtenerLeccionAulaDesdeDb(db, params.oaId));
  if (!leccion) {
    return { ok: false, status: 404, reason: "Lección no encontrada" };
  }
  const parsed = guardarProgresoLeccionSchema.safeParse(params.body);
  if (!parsed.success) {
    return { ok: false, status: 400, reason: "Progreso inválido" };
  }

  const maxTramo = Math.max(0, leccion.microTramos.length - 1);
  const maxPasoEj = Math.max(0, leccion.ejemploResuelto.pasos.length - 1);
  const tramoActual = Math.min(parsed.data.tramoActual, maxTramo);
  const pasoEjemploVisto = Math.min(parsed.data.pasoEjemploVisto, maxPasoEj);

  const [existing] = await db
    .select()
    .from(lessonStudyProgress)
    .where(and(eq(lessonStudyProgress.userId, params.userId), eq(lessonStudyProgress.oaId, leccion.oaId)));

  // Las banderas de logro (`practicaLograda` y `completadaPorYaLoSe`) solo se activan mediante comprobación real.
  if (existing) {
    const [updated] = await db
      .update(lessonStudyProgress)
      .set({
        pasoActual: parsed.data.pasoActual,
        tramoActual,
        puertaPreferida: parsed.data.puertaPreferida,
        pasoEjemploVisto,
        updatedAt: params.now,
      })
      .where(eq(lessonStudyProgress.id, existing.id))
      .returning();
    return { ok: true, value: serializeProgreso(updated) };
  }

  const [inserted] = await db
    .insert(lessonStudyProgress)
    .values({
      userId: params.userId,
      oaId: leccion.oaId,
      pasoActual: parsed.data.pasoActual,
      tramoActual,
      puertaPreferida: parsed.data.puertaPreferida,
      pasoEjemploVisto,
      completadaPorYaLoSe: false,
      practicaLograda: false,
      updatedAt: params.now,
    })
    .returning();
  return { ok: true, value: serializeProgreso(inserted) };
}

export async function evaluarEjercicioPracticaMultiCurso(
  client: Pick<Client, "execute">,
  oaId: string,
  preguntaId: string,
  opcionId: string,
): Promise<{ ok: true; correcta: boolean; explicacion: string | null } | { ok: false; status: 400 | 404; reason: string }> {
  const piloto = evaluarEjercicioPractica(oaId, preguntaId, opcionId);
  if (piloto.ok || piloto.status === 400) return piloto;

  const clave5b = buscarClave5bServidor(preguntaId) ?? buscarClave6bServidor(preguntaId) ?? buscarClave4bServidor(preguntaId) ?? buscarClave3bServidor(preguntaId) ?? buscarClave7bServidor(preguntaId) ?? buscarClave8bServidor(preguntaId) ?? buscarClave1mServidor(preguntaId) ?? buscarClave2mServidor(preguntaId) ?? buscarClave3mServidor(preguntaId) ?? buscarClave4mServidor(preguntaId) ?? buscarClave2bServidor(preguntaId) ?? buscarClave1bServidor(preguntaId) ?? buscarClaveInglesServidor(preguntaId);
  if (clave5b) {
    const correcta = clave5b.correcta === opcionId;
    return {
      ok: true,
      correcta,
      explicacion: clave5b.explicacion,
    };
  }

  const qRes = await client.execute({
    sql: `SELECT correct_option_id, explanation
          FROM question_versions
          WHERE status = 'aprobada' AND bank = 'practica' AND id IN (?, ?)
          ORDER BY version DESC LIMIT 1`,
    args: [preguntaId, `qv-prac-${preguntaId}`],
  });
  const row = qRes.rows[0];
  if (!row) return { ok: false, status: 404, reason: "Ejercicio no encontrado" };
  const correcta = String(row.correct_option_id) === opcionId;
  return {
    ok: true,
    correcta,
    explicacion: correcta && row.explanation ? String(row.explanation) : null,
  };
}

export async function registrarComprobacionProceso(
  db: LibSQLDatabase<typeof schema>,
  params: { userId: string; oaId: string; body: unknown; now: Date; client?: Pick<Client, "execute"> },
): Promise<
  Res<{
    estado: "logrado" | "sigue_practicando";
    detalle: Record<string, boolean>;
    explicaciones: Record<string, string>;
    progreso: ProgresoLeccionDTO | null;
  }>
> {
  const leccionPrivada = obtenerLeccionPrivadaPorOa(params.oaId);
  const metaDb = leccionPrivada ? null : await obtenerMetaLeccionAulaDesdeDb(db, params.oaId);
  const leccion = leccionPrivada ?? metaDb?.leccion ?? null;
  if (!leccion) {
    return { ok: false, status: 404, reason: "Lección no encontrada" };
  }
  const parsed = procesoRespuestasSchema.safeParse(params.body);
  if (!parsed.success) {
    return { ok: false, status: 400, reason: "Respuestas de comprobación inválidas" };
  }

  let evaluacion: { estado: "logrado" | "sigue_practicando"; detalle: Record<string, boolean> };
  let explicaciones: Record<string, string> = {};

  if (leccionPrivada) {
    evaluacion = evaluarProcesoSinPorcentaje(leccionPrivada.oaId, parsed.data.respuestas);
    explicaciones = explicacionesAcertadasProceso(leccionPrivada.oaId, evaluacion.detalle);
  } else {
    if (!params.client) {
      return { ok: false, status: 404, reason: "Banco de comprobación no disponible" };
    }
    const detalle: Record<string, boolean> = {};
    let aciertos = 0;
    for (const ej of leccion.ejerciciosComprobacion) {
      const clave5b = buscarClave5bServidor(ej.id) ?? buscarClave6bServidor(ej.id) ?? buscarClave4bServidor(ej.id) ?? buscarClave3bServidor(ej.id) ?? buscarClave7bServidor(ej.id) ?? buscarClave8bServidor(ej.id) ?? buscarClave1mServidor(ej.id) ?? buscarClave2mServidor(ej.id) ?? buscarClave3mServidor(ej.id) ?? buscarClave4mServidor(ej.id) ?? buscarClave2bServidor(ej.id) ?? buscarClave1bServidor(ej.id) ?? buscarClaveInglesServidor(ej.id);
      if (clave5b) {
        const ok = parsed.data.respuestas[ej.id] === clave5b.correcta;
        detalle[ej.id] = ok;
        if (ok) {
          aciertos++;
          explicaciones[ej.id] = clave5b.explicacion;
        }
        continue;
      }
      const qRes = await params.client.execute({
        sql: `SELECT correct_option_id, explanation
              FROM question_versions
              WHERE status = 'aprobada' AND id IN (?, ?)
              ORDER BY version DESC LIMIT 1`,
        args: [ej.id, `qv-prac-${ej.id}`],
      });
      const row = qRes.rows[0];
      const ok = Boolean(row && parsed.data.respuestas[ej.id] === String(row.correct_option_id));
      detalle[ej.id] = ok;
      if (ok) {
        aciertos++;
        if (row?.explanation) explicaciones[ej.id] = String(row.explanation);
      }
    }
    const umbral = Math.min(2, leccion.ejerciciosComprobacion.length);
    evaluacion = {
      estado: aciertos >= umbral ? "logrado" : "sigue_practicando",
      detalle,
    };
  }

  const [existing] = await db
    .select()
    .from(lessonStudyProgress)
    .where(and(eq(lessonStudyProgress.userId, params.userId), eq(lessonStudyProgress.oaId, leccion.oaId)));

  let progreso: ProgresoLeccionDTO | null = existing ? serializeProgreso(existing) : null;

  if (evaluacion.estado === "logrado") {
    const yaLoSe = parsed.data.origen === "ya_lo_se";
    if (existing) {
      const [updated] = await db
        .update(lessonStudyProgress)
        .set({
          pasoActual: "comprueba",
          practicaLograda: true,
          completadaPorYaLoSe: Boolean(existing.completadaPorYaLoSe) || yaLoSe,
          updatedAt: params.now,
        })
        .where(eq(lessonStudyProgress.id, existing.id))
        .returning();
      progreso = serializeProgreso(updated);
    } else {
      const [inserted] = await db
        .insert(lessonStudyProgress)
        .values({
          userId: params.userId,
          oaId: leccion.oaId,
          pasoActual: "comprueba",
          tramoActual: Math.max(0, leccion.microTramos.length - 1),
          puertaPreferida: leccion.puertaSugerida,
          pasoEjemploVisto: Math.max(0, leccion.ejemploResuelto.pasos.length - 1),
          completadaPorYaLoSe: yaLoSe,
          practicaLograda: true,
          updatedAt: params.now,
        })
        .returning();
      progreso = serializeProgreso(inserted);
    }
  }

  return {
    ok: true,
    value: {
      estado: evaluacion.estado,
      detalle: evaluacion.detalle,
      explicaciones,
      progreso,
    },
  };
}
