// Calendario 2027 por defecto y fechas de liberación: iguales en cualquier zona del proceso.
// Antes del lunes 8-mar-2027 no hay módulos abiertos ni avisos de inactividad. SQLite temporal local.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";

if (!process.env.FECHA_LIBERACION_HIJO) {
  for (const TZ of ["America/Los_Angeles", "Asia/Tokyo"]) {
    const r = spawnSync(process.execPath, ["--import", "tsx", "script/fecha-liberacion.check.ts"],
      { encoding: "utf8", env: { ...process.env, TZ, FECHA_LIBERACION_HIJO: "1" } });
    assert.equal(r.status, 0, `${TZ}: ${r.stderr}\n${r.stdout}`);
  }
  console.log("fecha-liberacion: ok");
  process.exit(0);
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fecha-lib-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "fixture.db")}`;
for (const n of ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "REPLIT_DEPLOYMENT"]) delete process.env[n];

const express = (await import("express")).default;
const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const schema = await import("../shared/schema");
const { users } = await import("../shared/models/auth");
const { db, client } = await import("../server/db");
for (const s of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any))) {
  await client.execute(s);
}
const { registerRoutes } = await import("../server/routes");
const { migrar } = await import("../server/migrar");
const { anioAcademico, calendarInputToRow, CONFIG_POR_DEFECTO, resolveCalendarConfig } = await import("../server/calendarConfig");
const { CHILE_TZ, getModuleStartDate, isModuleAvailable, midnightIn, ymdIn } = await import("../server/calendarUtils");
const { despacharNotificaciones } = await import("../server/notificaciones");
const { diasSinActividadDe, inicioMedicion } = await import("../server/atencion");
const { getBrujulaBlocks, getBrujulaPanel, getBrujulaWeek } = await import("../server/brujula");
const { construirMiAno } = await import("../server/miAno");
const { checkModuleAccess } = await import("../server/vortice");
await migrar(client);

await db.insert(users).values([
  { id: "admin" }, { id: "alumno", email: "alumno@example.test" }, { id: "apoderado", email: "apoderado@example.test" },
]);
await db.insert(schema.userProfiles).values([{ userId: "admin", role: "admin" }, { userId: "alumno", role: "student", levelId: "5b" }]);
await db.insert(schema.levels).values([
  { id: "5b", name: "5.º Básico", programType: "menores", sortOrder: 5 },
  { id: "4m", name: "4.º Medio", programType: "menores", sortOrder: 12 },
]);
await db.insert(schema.subjects).values({ id: "mat", name: "Matemática", slug: "matematica" });
await db.insert(schema.levelSubjects).values([{ id: "ls5", levelId: "5b", subjectId: "mat" }, { id: "ls4m", levelId: "4m", subjectId: "mat" }]);
await db.insert(schema.enrollments).values({ userId: "alumno", levelSubjectId: "ls5", enrolledAt: new Date("2027-02-01T15:00:00Z") });
await db.insert(schema.guardianLinks).values({ guardianUserId: "apoderado", studentUserId: "alumno", status: "activo" });
await db.insert(schema.learningObjectives).values({ id: "oa1", levelSubjectId: "ls5", code: "OA 1", title: "Números", weekNumber: 1 });
await db.insert(schema.weeklyResources).values({ id: "r1", learningObjectiveId: "oa1", resourceType: "video", title: "Video" });

// Plan 2027 sin filas en la base: general (15 módulos), 4.º medio (12); adultos, nulo y desconocido usan el general.
const hoy = new Date("2026-11-30T15:00:00Z");
for (const [nivel, modulos] of [["5b", 15], ["3m", 15], ["4m", 12], ["adultos-media", 15], [null, 15], ["zz", 15]] as const) {
  const config = await resolveCalendarConfig(db, nivel, hoy);
  assert.deepEqual([ymdIn(CHILE_TZ, getModuleStartDate(1, config)), config.totalModules], ["2027-03-08", modulos], String(nivel));
}
assert.equal(anioAcademico(CONFIG_POR_DEFECTO), 2027);
assert.equal(isModuleAvailable(1, new Date("2027-03-08T02:59:00Z"), true, CONFIG_POR_DEFECTO), false, "domingo 23:59 en Chile");
assert.equal(isModuleAvailable(1, new Date("2027-03-08T03:00:00Z"), true, CONFIG_POR_DEFECTO), true, "lunes 00:00 en Chile");

// Febrero 2027: el alumno entra, el módulo sigue cerrado y nada lo apura.
for (const dia of ["2027-02-19", "2027-02-26", "2027-03-05"]) { // viernes: salen los resúmenes
  const ahora = new Date(`${dia}T15:00:00Z`);
  assert.equal(await inicioMedicion(db, "alumno", ahora), null);
  assert.equal(await diasSinActividadDe(db, "alumno", ahora), null);
  const acceso = await checkModuleAccess(db, "alumno", "ls5", 1, ahora, await resolveCalendarConfig(db, "5b", ahora));
  assert.equal(acceso.ok, false);
  await getBrujulaPanel(db, "alumno", ahora);
  await getBrujulaWeek(db, "alumno", ahora);
  await getBrujulaBlocks(db, "alumno", ahora);
  assert.equal((await construirMiAno(db, "alumno", ahora)).inicio, "2027-03-08");
  const correos: { asunto: string; texto: string }[] = [];
  const r = await despacharNotificaciones(db, async (c) => { correos.push(c); }, ahora);
  assert.equal(r.fallidas, 0, dia);
  for (const c of correos) {
    assert.doesNotMatch(`${c.asunto} ${c.texto}`, /Te esperamos|sin actividad|no avanzas|sin avanzar|atrasad|Se abrió|Se abrieron|evaluación nueva/i, dia);
  }
}
const panel = await getBrujulaPanel(db, "alumno", new Date("2027-02-19T15:00:00Z"));
assert.doesNotMatch(JSON.stringify(panel.mensajes), /atrasado|Se acerca el cierre/);

// Rutas: fechas solo para admin y POST con el calendario de la asignatura.
const app = express();
app.use(express.json());
app.use((req: any, _res, next) => {
  const u = req.header("x-test-user");
  req.isAuthenticated = () => !!u;
  if (u) req.user = { id: u, claims: { sub: u } };
  next();
});
const server = createServer(app);
const log = console.log;
console.log = () => {};
await registerRoutes(server, app);
console.log = log;
await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
const pedir = (ruta: string, usuario?: string, cuerpo?: unknown, metodo = cuerpo ? "POST" : "GET") => fetch(base + ruta, {
  method: metodo,
  headers: { "Content-Type": "application/json", ...(usuario ? { "x-test-user": usuario } : {}) },
  body: cuerpo ? JSON.stringify(cuerpo) : undefined,
});
try {
  for (const ruta of ["/api/evaluation-links/fechas?courseId=ls5&module=1", "/API/Evaluation-Links/Fechas/?module=1"]) {
    assert.equal((await pedir(ruta)).status, 401, ruta);
    assert.equal((await pedir(ruta, "alumno")).status, 403, ruta);
  }
  const fechas = async (q: string) => (await pedir(`/api/evaluation-links/fechas?${q}`, "admin")).json();
  assert.deepEqual(await fechas("courseId=ls5&module=1"),
    { inicio: "2027-03-08", totalModules: 15, fechas: ["2027-03-10", "2027-03-12", "2027-03-17", "2027-03-19"] });
  assert.equal((await fechas("module=1")).inicio, "2027-03-08", "sin asignatura: calendario general");
  assert.equal((await fechas("courseId=ls5&module=8")).fechas[0], "2027-06-23", "tras la semana general");
  assert.equal((await fechas("courseId=ls4m&module=1")).totalModules, 12);
  assert.equal((await pedir("/api/evaluation-links/fechas?courseId=ls4m&module=13", "admin")).status, 400);
  assert.equal((await pedir("/api/evaluation-links/fechas?module=x", "admin")).status, 400);

  const enlaces = [1, 4].map((n) => ({ courseId: "ls5", moduleNumber: 1, evaluationNumber: n, geminiLink: "https://gemini.google.com/app/x" }));
  assert.equal((await pedir("/api/evaluation-links", "admin", enlaces)).status, 201);
  const guardadas = (await db.select().from(schema.evaluationLinks)).sort((a, b) => a.evaluationNumber - b.evaluationNumber);
  assert.deepEqual(guardadas.map((l) => l.releaseDate?.getTime()),
    ["2027-03-10", "2027-03-19"].map((d) => midnightIn(CHILE_TZ, d).getTime()));

  // La misma cuenta ve solo lo liberado al cruzar la medianoche chilena.
  const FechaReal = Date;
  let reloj = FechaReal.parse("2027-03-10T02:59:59Z");
  globalThis.Date = class extends FechaReal {
    constructor(...args: [number?]) { super(...((args.length ? args : [reloj]) as [number])); }
    static now() { return reloj; }
  } as DateConstructor;
  try {
    const ruta = "/api/evaluation-links/ls5/1";
    const antes = await pedir(ruta, "alumno");
    assert.equal(antes.status, 200);
    assert.deepEqual(await antes.json(), [], "un segundo antes del primer enlace");
    reloj = FechaReal.parse("2027-03-10T03:00:00Z");
    const primera = await pedir(ruta, "alumno");
    assert.equal(primera.status, 200);
    assert.deepEqual((await primera.json()).map((e: { evaluationNumber: number }) => e.evaluationNumber), [1]);
    reloj = FechaReal.parse("2027-03-19T03:00:00Z");
    const ultima = await pedir(ruta, "alumno");
    assert.equal(ultima.status, 200);
    assert.deepEqual((await ultima.json()).map((e: { evaluationNumber: number }) => e.evaluationNumber), [1, 4]);
  } finally {
    globalThis.Date = FechaReal;
  }

  const fuera = await pedir("/api/evaluation-links", "admin", [{ ...enlaces[0], courseId: "ls4m", moduleNumber: 13 }]);
  assert.equal(fuera.status, 400, "4.º medio tiene 12 módulos");
  assert.equal((await db.select().from(schema.evaluationLinks)).length, 2, "no guarda ni borra nada");

  for (const lote of [
    [],
    [{ ...enlaces[0], evaluationNumber: 5 }],
    [enlaces[0], { ...enlaces[1], moduleNumber: 2 }],
    [enlaces[0], { ...enlaces[1], courseId: "ls4m" }],
    [enlaces[0], enlaces[0]],
  ]) {
    assert.equal((await pedir("/api/evaluation-links", "admin", lote)).status, 400);
  }
  assert.deepEqual((await db.select().from(schema.evaluationLinks)).map(l => l.id).sort(), guardadas.map(l => l.id).sort());

  // Una inserción rechazada dentro del batch tampoco puede borrar los enlaces anteriores.
  await client.execute(`CREATE TRIGGER links_prueba_rechazo BEFORE INSERT ON evaluation_links
    WHEN NEW.title = 'rechazar' BEGIN SELECT RAISE(ABORT, 'fallo simulado'); END`);
  assert.equal((await pedir("/api/evaluation-links", "admin", [{ ...enlaces[0], title: "rechazar" }])).status, 500);
  assert.deepEqual((await db.select().from(schema.evaluationLinks)).map(l => l.id).sort(), guardadas.map(l => l.id).sort());

  // La edición individual usa el mismo calendario al cambiar el módulo.
  const rutaEdicion = `/api/evaluation-links/${guardadas[0].id}`;
  assert.equal((await pedir(rutaEdicion, "alumno", { ...enlaces[0], moduleNumber: 2 }, "PUT")).status, 403);
  assert.equal((await pedir(rutaEdicion, "admin", { ...enlaces[0], courseId: "ls4m", moduleNumber: 13 }, "PUT")).status, 400);
  const editada = await pedir(rutaEdicion, "admin", { ...enlaces[0], moduleNumber: 2 }, "PUT");
  assert.equal(editada.status, 200);
  assert.equal((await editada.json()).data.releaseDate, midnightIn(CHILE_TZ, "2027-03-24").toISOString());

  // La fila de la base tiene prioridad sobre el plan (se consulta el año académico de la fecha).
  await db.insert(schema.programCalendar).values(calendarInputToRow(schema.calendarConfigInputSchema.parse(
    { academicYear: 2027, levelId: "5b", startDate: "2027-03-15" })));
  const conFila = await resolveCalendarConfig(db, "5b", new Date("2027-04-01T15:00:00Z"));
  assert.equal(ymdIn(CHILE_TZ, conFila.programStartDate), "2027-03-15");
} finally {
  server.close();
  client.close();
  fs.rmSync(dir, { recursive: true, force: true });
}

const admin = fs.readFileSync("client/src/pages/EvaluationLinksAdmin.tsx", "utf8");
assert.match(admin, /\/api\/evaluation-links\/fechas\?/);
assert.doesNotMatch(admin, /2026|new Date\(2026/);
assert.match(fs.readFileSync("server/routes.ts", "utf8"), /academicYear: anioAcademico\(config\)/);
assert.match(fs.readFileSync("client/src/pages/CoursePlayer.tsx", "utf8"), /Programa \{calendarData\.academicYear\}/);
process.exit(0);
