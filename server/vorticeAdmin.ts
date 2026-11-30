// Consultas institucionales de Vórtice: solo lectura, sin datos personales y
// sin depender de matrículas. Recibe la conexión para poder probarse en memoria.
import { asc, count, countDistinct, eq, inArray, sql } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "@shared/schema";
import {
  enrollments,
  evaluationProgress,
  learningEvents,
  learningObjectives,
  levels,
  levelSubjects,
  moduleEvaluations,
  programCalendar,
  studentProgress,
  subjects,
  universalLessons,
  weeklyResources,
} from "@shared/schema";
import { trackForLevel } from "@shared/vortice";
import { funcionPorNumero, obtenerEvaluacionesDeCierre } from "@shared/clasificacionEvaluacion";
import type {
  AsignaturaInstitucional,
  ContenidoObjetivoInstitucional,
  EstadoInstitucional,
  EstadoPreparacion,
  NivelInstitucional,
  PaginaObjetivosInstitucional,
  ResumenInstitucionalVortice,
} from "@shared/vorticeAdmin";

type Db = LibSQLDatabase<typeof schema>;

const total = async (db: Db, table: any) => {
  const rows = await db.select({ total: count() }).from(table);
  return Number(rows[0]?.total ?? 0);
};

const totalCatalogoOpcional = async (db: Db, consulta: ReturnType<typeof sql>): Promise<number | null> => {
  try {
    const rows = await db.all<{ total: number | string }>(consulta);
    return Number(rows[0]?.total ?? 0);
  } catch (error) {
    // Las bases locales de pruebas que aún no aplican el catálogo H2 no deben
    // simularlo. La interfaz muestra que la fuente persistida no está disponible.
    if (/no such table/i.test((error as Error).message)) return null;
    throw error;
  }
};

function estado(id: string, titulo: string, value: EstadoPreparacion, detalle: string): EstadoInstitucional {
  return { id, titulo, estado: value, detalle };
}

function estadoCobertura(actual: number, totalEsperado: number): EstadoPreparacion {
  if (actual <= 0) return "pendiente";
  return actual >= totalEsperado && totalEsperado > 0 ? "configurado" : "parcial";
}

function indexarConteos(rows: Array<{ id: string; total: number | string }>): Map<string, number> {
  return new Map(rows.map((row) => [row.id, Number(row.total)]));
}

async function cargarCoberturaEvaluaciones(db: Db): Promise<ResumenInstitucionalVortice["coberturaEvaluaciones"]> {
  const filas = await db.select({
    objetivoId: learningObjectives.id,
    evaluacion: {
      id: moduleEvaluations.id,
      evaluationNumber: moduleEvaluations.evaluationNumber,
      evaluationFunction: moduleEvaluations.evaluationFunction,
    },
  }).from(learningObjectives)
    .leftJoin(moduleEvaluations, eq(moduleEvaluations.learningObjectiveId, learningObjectives.id));

  const porObjetivo = new Map<string, NonNullable<(typeof filas)[number]["evaluacion"]>[]>();
  for (const { objetivoId, evaluacion } of filas) {
    const registradas = porObjetivo.get(objetivoId) ?? [];
    if (evaluacion) registradas.push(evaluacion);
    porObjetivo.set(objetivoId, registradas);
  }

  let sinEvaluaciones = 0;
  let parciales = 0;
  let completos = 0;
  let completosHeredados = 0;
  let conAdicionales = 0;
  for (const evaluaciones of porObjetivo.values()) {
    if (!evaluaciones.length) {
      sinEvaluaciones++;
      continue;
    }
    const heredado = evaluaciones.every((e) => e.evaluationFunction === null);
    const correctamenteClasificadas = new Set(evaluaciones
      .filter((e) => e.evaluationFunction !== null && e.evaluationFunction === funcionPorNumero(e.evaluationNumber))
      .map((e) => e.evaluationNumber));
    // T39/P16 documenta las posiciones 0–4. Para P7, el único criterio
    // histórico acreditado aquí es el cierre por evaluación 2.
    const completo = heredado
      ? obtenerEvaluacionesDeCierre(evaluaciones).length > 0
      : correctamenteClasificadas.size === 5;
    if (completo) {
      completos++;
      if (heredado) completosHeredados++;
    } else {
      parciales++;
    }
    // Las filas duplicadas o fuera de la numeración documentada no cubren otra posición.
    const numerosValidos = new Set(evaluaciones
      .filter((e) => funcionPorNumero(e.evaluationNumber) !== null)
      .map((e) => e.evaluationNumber));
    if (evaluaciones.length > numerosValidos.size) conAdicionales++;
  }

  const totalObjetivos = porObjetivo.size;
  return {
    totalObjetivos, sinEvaluaciones, parciales, completos, conAdicionales, completosHeredados,
    porcentaje: totalObjetivos ? Math.round(10000 * completos / totalObjetivos) / 100 : null,
  };
}

