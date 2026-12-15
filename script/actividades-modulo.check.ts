import assert from "node:assert/strict";
import { esAsignaturaExcluidaActividades, obtenerActividadesModulo } from "../client/src/data/actividades-modulo/registro";
import { generarGrillaSopa, normalizarRespuesta } from "../client/src/data/actividades-modulo/tipos";

// 1. Matemática debe quedar excluida en todas sus variantes.
for (const nombreMat of ["Matemática", "Matemáticas", "matematica", "MATEMÁTICA 8.º Básico", "Taller de Matemática"]) {
  assert.equal(esAsignaturaExcluidaActividades(nombreMat), true, `Debió excluir "${nombreMat}"`);
  assert.equal(
    obtenerActividadesModulo(nombreMat, ["cie-8b-oa2", "cie-8b-oa4", "cie-8b-oa5"]),
    null,
    `No debe devolver actividades para "${nombreMat}"`,
  );
}

// 2. Ciencias Naturales 8.º Básico Módulo 1 resuelve su paquete piloto.
assert.equal(esAsignaturaExcluidaActividades("Ciencias Naturales"), false);
const paquete = obtenerActividadesModulo("Ciencias Naturales", ["cie-8b-oa5", "cie-8b-oa7", "cie-8b-oa2"]);
assert.ok(paquete, "Debe existir paquete de actividades para Ciencias Naturales 8.º Básico Módulo 1");
assert.equal(paquete.id, "cie-8b-m1");
assert.ok(paquete.rosco.length >= 10);
assert.ok(paquete.parejas.length >= 5);
assert.ok(paquete.clasificador.items.length >= 6);
assert.ok(paquete.sopa.pistas.length >= 6);

// 3. Módulo sin paquete registrado devuelve null limpiamente.
assert.equal(obtenerActividadesModulo("Historia", ["his-5b-oa1"]), null);

// 4. Normalización sin tildes ni mayúsculas.
assert.equal(normalizarRespuesta("  Célula "), "celula");
assert.equal(normalizarRespuesta("DIGESTIÓN"), "digestion");
assert.equal(normalizarRespuesta("Alvéolo!"), "alveolo");

// 5. La grilla de sopa de letras coloca todas las palabras dentro de límites y con letras exactas.
const grilla = generarGrillaSopa(paquete.sopa.pistas, paquete.sopa.tamano);
assert.equal(grilla.matriz.length, paquete.sopa.tamano);
assert.equal(grilla.ubicaciones.length, paquete.sopa.pistas.length);
for (const ub of grilla.ubicaciones) {
  assert.equal(ub.celdas.length, ub.palabra.length);
  const reconstruida = ub.celdas.map((c) => grilla.matriz[c.fila][c.col]).join("");
  assert.equal(reconstruida, ub.palabra, `Palabra "${ub.palabra}" mal colocada en grilla: "${reconstruida}"`);
}

console.log("actividades-modulo.check OK");
