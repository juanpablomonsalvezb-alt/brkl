// Cada archivo de docs/vortice/contenido/<curso>/<asignatura>.json se puede publicar completo y cumple la pauta:
// 10 preguntas de práctica por lección, nota en cada alternativa incorrecta, claves repartidas y sin rayas largas.
// Ejecutar: npx tsx script/paquetes-contenido.check.ts
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

if (process.env.NODE_ENV === "production") throw new Error("paquetes-contenido.check no debe correr en producción");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vortice-paquetes-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "paquetes.db")}`;

const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const S = await import("../shared/schema");
const { db, client } = await import("../server/db");
const { aplicarMigracionesUnificadas } = await import("../server/migrarTodo");
const { cargarPreguntas, activarMapa, estadoContenido } = await import("../server/contenido");

// Ciencias para la Ciudadanía se guarda en producción con el identificador de Ciencias Naturales.
const enBase = (slug: string) => slug === "ciencias-para-la-ciudadania" ? "ciencias-naturales" : slug;
type Asignaturas = readonly { slug: string; nombre: string; lecciones: unknown[] }[];
const CURSOS: [string, Asignaturas, (c: typeof client) => Promise<unknown>][] = [];
{
  const [b1, b2, b3, b4, b6, b7, b8, m1, m2, m3, m4] = await Promise.all([
    import("../server/catalogo1bBasica"), import("../server/catalogo2bBasica"), import("../server/catalogo3bBasica"),
    import("../server/catalogo4bBasica"), import("../server/catalogo6bBasica"), import("../server/catalogo7bBasica"),
    import("../server/catalogo8bBasica"), import("../server/catalogo1mMedia"), import("../server/catalogo2mMedia"),
    import("../server/catalogo3mMedia"), import("../server/catalogo4mMedia"),
  ]);
  CURSOS.push(
    ["1b", b1.ASIGNATURAS_1B, b1.sembrarLecciones1bSql], ["2b", b2.ASIGNATURAS_2B, b2.sembrarLecciones2bSql],
    ["3b", b3.ASIGNATURAS_3B, b3.sembrarLecciones3bSql], ["4b", b4.ASIGNATURAS_4B, b4.sembrarLecciones4bSql],
    ["6b", b6.ASIGNATURAS_6B, b6.sembrarLecciones6bSql], ["7b", b7.ASIGNATURAS_7B, b7.sembrarLecciones7bSql],
    ["8b", b8.ASIGNATURAS_8B, b8.sembrarLecciones8bSql], ["1m", m1.ASIGNATURAS_1M, m1.sembrarLecciones1mSql],
    ["2m", m2.ASIGNATURAS_2M, m2.sembrarLecciones2mSql], ["3m", m3.ASIGNATURAS_3M, m3.sembrarLecciones3mSql],
    ["4m", m4.ASIGNATURAS_4M, m4.sembrarLecciones4mSql],
  );
}

try {
  for (const q of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(S))) if (q.trim()) await client.execute(q);
  await aplicarMigracionesUnificadas(client);
  await db.insert(S.users).values({ id: "adm", email: "adm@test.cl" });
  await db.insert(S.userProfiles).values({ userId: "adm", role: "admin" });
  const slugs = new Map(CURSOS.flatMap(([, asignaturas]) => asignaturas.map((a) => [enBase(a.slug), a.nombre] as const)));
  await db.insert(S.subjects).values([...slugs].map(([slug, name]) => ({ id: slug, slug, name })));
  for (const [i, [curso, asignaturas, sembrar]] of CURSOS.entries()) {
    await db.insert(S.levels).values({ id: curso, name: curso, programType: "menores", sortOrder: i + 1 });
    await db.insert(S.levelSubjects).values(asignaturas.map((a) => ({ id: `${curso}-${a.slug}`, levelId: curso, subjectId: enBase(a.slug) })));
    await sembrar(client);
  }

  const raiz = "docs/vortice/contenido";
  let paquetes = 0, preguntas = 0;
  for (const curso of fs.readdirSync(raiz).sort()) for (const nombre of fs.readdirSync(path.join(raiz, curso)).sort()) {
    const archivo = path.join(raiz, curso, nombre);
    const texto = fs.readFileSync(archivo, "utf8");
    const p = JSON.parse(texto) as {
      curso: string; asignatura: string;
      preguntas: { id: string; oaId: string; familia: string; banco: string; enunciado: string; alternativas?: { id: string; texto: string }[]; respuestaCorrecta: string; pistas?: string[] }[];
      errores: { pregunta: string; alternativas: Record<string, string> }[];
    };
    assert.equal(`${p.curso}/${p.asignatura}.json`, `${curso}/${nombre}`, `${archivo}: la carpeta y el nombre deben coincidir con el curso y la asignatura`);
    assert.ok(!/[—–]/.test(texto), `${archivo}: tiene rayas largas`);

    const mapa = await activarMapa(client, p.curso, p.asignatura, "adm");
    assert.ok(mapa.ok, `${archivo}: ${JSON.stringify(mapa)}`);
    const r = await cargarPreguntas(client, texto, true, "adm");
    assert.ok(r.ok, `${archivo}: ${JSON.stringify(r)}`);
    const otra = await cargarPreguntas(client, texto, true, "adm");
    assert.ok(otra.ok && otra.nuevas === 0, `${archivo}: repetir la carga no debe duplicar`);

    const practica = p.preguntas.filter((q) => q.banco === "practica");
    const notas = new Map(p.errores.map((e) => [e.pregunta, e.alternativas]));
    for (const q of p.preguntas) {
      const textos = (q.alternativas ?? []).map((a) => a.texto.toLowerCase());
      assert.equal(new Set(textos).size, textos.length, `${q.id}: alternativas repetidas`);
      assert.ok(!/alternativa [A-D]\b/i.test(q.enunciado), `${q.id}: el orden de las alternativas puede cambiar`);
    }
    for (const q of practica) {
      assert.equal(q.pistas?.length, 3, `${q.id}: faltan pistas`);
      for (const a of q.alternativas ?? []) if (a.id !== q.respuestaCorrecta) assert.ok(notas.get(q.id)?.[a.id], `${q.id}: falta explicar la alternativa ${a.id}`);
    }
    const claves = p.preguntas.filter((q) => q.alternativas).map((q) => q.respuestaCorrecta);
    for (const letra of "ABCD") {
      const parte = claves.filter((c) => c === letra).length / claves.length;
      assert.ok(parte >= 0.1 && parte <= 0.4, `${archivo}: la clave ${letra} aparece en ${Math.trunc(parte * 100)} %`);
    }
    const fila = (await estadoContenido(client)).find((a) => a.curso === p.curso && a.asignatura === enBase(p.asignatura));
    assert.ok(fila && fila.conDiez === fila.lecciones, `${archivo}: ${fila?.conDiez} de ${fila?.lecciones} lecciones con 10 preguntas`);
    paquetes++; preguntas += p.preguntas.length;
  }
  assert.ok(paquetes > 0);
  console.log(`paquetes-contenido: ok (${paquetes} asignaturas, ${preguntas} preguntas)`);
} finally {
  client.close();
  fs.rmSync(dir, { recursive: true, force: true });
}
// Salida inmediata: al liberar miles de sentencias, la librería nativa de SQLite local (libsql 0.5.22) puede caerse con SIGSEGV.
// Si algo falló arriba, la excepción ya cortó la ejecución con código distinto de cero.
process.exit(0);