async function cargarActividadEvaluaciones(db: Db) {
  // Una entrega externa pendiente lleva passed=false sin puntaje. Un rechazo
  // que requiere corrección es un resultado registrado, pero no una reprobación.
  const estadoEntrega = sql`CASE WHEN json_valid(${evaluationProgress.answersJson})
    THEN json_extract(${evaluationProgress.answersJson}, '$.estado') END`;
  const [actividad] = await db.select({
    evaluacionesRealizadas: count(),
    resultadosDisponibles: count(sql`CASE WHEN ${evaluationProgress.score} IS NOT NULL
      OR ${evaluationProgress.passed} = 1 OR ${estadoEntrega} IN ('aprobada_validada', 'rechazada_requiere_correccion') THEN 1 END`),
    evaluacionesAprobadas: count(sql`CASE WHEN ${evaluationProgress.passed} = 1 THEN 1 END`),
    evaluacionesReprobadas: count(sql`CASE WHEN ${evaluationProgress.score} IS NOT NULL
      AND ${evaluationProgress.passed} = 0 THEN 1 END`),
  }).from(evaluationProgress).where(sql`${evaluationProgress.completedAt} IS NOT NULL
    OR ${evaluationProgress.score} IS NOT NULL OR ${evaluationProgress.passed} = 1`);
  return actividad;
}

