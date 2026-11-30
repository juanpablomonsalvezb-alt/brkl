// Toda ruta de client/src/App.tsx debe cargar directo en Vercel (rewrite en vercel.json), sin convertir
// en 200 las direcciones que no existen.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync("client/src/App.tsx", "utf8");
const { rewrites } = JSON.parse(readFileSync("vercel.json", "utf8")) as { rewrites: { source: string; destination: string }[] };
// Los source usados son literales o grupos de expresión regular; Vercel tolera la barra final.
const destino = (ruta: string) => rewrites.find((r) => new RegExp(`^${r.source}/?$`).test(ruta))?.destination;

const rutas = [...app.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1]);
assert.ok(rutas.length > 40, "no se leyeron las rutas de App.tsx");
const concretas = rutas.flatMap((r) => [
  r.replace(/:\w+\??/g, "x"),
  ...(r.endsWith("?") ? [r.replace(/\/:\w+\?$/, "")] : []),
]);
const sinRewrite = concretas.filter((r) => !["/api/handler.js", "/app.html"].includes(destino(r)!));
assert.deepEqual(sinRewrite, [], "rutas que darían 404 al cargarse directo");

for (const r of ["/no-existe", "/familia-x", "/familia/x", "/tutor/x", "/admin", "/admin/otra"]) {
  assert.equal(destino(r), undefined, `${r} debe seguir dando 404`);
}
console.log("rutas-spa: ok");
