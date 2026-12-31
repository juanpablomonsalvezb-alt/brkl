// El HTML prerenderizado no debe bloquear el primer pintado: fuentes sin bloqueo, sin fotos ocultas y JS después del CSS.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { aligerarSnapshot, assetsTrasPintado, PRERENDER_ROUTES, snapshotFile } from "../shared/prerender-routes";

for (const ruta of PRERENDER_ROUTES) {
  const html = aligerarSnapshot(readFileSync(`client/public/prerendered/${snapshotFile(ruta)}`, "utf8"));
  const visible = html.replace(/<noscript>[\s\S]*?<\/noscript>/gi, "").replace(/<!--[\s\S]*?-->/g, "");
  for (const [tag] of visible.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/gi)) {
    if (tag.includes("fonts.googleapis.com")) assert.match(tag, /media="print"/, `${ruta}: fuente que bloquea el pintado`);
  }
  assert.doesNotMatch(html, /<img[^>]*barkley-estudio-(tarde|noche)/, `${ruta}: foto oculta`);
}
const salida = assetsTrasPintado(['<script type="module" crossorigin src="/assets/a.js"></script>', '<link rel="stylesheet" href="/assets/a.css">']);
assert.match(salida, /^<link rel="stylesheet" href="\/assets\/a\.css">/, "el CSS va primero");
assert.match(salida, /requestAnimationFrame[\s\S]*import\("\/assets\/a\.js"\)|import\("\/assets\/a\.js"\)[\s\S]*requestAnimationFrame/, "el JS se ejecuta tras el primer cuadro");
assert.doesNotMatch(salida, /<script[^>]*\bsrc=/, "sin script que se adelante al pintado");
console.log("pintado-rapido: ok");