export async function cargarResumenInstitucionalVortice(db: Db): Promise<ResumenInstitucionalVortice> {
  const [
    totalNiveles,
    totalAsignaturas,
    totalAsociaciones,
    totalObjetivos,
    totalEvaluaciones,
    totalRecursos,
    totalLecciones,
    totalCalendarios,
    totalMatriculas,
    totalEstudiantesActivos,
    totalEventos,
    totalProgreso,
    actividadEvaluaciones,
    coberturaEvaluaciones,
    totalCurriculoOficial,
    totalDominios,
    totalItemsConocimiento,
    filasNivel,
    asociacionesPorNivel,
    objetivosPorNivel,
    recursosPorNivel,
    evaluacionesPorNivel,
    leccionesPorNivel,
  ] = await Promise.all([
    total(db, levels),
    total(db, subjects),
    total(db, levelSubjects),
    total(db, learningObjectives),
    total(db, moduleEvaluations),
    total(db, weeklyResources),
    total(db, universalLessons),
    total(db, programCalendar),
    total(db, enrollments),
    db.select({ total: countDistinct(enrollments.userId) }).from(enrollments).where(eq(enrollments.isActive, true)).then((rows) => Number(rows[0]?.total ?? 0)),
    total(db, learningEvents),
    total(db, studentProgress),
    cargarActividadEvaluaciones(db),
    cargarCoberturaEvaluaciones(db),
    totalCatalogoOpcional(db, sql`SELECT COUNT(*) AS total FROM curriculum_objectives`),
    totalCatalogoOpcional(db, sql`SELECT COUNT(*) AS total FROM knowledge_domains`),
    totalCatalogoOpcional(db, sql`SELECT COUNT(*) AS total FROM knowledge_items`),
    db.select().from(levels).orderBy(asc(levels.sortOrder), asc(levels.name)),
    db.select({ id: levelSubjects.levelId, total: count() }).from(levelSubjects).groupBy(levelSubjects.levelId),
    db.select({ id: levelSubjects.levelId, total: count() }).from(levelSubjects).innerJoin(learningObjectives, eq(learningObjectives.levelSubjectId, levelSubjects.id)).groupBy(levelSubjects.levelId),
    db.select({ id: levelSubjects.levelId, total: count() }).from(levelSubjects).innerJoin(learningObjectives, eq(learningObjectives.levelSubjectId, levelSubjects.id)).innerJoin(weeklyResources, eq(weeklyResources.learningObjectiveId, learningObjectives.id)).groupBy(levelSubjects.levelId),
    db.select({ id: levelSubjects.levelId, total: count() }).from(levelSubjects).innerJoin(learningObjectives, eq(learningObjectives.levelSubjectId, levelSubjects.id)).innerJoin(moduleEvaluations, eq(moduleEvaluations.learningObjectiveId, learningObjectives.id)).groupBy(levelSubjects.levelId),
    db.select({ id: levelSubjects.levelId, total: count() }).from(levelSubjects).innerJoin(universalLessons, eq(universalLessons.levelSubjectId, levelSubjects.id)).groupBy(levelSubjects.levelId),
  ]);

  const asociaciones = indexarConteos(asociacionesPorNivel);
  const objetivos = indexarConteos(objetivosPorNivel);
  const recursos = indexarConteos(recursosPorNivel);
  const evaluaciones = indexarConteos(evaluacionesPorNivel);
  const lecciones = indexarConteos(leccionesPorNivel);
  const niveles: NivelInstitucional[] = filasNivel.map((nivel) => ({
    id: nivel.id,
    nombre: nivel.name,
    tipoPrograma: nivel.programType,
    incluidoEnVortice: trackForLevel(nivel.id) !== null,
    asociaciones: asociaciones.get(nivel.id) ?? 0,
    objetivos: objetivos.get(nivel.id) ?? 0,
    recursos: recursos.get(nivel.id) ?? 0,
    evaluaciones: evaluaciones.get(nivel.id) ?? 0,
    leccionesAula: lecciones.get(nivel.id) ?? 0,
  }));
  const objetivosConRecursos = await db.select({ total: countDistinct(weeklyResources.learningObjectiveId) }).from(weeklyResources);
  const asignaturasConAula = await db.select({ total: countDistinct(universalLessons.levelSubjectId) }).from(universalLessons);
  const recursosEnObjetivos = Number(objetivosConRecursos[0]?.total ?? 0);
  const aulasEnAsignaturas = Number(asignaturasConAula[0]?.total ?? 0);
  const estadoEvaluaciones = totalEvaluaciones === 0
    ? "pendiente"
    : estadoCobertura(coberturaEvaluaciones.completos, coberturaEvaluaciones.totalObjetivos) === "configurado"
      ? "configurado" : "parcial";

  const preparacion: EstadoInstitucional[] = [
    estado("estructura", "Estructura académica", estadoCobertura(totalAsociaciones, totalNiveles * totalAsignaturas), `${totalNiveles} niveles, ${totalAsignaturas} asignaturas y ${totalAsociaciones} asociaciones persistidas.`),
    estado("evaluaciones", "Evaluaciones", estadoEvaluaciones,
      `${totalEvaluaciones} registradas. ${coberturaEvaluaciones.totalObjetivos} objetivos: ${coberturaEvaluaciones.sinEvaluaciones} sin evaluaciones, ${coberturaEvaluaciones.parciales} parciales y ${coberturaEvaluaciones.completos} completos (${coberturaEvaluaciones.completosHeredados} con cierre heredado). ${coberturaEvaluaciones.conAdicionales} con adicionales. Cobertura completa: ${coberturaEvaluaciones.porcentaje === null ? "sin datos" : `${coberturaEvaluaciones.porcentaje} %`}.`),
    estado("recursos", "Recursos de aprendizaje", estadoCobertura(recursosEnObjetivos, totalObjetivos), `${totalRecursos} recursos repartidos en ${recursosEnObjetivos} de ${totalObjetivos} objetivos.`),
    estado("aula", "Aula Universal", estadoCobertura(aulasEnAsignaturas, totalAsociaciones), `${totalLecciones} lecciones en ${aulasEnAsignaturas} de ${totalAsociaciones} asociaciones nivel-asignatura.`),
    estado("calendario", "Calendario académico", totalCalendarios > 0 ? "configurado" : "pendiente", totalCalendarios > 0 ? `${totalCalendarios} configuraciones persistidas.` : "No hay configuraciones persistidas; el código usa una configuración por defecto cuando falta una fila aplicable."),
    estado("curriculo", "Currículo oficial persistido", totalCurriculoOficial === null ? "pendiente" : totalCurriculoOficial > 0 ? "configurado" : "pendiente", totalCurriculoOficial === null ? "La tabla de catálogo no está disponible en esta base local." : `${totalCurriculoOficial} objetivos oficiales persistidos.`),
    estado("conocimiento", "Dominios de conocimiento", totalDominios === null || totalItemsConocimiento === null ? "pendiente" : totalDominios > 0 && totalItemsConocimiento > 0 ? "configurado" : "pendiente", totalDominios === null || totalItemsConocimiento === null ? "Las tablas de conocimiento no están disponibles en esta base local." : `${totalDominios} dominios y ${totalItemsConocimiento} contenidos persistidos.`),
  ];

  return {
    coberturaEvaluaciones,
    estructura: {
      niveles: totalNiveles,
      asignaturas: totalAsignaturas,
      asociacionesNivelAsignatura: totalAsociaciones,
      objetivos: totalObjetivos,
      evaluaciones: totalEvaluaciones,
      recursos: totalRecursos,
      leccionesAulaUniversal: totalLecciones,
    },
    actividad: {
      matriculas: totalMatriculas,
      estudiantesActivos: totalEstudiantesActivos,
      eventosAprendizaje: totalEventos,
      progresoRegistrado: totalProgreso,
      ...actividadEvaluaciones,
    },
    preparacion,
    niveles,
    alcance: {
      nivelesIncluidos: niveles.filter((nivel) => nivel.incluidoEnVortice).length,
      nivelesExcluidos: niveles.filter((nivel) => !nivel.incluidoEnVortice).length,
      nota: "El alcance actual de Vórtice incluye 1.º Básico a 4.º Medio. Los niveles adultos NB/NM se muestran como estructura persistida, pero están excluidos por la configuración actual del producto.",
    },
  };
}

