// Entrega escrita: el estudiante envía, el tutor corrige, la segunda versión se envía aparte y borrar elimina todo.
import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { users } from "../shared/models/auth";
import { createEvidence, deleteEvidence, entregarEvidencia, listMyEvidences, updateEvidence, MAX_ENTREGAS_PENDIENTES } from "../server/portafolio";
import { bandejaTutor, crearCaso, responderCaso, tomarCaso } from "../server/tutoria";

const client = createClient({ url: ":memory:" });
for (const s of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any))) await client.execute(s);
const db = drizzle(client, { schema });
await db.insert(users).values(["est", "otro", "tutor", "adm"].map((id) => ({ id })));
await db.insert(schema.userProfiles).values([{ userId: "est", role: "student" }, { userId: "otro", role: "student" }, { userId: "tutor", role: "tutor" }, { userId: "adm", role: "admin" }]);
await db.insert(schema.levels).values([{ id: "1m", name: "1° Medio", programType: "menores", sortOrder: 1 }]);
await db.insert(schema.subjects).values([{ id: "s1", name: "Lengua", slug: "lengua" }]);
await db.insert(schema.levelSubjects).values([{ id: "ls1", levelId: "1m", subjectId: "s1" }]);
await db.insert(schema.enrollments).values(["est", "otro"].map((userId) => ({ userId, levelSubjectId: "ls1" })));
await db.insert(schema.learningObjectives).values([{ id: "oa1", levelSubjectId: "ls1", code: "OA 1", title: "Ensayo", weekNumber: 1 }]);

const ahora = new Date();
const base = { kind: "texto", learningObjectiveId: "oa1", title: "Mi ensayo", content: "Primera versión" };
const status = (r: { ok: boolean; status?: number }) => (r.ok ? 200 : r.status);
const crear = async (extra = {}) => {
  const r = await createEvidence(db, "est", { ...base, ...extra });
  assert.ok(r.ok);
  return r.value.id;
};
const id = await crear();

assert.equal(status(await entregarEvidencia(db, "otro", id, ahora)), 404, "no se entrega un trabajo ajeno");
assert.equal(status(await entregarEvidencia(db, "tutor", id, ahora)), 403);
assert.equal(status(await entregarEvidencia(db, "est", id, ahora)), 200);
assert.equal(status(await entregarEvidencia(db, "est", id, ahora)), 409, "misma versión, una sola vez");
assert.equal((await listMyEvidences(db, "est"))[0].visibility, "tutor");

const bandeja = await bandejaTutor(db, "tutor");
assert.ok(bandeja.ok);
const caso = bandeja.value.sinAsignar[0];
assert.match(caso.question, /versión 1: Mi ensayo[\s\S]*Primera versión/);
assert.ok((await tomarCaso(db, "tutor", caso.id, ahora)).ok);
assert.ok((await responderCaso(db, "tutor", caso.id, { respuesta: "Falta la tesis" }, ahora)).ok);

assert.ok((await updateEvidence(db, "est", id, { ...base, content: "Segunda versión", visibility: "tutor" })).ok);
assert.equal(status(await entregarEvidencia(db, "est", id, ahora)), 200);
const [mia] = await listMyEvidences(db, "est");
assert.equal(mia.version, 2);
assert.deepEqual(mia.entregas.map((e) => [e.version, e.response]), [[2, null], [1, "Falta la tesis"]]);
assert.equal((await listMyEvidences(db, "otro")).length, 0);

// Quien administra también corrige; un estudiante no.
const v2 = `entrega-${id}-v2`;
assert.equal(status(await tomarCaso(db, "otro", v2, ahora)), 403);
assert.ok((await tomarCaso(db, "adm", v2, ahora)).ok);
assert.ok((await responderCaso(db, "adm", v2, { respuesta: "Mucho mejor" }, ahora)).ok);

// Topes separados: las entregas no consumen el cupo de consultas.
for (let i = 0; i < MAX_ENTREGAS_PENDIENTES; i++) assert.equal(status(await entregarEvidencia(db, "est", await crear(), ahora)), 200);
assert.equal(status(await entregarEvidencia(db, "est", await crear(), ahora)), 409);
assert.ok((await crearCaso(db, "est", { learningObjectiveId: "oa1", pregunta: "¿Cómo parto mi ensayo?" }, ahora)).ok);

// Borrar el trabajo borra también las copias que vio el tutor, y nada más.
const total = async () => Number((await client.execute("SELECT COUNT(*) AS n FROM tutoring_cases")).rows[0].n);
const antes = await total();
assert.ok((await deleteEvidence(db, "est", id)).ok);
assert.equal(await total(), antes - 2);
console.log("entrega-corregida: ok");
