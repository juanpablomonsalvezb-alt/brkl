// Los ✓ del recorrido exigen evidencia: recorrer pestañas no logra nada.
import assert from "node:assert/strict";
import { etapasLogradas, type EtapaContenido } from "../client/src/components/vortice/etapasLogradas";

const ver = (cerradas: EtapaContenido[], ejercicios: string[], correctos: string[], comprobado = false) =>
  Array.from(etapasLogradas({ cerradas: new Set(cerradas), ejercicios, correctos: new Set(correctos), comprobado }));

assert.deepEqual(ver([], ["a", "b"], []), [], "sin acciones no hay ✓");
assert.deepEqual(ver(["ubicar", "estudiar"], ["a", "b"], ["a"]), ["ubicar", "estudiar"], "práctica incompleta");
assert.deepEqual(ver([], ["a", "b"], ["a", "b"]), ["practicar"], "práctica completa");
assert.deepEqual(ver([], [], []), [], "sin ejercicios no se logra la práctica");
assert.deepEqual(ver(["practicar", "comprobar"], ["a"], []), [], "practicar y comprobar no se cierran a mano");
assert.equal(ver([], ["a"], [], true).length, 4, "comprobación lograda acredita el contenido");
console.log("etapas-logradas: ok");
