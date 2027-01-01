// La matrícula gratis terminó el 31 de diciembre de 2026: nada en el sitio puede volver a ofrecerla.
// Única excepción: server/codigoMatricula.ts, que solo responde a quien escribe un código válido.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { ESTATICOS_CON_VIGENCIA } from "../shared/prerender-routes";

const OFERTA = /(matr[ií]cula[^."<\n]{0,60}(gratis|gratuit|\$ ?0\b)|(gratis|gratuit)\w*[^."<\n]{0,40}matr[ií]cula|no pagan matr[ií]cula|matriculaGratis|hasta el 31 (de )?dic)/i;
const archivos = execFileSync("git", ["ls-files", "client/index.html", "client/public", "client/src", "server", "shared", "api/index.ts"])
  .toString().split("\n").filter((a) => /\.(tsx?|html|txt|xml|json|css)$/.test(a) && !a.includes("data/libros/") && a !== "server/codigoMatricula.ts");
assert.ok(archivos.length > 100);
for (const a of archivos) assert.doesNotMatch(readFileSync(a, "utf8"), OFERTA, a);
assert.match(readFileSync("client/public/llms.txt", "utf8"), /\*\*Matrícula\*\*: \{\{matricula\}\}/);

// Vercel: la función sirve esos archivos, con rewrite, y no quedan como estáticos.
const { rewrites } = JSON.parse(readFileSync("vercel.json", "utf8")) as { rewrites: { source: string; destination: string }[] };
for (const ruta of Object.keys(ESTATICOS_CON_VIGENCIA)) {
  assert.ok(rewrites.some((r) => r.source.replace("{/}?", "") === ruta && r.destination === "/api/handler.js"), `rewrite de ${ruta}`);
}
assert.match(readFileSync("script/build.ts", "utf8"), /process\.env\.VERCEL\) \{\s+for \(const archivo of Object\.values\(ESTATICOS_CON_VIGENCIA\)\) await rm\(`dist\/public\/\$\{archivo\}`\);/);
// El shell de reserva (app.html en Vercel, server/static.ts en Render) es estático: se le quita el plazo.
assert.match(readFileSync("script/build.ts", "utf8"), /writeFile\("dist\/public\/app\.html", limpiarFallback\(/);
console.log("matricula-gratis: ok");
