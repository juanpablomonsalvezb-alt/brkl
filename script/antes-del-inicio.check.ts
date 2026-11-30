// Base sin filas de calendario y reloj en el viernes 12-feb-2027: mi año, brújula, planificador y
// notificaciones funcionan, no hay nada abierto y no sale ningún correo. SQLite temporal local.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const FechaReal = Date;
const AHORA = FechaReal.parse("2027-02-12T15:00:00Z");
globalThis.Date = class extends FechaReal {
  constructor(...args: any[]) { super(...((args.length ? args : [AHORA]) as [number])); }
  static now() { return AHORA; }
} as DateConstructor;

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "antes-inicio-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "fixture.db")}`;
const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const schema = await import("../shared/schema");
const { users } = await import("../shared/models/auth");
const { db, client } = await import("../server/db");
const { migrar } = await import("../server/migrar");
const { construirMiAno } = await import("../server/miAno");
const { getBrujulaBlocks, getBrujulaPanel, getBrujulaWeek } = await import("../server/brujula");
const { cargarPlanificadorAdaptativo } = await import("../server/planificadorAdaptativo");
const { despacharNotificaciones } = await import("../server/notificaciones");
const { loadVorticeOverview, openEvaluationsForStudent } = await import("../server/vortice");

try {
  for (const s of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any))) {
    await client.execute(s);
  }
  await migrar(client);
  await db.insert(users).values([{ id: "alumno", email: "alumno@example.test" }, { id: "apoderado", email: "apoderado@example.test" }]);
  await db.insert(schema.userProfiles).values({ userId: "alumno", role: "student", levelId: "5b" });
  await db.insert(schema.levels).values({ id: "5b", name: "5.º Básico", programType: "menores", sortOrder: 5 });
  await db.insert(schema.subjects).values({ id: "mat", name: "Matemática", slug: "matematica" });
  await db.insert(schema.levelSubjects).values({ id: "ls5", levelId: "5b", subjectId: "mat" });
  await db.insert(schema.enrollments).values({ userId: "alumno", levelSubjectId: "ls5" });
  await db.insert(schema.guardianLinks).values({ guardianUserId: "apoderado", studentUserId: "alumno", status: "activo" });
  await db.insert(schema.learningObjectives).values({ id: "oa1", levelSubjectId: "ls5", code: "OA 1", title: "Números", weekNumber: 1 });
  await db.insert(schema.weeklyResources).values({ id: "r1", learningObjectiveId: "oa1", resourceType: "video", title: "Video" });
  await db.insert(schema.moduleEvaluations).values({ id: "e1", learningObjectiveId: "oa1", evaluationNumber: 1, title: "Mini 1", releaseWeek: 1 });
  assert.equal((await db.select().from(schema.programCalendar)).length, 0);

  const ahora = new Date();
  const resumen = await loadVorticeOverview(db, "alumno", ahora);
  assert.equal(resumen.nextStep, null, "nada abierto");
  assert.deepEqual(await openEvaluationsForStudent(db, "alumno", ahora), []);

  const ano = await construirMiAno(db, "alumno", ahora);
  assert.equal(ano.inicio, "2027-03-08");
  assert.ok(ano.modulos.every((m) => m.estado === "proximo"));

  assert.deepEqual((await getBrujulaWeek(db, "alumno", ahora)).goals, []);
  await getBrujulaBlocks(db, "alumno", ahora);
  const panel = await getBrujulaPanel(db, "alumno", ahora);
  assert.ok(panel.mensajes.every((m) => m.tono !== "atencion" && !/atrasad|Se acerca el cierre/.test(m.texto)));

  const plan = await cargarPlanificadorAdaptativo(db, client, "alumno", ahora);
  assert.equal(plan.disponible, true);
  assert.ok(plan.simulacionDefecto.bloques.every((b: any) => !b.aplicableABrujula), "nada aplicable");

  const correos: unknown[] = [];
  const r = await despacharNotificaciones(db, async (c) => { correos.push(c); }, ahora);
  assert.deepEqual(r, { fueraDeHorario: false, usuarios: 1, enviadas: 0, fallidas: 0 });
  assert.deepEqual(correos, []);
} finally {
  client.close();
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log("antes-del-inicio: ok");
