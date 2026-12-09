import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { sembrarIngles1a4Sql } from "../server/catalogoIngles1a4";
import { INGLES_1A4 } from "../server/leccionesIngles1a4";

async function main() {
  const c = createClient({ url: ":memory:" });
  await c.executeMultiple(`
    CREATE TABLE subjects (id TEXT PRIMARY KEY, slug TEXT);
    CREATE TABLE level_subjects (id TEXT PRIMARY KEY, level_id TEXT, subject_id TEXT, total_oas INTEGER, delivery_mode TEXT DEFAULT 'legacy');
    CREATE TABLE enrollments (id TEXT PRIMARY KEY, user_id TEXT, level_subject_id TEXT, is_active INTEGER, enrolled_at INTEGER);
    CREATE TABLE universal_lessons (id TEXT, oa_id TEXT UNIQUE, level_subject_id TEXT, learning_objective_id TEXT, knowledge_item_id TEXT, version INTEGER, sort_order INTEGER, payload_json TEXT, updated_at INTEGER);
    INSERT INTO subjects VALUES ('s-ing', 'ingles');
    INSERT INTO level_subjects (id, level_id, subject_id) VALUES ('1b-mat', '1b', 's-mat');
    INSERT INTO enrollments VALUES ('e1', 'u1', '1b-mat', 1, 0);
  `);

  const vacio = Object.fromEntries(Object.entries(INGLES_1A4).map(([n, v]) => [n, { ...v, lecciones: [] }])) as typeof INGLES_1A4;
  assert.equal((await sembrarIngles1a4Sql(c, vacio)).sembradas, 0);
  assert.equal((await c.execute("SELECT * FROM level_subjects")).rows.length, 1, "sin lecciones no crea asignatura");

  const pregunta = { enunciado: "?", alternativas: ["a", "b", "c"] as [string, string, string], correcta: "a" as const, explicacion: "x" };
  const practica = { ...pregunta, pistas: ["1", "2", "3"] as [string, string, string] };
  const leccion = {
    oaId: "ing-1b-u1", codigo: "U1", titulo: "t", modulo: "Módulo 1", objetivo: "o", vocabulario: [],
    microTramo: { titulo: "t", consigna: "c", contenido: "c" }, ejemplo: { titulo: "t", pasos: [], errorFrecuente: "e" },
    tarjetas: [], diagnostico: pregunta, practica: [practica, practica] as [typeof practica, typeof practica],
    comprobacion: [pregunta, pregunta, pregunta] as [typeof pregunta, typeof pregunta, typeof pregunta],
  };
  const conUna = { ...vacio, "1b": { ...vacio["1b"], lecciones: [leccion] } };
  await sembrarIngles1a4Sql(c, conUna);
  await sembrarIngles1a4Sql(c, conUna); // idempotente
  assert.equal((await c.execute("SELECT * FROM universal_lessons")).rows.length, 1);
  assert.equal((await c.execute("SELECT * FROM enrollments WHERE level_subject_id = '1b-ingles'")).rows.length, 1);
  const payload = JSON.parse(String((await c.execute("SELECT payload_json FROM universal_lessons")).rows[0].payload_json));
  assert.equal(payload.prioridad, "solo_nivel");
  assert.equal(payload.curso, "1.º Básico");
  assert.ok(!JSON.stringify(payload).includes('"correcta"'));
  console.log("ingles-1a4.check OK");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
