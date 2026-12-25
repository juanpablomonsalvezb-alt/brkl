// Repaso de hoy, notas por alternativa, «Explícalo con tus palabras» y diagnóstico que retrocede, por HTTP.
// Ejecutar: npx tsx script/aprendizaje.check.ts
import assert from "node:assert/strict";
import fs from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";

if (process.env.NODE_ENV === "production") throw new Error("aprendizaje.check no debe correr en producción");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vortice-aprendizaje-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "a.db")}`;

const express = (await import("express")).default;
const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const S = await import("../shared/schema");
const { db, client } = await import("../server/db");
const { aplicarMigracionesUnificadas } = await import("../server/migrarTodo");
const { activarMapa, cargarPreguntas } = await import("../server/contenido");
const { buscarClaveServidor } = await import("../server/clavesServidor");
const { obtenerLeccionesAulaDesdeDb } = await import("../server/aulaUniversalDb");
const { sembrarLecciones8bSql } = await import("../server/catalogo8bBasica");
const { sembrarLecciones7bSql } = await import("../server/catalogo7bBasica");
const { registerRoutes } = await import("../server/routes");

async function main() {
  for (const q of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(S))) if (q.trim()) await client.execute(q);
  await aplicarMigracionesUnificadas(client);
  await db.insert(S.levels).values([{ id: "7b", name: "7° Básico", programType: "menores", sortOrder: 1 }, { id: "8b", name: "8° Básico", programType: "menores", sortOrder: 2 }]);
  await db.insert(S.subjects).values([{ id: "mat", name: "Matemática", slug: "matematica" }, { id: "cie", name: "Ciencias Naturales", slug: "ciencias-naturales" }]);
  await db.insert(S.levelSubjects).values(["7b", "8b"].flatMap((l) => ["mat", "cie"].map((s) => ({ id: `${l}-${s}`, levelId: l, subjectId: s }))));
  const usuarios = ["adm", "est", "nuevo", "ajeno", "tut"];
  await db.insert(S.users).values(usuarios.map((id) => ({ id, email: `${id}@test.cl` })));
  await db.insert(S.userProfiles).values(usuarios.map((userId) => ({ userId, role: userId === "adm" ? "admin" : userId === "tut" ? "tutor" : "student" })));
  await db.insert(S.enrollments).values([
    ...["est", "nuevo"].flatMap((userId) => ["8b-mat", "8b-cie"].map((levelSubjectId) => ({ userId, levelSubjectId, isActive: true }))),
    { userId: "ajeno", levelSubjectId: "7b-mat", isActive: true },
  ]);
  await db.insert(S.learningObjectives).values([{ id: "o1", levelSubjectId: "8b-mat", code: "OA 1", title: "Enteros", weekNumber: 1 }, { id: "o2", levelSubjectId: "8b-mat", code: "OA 2", title: "Potencias", weekNumber: 2 }]);
  await sembrarLecciones7bSql(client);
  await sembrarLecciones8bSql(client);
  for (const [c, a] of [["7b", "matematica"], ["8b", "matematica"], ["8b", "ciencias-naturales"]]) assert.ok((await activarMapa(client, c, a, "adm")).ok);

  const app = express();
  app.use(express.json());
  app.use((req: any, _res, next) => { const id = req.header("x-test-user"); if (id) req.user = { id }; next(); });
  const server = createServer(app);
  await registerRoutes(server, app);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/vortice`;
  const pedir = async (u: string | null, ruta: string, body?: unknown) => {
    const res = await fetch(url + ruta, { method: body ? "POST" : "GET", headers: { "Content-Type": "application/json", ...(u ? { "x-test-user": u } : {}) }, body: body ? JSON.stringify(body) : undefined });
    return { status: res.status, json: await res.json().catch(() => null) as any };
  };
  const mat = await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId: "8b-mat" });
  const cie = await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId: "8b-cie" });
  const mat7 = await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId: "7b-mat" });
  const correcta = (id: string) => buscarClaveServidor(id.split("~")[0])!.correcta;
  const mala = (e: { id: string; alternativas: readonly { id: string }[] }) => e.alternativas.find((a) => a.id !== correcta(e.id))!.id;
  const cargar = async (extra: object) => cargarPreguntas(client, JSON.stringify({ curso: "8b", asignatura: "matematica", ...extra }), true, "adm");
  const malo = async (extra: object, patron: RegExp) => { const r = await cargar(extra); assert.ok(!r.ok && patron.test(r.errores.join(" ")), `${patron}: ${JSON.stringify(r)}`); };

  // 1. Notas por alternativa: solo incorrectas, solo de la asignatura, y se muestran solo a quien eligió esa opción.
  const p1 = mat[0].ejerciciosPractica[0], x = mala(p1);
  await malo({ errores: [{ pregunta: "no-existe", alternativas: { [x]: "Una nota" } }] }, /no existe la pregunta/);
  await malo({ errores: [{ pregunta: cie[0].ejerciciosPractica[0].id, alternativas: { [x]: "Una nota" } }] }, /no existe la pregunta/);
  await malo({ errores: [{ pregunta: p1.id, alternativas: { [correcta(p1.id)]: "Una nota" } }] }, /es la correcta/);
  await malo({ errores: [{ pregunta: p1.id, alternativas: { zz: "Una nota" } }] }, /no tiene la alternativa/);
  await malo({ errores: [{ pregunta: mat[0].preguntaDiagnostico.id, alternativas: { [x]: "Una nota" } }] }, /no existe la pregunta/);
  const c1 = mat[0].ejerciciosComprobacion[0];
  const cargadas = await cargar({ errores: [{ pregunta: p1.id, alternativas: { [x]: "Olvidaste el signo." } }, { pregunta: c1.id, alternativas: { [mala(c1)]: "Sumaste de más." } }] });
  assert.ok(cargadas.ok && cargadas.errores === 2);
  const practicar = (u: string, l: typeof mat[number], e: { id: string }, opcionId: string, envio: string) => pedir(u, `/aula/lecciones/${l.oaId}/practica`, { preguntaId: e.id, opcionId, usoPista: false, clientSubmissionId: envio });
  assert.equal((await practicar("est", mat[0], p1, x, "e-1")).json.nota, "Olvidaste el signo.");
  assert.equal((await practicar("est", mat[0], p1, correcta(p1.id), "e-2")).json.nota, null);
  const otra = p1.alternativas.find((a) => a.id !== x && a.id !== correcta(p1.id));
  if (otra) assert.equal((await practicar("nuevo", mat[0], p1, otra.id, "n-1")).json.nota, null);
  const comprobacion = await pedir("est", `/aula/lecciones/${mat[0].oaId}/comprobar`, { respuestas: Object.fromEntries(mat[0].ejerciciosComprobacion.map((e, i) => [e.id, i ? correcta(e.id) : mala(e)])) });
  assert.deepEqual(comprobacion.json.notas, { [c1.id]: "Sumaste de más." });

  // 2. Repaso de hoy.
  assert.equal((await pedir(null, "/repaso-hoy")).status, 401);
  assert.deepEqual((await pedir("ajeno", "/repaso-hoy")).json, { total: 5, hechas: 0, conHistorial: false, preguntas: [] });
  let repaso = (await pedir("est", "/repaso-hoy")).json;
  assert.deepEqual([repaso.conHistorial, repaso.preguntas.length], [false, 0], "lo de hoy espera a mañana");
  // Más historia: tres errores en Matemática y tres aciertos en Ciencias.
  for (const [i, l] of mat.slice(1, 5).entries()) await practicar("est", l, l.ejerciciosPractica[0], mala(l.ejerciciosPractica[0]), `m-${i}`);
  for (const [i, l] of cie.slice(0, 3).entries()) await practicar("est", l, l.ejerciciosPractica[0], correcta(l.ejerciciosPractica[0].id), `c-${i}`);
  // El motor lee la hora de la base: aquí se adelanta esa lectura para simular los días.
  let dias = 0;
  const adelantar = (x: any) => {
    const original = x.execute.bind(x);
    x.execute = async (q: any) => q === "SELECT unixepoch('subsec')" ? original(`SELECT unixepoch('subsec') + ${dias * 86400}`) : original(q);
    return x;
  };
  adelantar(client);
  const abrir = client.transaction.bind(client);
  (client as any).transaction = async (m: any) => adelantar(await abrir(m));
  const pasaUnDia = async () => { dias++; };
  await pasaUnDia();
  repaso = (await pedir("est", "/repaso-hoy")).json;
  assert.equal(repaso.preguntas.length, 5);
  assert.deepEqual(repaso.preguntas.map((q: any) => q.motivo), ["error", "error", "error", "anterior", "anterior"], "parte por los errores y deja lugar a otros temas");
  assert.equal(new Set(repaso.preguntas.map((q: any) => q.asignatura)).size, 2, "mezcla asignaturas");
  assert.equal(new Set(repaso.preguntas.map((q: any) => q.pregunta.id)).size, 5);
  assert.ok(!JSON.stringify(repaso).match(/correct|explica/i), "sin claves");
  const falladas = new Set(mat.slice(1, 5).map((l) => l.ejerciciosPractica[0].id));
  assert.ok(repaso.preguntas.every((q: any) => !falladas.has(q.pregunta.id)), "otra pregunta del mismo tema");

  const q0 = repaso.preguntas[0].pregunta;
  assert.equal((await pedir("ajeno", "/repaso-hoy/responder", { preguntaId: q0.id, respuesta: "a" })).status, 403);
  assert.equal((await pedir("est", "/repaso-hoy/responder", { preguntaId: "no-existe", respuesta: "a" })).status, 404);
  assert.equal((await pedir("est", "/repaso-hoy/responder", { preguntaId: q0.id, respuesta: "a", dominioId: "otro" })).status, 400);
  const r0 = await pedir("est", "/repaso-hoy/responder", { preguntaId: q0.id, respuesta: correcta(q0.id) });
  assert.deepEqual([r0.status, r0.json.correcta, r0.json.nota], [200, true, null]);
  await pedir("est", "/repaso-hoy/responder", { preguntaId: q0.id, respuesta: correcta(q0.id) }); // repetir no cuenta dos veces
  repaso = (await pedir("est", "/repaso-hoy")).json;
  assert.deepEqual([repaso.hechas, repaso.preguntas.length], [1, 4]);
  for (const q of repaso.preguntas) assert.equal((await pedir("est", "/repaso-hoy/responder", { preguntaId: q.pregunta.id, respuesta: correcta(q.pregunta.id) })).json.correcta, true);
  repaso = (await pedir("est", "/repaso-hoy")).json;
  assert.deepEqual([repaso.hechas, repaso.preguntas.length], [5, 0], "cinco al día y termina");
  await pasaUnDia();
  assert.equal((await pedir("est", "/repaso-hoy")).json.hechas, 0, "al día siguiente parte de nuevo");
  // Un tema dominado vuelve como retención y su respuesta avanza la agenda.
  for (let i = 0; i < 12; i++) await pasaUnDia();
  const vencida = (await pedir("est", "/repaso-hoy")).json.preguntas.find((q: any) => q.motivo === "retencion");
  assert.ok(vencida, "lo dominado se comprueba con el tiempo");
  await pedir("est", "/repaso-hoy/responder", { preguntaId: vencida.pregunta.id, respuesta: correcta(vencida.pregunta.id) });
  assert.equal(Number((await client.execute("SELECT COUNT(*) AS n FROM practice_answers WHERE purpose = 'retencion' AND client_submission_id LIKE 'repaso-hoy-%'")).rows[0].n), 1);

  for (const l of [mat[1], cie[0]]) await practicar("est", l, l.ejerciciosPractica[1], correcta(l.ejerciciosPractica[1].id), `tras-repaso-${l.oaId}`);
  assert.deepEqual((await client.execute("SELECT DISTINCT purpose FROM practice_answers WHERE client_submission_id LIKE 'tras-repaso-%'")).rows.map((r) => r.purpose), ["practica"], "practicar en el Aula después del repaso no cuenta como retención");

  // 3. Diagnóstico que retrocede: 8.º → 7.º → base anterior de 7.º.
  const [l8, l8b] = [mat[2].oaId, mat[0].oaId], [b7, a7] = [mat7[1], mat7[0]];
  await malo({ prerrequisitos: [{ leccion: l8, requiere: ["no-existe"], motivo: "base" }] }, /curso anterior/);
  await malo({ prerrequisitos: [{ leccion: b7.oaId, requiere: [l8b], motivo: "base" }] }, /no existe la lección/);
  const alReves = await cargarPreguntas(client, JSON.stringify({ curso: "7b", asignatura: "matematica", prerrequisitos: [{ leccion: b7.oaId, requiere: [l8], motivo: "base" }] }), true, "adm");
  assert.ok(!alReves.ok, "un curso superior no puede ser base");
  const DIAG = "/aula/diagnostico-base";
  assert.deepEqual((await pedir("est", DIAG, { oaId: l8, respuestas: [] })).json, { estado: "sin_bases" });
  const conBases = await cargar({ prerrequisitos: [{ leccion: l8, requiere: [l8b, b7.oaId], motivo: "Usa lo anterior" }] });
  assert.ok(conBases.ok && conBases.dependencias === 1);
  const otraVez = await cargar({ prerrequisitos: [{ leccion: l8, requiere: [l8b, b7.oaId], motivo: "Usa lo anterior" }] });
  assert.ok(otraVez.ok && otraVez.dependencias === 0, "repetir el archivo no cambia nada");
  assert.ok((await cargarPreguntas(client, JSON.stringify({ curso: "7b", asignatura: "matematica", prerrequisitos: [{ leccion: b7.oaId, requiere: [a7.oaId], motivo: "Parte de aquí" }] }), true, "adm")).ok);
  assert.deepEqual((await pedir("est", "/aula/bases/8b-mat")).json.lecciones, [l8]);
  assert.equal((await pedir("ajeno", "/aula/bases/8b-mat")).status, 403);
  assert.equal((await pedir("ajeno", DIAG, { oaId: l8, respuestas: [] })).status, 403);
  assert.equal((await pedir(null, DIAG, { oaId: l8, respuestas: [] })).status, 401);
  const recorrer = async (falla: (oa: string) => boolean) => {
    const respuestas: { preguntaId: string; respuesta: string }[] = [];
    for (let i = 0; i < 20; i++) {
      const paso = (await pedir("est", DIAG, { oaId: l8, respuestas })).json;
      if (paso.estado !== "pregunta") return { paso, n: respuestas.length };
      assert.ok(!JSON.stringify(paso).match(/correct/i));
      const id = paso.pregunta.id as string;
      const oa = [...mat, ...mat7].find((l) => [...l.ejerciciosPractica, ...l.ejerciciosComprobacion].some((e) => e.id === id.split("~")[0]))!.oaId;
      respuestas.push({ preguntaId: id, respuesta: falla(oa) ? mala(paso.pregunta) : correcta(id) });
    }
    throw new Error("el diagnóstico no termina");
  };
  const firme = await recorrer(() => false);
  assert.deepEqual([firme.paso.estado, firme.n], ["bases_firmes", 4], "dos preguntas por base");
  const fondo = await recorrer((oa) => oa !== l8b);
  assert.deepEqual([fondo.paso.base.oaId, fondo.paso.base.curso, fondo.paso.base.mismoCurso], [a7.oaId, "7° Básico", false], "baja hasta la base más profunda");
  assert.ok(fondo.paso.base.objetivo && fondo.paso.base.ejemplo.pasos.length);
  assert.equal((await recorrer((oa) => oa === b7.oaId)).paso.base.oaId, b7.oaId);
  assert.equal((await recorrer((oa) => oa === l8b)).paso.base.mismoCurso, true);
  assert.ok((await cargar({ prerrequisitos: [{ leccion: l8, requiere: [], motivo: "Sin bases" }] })).ok);
  assert.deepEqual((await pedir("est", "/aula/bases/8b-mat")).json.lecciones, [], "una lista vacía las quita");

  // 4. Explícalo con tus palabras.
  await malo({ explicaciones: [{ modulo: 30, pregunta: "¿Qué aprendiste aquí?", pauta: ["Idea"] }] }, /no existe el 30/);
  const EXP = "/aula/explicacion", ruta = `${EXP}/8b-mat/2`;
  const general = (await pedir("est", ruta)).json;
  assert.ok(/con tus palabras/.test(general.pregunta) && general.pauta.length && general.entrega === null);
  assert.ok((await cargar({ explicaciones: [{ modulo: 2, pregunta: "¿Por qué funciona la regla?", pauta: ["Explica la regla", "Da un ejemplo"] }] })).ok);
  assert.equal((await pedir("est", ruta)).json.pregunta, "¿Por qué funciona la regla?");
  const envio = { levelSubjectId: "8b-mat", modulo: 2, texto: "La regla funciona porque al multiplicar se repite la misma cantidad." };
  assert.equal((await pedir("ajeno", EXP, envio)).status, 403);
  assert.equal((await pedir("ajeno", ruta)).status, 403);
  assert.equal((await pedir("est", EXP, { ...envio, texto: "corto" })).status, 400);
  assert.deepEqual((await pedir("est", EXP, envio)).json, { version: 1 });
  assert.equal((await pedir("est", EXP, envio)).status, 409, "la misma versión no se envía dos veces");
  const caso = (await pedir("tut", "/tutor/casos/bandeja")).json?.sinAsignar?.[0] ?? (await client.execute("SELECT id, question, learning_objective_id FROM tutoring_cases")).rows[0];
  assert.match(String(caso.question), /módulo 2[\s\S]*¿Por qué funciona la regla\?[\s\S]*Da un ejemplo[\s\S]*La regla funciona/);
  assert.equal((await client.execute("SELECT learning_objective_id AS o FROM tutoring_cases")).rows[0].o, "o2");
  await client.execute("UPDATE tutoring_cases SET response = 'Buen ejemplo.', status = 'respondido', tutor_id = 'tut'");
  assert.deepEqual((await pedir("est", ruta)).json.entrega, { texto: envio.texto, enviada: true, correccion: "Buen ejemplo." });
  assert.deepEqual((await pedir("est", EXP, { ...envio, texto: `${envio.texto} Por ejemplo, 3 veces 4.` })).json, { version: 2 });
  assert.equal((await pedir("est", ruta)).json.entrega.correccion, null, "la versión nueva espera su propia corrección");
  assert.equal((await pedir("nuevo", ruta)).json.entrega, null, "cada quien ve lo suyo");
  assert.equal((await pedir("est", EXP, { ...envio, levelSubjectId: "8b-cie" })).status, 409, "sin objetivos no se ofrece un envío que nadie recibiría");

  await new Promise<void>((r) => server.close(() => r()));
  console.log("aprendizaje: ok");
}
main().then(() => { fs.rmSync(dir, { recursive: true, force: true }); process.exit(0); }, (e) => { console.error(e); process.exit(1); });
