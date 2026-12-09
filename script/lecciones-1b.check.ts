// Verifica las lecciones de 1.º Básico (1b): estructura, unicidad, claves solo-servidor,
// payload público sin respuestas y siembra idempotente. Ejecutar: npx tsx script/lecciones-1b.check.ts
import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { ASIGNATURAS_1B, aLeccionPublica1b, sembrarLecciones1bSql } from "../server/catalogo1bBasica";
import { buscarClave1bServidor } from "../server/claves1bServidor";
import { CARGADORES_LIBROS_POR_OA } from "../client/src/data/libros/registroLibros";
import type { Leccion1b } from "../server/lecciones1b/tipos";

const PREFIJOS: Record<string, string> = {
  matematica: "mat",
  "lenguaje-y-comunicacion": "len",
  "ciencias-naturales": "cie",
  historia: "his",
};

const ficticia: Leccion1b = {
  oaId: "mat-1b-oa999", codigo: "OA 999", titulo: "t", modulo: "Módulo 1 · t", objetivo: "o",
  vocabulario: [{ termino: "a", definicion: "b", ejemplo: "e" }],
  microTramo: { titulo: "m", consigna: "c", contenido: "x" },
  ejemplo: { titulo: "ex", pasos: ["p1", "p2"], errorFrecuente: "ef" },
  tarjetas: [{ frente: "f", reverso: "r" }],
  diagnostico: { enunciado: "d", alternativas: ["0", "1", "2"], correcta: "c", explicacion: "ex-secreta" },
  practica: [
    { enunciado: "p1", alternativas: ["0", "1", "2"], correcta: "a", explicacion: "ex", pistas: ["h1", "h2", "h3"] },
    { enunciado: "p2", alternativas: ["0", "1", "2"], correcta: "b", explicacion: "ex", pistas: ["h1", "h2", "h3"] },
  ],
  comprobacion: [
    { enunciado: "c1", alternativas: ["0", "1", "2"], correcta: "c", explicacion: "ex" },
    { enunciado: "c2", alternativas: ["0", "1", "2"], correcta: "b", explicacion: "ex" },
    { enunciado: "c3", alternativas: ["0", "1", "2"], correcta: "a", explicacion: "ex" },
  ],
};

async function main() {
  const publico = JSON.stringify(aLeccionPublica1b(ficticia, "Matemática"));
  assert.equal(publico.includes("ex-secreta"), false, "El payload público nunca expone explicacion");
  assert.equal(publico.includes('"correcta"'), false, "El payload público nunca expone correcta");

  const ids = new Set<string>();
  for (const a of ASIGNATURAS_1B) {
    for (const l of a.lecciones) {
      assert.ok(l.oaId.startsWith(`${PREFIJOS[a.slug]}-1b-`), `oaId inesperado: ${l.oaId}`);
      assert.ok(!ids.has(l.oaId), `oaId duplicado: ${l.oaId}`);
      ids.add(l.oaId);
      assert.ok(l.oaId in CARGADORES_LIBROS_POR_OA, `Falta libro editorial registrado para ${l.oaId}`);
      const pub = aLeccionPublica1b(l, a.nombre);
      for (const q of [pub.preguntaDiagnostico, ...pub.ejerciciosPractica, ...pub.ejerciciosComprobacion]) {
        const clave = buscarClave1bServidor(q.id);
        assert.ok(clave && ["a", "b", "c"].includes(clave.correcta), `Clave inválida para ${q.id}`);
      }
    }
  }

  for (const raro of ["constructor", "__proto__", "mat-1b-oa999-d1"]) assert.equal(buscarClave1bServidor(raro), null);

  const c = createClient({ url: ":memory:" });
  await c.execute("CREATE TABLE subjects (id TEXT PRIMARY KEY, slug TEXT NOT NULL)");
  await c.execute("CREATE TABLE level_subjects (id TEXT PRIMARY KEY, level_id TEXT NOT NULL, subject_id TEXT NOT NULL, delivery_mode TEXT NOT NULL)");
  await c.execute("CREATE TABLE universal_lessons (id TEXT PRIMARY KEY, oa_id TEXT NOT NULL UNIQUE, level_subject_id TEXT NOT NULL, learning_objective_id TEXT, knowledge_item_id TEXT, version INTEGER NOT NULL, sort_order INTEGER NOT NULL, payload_json TEXT NOT NULL, updated_at INTEGER NOT NULL)");
  for (const [i, a] of ASIGNATURAS_1B.entries()) {
    await c.execute({ sql: "INSERT INTO subjects VALUES (?, ?)", args: [`s${i}`, a.dbSlugs[0]] });
    await c.execute({ sql: "INSERT INTO level_subjects VALUES (?, '1b', ?, 'legacy')", args: [`ls${i}`, `s${i}`] });
  }
  ASIGNATURAS_1B[0].lecciones.push(ficticia);
  try {
    await sembrarLecciones1bSql(c);
    const r = await sembrarLecciones1bSql(c);
    assert.equal(r.sembradas, ids.size + 1, "La siembra es idempotente y cuenta todas las lecciones");
    const n = Number((await c.execute("SELECT COUNT(*) AS n FROM universal_lessons")).rows[0].n);
    assert.equal(n, ids.size + 1);
  } finally {
    ASIGNATURAS_1B[0].lecciones.pop();
    c.close();
  }
  console.log(`lecciones-1b: ok (${ids.size} lección(es))`);
}

main().catch((err) => {
  console.error("lecciones-1b FAILED:", err);
  process.exit(1);
});
