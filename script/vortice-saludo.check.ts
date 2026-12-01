import assert from "node:assert/strict";
import { saludoEstudiante } from "../client/src/pages/vortice/saludo";

assert.equal(saludoEstudiante(4, "Martina"), "Buenas noches, Martina");
assert.equal(saludoEstudiante(5, "Martina"), "Ya está amaneciendo, Martina");
assert.equal(saludoEstudiante(6, null), "Ya está amaneciendo");
assert.equal(saludoEstudiante(7, "Martina"), "Buenos días, Martina");
assert.equal(saludoEstudiante(11, " Martina "), "Buenos días, Martina");
assert.equal(saludoEstudiante(12, "Martina"), "Buenas tardes, Martina");
assert.equal(saludoEstudiante(19, " "), "Buenas tardes");
assert.equal(saludoEstudiante(20, "Martina"), "Buenas noches, Martina");
assert.equal(saludoEstudiante(0, "Martina"), "Buenas noches, Martina");
console.log("vortice-saludo: ok");
