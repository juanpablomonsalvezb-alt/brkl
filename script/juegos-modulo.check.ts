// Juegos de repaso para todos los cursos: se arman con palabras, se cargan por archivo y guardan lo que falla cada estudiante.
// Ejecutar: npx tsx script/juegos-modulo.check.ts
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { generarActividades, juegosDisponibles, type Palabra } from "../client/src/data/actividades-modulo/generar";
import { normalizarRespuesta } from "../client/src/data/actividades-modulo/tipos";
import { juegoTerminadoSchema } from "../shared/juegos";

if (process.env.NODE_ENV === "production") throw new Error("juegos-modulo.check no debe correr en producción");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vortice-juegos-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "juegos.db")}`;

// --- Generador ---
const p = (termino: string, definicion = `Definición de prueba de ${termino}`, ejemplo?: string): Palabra => ({ termino, definicion, ejemplo });
const modulos = [
  { nombre: "Módulo 1 · Seres vivos", oaIds: ["a"], palabras: [p("Célula", "La célula es la unidad básica.", "Una neurona."), p("Tejido"), p("Órgano"), p("Sistema"), p("Año luz"), p("Montaña"), p("Ñandú")] },
  { nombre: "Módulo 2 · Energía", oaIds: ["b"], palabras: [p("Calor"), p("célula")] },
  { nombre: "Módulo 3", oaIds: ["c"], palabras: [] },
];
const m1 = generarActividades(modulos, 0, "8b", "Ciencias")!;
assert.equal(m1.tituloModulo, "Seres vivos");
assert.equal(m1.rosco.find((r) => r.respuesta === "Célula")!.pista, "La _____ es la unidad básica.", "la pista no revela la respuesta");
assert.equal(new Set(m1.rosco.map((r) => r.letra)).size, m1.rosco.length, "una palabra por letra");
assert.ok(!m1.rosco.some((r) => /ñ/i.test(r.respuesta) && r.tipo === "contiene") && !m1.rosco.some((r) => r.respuesta === "Ñandú"));
assert.ok(!m1.sopa.pistas.some((s) => /ñ|\s/i.test(s.palabra)), "la sopa no escribe palabras con ñ ni con espacios");
assert.ok(!juegosDisponibles(m1).includes("clasificador"), "sin ejemplos suficientes no se ofrece el clasificador");
const m2 = generarActividades(modulos, 1, "8b", "Ciencias")!;
assert.equal(m2.parejas.length, 6, "un módulo con pocas palabras repasa las anteriores");
assert.equal(m2.parejas.filter((x) => x.id === "celula").length, 1, "sin repetir términos");
assert.equal(generarActividades([modulos[1]], 0, "8b", "Ciencias"), null, "con dos palabras no hay juegos");
assert.equal(generarActividades(modulos, 0, "8b", "Ciencias", ["Montaña"])!.parejas[0].concepto, "Montaña", "lo que falló va primero");

const z = generarActividades([{ nombre: "M", oaIds: ["z"], palabras: [p("Número atómico (Z)", "El número atómico cuenta protones."), p("Uno"), p("Dos"), p("Tres")] }], 0, "", "")!.rosco.find((r) => r.respuesta.includes("(Z)"))!;
assert.deepEqual([z.alternativas, z.pista], [["Número atómico"], "El _____ cuenta protones."]);

const masa = generarActividades([{ nombre: "M", oaIds: ["m"], palabras: [p("Masa (física)"), p("Masa (cocina)"), p("Peso"), p("Fuerza")] }], 0, "", "")!;
assert.deepEqual(masa.sopa.pistas.map((x) => x.palabra), ["Masa", "Peso", "Fuerza"], "una palabra repetida dejaría la sopa sin terminar");

// --- Datos ---
const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const S = await import("../shared/schema");
const { db, client } = await import("../server/db");
const { aplicarMigracionesUnificadas } = await import("../server/migrarTodo");
const { sembrarLecciones8bSql } = await import("../server/catalogo8bBasica");
const { cargarPreguntas, estadoContenido } = await import("../server/contenido");
const { guardarJuego, leerJuegos } = await import("../server/juegosModulo");
const { obtenerLeccionesAulaDesdeDb } = await import("../server/aulaUniversalDb");

for (const q of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(S))) if (q.trim()) await client.execute(q);
await aplicarMigracionesUnificadas(client);
await db.insert(S.levels).values({ id: "8b", name: "8° Básico", programType: "menores", sortOrder: 8 });
await db.insert(S.subjects).values([{ id: "mat", name: "Matemática", slug: "matematica" }, { id: "cie", name: "Ciencias Naturales", slug: "ciencias-naturales" }]);
await db.insert(S.levelSubjects).values([{ id: "ls-mat", levelId: "8b", subjectId: "mat" }, { id: "ls-cie", levelId: "8b", subjectId: "cie" }]);
await db.insert(S.users).values([{ id: "adm", email: "adm@test.cl" }, { id: "e1", email: "e1@test.cl" }, { id: "e2", email: "e2@test.cl" }]);
await db.insert(S.userProfiles).values([{ userId: "adm", role: "admin" }]);
await sembrarLecciones8bSql(client);

const oa = String((await client.execute("SELECT oa_id FROM universal_lessons WHERE level_subject_id = 'ls-cie' ORDER BY sort_order LIMIT 1")).rows[0].oa_id);
const archivo = (palabras: unknown[], asignatura = "ciencias-naturales") => JSON.stringify({ curso: "8b", asignatura, palabras });
const entrada = (lista: unknown[], leccion = oa) => ({ leccion, fuenteMineduc: "Texto de prueba, p. 1", lista });
const dos = [{ termino: "Célula", definicion: "Unidad de los seres vivos." }, { termino: "Tejido", definicion: "Conjunto de células." }];

const antes = (await estadoContenido(client)).find((a) => a.asignatura === "ciencias-naturales")!.palabras;
assert.ok(antes > 0, "cuenta el vocabulario de las lecciones");
for (const [malo, motivo] of [
  [archivo([entrada(dos, "no-existe")]), /no existe la lección/],
  [archivo([entrada(dos), entrada(dos)]), /una sola vez/],
  [archivo([entrada([dos[0], { ...dos[0], termino: "célula" }])]), /repite un término/],
  [archivo([entrada(dos)], "matematica"), /Matemática no usa/],
  [archivo([entrada([{ termino: "X", definicion: "" }])]), /termino|definicion/],
] as const) {
  const r = await cargarPreguntas(client, malo, true, "adm");
  assert.ok(!r.ok && motivo.test(r.errores.join(" ")), `${motivo}: ${JSON.stringify(r)}`);
}
const revision = await cargarPreguntas(client, archivo([entrada(dos)]), false, "adm");
assert.ok(revision.ok && !revision.publicado && revision.palabras === 1);
assert.deepEqual((await leerJuegos(client, "e1", "ls-cie")).palabras, {}, "revisar no escribe");
assert.ok((await cargarPreguntas(client, archivo([entrada(dos)]), true, "adm")).ok);
assert.deepEqual((await leerJuegos(client, "e1", "ls-cie")).palabras, { [oa]: dos });
assert.deepEqual((await leerJuegos(client, "e1", "ls-mat")).palabras, {}, "solo las de su asignatura");
assert.equal((await estadoContenido(client)).find((a) => a.asignatura === "ciencias-naturales")!.palabras, antes + 2);
assert.ok((await cargarPreguntas(client, archivo([entrada([dos[1]])]), true, "adm")).ok);
assert.deepEqual((await leerJuegos(client, "e1", "ls-cie")).palabras[oa], [dos[1]], "volver a cargar reemplaza");
assert.ok((await cargarPreguntas(client, archivo([entrada([])]), true, "adm")).ok);
assert.deepEqual((await leerJuegos(client, "e1", "ls-cie")).palabras, {}, "una lista vacía las quita");

const partida = { levelSubjectId: "ls-cie", moduleIndex: 0, juego: "rosco" as const, falladas: ["Célula", "Célula"] };
await guardarJuego(client, "e1", partida);
assert.deepEqual((await leerJuegos(client, "e1", "ls-cie")).terminados, [{ moduleIndex: 0, juego: "rosco", falladas: ["Célula"] }]);
assert.deepEqual((await leerJuegos(client, "e2", "ls-cie")).terminados, [], "cada estudiante ve solo lo suyo");
await guardarJuego(client, "e1", { ...partida, falladas: [] });
assert.deepEqual((await leerJuegos(client, "e1", "ls-cie")).terminados[0].falladas, [], "al acertar deja de estar por repasar");
assert.ok(!juegoTerminadoSchema.safeParse({ ...partida, userId: "e2" }).success && !juegoTerminadoSchema.safeParse({ ...partida, juego: "otro" }).success);

if (process.env.VOLCAR) {
  const lecciones = await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId: "ls-cie" });
  fs.writeFileSync(process.env.VOLCAR, JSON.stringify(lecciones));
}
assert.equal(normalizarRespuesta("Célula"), "celula");
client.close();
fs.rmSync(dir, { recursive: true, force: true });
console.log("juegos-modulo.check OK");