export async function listarAsignaturasInstitucionales(db: Db, levelId: string): Promise<AsignaturaInstitucional[] | null> {
  const nivel = await db.select({ id: levels.id }).from(levels).where(eq(levels.id, levelId)).limit(1);
  if (!nivel[0]) return null;
  const filas = await db.select({
    id: levelSubjects.id,
    nombre: subjects.name,
    slug: subjects.slug,
    modalidadEntrega: levelSubjects.deliveryMode,
  }).from(levelSubjects).innerJoin(subjects, eq(subjects.id, levelSubjects.subjectId)).where(eq(levelSubjects.levelId, levelId)).orderBy(asc(subjects.name));
  const ids = filas.map((fila) => fila.id);
  if (ids.length === 0) return [];
  const [objetivos, recursos, evaluaciones, lecciones] = await Promise.all([
    db.select({ id: learningObjectives.levelSubjectId, total: count() }).from(learningObjectives).where(inArray(learningObjectives.levelSubjectId, ids)).groupBy(learningObjectives.levelSubjectId),
    db.select({ id: learningObjectives.levelSubjectId, total: count() }).from(learningObjectives).innerJoin(weeklyResources, eq(weeklyResources.learningObjectiveId, learningObjectives.id)).where(inArray(learningObjectives.levelSubjectId, ids)).groupBy(learningObjectives.levelSubjectId),
    db.select({ id: learningObjectives.levelSubjectId, total: count() }).from(learningObjectives).innerJoin(moduleEvaluations, eq(moduleEvaluations.learningObjectiveId, learningObjectives.id)).where(inArray(learningObjectives.levelSubjectId, ids)).groupBy(learningObjectives.levelSubjectId),
    db.select({ id: universalLessons.levelSubjectId, total: count() }).from(universalLessons).where(inArray(universalLessons.levelSubjectId, ids)).groupBy(universalLessons.levelSubjectId),
  ]);
  const objetivosPorAsignatura = indexarConteos(objetivos);
  const recursosPorAsignatura = indexarConteos(recursos);
  const evaluacionesPorAsignatura = indexarConteos(evaluaciones);
  const leccionesPorAsignatura = indexarConteos(lecciones);
  return filas.map((fila) => ({
    ...fila,
    modalidadEntrega: fila.modalidadEntrega,
    objetivos: objetivosPorAsignatura.get(fila.id) ?? 0,
    recursos: recursosPorAsignatura.get(fila.id) ?? 0,
    evaluaciones: evaluacionesPorAsignatura.get(fila.id) ?? 0,
    leccionesAula: leccionesPorAsignatura.get(fila.id) ?? 0,
  }));
}

