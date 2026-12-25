// Candado de módulos y prueba final, por HTTP y como estudiante: qué se abre, cuántos intentos hay,
// qué umbral rige y si la aprobación sigue a su contenido cuando cambia el orden de los módulos.
// Ejecutar: npx tsx script/candado-modulos.check.ts
import assert from "node:assert/strict";
import fs from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";

if (process.env.NODE_ENV === "production") throw new Error("candado-modulos.check no debe correr en producción");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vortice-candado-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "c.db")}`;

const express = (await import("express")).default;
const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const S = await import("../shared/schema");
const { agruparPorModulo, preguntasPruebaModulo } = await import("../shared/pruebaModulo");
const { db, client } = await import("../server/db");
const { aplicarMigracionesUnificadas } = await import("../server/migrarTodo");
const { buscarClaveServidor } = await import("../server/clavesServidor");
const { obtenerLeccionesAulaDesdeDb } = await import("../server/aulaUniversalDb");
const { calcularEstadoModulos, evaluarYGuardarPruebaModulo, obtenerEstadoModulos } = await import("../server/modulosDesbloqueo");
const { sembrarLecciones8bSql } = await import("../server/catalogo8bBasica");
const { cargarPreguntas } = await import("../server/contenido");
const { registerRoutes } = await import("../server/routes");

const LS = "8b-mat";
const DIA = 86_400_000;

function puro() {
  const paso = (oaIds: string[], aprobado = true) => ({ oaIds, aprobado, pct: aprobado ? 80 : 40, dia: "x" });
  const abiertos = (mods: string[][], intentos: ReturnType<typeof paso>[]) => calcularEstadoModulos(mods, intentos, "hoy").map((m) => m.abierto);
  assert.deepEqual(abiertos([["a"], ["b"], ["c"]], []), [true, false, false]);
  assert.deepEqual(abiertos([["a"], ["b"], ["c"]], [paso(["a"], false)]), [true, false, false]);
  assert.deepEqual(abiertos([["a"], ["b"], ["c"]], [paso(["a"])]), [true, true, false]);
  // Módulo nuevo al principio: «a» sigue aprobado y «b» sigue abierto; por posición se habrían corrido.
  assert.deepEqual(abiertos([["n"], ["a"], ["b"], ["c"]], [paso(["a"])]), [true, true, true, false]);
  // El módulo aprobado crece y cede una lección al siguiente: el siguiente no queda aprobado por eso.
  const m = calcularEstadoModulos([["a1", "a2", "a4", "a5"], ["a3", "b"]], [paso(["a1", "a2", "a3"])], "hoy");
  assert.deepEqual(m.map((x) => x.aprobado), [true, false]);
}

async function main() {
  puro();
  for (const q of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(S))) if (q.trim()) await client.execute(q);
  await aplicarMigracionesUnificadas(client);
  await db.insert(S.levels).values({ id: "8b", name: "8° Básico", programType: "menores", sortOrder: 1 });
  await db.insert(S.subjects).values({ id: "mat", name: "Matemática", slug: "matematica" });
  await db.insert(S.levelSubjects).values({ id: LS, levelId: "8b", subjectId: "mat" });
  const usuarios = ["adm", "est", "neuro", "antiguo", "doble", "ajeno"];
  await db.insert(S.users).values(usuarios.map((id) => ({ id, email: `${id}@test.cl` })));
  await db.insert(S.userProfiles).values(usuarios.map((userId) => ({
    userId, role: userId === "adm" ? "admin" as const : "student" as const, evaluationProfile: userId === "neuro" ? "neurodivergente" as const : "regular" as const,
  })));
  await db.insert(S.enrollments).values(["est", "neuro", "antiguo", "doble"].map((userId) => ({ userId, levelSubjectId: LS, isActive: true })));
  await sembrarLecciones8bSql(client);

  const lecciones = await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId: LS });
  const grupos = agruparPorModulo(lecciones);
  assert.ok(grupos.length >= 3, "la prueba necesita tres módulos");

  // Aprobación guardada con el formato anterior, por posición.
  await client.execute(`CREATE TABLE module_exam_unlocks (user_id TEXT NOT NULL, level_subject_id TEXT NOT NULL, module_index INTEGER NOT NULL,
    best_pct INTEGER NOT NULL DEFAULT 0, passed INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL, PRIMARY KEY (user_id, level_subject_id, module_index))`);
  await client.execute({ sql: "INSERT INTO module_exam_unlocks VALUES ('antiguo', ?, 0, 85, 1, '2026-12-01T00:00:00.000Z')", args: [LS] });

  const app = express();
  app.use(express.json());
  app.use((req: any, _res, next) => { const id = req.header("x-test-user"); if (id) req.user = { id }; next(); });
  const server = createServer(app);
  await registerRoutes(server, app);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/vortice/aula`;
  const pedir = async (u: string | null, ruta: string, body?: unknown, method = body ? "POST" : "GET") => {
    const res = await fetch(url + ruta, { method, headers: { "Content-Type": "application/json", ...(u ? { "x-test-user": u } : {}) }, body: body ? JSON.stringify(body) : undefined });
    return { status: res.status, json: await res.json().catch(() => null) as any };
  };
  const estado = async (u: string, n: number) => (await pedir(u, "/modulos-estado")).json.modulos[`${LS}::m${n}`];

  const preguntas = (i: number) => preguntasPruebaModulo(grupos[i][1]);
  const clave = (id: string) => buscarClaveServidor(id)!.correcta;
  /** Respuestas con los primeros `malas` errores. */
  const respuestas = (i: number, malas = 0) => Object.fromEntries(preguntas(i).map((p, k) =>
    [p.id, k < malas ? p.alternativas.find((a) => a.id !== clave(p.id))!.id : clave(p.id)]));
  const rendir = (u: string | null, i: number, r: Record<string, string>) => pedir(u, "/modulos/evaluar", { levelSubjectId: LS, moduleIndex: i, respuestas: r });

  // 1. Módulo cerrado: ni leer, ni responder, ni rendir. El módulo 1 funciona.
  const l1 = grupos[0][1][0], l2 = grupos[1][1][0];
  const intentos: [string, unknown?, string?][] = [
    [""], ["/progreso", { pasoActual: "aprende", tramoActual: 0, puertaPreferida: "explorar", pasoEjemploVisto: 0 }, "PUT"],
    ["/practica", { preguntaId: l2.ejerciciosPractica[0].id, opcionId: "a", usoPista: false, clientSubmissionId: "s1" }],
    ["/comprobar", { respuestas: {} }], ["/autonomia"],
  ];
  for (const [ruta, body, metodo] of intentos) assert.equal((await pedir("est", `/lecciones/${l2.oaId}${ruta}`, body, metodo)).status, 403, ruta || "leer");
  assert.equal((await pedir("est", `/lecciones/${l2.oaId.toUpperCase()}`)).status, 403, "el candado no depende de mayúsculas");
  assert.equal((await pedir("est", `/lecciones/${l1.oaId}`)).status, 200);
  assert.equal((await pedir("adm", `/lecciones/${l2.oaId}`)).status, 200, "administración revisa todo");
  assert.equal((await rendir("est", 1, respuestas(1))).status, 403);
  assert.equal((await rendir("ajeno", 0, respuestas(0))).status, 403);
  assert.equal((await rendir(null, 0, respuestas(0))).status, 401);

  // La práctica de una lección abierta no corrige otras preguntas: ni las de la prueba final ni las de módulos cerrados.
  const practicar = (oa: string, preguntaId: string) => pedir("est", `/lecciones/${oa}/practica`, { preguntaId, opcionId: "a", usoPista: false });
  for (const p of [...preguntas(0), ...preguntas(1), l2.ejerciciosPractica[0]]) {
    const r = await practicar(l1.oaId, p.id);
    assert.deepEqual([r.status, "correcta" in r.json], [404, false], p.id);
  }
  assert.equal((await practicar(l1.oaId, l1.ejerciciosPractica[0].id)).status, 200);

  // 2. El catálogo lista los módulos cerrados, pero sin su contenido ni sus preguntas.
  const catalogo = async (u: string) => (await pedir(u, `/catalogo?levelSubjectId=${LS}`)).json.lecciones as typeof lecciones;
  const cerrada = (await catalogo("est")).find((l) => l.oaId === l2.oaId)!;
  assert.equal(cerrada.titulo, l2.titulo);
  assert.ok(!JSON.stringify(cerrada).includes(l2.ejerciciosComprobacion[0].enunciado) && !JSON.stringify(cerrada).includes(l2.preguntaDiagnostico.enunciado));
  assert.equal(cerrada.microTramos.length + cerrada.ejemploResuelto.pasos.length, 0);
  assert.deepEqual((await catalogo("est")).find((l) => l.oaId === l1.oaId), JSON.parse(JSON.stringify(l1)), "lo abierto llega completo");
  assert.ok(JSON.stringify(await catalogo("adm")).includes(JSON.stringify(l2.ejerciciosComprobacion[0].enunciado)));

  // 3. Un envío incompleto no gasta el intento. Reprobar sí, y no revela qué pregunta falló.
  const parcial = respuestas(0); delete parcial[preguntas(0)[0].id];
  assert.equal((await rendir("est", 0, parcial)).status, 400);
  assert.equal((await estado("est", 1)).rendidaHoy, false);
  const total = preguntas(0).length;
  const mala = await rendir("est", 0, respuestas(0, total));
  assert.deepEqual([mala.status, mala.json.pct, mala.json.aprobado, mala.json.umbral], [200, 0, false, 70]);
  assert.deepEqual(Object.keys(mala.json).sort(), ["aprobado", "ok", "pct", "temasPorRepasar", "umbral"]);
  assert.deepEqual(mala.json.temasPorRepasar, grupos[0][1].map((l) => l.titulo));
  assert.equal((await rendir("est", 0, respuestas(0))).status, 429);
  assert.equal((await estado("est", 1)).rendidaHoy, true);
  assert.equal((await estado("est", 2)).abierto, false);

  // 4. Al día siguiente se puede volver a rendir, aprobar abre solo el módulo siguiente y el historial queda.
  const manana = new Date(Date.now() + DIA);
  const evaluar = (userId: string, i: number, r: Record<string, string>, ahora: Date) => evaluarYGuardarPruebaModulo(db, client, { userId, levelSubjectId: LS, moduleIndex: i, respuestas: r, ahora });
  assert.ok((await evaluar("est", 0, respuestas(0), manana)).ok);
  assert.deepEqual([(await estado("est", 1)).aprobado, (await estado("est", 1)).pct, (await estado("est", 2)).abierto, (await estado("est", 3)).abierto], [true, 100, true, false]);
  assert.equal((await pedir("est", `/lecciones/${l2.oaId}`)).status, 200);
  const guardados = await client.execute("SELECT pct, answers_json FROM module_exam_attempts WHERE user_id = 'est' ORDER BY created_at");
  assert.deepEqual(guardados.rows.map((r) => Number(r.pct)), [0, 100]);
  assert.deepEqual(JSON.parse(String(guardados.rows[1].answers_json)), respuestas(0));

  // 5. Dos envíos a la vez: solo uno cuenta y solo ese recibe resultado.
  const dobles = await Promise.all([rendir("doble", 0, respuestas(0)), rendir("doble", 0, respuestas(0, 1))]);
  assert.deepEqual(dobles.map((d) => d.status).sort(), [200, 429]);

  // 6. Con 50 % aprueba el perfil neurodivergente y reprueba el regular.
  const mitad = respuestas(0, Math.floor(total / 2));
  const neuro = await rendir("neuro", 0, mitad);
  assert.ok(neuro.json.pct >= 50 && neuro.json.pct < 70, `pct ${neuro.json.pct}`);
  assert.deepEqual([neuro.json.aprobado, neuro.json.umbral], [true, 50]);
  assert.equal((await obtenerEstadoModulos(db, client, "neuro", new Date())).umbral, 50);
  const regular = await evaluar("doble", 0, mitad, new Date(Date.now() + 3 * DIA));
  assert.ok(regular.ok && !regular.aprobado);

  // 7. Administración rinde sin límite diario.
  for (let i = 0; i < 2; i++) assert.equal((await rendir("adm", 0, respuestas(0))).status, 200);

  // 8. La aprobación anterior se conserva y ninguna se corre al insertar un módulo al principio.
  assert.deepEqual([(await estado("antiguo", 1)).aprobado, (await estado("antiguo", 1)).pct, (await estado("antiguo", 2)).abierto], [true, 85, true]);
  const nueva = { ...l1, oaId: "mat-8b-nueva", modulo: "Módulo 0: Repaso" };
  await client.execute({
    sql: "INSERT INTO universal_lessons (id, oa_id, level_subject_id, version, sort_order, payload_json, updated_at) VALUES ('ul-nueva', ?, ?, 1, 0, ?, 0)",
    args: [nueva.oaId, LS, JSON.stringify(nueva)],
  });
  for (const u of ["est", "antiguo"]) {
    const m = await Promise.all([1, 2, 3, 4].map((n) => estado(u, n)));
    assert.deepEqual(m.map((x) => x.aprobado), [false, true, false, false], u);
    assert.deepEqual(m.map((x) => x.abierto), [true, true, true, false], u);
  }

  // 9. La prueba se pide al servidor: sin clave, solo con el módulo abierto.
  const pedirPrueba = (u: string | null, i: number | string) => pedir(u, `/modulos/prueba?levelSubjectId=${LS}&moduleIndex=${i}`);
  assert.deepEqual([(await pedirPrueba(null, 0)).status, (await pedirPrueba("ajeno", 0)).status, (await pedirPrueba("neuro", 3)).status, (await pedirPrueba("adm", 12)).status, (await pedirPrueba("est", "x")).status], [401, 403, 403, 404, 400]);
  const propias = (await pedirPrueba("est", 1)).json.preguntas as { id: string; oaId: string }[];
  assert.deepEqual(propias, JSON.parse(JSON.stringify(preguntas(0))), "sin reservadas, quedan las de la lección");

  // 10. Con preguntas reservadas, la prueba usa esas y no las de la lección. Los demás contenidos no cambian.
  const reservada = (n: number) => ({ id: `res-${n}`, oaId: l1.oaId, familia: `reservada-${n}`, fuenteMineduc: "Texto del Estudiante, p. 1", enunciado: `Pregunta reservada ${n}`, banco: "evaluacion",
    alternativas: ["a", "b", "c", "d"].map((id) => ({ id, texto: `Opción ${id}${n}` })), respuestaCorrecta: "c", explicacion: "Porque la opción c es la correcta." });
  const carga = await cargarPreguntas(client, JSON.stringify({ curso: "8b", asignatura: "matematica", preguntas: [1, 2, 3].map(reservada) }), true, "adm");
  assert.ok(carga.ok, JSON.stringify(carga));
  const r1 = await pedirPrueba("est", 1);
  const nuevas = r1.json.preguntas as { id: string; oaId: string }[];
  assert.deepEqual(nuevas.filter((p) => p.oaId === l1.oaId).map((p) => p.id), ["res-1", "res-2", "res-3"]);
  assert.deepEqual(nuevas.filter((p) => p.oaId !== l1.oaId), propias.filter((p) => p.oaId !== l1.oaId));
  assert.ok(!/correct|explicaci|Porque la opción/i.test(JSON.stringify(nuevas.filter((p) => p.oaId === l1.oaId))), "sin clave ni explicación");
  assert.equal((await practicar(l1.oaId, "res-1")).status, 404, "la práctica no corrige las reservadas");
  const todas = Object.fromEntries(nuevas.map((p) => [p.id, p.id.startsWith("res-") ? "c" : clave(p.id)]));
  const pasado = new Date(Date.now() + 9 * DIA);
  assert.deepEqual(await evaluar("doble", 1, respuestas(0), pasado), { ok: false, status: 400, reason: "Faltan respuestas. Recarga la página y responde todas las preguntas." });
  const una = await evaluar("doble", 1, { ...todas, "res-1": "a" }, pasado);
  assert.ok(una.ok && una.pct === Math.floor(((nuevas.length - 1) / nuevas.length) * 100), JSON.stringify(una));
  assert.deepEqual(una.ok && una.temasPorRepasar, [l1.titulo]);

  // 11. Una pregunta anulada sale de la prueba aunque su estado siga en «aprobada».
  await client.execute("INSERT INTO question_voids (id, question_version_id, reason, requested_by, approved_by, at) VALUES ('v-res', 'res-1', 'clave errada', 'adm', 'est', 1)");
  const sinAnulada = (await pedirPrueba("est", 1)).json.preguntas as { id: string; oaId: string }[];
  assert.deepEqual(sinAnulada.filter((p) => p.oaId === l1.oaId).map((p) => p.id), ["res-2", "res-3"]);

  server.close();
  console.log(`candado-modulos: ok (${grupos.length} módulos, ${total} preguntas en el primero)`);
}

main().then(() => { fs.rmSync(dir, { recursive: true, force: true }); process.exit(0); }, (e) => { console.error(e); process.exit(1); });
