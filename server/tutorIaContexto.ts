// Resuelve contexto curricular seguro para el Tutor IA desde la BD (sin claves ni respuestas correctas).
// Valida matrícula activa (o rol admin) antes de adjuntar el contexto de una lección al prompt socrático.
import { eq } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "@shared/schema";
import { levels, levelSubjects, subjects, userProfiles } from "@shared/schema";
import type { TutorContext } from "@shared/iaPolicy";
import { getUltimaLeccionEstudiada } from "./aulaUniversal";
import { obtenerMetaLeccionAulaDesdeDb } from "./aulaUniversalDb";
import { hasActiveEnrollment } from "./vortice";

export interface ContextoTutorResuelto {
  oaId: string;
  tutorContext: TutorContext;
}

export async function resolverContextoTutorIa(
  db: LibSQLDatabase<typeof schema>,
  userId: string,
  opts: { oaId?: string | null; pasoActual?: string | null } = {},
): Promise<ContextoTutorResuelto | null> {
  const oaSolicitado = typeof opts.oaId === "string" && opts.oaId.trim() ? opts.oaId.trim() : null;
  let oaObjetivo = oaSolicitado;
  if (!oaObjetivo) {
    try {
      oaObjetivo = await getUltimaLeccionEstudiada(db, userId);
    } catch {
      return null;
    }
  }
  if (!oaObjetivo) return null;

  let meta: Awaited<ReturnType<typeof obtenerMetaLeccionAulaDesdeDb>> = null;
  try {
    meta = await obtenerMetaLeccionAulaDesdeDb(db, oaObjetivo);
  } catch {
    return null;
  }
  if (!meta) return null;

  const [perfil] = await db
    .select({ role: userProfiles.role })
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);

  if (perfil?.role !== "admin") {
    const matriculado = await hasActiveEnrollment(db, userId, meta.levelSubjectId);
    if (!matriculado) return null;
  }

  let curso = meta.leccion.curso ?? null;
  let asignatura = meta.leccion.asignatura ?? null;
  if (!curso || !asignatura) {
    const [ls] = await db
      .select({ nivel: levels.name, asignatura: subjects.name })
      .from(levelSubjects)
      .innerJoin(levels, eq(levelSubjects.levelId, levels.id))
      .innerJoin(subjects, eq(levelSubjects.subjectId, subjects.id))
      .where(eq(levelSubjects.id, meta.levelSubjectId))
      .limit(1);
    if (ls) {
      curso = curso ?? ls.nivel;
      asignatura = asignatura ?? ls.asignatura;
    }
  }

  return {
    oaId: meta.leccion.oaId,
    tutorContext: {
      curso,
      asignatura,
      oaCodigo: meta.leccion.codigo,
      oaTitulo: meta.leccion.titulo,
      objetivo: meta.leccion.objetivo,
      errorFrecuente: meta.leccion.ejemploResuelto?.errorFrecuente ?? null,
      pasoActual: typeof opts.pasoActual === "string" && opts.pasoActual.trim() ? opts.pasoActual.trim() : null,
    },
  };
}
