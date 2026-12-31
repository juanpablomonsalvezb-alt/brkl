// Cabeceras de seguridad, 404 de /api, errores internos sin detalle, alternativas mezcladas y porcentajes truncados.
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import express from "express";
import { apiNoEncontrada, cabecerasSeguras, manejarError } from "../server/respuestasBase";
import { decodificarPreguntaDesdeBd, evaluarRespuestaInteractiva } from "../shared/ejerciciosInteractivos";
import { buildOverview } from "../shared/vortice";

const app = express();
app.disable("x-powered-by");
app.use(cabecerasSeguras);
app.get("/api/falla", () => { throw new Error("SQLITE: tabla secreta"); });
app.get("/api/mala", () => { throw Object.assign(new Error("Dato inválido"), { status: 400 }); });
app.use("/api", apiNoEncontrada);
app.use(manejarError);
app.get("/{*p}", (_q, r) => { r.send("portada"); });
const errorOriginal = console.error;
console.error = () => {};
const srv = app.listen(0, "127.0.0.1");
await new Promise((r) => srv.once("listening", r));
const pedir = (r: string) => fetch(`http://127.0.0.1:${(srv.address() as AddressInfo).port}${r}`);
try {
  const no = await pedir("/api/no-existe");
  assert.equal(no.status, 404);
  assert.deepEqual(await no.json(), { message: "Ruta no encontrada" });
  const falla = await pedir("/api/falla");
  assert.equal(falla.status, 500);
  assert.ok(!(await falla.text()).includes("SQLITE"));
  const mala = await pedir("/api/mala");
  assert.deepEqual([mala.status, await mala.json()], [400, { message: "Dato inválido" }]);
  const portada = await pedir("/cualquiera");
  assert.equal(await portada.text(), "portada");
  assert.equal(portada.headers.get("x-content-type-options"), "nosniff");
  assert.equal(portada.headers.get("x-frame-options"), "SAMEORIGIN");
  assert.ok(portada.headers.get("strict-transport-security"));
  assert.equal(portada.headers.get("x-powered-by"), null);
} finally {
  srv.close();
  console.error = errorOriginal;
}

// La correcta va primera en el banco: en pantalla no puede quedar casi siempre en la A, y la corrección no cambia.
const optionsJson = JSON.stringify(["A", "B", "C", "D"].map((id) => ({ id, texto: `Texto ${id}` })));
const lugares = [0, 0, 0, 0];
for (let i = 0; i < 400; i++) {
  const fila = { id: `q-${i}`, stem: "¿?", optionsJson, correctOptionId: "A" };
  const { publico, spec } = decodificarPreguntaDesdeBd(fila);
  assert.deepEqual(publico, decodificarPreguntaDesdeBd(fila).publico, "el orden es estable por pregunta");
  lugares[publico.alternativas!.findIndex((a) => a.id === "A")]++;
  assert.ok(evaluarRespuestaInteractiva(spec, "A"));
}
assert.ok(lugares.every((n) => n > 60 && n < 140), `reparto desigual: ${lugares}`);

// 199 de 200 no es 100 %.
const recursos = Array.from({ length: 200 }, (_, i) => ({ id: `r${i}`, title: `R${i}`, resourceType: "video", sortOrder: i }));
const vista = buildOverview({ id: "5b", name: "5.º Básico" }, [{
  levelSubjectId: "ls", subjectName: "Matemática", subjectSlug: "matematica",
  objectives: [{ id: "oa", code: "OA 1", title: "Uno", weekNumber: 1, resources: recursos }],
}] as unknown as Parameters<typeof buildOverview>[1], new Set(recursos.slice(1).map((r) => r.id)));
assert.equal(vista.totals.percent, 99);
console.log("OK: respuestas base, mezcla de alternativas y porcentajes truncados");
