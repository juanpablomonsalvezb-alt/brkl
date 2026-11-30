// Vista institucional de Vórtice: estructura independiente de matrículas,
// agregados sin PII, carga progresiva y handlers protegidos por isAdmin.
import assert from "node:assert/strict";
import fs from "node:fs";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { users } from "../shared/models/auth";
import {
  cargarContenidoObjetivoInstitucional,
  cargarResumenInstitucionalVortice,
  listarAsignaturasInstitucionales,
  listarObjetivosInstitucionales,
} from "../server/vorticeAdmin";

const client = createClient({ url: ":memory:" });
const ddl = await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any));
for (const statement of ddl) await client.execute(statement);
const db = drizzle(client, { schema });

await db.insert(users).values([
  { id: "admin", email: "admin@example.test" },
  { id: "student", email: "student@example.test" },
]);
await db.insert(schema.levels).values([
  { id: "7b", name: "7.º Básico", programType: "menores", sortOrder: 7 },
  { id: "nb1", name: "Nivel Básico 1", programType: "adultos", sortOrder: 30 },
]);
await db.insert(schema.subjects).values({ id: "mat", name: "Matemática", slug: "matematica" });
await db.insert(schema.levelSubjects).values([
  { id: "7b-mat", levelId: "7b", subjectId: "mat", deliveryMode: "aula_universal" },
  { id: "nb1-mat", levelId: "nb1", subjectId: "mat" },
]);
await db.insert(schema.learningObjectives).values([
  { id: "oa-1", levelSubjectId: "7b-mat", code: "OA 1", title: "Números", weekNumber: 1, sortOrder: 1 },
  { id: "oa-2", levelSubjectId: "7b-mat", code: "OA 2", title: "Fracciones", weekNumber: 2, sortOrder: 2 },
  { id: "oa-adulto", levelSubjectId: "nb1-mat", code: "OA 1", title: "Nivel adulto", weekNumber: 1, sortOrder: 1 },
]);
await db.insert(schema.weeklyResources).values({ id: "resource-1", learningObjectiveId: "oa-1", resourceType: "video", title: "Video de números", isActive: true });
await db.insert(schema.moduleEvaluations).values([
  { id: "eval-1", learningObjectiveId: "oa-1", evaluationNumber: 1, title: "Evaluación 1", releaseWeek: 1 },
  { id: "eval-2", learningObjectiveId: "oa-1", evaluationNumber: 2, title: "Evaluación 2", releaseWeek: 2 },
]);
await db.insert(schema.universalLessons).values({ id: "lesson-1", oaId: "oa-1", levelSubjectId: "7b-mat", learningObjectiveId: "oa-1", payloadJson: "{}" });
await db.insert(schema.enrollments).values({ userId: "student", levelSubjectId: "7b-mat", isActive: true });
await db.insert(schema.studentProgress).values({ userId: "student", resourceId: "resource-1" });
await db.insert(schema.evaluationProgress).values({ userId: "student", evaluationId: "eval-1", passed: true, score: 80 });
await db.insert(schema.evaluationProgress).values([
  { userId: "student", evaluationId: "eval-1", passed: false, score: 0 },
  { userId: "student", evaluationId: "eval-1", completedAt: new Date(), answersJson: '{"estado":"pendiente_revision"}' },
  { userId: "student", evaluationId: "eval-1", completedAt: new Date(), answersJson: '{"estado":"rechazada_requiere_correccion"}' },
  { userId: "student", evaluationId: "eval-1" },
]);
await db.insert(schema.learningEvents).values({ userId: "student", tipo: "recurso_abierto", referencia: "resource-1", levelSubjectId: "7b-mat", createdAt: new Date() });

const summary = await cargarResumenInstitucionalVortice(db);
assert.deepEqual(summary.estructura, {
  niveles: 2,
  asignaturas: 1,
  asociacionesNivelAsignatura: 2,
  objetivos: 3,
  evaluaciones: 2,
  recursos: 1,
  leccionesAulaUniversal: 1,
});
assert.deepEqual(summary.actividad, {
  matriculas: 1,
  estudiantesActivos: 1,
  eventosAprendizaje: 1,
  progresoRegistrado: 1,
  evaluacionesRealizadas: 4,
  resultadosDisponibles: 3,
  evaluacionesAprobadas: 1,
  evaluacionesReprobadas: 1,
});
assert.deepEqual(summary.coberturaEvaluaciones, {
  totalObjetivos: 3, sinEvaluaciones: 2, parciales: 0, completos: 1,
  conAdicionales: 0, completosHeredados: 1, porcentaje: 33.33,
});
assert.equal(summary.niveles.find((nivel) => nivel.id === "7b")?.incluidoEnVortice, true);
assert.equal(summary.niveles.find((nivel) => nivel.id === "nb1")?.incluidoEnVortice, false);
assert.equal(summary.alcance.nivelesIncluidos, 1);
assert.equal(summary.alcance.nivelesExcluidos, 1);
assert.equal(summary.preparacion.find((item) => item.id === "recursos")?.estado, "parcial");
assert.equal(summary.preparacion.find((item) => item.id === "calendario")?.estado, "pendiente");
assert.ok(!JSON.stringify(summary).includes("@example.test"), "el resumen no expone identidad ni correo");

