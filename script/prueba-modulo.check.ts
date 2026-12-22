// La prueba final usa preguntas no vistas, toda pregunta se puede corregir y el orden no delata la respuesta.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { mezclarAlternativas, preguntasPruebaModulo } from "../shared/pruebaModulo";
import { resolverRespuestaCorrecta } from "../server/modulosDesbloqueo";

const sinBase = { execute: async () => ({ rows: [] }) } as never;
type Def = { oaId: string; diagnostico: { enunciado: string }; practica: { enunciado: string }[]; comprobacion: { enunciado: string }[] };

const defs: Def[] = [];
for (const dir of readdirSync("server").filter((d) => /^lecciones/.test(d))) {
  for (const f of readdirSync(`server/${dir}`)) {
    const mod = await import(pathToFileURL(`server/${dir}/${f}`).href);
    for (const v of Object.values(mod)) if (Array.isArray(v)) defs.push(...(v.filter((x) => x?.oaId && x?.diagnostico) as Def[]));
  }
}
assert.ok(defs.length > 100, `solo ${defs.length} lecciones`);

const sinClave: string[] = [], vistas: string[] = [];
for (const d of defs) {
  if (!(await resolverRespuestaCorrecta(sinBase, d.oaId, `${d.oaId}-d1`))) sinClave.push(d.oaId);
  if ([...d.practica, ...d.comprobacion].some((p) => p.enunciado === d.diagnostico.enunciado)) vistas.push(d.oaId);
}
assert.deepEqual(sinClave, [], "diagnósticos sin clave de corrección");
assert.deepEqual(vistas, [], "diagnósticos que repiten una pregunta ya vista");

const p = (id: string, enunciado = id) => ({ id, enunciado, alternativas: [] });
const leccion = { oaId: "x", titulo: "t", preguntaDiagnostico: p("x-d1"), ejerciciosComprobacion: [p("x-c1"), p("x-c2"), p("x-c3")] } as never;
assert.deepEqual(preguntasPruebaModulo([leccion]).map((q) => q.id), ["x-d1", "x-c3"]);

const alts = [{ id: "a", texto: "uno" }, { id: "b", texto: "dos" }, { id: "c", texto: "tres" }];
const primera = { a: 0, b: 0, c: 0 } as Record<string, number>;
for (let i = 0; i < 3000; i++) primera[mezclarAlternativas(alts, `s${Math.sin(i)}`)[0].id]++;
for (const n of Object.values(primera)) assert.ok(n > 800 && n < 1200, `orden sesgado ${JSON.stringify(primera)}`);
assert.deepEqual(mezclarAlternativas(alts, "s", ["La alternativa A resume"]), alts);

console.log(`prueba-modulo: ok (${defs.length} lecciones)`);