export async function listarObjetivosInstitucionales(
  db: Db,
  levelSubjectId: string,
  pagina: number,
  tamanoPagina: number,
): Promise<PaginaObjetivosInstitucional | null> {
  const asignatura = await db.select({ id: levelSubjects.id }).from(levelSubjects).where(eq(levelSubjects.id, levelSubjectId)).limit(1);
  if (!asignatura[0]) return null;
  const totalObjetivos = await db.select({ total: count() }).from(learningObjectives).where(eq(learningObjectives.levelSubjectId, levelSubjectId));
  const total = Number(totalObjetivos[0]?.total ?? 0);
  const items = await db.select({ id: learningObjectives.id, codigo: learningObjectives.code, titulo: learningObjectives.title, modulo: learningObjectives.weekNumber })
    .from(learningObjectives)
    .where(eq(learningObjectives.levelSubjectId, levelSubjectId))
    .orderBy(asc(learningObjectives.weekNumber), asc(learningObjectives.sortOrder))
    .limit(tamanoPagina)
    .offset((pagina - 1) * tamanoPagina);
  const ids = items.map((item) => item.id);
  const [recursos, evaluaciones] = ids.length === 0 ? [[], []] : await Promise.all([
    db.select({ id: weeklyResources.learningObjectiveId, total: count() }).from(weeklyResources).where(inArray(weeklyResources.learningObjectiveId, ids)).groupBy(weeklyResources.learningObjectiveId),
    db.select({ id: moduleEvaluations.learningObjectiveId, total: count() }).from(moduleEvaluations).where(inArray(moduleEvaluations.learningObjectiveId, ids)).groupBy(moduleEvaluations.learningObjectiveId),
  ]);
  const recursosPorObjetivo = indexarConteos(recursos);
  const evaluacionesPorObjetivo = indexarConteos(evaluaciones);
  return {
    total,
    pagina,
    tamanoPagina,
    items: items.map((item) => ({
      ...item,
      recursos: recursosPorObjetivo.get(item.id) ?? 0,
      evaluaciones: evaluacionesPorObjetivo.get(item.id) ?? 0,
    })),
  };
}

export async function cargarContenidoObjetivoInstitucional(db: Db, objectiveId: string): Promise<ContenidoObjetivoInstitucional | null> {
  const objetivo = await db.select({ id: learningObjectives.id, codigo: learningObjectives.code, titulo: learningObjectives.title, modulo: learningObjectives.weekNumber })
    .from(learningObjectives).where(eq(learningObjectives.id, objectiveId)).limit(1);
  if (!objetivo[0]) return null;
  const [recursos, evaluaciones] = await Promise.all([
    db.select({ id: weeklyResources.id, titulo: weeklyResources.title, tipo: weeklyResources.resourceType, activo: weeklyResources.isActive })
      .from(weeklyResources).where(eq(weeklyResources.learningObjectiveId, objectiveId)).orderBy(asc(weeklyResources.sortOrder)),
    db.select({ id: moduleEvaluations.id, numero: moduleEvaluations.evaluationNumber, funcion: moduleEvaluations.evaluationFunction, titulo: moduleEvaluations.title, requerida: moduleEvaluations.isRequired })
      .from(moduleEvaluations).where(eq(moduleEvaluations.learningObjectiveId, objectiveId)).orderBy(asc(moduleEvaluations.evaluationNumber)),
  ]);
  return {
    objetivo: objetivo[0],
    recursos: recursos.map((recurso) => ({ ...recurso, activo: recurso.activo ?? false })),
    evaluaciones,
  };
}
