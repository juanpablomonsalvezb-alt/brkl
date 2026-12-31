// Toda ruta de App.tsx responde 200 y una inventada responde 404. Correr: npx tsx script/rutas-404.check.ts
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { esRutaSpa, limpiarFallback } from "../shared/prerender-routes";

const rutas = [...readFileSync("client/src/App.tsx", "utf-8").matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]);
assert(rutas.length > 40, "no se leyeron las rutas de App.tsx");
for (const r of rutas) {
  const url = r.replace(/\/:\w+\?/g, "").replace(/:\w+/g, "abc");
  assert(esRutaSpa(url), `la ruta ${url} respondería 404: agregarla a RUTA_SPA o PRERENDER_ROUTES`);
}
for (const r of ["/no-existe", "/blog/inventado", "/admision/otra", "/images/falta.webp", "/tutor/x", "/vorticex", "/colegio-online-valdivia/"]) {
  assert(!esRutaSpa(r), `${r} debería responder 404`);
}
const limpio = limpiarFallback(readFileSync("client/index.html", "utf-8"));
assert(!/rel="canonical"|FAQPage/.test(limpio), "el shell de reserva conserva la identidad de la portada");
console.log(`rutas-404: ${rutas.length} rutas ok`);
