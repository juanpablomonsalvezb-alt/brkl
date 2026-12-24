// Nota mensual: solo tutor o administración escriben, una por mes, avisa una vez y solo la lee el apoderado vinculado.
import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { users } from "../shared/models/auth";
import { estudiantesParaNota, guardarNota, notasDe, vincularPorCorreo } from "../server/notasFamilia";
import { loadFamiliaResumen } from "../server/familia";

const client = createClient({ url: ":memory:" });
for (const s of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any))) await client.execute(s);
const db = drizzle(client, { schema });
await db.insert(users).values(["est", "tutor", "adm", "mama", "extra"].map((id) => ({ id, email: `${id}@ejemplo.test` })));
await db.insert(schema.userProfiles).values([{ userId: "est", role: "student" }, { userId: "tutor", role: "tutor" }, { userId: "adm", role: "admin" }]);
await db.insert(schema.levels).values([{ id: "1m", name: "1° Medio", programType: "menores", sortOrder: 1 }]);
await db.insert(schema.subjects).values([{ id: "s1", name: "Lengua", slug: "lengua" }]);
await db.insert(schema.levelSubjects).values([{ id: "ls1", levelId: "1m", subjectId: "s1" }]);
await db.insert(schema.enrollments).values([{ userId: "est", levelSubjectId: "ls1" }]);

const enero = new Date("2027-01-20T12:00:00Z");
const correos: { para: string; texto: string; html: string }[] = [];
const enviar = async (c: { para: string; asunto: string; texto: string; html: string }) => void correos.push(c);
const texto = "Avanzó bien en lectura; le cuesta argumentar.";
const status = (r: { ok: boolean; status?: number }) => (r.ok ? 200 : r.status);

assert.equal(status(await vincularPorCorreo(db, "tutor", { studentId: "est", correo: "mama@ejemplo.test" })), 403, "solo administración vincula");
assert.equal(status(await vincularPorCorreo(db, "adm", { studentId: "est", correo: "nadie@ejemplo.test" })), 404);
assert.equal(status(await vincularPorCorreo(db, "adm", { studentId: "est", correo: "tutor@ejemplo.test" })), 400, "un tutor no es apoderado");
assert.equal(status(await vincularPorCorreo(db, "adm", { studentId: "est", correo: "MAMA@ejemplo.test" })), 200);

assert.equal(status(await guardarNota(db, "est", "est", { texto }, enero, enviar)), 403);
assert.equal(status(await guardarNota(db, "mama", "est", { texto }, enero, enviar)), 403);
assert.equal(status(await guardarNota(db, "tutor", "extra", { texto }, enero, enviar)), 404);
assert.equal(status(await guardarNota(db, "tutor", "est", { texto: "corta" }, enero, enviar)), 400);
assert.equal(status(await guardarNota(db, "tutor", "est", { texto }, enero, enviar)), 200);
assert.equal(status(await guardarNota(db, "adm", "est", { texto: `${texto} Corregida.` }, enero, enviar)), 200);
assert.equal(correos.length, 1, "corregir no vuelve a avisar");
assert.equal(correos[0].para, "mama@ejemplo.test");
assert.ok(!correos[0].texto.includes("lectura") && !correos[0].html.includes("lectura"), "el correo no lleva la nota");

await guardarNota(db, "tutor", "est", { texto }, new Date("2027-02-10T12:00:00Z"), enviar);
assert.deepEqual((await notasDe(db, "est")).map((n) => n.mes), ["2027-02", "2027-01"]);
assert.equal(correos.length, 2);

const lista = await estudiantesParaNota(db, "tutor", enero);
assert.ok(lista.ok);
assert.equal(lista.value[0].apoderados, 1);
assert.match(lista.value[0].nota!, /Corregida/);
assert.equal(status(await estudiantesParaNota(db, "mama", enero)), 403);

assert.equal((await loadFamiliaResumen(db, "mama", "est", enero))!.notas.length, 2);
assert.equal(await loadFamiliaResumen(db, "extra", "est", enero), null, "sin vínculo no hay notas");
console.log("notas-familia: ok");
