// Verifica el mecanismo de lecciones de 6.º Básico: ids, claves en servidor,
// payload público sin respuestas y siembra idempotente. Ejecutar: npx tsx script/lecciones-6b.check.ts
import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { ASIGNATURAS_6B, aLeccionPublica6b, sembrarLecciones6bSql } from "../server/catalogo6bBasica";
import { buscarClave6bServidor } from "../server/claves6bServidor";
import { CARGADORES_LIBROS_POR_OA } from "../client/src/data/libros/registroLibros";
import type { Leccion6b } from "../server/lecciones6b/tipos";

const PREFIJOS: Record<string, string> = {
  matematica: "mat", "lenguaje-y-comunicacion": "len", "ciencias-naturales": "cie", historia: "his", ingles: "ing",
};

const pregunta = { enunciado: "¿?", alternativas: ["1", "2", "3"] as [string, string, string], correcta: "b" as const, explicacion: "SECRETO" };
const ficticia: Leccion6b = {
  oaId: "mat-6b-oa999", codigo: "OA 999", titulo: "t", modulo: "Módulo 1 · t", objetivo: "o",
  vocabulario: [], microTramo: { titulo: "t", consigna: "c", contenido: "c" },
  ejemplo: { titulo: "t", pasos: [], errorFrecuente: "e" }, tarjetas: [],
  diagnostico: pregunta,
  practica: [{ ...pregunta, pistas: ["1", "2", "3"] }, { ...pregunta, pistas: ["1", "2", "3"] }],
  comprobacion: [pregunta, pregunta, pregunta],
};

async function main() {
  const publico = JSON.stringify(aLeccionPublica6b(ficticia, "Matemática"));
  assert.ok(!/SECRETO|correcta|explicacion/.test(publico), "el payload público filtra respuestas");

  const ids = new Set<string>();
  for (const a of ASIGNATURAS_6B) {
    for (const l of a.lecciones) {
      assert.equal(l.oaId, `${PREFIJOS[a.slug]}-6b-oa${l.codigo.replace(/\D/g, "")}`);
      assert.ok(!ids.has(l.oaId), `oaId duplicado ${l.oaId}`);
      ids.add(l.oaId);
      assert.ok(l.oaId in CARGADORES_LIBROS_POR_OA, `${l.oaId} sin guía registrada`);
      const pub = aLeccionPublica6b(l, a.nombre);
      for (const q of [pub.preguntaDiagnostico, ...pub.ejerciciosPractica, ...pub.ejerciciosComprobacion]) {
        const clave = buscarClave6bServidor(q.id);
        assert.ok(clave && q.alternativas.some((x) => x.id === clave.correcta), `clave inválida ${q.id}`);
        assert.equal(new Set(q.alternativas.map((x) => x.texto)).size, 3, `alternativas repetidas ${q.id}`);
      }
    }
  }
  for (const raro of ["constructor", "__proto__", "mat-6b-oa999-d1"]) assert.equal(buscarClave6bServidor(raro), null);

  const c = createClient({ url: ":memory:" });
  await c.execute("CREATE TABLE subjects (id TEXT, slug TEXT)");
  await c.execute("CREATE TABLE level_subjects (id TEXT, level_id TEXT, subject_id TEXT, delivery_mode TEXT)");
  await c.execute("CREATE TABLE universal_lessons (id TEXT PRIMARY KEY, oa_id TEXT UNIQUE, level_subject_id TEXT, learning_objective_id TEXT, knowledge_item_id TEXT, version INTEGER, sort_order INTEGER, payload_json TEXT, updated_at INTEGER)");
  for (const [i, a] of ASIGNATURAS_6B.entries()) {
    await c.execute({ sql: "INSERT INTO subjects VALUES (?, ?)", args: [`s${i}`, a.slug] });
    await c.execute({ sql: "INSERT INTO level_subjects VALUES (?, '6b', ?, 'legacy')", args: [`ls${i}`, `s${i}`] });
  }
  ASIGNATURAS_6B[0].lecciones.push(ficticia);
  try {
    await sembrarLecciones6bSql(c);
    const r = await sembrarLecciones6bSql(c);
    assert.equal(r.sembradas, ids.size + 1);
    assert.equal((await c.execute("SELECT count(*) AS n FROM universal_lessons")).rows[0].n, ids.size + 1);
  } finally {
    ASIGNATURAS_6B[0].lecciones.pop();
    c.close();
  }
  console.log(`lecciones-6b: ok (${ids.size} lección(es))`);
}

main().catch((err) => {
  console.error("lecciones-6b FAILED:", err);
  process.exit(1);
});