const subjects = await listarAsignaturasInstitucionales(db, "7b");
assert.deepEqual(subjects?.map(({ nombre, objetivos, recursos, evaluaciones, leccionesAula }) => ({ nombre, objetivos, recursos, evaluaciones, leccionesAula })), [
  { nombre: "Matemática", objetivos: 2, recursos: 1, evaluaciones: 2, leccionesAula: 1 },
]);
assert.equal(await listarAsignaturasInstitucionales(db, "no-existe"), null);

const firstPage = await listarObjetivosInstitucionales(db, "7b-mat", 1, 1);
assert.deepEqual(firstPage, {
  total: 2,
  pagina: 1,
  tamanoPagina: 1,
  items: [{ id: "oa-1", codigo: "OA 1", titulo: "Números", modulo: 1, recursos: 1, evaluaciones: 2 }],
});
const secondPage = await listarObjetivosInstitucionales(db, "7b-mat", 2, 1);
assert.equal(secondPage?.items[0]?.id, "oa-2");
assert.equal(await listarObjetivosInstitucionales(db, "no-existe", 1, 12), null);

const content = await cargarContenidoObjetivoInstitucional(db, "oa-1");
assert.deepEqual(content?.recursos.map((item) => item.titulo), ["Video de números"]);
assert.deepEqual(content?.evaluaciones.map((item) => item.numero), [1, 2]);
assert.equal(await cargarContenidoObjetivoInstitucional(db, "no-existe"), null);

// La estructura institucional no depende de que exista una matrícula.
await db.delete(schema.enrollments);
const sinMatriculas = await cargarResumenInstitucionalVortice(db);
assert.equal(sinMatriculas.estructura.objetivos, 3);
assert.equal(sinMatriculas.estructura.evaluaciones, 2);
assert.equal(sinMatriculas.actividad.matriculas, 0);
assert.equal(sinMatriculas.actividad.estudiantesActivos, 0);

// Cinco posiciones y nueve filas en un objetivo siguen sin cubrir los otros.
const funciones = ["diagnostico", "proceso", "proceso", "proceso", "modulo"] as const;
await db.insert(schema.moduleEvaluations).values([
  ...funciones.map((evaluationFunction, evaluationNumber) => ({
    learningObjectiveId: "oa-2", title: "Posición declarada", releaseWeek: 1,
    evaluationNumber, evaluationFunction,
  })),
  ...Array.from({ length: 4 }, () => ({
    learningObjectiveId: "oa-2", title: "Posición duplicada", releaseWeek: 1,
    evaluationNumber: 3, evaluationFunction: "proceso" as const,
  })),
  // Con clasificación declarada, una fila nula no vuelve a habilitar P7.
  { learningObjectiveId: "oa-1", title: "Diagnóstico", releaseWeek: 1, evaluationNumber: 0, evaluationFunction: "diagnostico" },
  { learningObjectiveId: "oa-1", title: "Cierre mal numerado", releaseWeek: 1, evaluationNumber: 3, evaluationFunction: "modulo" },
  { learningObjectiveId: "oa-1", title: "Proceso en posición de cierre", releaseWeek: 1, evaluationNumber: 4, evaluationFunction: "proceso" },
]);
const cobertura = await cargarResumenInstitucionalVortice(db);
assert.ok(cobertura.estructura.evaluaciones >= cobertura.estructura.objetivos * 4);
assert.deepEqual(cobertura.coberturaEvaluaciones, {
  totalObjetivos: 3, sinEvaluaciones: 1, parciales: 1, completos: 1,
  conAdicionales: 1, completosHeredados: 0, porcentaje: 33.33,
});
assert.equal(cobertura.preparacion.find((item) => item.id === "evaluaciones")?.estado, "parcial");

const routes = fs.readFileSync("server/routes.ts", "utf8");
for (const route of [
  "/api/admin/vortice/institucional/resumen",
  "/api/admin/vortice/institucional/niveles/:levelId/asignaturas",
  "/api/admin/vortice/institucional/asignaturas/:levelSubjectId/objetivos",
  "/api/admin/vortice/institucional/objetivos/:objectiveId/contenido",
]) {
  assert.match(routes, new RegExp(`app\\.get\\(\\"${route.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}", isAdmin`), `${route} debe declarar isAdmin`);
}

await client.close();
console.log("vortice-admin: ok");
