// Carga de preguntas, tablero de contenido, nota estimada y avisos automáticos.
// Ejecutar: npx tsx script/contenido.check.ts
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { RepositorioAsignatura } from "../shared/repositorioEjercicios";

if (process.env.NODE_ENV === "production") {
  throw new Error("multicurso-repositorio.check no debe correr en producción");
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vortice-multicurso-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "multicurso.db")}`;

const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const S = await import("../shared/schema");
const { db, client } = await import("../server/db");
const { aplicarMigracionesUnificadas } = await import("../server/migrarTodo");
const { sembrarLecciones8bSql } = await import("../server/catalogo8bBasica");
const { cargarPreguntas, estadoContenido } = await import("../server/contenido");
const { iniciarSimuladorExamen, corregirSimuladorExamen, listarEnsayosDisponibles } = await import("../server/simuladorExamen");
const { cargarAutonomia } = await import("../server/aulaAutonomia");
const { iniciarAvisos } = await import("../server/notificaciones");
const { notaEstimada } = await import("../shared/simuladorExamen");

async function main() {
  // Nota: 60 % es 4,0; extremos 1,0 y 7,0; trunca.
  assert.deepEqual([notaEstimada(0, 10), notaEstimada(6, 10), notaEstimada(10, 10), notaEstimada(59, 100), notaEstimada(0, 0)], [1, 4, 7, 3.9, 1]);

  const stmts = await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(S));
  for (const q of stmts) if (q.trim()) await client.execute(q);
  await aplicarMigracionesUnificadas(client);
  await db.insert(S.levels).values({ id: "8b", name: "8° Básico", programType: "menores", sortOrder: 8 });
  await db.insert(S.subjects).values([{ id: "mat", name: "Matemática", slug: "matematica" }, { id: "cie", name: "Ciencias Naturales", slug: "ciencias-naturales" }]);
  await db.insert(S.levelSubjects).values([{ id: "ls-mat", levelId: "8b", subjectId: "mat" }, { id: "ls-cie", levelId: "8b", subjectId: "cie" }]);
  await db.insert(S.users).values([{ id: "adm", email: "adm@test.cl" }, { id: "est", email: "est@test.cl", name: "Est" }]);
  await db.insert(S.userProfiles).values([{ userId: "adm", role: "admin" }, { userId: "est", role: "student", levelId: "8b" }]);
  await db.insert(S.enrollments).values({ userId: "est", levelSubjectId: "ls-mat", isActive: true });
  await sembrarLecciones8bSql(client);

  const oas = (await client.execute("SELECT oa_id FROM universal_lessons WHERE level_subject_id = 'ls-mat' ORDER BY sort_order")).rows.map((r) => String(r.oa_id));
  const pregunta = (oaId: string, n: number, extra = {}) => ({
    id: `p-${oaId}-${n}`, oaId, familia: "base", variante: n, enunciado: `Pregunta ${n} de ${oaId}`,
    alternativas: [{ id: "A", texto: "uno" }, { id: "B", texto: "dos" }, { id: "C", texto: "tres" }],
    respuestaCorrecta: "B", explicacion: "Porque dos.", fuenteMineduc: "Texto de prueba, p. 1", ...extra,
  });
  const diez = Array.from({ length: 10 }, (_, i) => pregunta(oas[0], i + 1));
  const archivo = (preguntas: unknown[], extra = {}) => JSON.stringify({ curso: "8b", asignatura: "matematica", preguntas, ...extra });
  const total = async () => Number((await client.execute("SELECT COUNT(*) AS n FROM question_versions")).rows[0].n);

  // Los archivos con problemas se rechazan completos.
  const malo = async (texto: string, patron: RegExp) => {
    const r = await cargarPreguntas(client, texto, true, "adm");
    assert.ok(!r.ok && patron.test(r.errores.join(" ")), JSON.stringify(r));
  };
  await malo("{", /JSON/);
  await malo(archivo([pregunta("no-existe", 1)]), /no existe la lección/);
  await malo(archivo([diez[0], diez[0]]), /repetido/);
  await malo(archivo([diez[0], pregunta(oas[0], 1, { id: "otra-id" })]), /variante/);
  await malo(archivo([pregunta(oas[0], 1, { respuestaCorrecta: "D" })]), /respuestaCorrecta/);
  await malo(archivo(diez, { curso: "9b" }), /Carga primero las lecciones/);

  // Revisar no escribe; publicar sí; repetir no duplica.
  const buenas = archivo([...diez, pregunta(oas[1], 1)]);
  const revision = await cargarPreguntas(client, buenas, false, "adm");
  assert.ok(revision.ok && !revision.publicado && revision.nuevas === 11 && revision.temas === 2);
  assert.equal(await total(), 0);
  assert.ok((await cargarPreguntas(client, buenas, true, "adm")).ok);
  assert.equal(await total(), 11);
  const otra = await cargarPreguntas(client, buenas, true, "adm");
  assert.ok(otra.ok && otra.nuevas === 0 && otra.repetidas === 11);
  assert.equal(await total(), 11);
  // Una segunda tanda suma a un tema que antes no tenía, aun en otro formato.
  const numerica = pregunta(oas[2], 1, { tipo: "numerica", alternativas: undefined, respuestaCorrecta: "12" });
  assert.ok((await cargarPreguntas(client, archivo([numerica]), true, "adm")).ok);

  const estado = await estadoContenido(client);
  const mat = estado.find((e) => e.asignatura === "matematica")!;
  assert.deepEqual([mat.preguntas, mat.conDiez, mat.lecciones], [12, 1, oas.length]);
  assert.equal(estado.find((e) => e.asignatura === "ciencias-naturales")!.preguntas, 0);
  // El detalle por lección cuadra con los totales de la asignatura.
  for (const e of estado) assert.deepEqual([e.detalle.length, e.detalle.filter((l) => l.video).length, e.detalle.filter((l) => l.podcast).length, e.detalle.filter((l) => l.infografia).length, e.detalle.filter((l) => l.preguntas).length], [e.lecciones, e.video, e.podcast, e.infografia, e.conDiez]);

  // Lo cargado llega al estudiante: autonomía con diez, ensayo con nota y enlace a la lección.
  assert.ok((await cargarAutonomia(client, { userId: "est", oaId: oas[0], perfil: "regular" })).ok);
  const [ensayo] = await listarEnsayosDisponibles(db, client, "est");
  assert.equal(ensayo.totalPreguntasDisponibles, 12);
  const sesion = await iniciarSimuladorExamen(db, client, "est", ensayo.dominioId, 12);
  assert.ok(sesion.ok && sesion.value.preguntas.length === 12);
  assert.ok(!JSON.stringify(sesion.value).includes("Porque dos"));
  const nota = await corregirSimuladorExamen(db, client, "est", { dominioId: ensayo.dominioId, preguntaIds: sesion.value.preguntas.map((p) => p.preguntaId), respuestas: {} });
  assert.ok(nota.ok && nota.value.nota === 1);
  assert.ok(nota.value.rutaRescate.some((r) => r.aulaHref === `/vortice/aula/${oas[0]}`));

  // Avisos: nada antes de marzo de 2027; después despacha y no repite.
  const enviados: string[] = [];
  let ahora = new Date("2027-01-15T15:00:00Z");
  const revisar = iniciarAvisos(db, async (c) => { enviados.push(c.asunto); }, () => ahora, 1e8);
  assert.equal(await revisar(), null);
  assert.equal(enviados.length, 0);
  ahora = new Date("2027-04-07T15:00:00Z");
  assert.ok(await revisar());
  assert.ok(enviados.includes("Te esperamos en Barkley"), JSON.stringify(enviados));
  const antes = enviados.length;
  await revisar();
  assert.equal(enviados.length, antes);
  console.log("contenido: ok");
}
main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
