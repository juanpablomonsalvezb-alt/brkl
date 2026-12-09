// Verifica el mecanismo de lecciones de 2.º Medio: ids, claves en servidor,
// payload público sin respuestas y siembra idempotente. Ejecutar: npx tsx script/lecciones-2m.check.ts
import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { ASIGNATURAS_2M, aLeccionPublica2m, sembrarLecciones2mSql } from "../server/catalogo2mMedia";
import { buscarClave2mServidor } from "../server/claves2mServidor";
import { CARGADORES_LIBROS_POR_OA } from "../client/src/data/libros/registroLibros";
import type { Leccion2m } from "../server/lecciones2m/tipos";

const PREFIJOS: Record<string, string> = {
  matematica: "mat", "lengua-y-literatura": "len", "ciencias-naturales": "cie", historia: "his", ingles: "ing",
};

const pregunta = { enunciado: "¿?", alternativas: ["1", "2", "3"] as [string, string, string], correcta: "b" as const, explicacion: "SECRETO" };
const ficticia: Leccion2m = {
  oaId: "mat-2m-oa999", codigo: "OA 999", titulo: "t", modulo: "Módulo 1 · t", objetivo: "o",
  vocabulario: [], microTramo: { titulo: "t", consigna: "c", contenido: "c" },
  ejemplo: { titulo: "t", pasos: [], errorFrecuente: "e" }, tarjetas: [],
  diagnostico: pregunta,
  practica: [{ ...pregunta, pistas: ["1", "2", "3"] }, { ...pregunta, pistas: ["1", "2", "3"] }],
  comprobacion: [pregunta, pregunta, pregunta],
};

async function main() {
  const publico = JSON.stringify(aLeccionPublica2m(ficticia, "Matemática"));
  assert.ok(!/SECRETO|correcta|explicacion/.test(publico), "el payload público filtra respuestas");

  const ids = new Set<string>();
  for (const a of ASIGNATURAS_2M) {
    for (const l of a.lecciones) {
      assert.equal(l.oaId, `${PREFIJOS[a.slug]}-2m-oa${l.codigo.replace(/\D/g, "")}`);
      assert.ok(!ids.has(l.oaId), `oaId duplicado ${l.oaId}`);
      ids.add(l.oaId);
      assert.ok(l.oaId in CARGADORES_LIBROS_POR_OA, `${l.oaId} sin guía registrada`);
      const pub = aLeccionPublica2m(l, a.nombre);
      for (const q of [pub.preguntaDiagnostico, ...pub.ejerciciosPractica, ...pub.ejerciciosComprobacion]) {
        const clave = buscarClave2mServidor(q.id);
        assert.ok(clave && q.alternativas.some((x) => x.id === clave.correcta), `clave inválida ${q.id}`);
        assert.equal(new Set(q.alternativas.map((x) => x.texto)).size, 3, `alternativas repetidas ${q.id}`);
      }
    }
  }
  for (const raro of ["constructor", "__proto__", "mat-2m-oa999-d1"]) assert.equal(buscarClave2mServidor(raro), null);

  const c = createClient({ url: ":memory:" });
  await c.execute("CREATE TABLE subjects (id TEXT, slug TEXT)");
  await c.execute("CREATE TABLE level_subjects (id TEXT, level_id TEXT, subject_id TEXT, delivery_mode TEXT)");
  await c.execute("CREATE TABLE universal_lessons (id TEXT PRIMARY KEY, oa_id TEXT UNIQUE, level_subject_id TEXT, learning_objective_id TEXT, knowledge_item_id TEXT, version INTEGER, sort_order INTEGER, payload_json TEXT, updated_at INTEGER)");
  for (const [i, a] of ASIGNATURAS_2M.entries()) {
    await c.execute({ sql: "INSERT INTO subjects VALUES (?, ?)", args: [`s${i}`, a.slug] });
    await c.execute({ sql: "INSERT INTO level_subjects VALUES (?, '2m', ?, 'legacy')", args: [`ls${i}`, `s${i}`] });
  }
  ASIGNATURAS_2M[0].lecciones.push(ficticia);
  try {
    await sembrarLecciones2mSql(c);
    const r = await sembrarLecciones2mSql(c);
    assert.equal(r.sembradas, ids.size + 1);
    assert.equal((await c.execute("SELECT count(*) AS n FROM universal_lessons")).rows[0].n, ids.size + 1);
  } finally {
    ASIGNATURAS_2M[0].lecciones.pop();
    c.close();
  }
  console.log(`lecciones-2m: ok (${ids.size} lección(es))`);
}

main().catch((err) => {
  console.error("lecciones-2m FAILED:", err);
  process.exit(1);
});
