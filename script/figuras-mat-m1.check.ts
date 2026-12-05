// Figuras de las 4 guías de Matemática 5.º, Módulo 1: esquema válido, mínimo de figuras y aritmética.
// Ejecutar: npx tsx script/figuras-mat-m1.check.ts
import assert from "node:assert/strict";
import fs from "node:fs";
import { validarCapituloLibro, type FiguraLibroSpec } from "../shared/libroEditorial";

// Evalúa "6 × 124 + 5" o "24 000"; devuelve null si no es una expresión puramente numérica.
function valor(texto: string): number | null {
  const js = texto.replace(/(\d)\s+(?=\d{3}(?!\d))/g, "$1").replace(/×/g, "*").replace(/÷/g, "/");
  return /^[\d\s+\-*/()]+$/.test(js) && /\d/.test(js) ? (Function(`return (${js})`)() as number) : null;
}

// Comprueba toda igualdad numérica escrita dentro de un texto ("8 - 2 = 6").
function igualdades(texto: string): number {
  let n = 0;
  for (const trozo of texto.match(/[\d()][\d\s+\-×÷()]*(?:=\s*[\d()][\d\s+\-×÷()]*)+/g) ?? []) {
    const lados = trozo.split("=").map((l) => valor(l.trim()));
    assert.ok(lados.every((v) => v !== null && v === lados[0]), `Igualdad falsa en: ${texto}`);
    n++;
  }
  return n;
}

// Figuras cuyas líneas son la misma cantidad escrita de distintas formas.
const EQUIVALENTES = ["1.4", "2.1", "4.2", "4.3", "4.5", "4.6"];

let revisadas = 0;
for (const n of [1, 3, 4, 6]) {
  const cap = validarCapituloLibro(JSON.parse(fs.readFileSync(`client/src/data/libros/mat-5b-oa${n}.json`, "utf8")));
  const figuras: FiguraLibroSpec[] = cap.paginas.flatMap((p) => p.bloques.flatMap((b) => (b.tipo === "figura" ? [b.figura] : [])));
  assert.ok(figuras.length >= 4, `${cap.id}: menos de 4 figuras`);
  assert.ok(new Set(figuras.map((f) => f.tipo)).size >= 2, `${cap.id}: menos de 2 tipos de figura`);

  for (const f of figuras) {
    const textos = JSON.stringify(f).match(/"(?:[^"\\]|\\.)*"/g)!.map((t) => JSON.parse(t) as string);
    textos.forEach((t) => (revisadas += igualdades(t)));
    if (f.tipo === "flujo_pasos") {
      for (const p of f.pasos) if (p.foco) assert.ok(p.expresion.includes(p.foco), `${f.rotulo}: foco fuera de la expresión`);
      if (EQUIVALENTES.some((id) => f.rotulo.startsWith(`Figura ${id} `))) {
        const valores = f.pasos.map((p) => valor(p.expresion.split(" = ").at(-1)!));
        assert.ok(valores.every((v) => v !== null && v === valores[0]), `${f.rotulo}: las líneas no valen lo mismo (${valores})`);
        revisadas++;
      }
    }
    if (f.tipo === "recta_numerica") {
      for (const v of [...f.puntos.map((p) => p.valor), ...(f.salto ? [f.salto.desde, f.salto.hasta] : [])]) {
        assert.ok(v >= f.min && v <= f.max, `${f.rotulo}: ${v} fuera de la recta`);
      }
      assert.equal((f.max - f.min) % f.paso, 0, `${f.rotulo}: paso no divide el tramo`);
    }
  }

  if (n === 4) {
    const ciclo = figuras.find((f) => f.rotulo.startsWith("Figura 3.2 "));
    assert.ok(ciclo?.tipo === "flujo_pasos");
    // Cada operación por separado: aún no se enseña la prioridad de operaciones.
    assert.deepEqual(ciclo.pasos.map((p) => igualdades(p.expresion)), [2, 2, 2, 1]);
    assert.equal(ciclo.pasos.at(-1)!.expresion, "(6 × 124) + 5 = 749");
  }

  const areas = figuras.flatMap((f) => (f.tipo === "modelo_area" ? [`${f.columnas.reduce((a, b) => a + b)}x${f.filas.reduce((a, b) => a + b)}`] : []));
  if (n === 3) assert.deepEqual(areas, ["23x14", "47x36", "38x26"], "Los modelos de área deben ser los productos de cada página");
}

// Datos puntuales citados por las figuras.
assert.equal(valor("50 000 000 + 4 000 000 + 80 000 + 2 000 + 300 + 9"), 54082309);
assert.equal(70_000_000, 1000 * 70_000);
assert.equal(Math.round(48_672_300 / 1e6) * 1e6, 49_000_000);
assert.equal(2_400_000 + 3 * ((2_600_000 - 2_400_000) / 4), 2_550_000);
assert.deepEqual([39 * 21, 40 * 20], [819, 800]);
assert.deepEqual([Math.floor(130 / 8), 130 % 8], [16, 2]);
assert.deepEqual([Math.floor(749 / 6), 749 % 6], [124, 5]);
assert.deepEqual([342 % 7, Math.floor(342 / 7), 343 / 7], [6, 48, 49]);
assert.deepEqual([8 + 4 * 5, (8 + 4) * 5, 30 - 6 * 3 + 2], [28, 60, 14]);
console.log(`figuras-mat-m1: ok (4 guías, ${revisadas} comprobaciones de igualdades)`);
