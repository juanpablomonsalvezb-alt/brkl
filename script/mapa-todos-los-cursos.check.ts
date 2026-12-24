// El mapa «Lo que sé» en todos los cursos: activación, respuestas del Aula, permisos, dependencias y versiones.
// Ejecutar: npx tsx script/mapa-todos-los-cursos.check.ts
import assert from "node:assert/strict";
import fs from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";

if (process.env.NODE_ENV === "production") throw new Error("mapa-todos-los-cursos.check no debe correr en producción");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vortice-mapa-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "mapa.db")}`;

const express = (await import("express")).default;
const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const S = await import("../shared/schema");
const { db, client } = await import("../server/db");
const { aplicarMigracionesUnificadas } = await import("../server/migrarTodo");
const { activarMapa, cargarPreguntas, estadoContenido } = await import("../server/contenido");
const { buscarClaveServidor } = await import("../server/clavesServidor");
const { obtenerLeccionesAulaDesdeDb } = await import("../server/aulaUniversalDb");
const { cargarMapaConocimiento } = await import("../server/mapaConocimiento");
const { registerRoutes } = await import("../server/routes");

const SIEMBRAS: Record<string, [string, string]> = {
  "1b": ["catalogo1bBasica", "sembrarLecciones1bSql"], "2b": ["catalogo2bBasica", "sembrarLecciones2bSql"],
  "3b": ["catalogo3bBasica", "sembrarLecciones3bSql"], "4b": ["catalogo4bBasica", "sembrarLecciones4bSql"],
  "5b": ["catalogo5bOtrasAsignaturas", "sembrarOtrasAsignaturas5bSql"], "6b": ["catalogo6bBasica", "sembrarLecciones6bSql"],
  "7b": ["catalogo7bBasica", "sembrarLecciones7bSql"], "8b": ["catalogo8bBasica", "sembrarLecciones8bSql"],
  "1m": ["catalogo1mMedia", "sembrarLecciones1mSql"], "2m": ["catalogo2mMedia", "sembrarLecciones2mSql"],
  "3m": ["catalogo3mMedia", "sembrarLecciones3mSql"], "4m": ["catalogo4mMedia", "sembrarLecciones4mSql"],
};

async function main() {
  for (const q of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(S))) if (q.trim()) await client.execute(q);
  await aplicarMigracionesUnificadas(client);
  const slugs = ["matematica", "lenguaje", "lenguaje-comunicacion", "lengua-literatura", "lengua-y-literatura", "lenguaje-y-comunicacion", "ciencias-naturales", "ciencias", "historia", "historia-geografia", "historia-geografia-ciencias-sociales", "ingles", "ciencias-ciudadania", "ciencias-para-la-ciudadania", "educacion-ciudadana", "filosofia"];
  await db.insert(S.levels).values(Object.keys(SIEMBRAS).map((id, i) => ({ id, name: `Curso ${id}`, programType: "menores", sortOrder: i })));
  await db.insert(S.subjects).values(slugs.map((s) => ({ id: s, name: s, slug: s })));
  await db.insert(S.levelSubjects).values(Object.keys(SIEMBRAS).flatMap((l) => slugs.map((s) => ({ id: `${l}-${s}`, levelId: l, subjectId: s }))));
  const usuarios = ["adm", "e8", "e1m", "ex", "tut"];
  await db.insert(S.users).values(usuarios.map((id) => ({ id, email: `${id}@test.cl` })));
  await db.insert(S.userProfiles).values(usuarios.map((userId) => ({ userId, role: userId === "adm" ? "admin" : userId === "tut" ? "tutor" : "student" })));
  await db.insert(S.enrollments).values([
    { userId: "e8", levelSubjectId: "8b-matematica", isActive: true },
    { userId: "e1m", levelSubjectId: "1m-matematica", isActive: true },
    { userId: "e1m", levelSubjectId: "8b-matematica", isActive: false }, // matrícula retirada: no da acceso
    { userId: "tut", levelSubjectId: "8b-matematica", isActive: true },
  ]);
  for (const [archivo, fn] of Object.values(SIEMBRAS)) await (await import(`../server/${archivo}`))[fn](client);
  const ingles = await import("../server/catalogoIngles1a4");
  await ingles.sembrarIngles1a4Sql(client);
  await (await import("../server/aulaUniversalDb")).sembrarLeccionesAulaUniversalSql(client); // piloto, sin su dominio

  // 1. Activar conecta cada lección de cada curso con sus cinco preguntas, y repetir no duplica.
  const antes = await estadoContenido(client);
  assert.ok(antes.length >= 40 && new Set(antes.map((e) => e.curso)).size === 12, `solo ${antes.length} asignaturas sembradas`);
  for (const e of antes) {
    const r = await activarMapa(client, e.curso, e.asignatura, "adm");
    assert.ok(r.ok, `${e.curso} ${e.asignatura}: ${JSON.stringify(r)}`);
    assert.equal(r.preguntas, r.lecciones * 5, `${e.curso} ${e.asignatura}: lecciones con preguntas sin clave`);
  }
  const contar = async (t: string) => Number((await client.execute(`SELECT COUNT(*) AS n FROM ${t}`)).rows[0].n);
  const total = await contar("question_versions");
  for (const e of await estadoContenido(client)) {
    assert.equal(e.enMapa, e.lecciones, `${e.curso} ${e.asignatura}`);
    assert.equal(e.preguntas, 0, "las preguntas de la lección no cuentan como banco cargado");
  }
  await activarMapa(client, "8b", "matematica", "adm");
  assert.equal(await contar("question_versions"), total);
  assert.equal(await contar("knowledge_domain_versions"), antes.length);
  assert.equal(Number((await client.execute("SELECT COUNT(*) AS n FROM question_versions WHERE id LIKE '%-d1'")).rows[0].n), 0, "el diagnóstico se reserva para la prueba final");

  // 2. Por HTTP: el estudiante responde en el Aula y su mapa cambia.
  const app = express();
  app.use(express.json());
  app.use((req: any, _res, next) => { const id = req.header("x-test-user"); if (id) req.user = { id }; next(); });
  const server = createServer(app);
  await registerRoutes(server, app);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;
  const pedir = async (u: string | null, ruta: string, body?: unknown) => {
    const res = await fetch(base + ruta, { method: body ? "POST" : "GET", headers: { "Content-Type": "application/json", ...(u ? { "x-test-user": u } : {}) }, body: body ? JSON.stringify(body) : undefined });
    return { status: res.status, json: await res.json().catch(() => null) as any };
  };
  const lecciones = await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId: "8b-matematica" });
  const [l1, l2] = lecciones;
  const MAPA = "/vortice/conocimiento/mapa";
  const inicial = (await pedir("e8", MAPA)).json;
  assert.equal(inicial.dominioId, "d-8b-matematica");
  assert.deepEqual(inicial.nodos.map((n: any) => n.oaId), lecciones.map((l) => l.oaId), "el mapa sigue el orden del Aula");
  assert.equal(inicial.recomendacion.oaId, l1.oaId);
  assert.match(inicial.recomendacion.motivo, /lo que sigue en tu curso/);
  assert.ok(!JSON.stringify(inicial).includes("correct"), "el mapa no lleva claves");

  const p1 = l1.ejerciciosPractica[0];
  const r1 = await pedir("e8", `/vortice/aula/lecciones/${l1.oaId}/practica`, { preguntaId: p1.id, opcionId: buscarClaveServidor(p1.id)!.correcta, usoPista: false, clientSubmissionId: "envio-1" });
  assert.deepEqual([r1.status, r1.json.correcta], [200, true]);
  const nodo = async (u: string, oa: string) => (await pedir(u, MAPA)).json.nodos.find((n: any) => n.oaId === oa);
  assert.equal((await nodo("e8", l1.oaId)).etiqueta, "Por confirmar otro día");
  // «Comprueba» también llega, incluidos los errores.
  const malas = Object.fromEntries(l2.ejerciciosComprobacion.map((e) => [e.id, e.alternativas.find((a) => a.id !== buscarClaveServidor(e.id)!.correcta)!.id]));
  assert.equal((await pedir("e8", `/vortice/aula/lecciones/${l2.oaId}/comprobar`, { respuestas: malas })).status, 200);
  assert.equal((await nodo("e8", l2.oaId)).etiqueta, "Lo reforzamos");
  assert.equal((await pedir("e8", MAPA)).json.recomendacion.oaId, l2.oaId);

  // 3. Permisos: cada uno ve lo suyo y nada más.
  assert.equal((await pedir(null, MAPA)).status, 401);
  for (const ruta of [MAPA, "/vortice/conocimiento/retencion", "/vortice/aula/catalogo", "/vortice/aula/retomar", "/vortice/aula/modulos-estado"]) {
    assert.equal((await pedir("e8", ruta)).status, 200, ruta);
    assert.equal((await pedir("e1m", ruta)).status, 200, ruta);
    for (const u of ["ex", "tut"]) assert.equal((await pedir(u, ruta)).status, 403, `${u} ${ruta}`);
  }
  assert.equal((await pedir("e1m", MAPA)).json.dominioId, "d-1m-matematica");
  for (const u of ["e1m", "ex", "tut"]) {
    assert.equal((await pedir(u, `${MAPA}?dominio=d-8b-matematica`)).status, 403, u);
    assert.equal((await pedir(u, `/vortice/aula/catalogo?levelSubjectId=8b-matematica`)).status, 403, u);
    assert.equal((await pedir(u, "/vortice/conocimiento/practica", { oaId: l1.oaId, preguntaId: p1.id, opcionId: "a", usoPista: false, clientSubmissionId: `x-${u}` })).status, 403, u);
  }
  assert.equal((await pedir("e1m", `${MAPA}?dominio=no-existe`)).status, 403);
  assert.ok((await pedir("e1m", "/vortice/aula/catalogo")).json.lecciones.every((l: any) => l.oaId.includes("1m")));
  const dominios = async (u: string) => (await pedir(u, "/vortice/conocimiento/dominios")).json.dominios.map((d: any) => d.dominioId);
  assert.deepEqual(await dominios("e1m"), ["d-1m-matematica"]);
  for (const u of [null, "e8", "tut"]) assert.ok([401, 403].includes((await pedir(u, "/admin/contenido/mapa", { curso: "8b", asignatura: "matematica" })).status));

  // 4. Dependencias: se revisan, se publican como otra versión y la evidencia se conserva. Sugieren, no bloquean.
  const archivo = (prerrequisitos: unknown) => JSON.stringify({ curso: "8b", asignatura: "matematica", prerrequisitos });
  const [a, b, d] = lecciones.map((l) => l.oaId);
  const malo = async (p: unknown, patron: RegExp) => { const r = await cargarPreguntas(client, archivo(p), true, "adm"); assert.ok(!r.ok && patron.test(r.errores.join(" ")), JSON.stringify(r)); };
  await malo([{ leccion: a, requiere: ["no-existe"], motivo: "base" }], /no existe la lección/);
  await malo([{ leccion: a, requiere: [a], motivo: "base" }], /sí misma/);
  await malo([{ leccion: a, requiere: [b], motivo: "base" }, { leccion: b, requiere: [a], motivo: "base" }], /círculo/);
  const bien = archivo([{ leccion: d, requiere: [a], motivo: "Usa lo aprendido antes" }]);
  const revision = await cargarPreguntas(client, bien, false, "adm");
  assert.ok(revision.ok && !revision.publicado && revision.dependencias === 1);
  assert.equal((await pedir("e8", MAPA)).json.aristas.length, 0);
  assert.ok((await cargarPreguntas(client, bien, true, "adm")).ok);
  const conBase = await nodo("e8", d);
  assert.equal(conBase.faltantes[0].oaId, a);
  assert.equal((await nodo("e8", a)).etiqueta, "Por confirmar otro día", "la evidencia sobrevive a la nueva versión");
  assert.equal((await pedir("e8", `/vortice/aula/lecciones/${d}`)).status, 200, "la lección sigue abierta");
  const repetida = await cargarPreguntas(client, bien, true, "adm");
  assert.ok(repetida.ok && repetida.dependencias === 0);
  assert.equal(await contar("knowledge_domain_versions"), antes.length + 1);
  // Tras publicar otra versión, la práctica sigue registrándose.
  const p2 = l1.ejerciciosPractica[1];
  await pedir("e8", `/vortice/aula/lecciones/${a}/practica`, { preguntaId: p2.id, opcionId: buscarClaveServidor(p2.id)!.correcta, usoPista: false, clientSubmissionId: "envio-2" });
  assert.equal(Number((await client.execute(`SELECT COUNT(*) AS n FROM practice_answers WHERE student_id = 'e8' AND question_version_id = '${p2.id}'`)).rows[0].n), 1);

  // Corregir una pregunta de la lección y reactivar: el mapa usa la versión nueva, sin duplicar al repetir.
  const fijar = async (f: (p: any) => void) => {
    const r = (await client.execute({ sql: "SELECT payload_json FROM universal_lessons WHERE oa_id = ?", args: [a] })).rows[0];
    const payload = JSON.parse(String(r.payload_json)); f(payload.ejerciciosPractica[0]);
    await client.execute({ sql: "UPDATE universal_lessons SET payload_json = ? WHERE oa_id = ?", args: [JSON.stringify(payload), a] });
  };
  await fijar((p) => { p.enunciado = "Enunciado corregido de la lección"; });
  for (let i = 0; i < 2; i++) assert.ok((await activarMapa(client, "8b", "matematica", "adm")).ok);
  const versiones = (await client.execute(`SELECT id, status FROM question_versions WHERE id = '${p1.id}' OR id LIKE '${p1.id}~%' ORDER BY version`)).rows;
  assert.deepEqual(versiones.map((v) => [v.id, v.status]), [[p1.id, "retirada"], [`${p1.id}~2`, "aprobada"]]);
  await pedir("e8", `/vortice/aula/lecciones/${a}/practica`, { preguntaId: p1.id, opcionId: buscarClaveServidor(p1.id)!.correcta, usoPista: false, clientSubmissionId: "envio-3" });
  assert.equal(Number((await client.execute(`SELECT COUNT(*) AS n FROM practice_answers WHERE student_id = 'e8' AND question_version_id = '${p1.id}~2'`)).rows[0].n), 1);

  // 5. Una lección agregada después entra al mapa al activarlo de nuevo, sin perder dependencias.
  const fila = (await client.execute({ sql: "SELECT payload_json FROM universal_lessons WHERE oa_id = ?", args: [a] })).rows[0];
  await client.execute({ sql: "INSERT INTO universal_lessons (id, oa_id, level_subject_id, version, sort_order, payload_json, updated_at) VALUES ('ul-nueva', 'mat-8b-oa99', '8b-matematica', 1, 99, ?, 0)", args: [String(fila.payload_json).replaceAll(a, "mat-8b-oa99")] });
  const extra = { id: "extra-1", oaId: "mat-8b-oa99", familia: "base", enunciado: "Pregunta nueva", alternativas: ["A", "B", "C"].map((id) => ({ id, texto: id })), respuestaCorrecta: "A", explicacion: "Porque sí.", fuenteMineduc: "Texto, p. 1" };
  assert.ok((await cargarPreguntas(client, JSON.stringify({ curso: "8b", asignatura: "matematica", preguntas: [extra] }), true, "adm")).ok);
  const final = await cargarMapaConocimiento(client, { estudianteId: "e8", dominioId: "d-8b-matematica" });
  assert.equal(final.nodos.length, lecciones.length + 1);
  assert.equal(final.aristas.length, 1);
  assert.equal(final.nodos.find((n) => n.oaId === l2.oaId)!.etiqueta, "Lo reforzamos");
  // Quitar una dependencia también es un cambio publicable.
  const quitar = await cargarPreguntas(client, archivo([{ leccion: d, requiere: [], motivo: "Ya no depende" }]), true, "adm");
  assert.ok(quitar.ok && quitar.dependencias === 1);
  assert.equal((await pedir("e8", MAPA)).json.aristas.length, 0);
  await new Promise<void>((r) => server.close(() => r()));
  console.log(`mapa-todos-los-cursos: ok (${antes.length} asignaturas, ${total} preguntas)`);
}
main().then(() => { fs.rmSync(dir, { recursive: true, force: true }); process.exit(0); }, (e) => { console.error(e); process.exit(1); });
