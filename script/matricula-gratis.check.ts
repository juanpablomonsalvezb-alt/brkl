// La matrícula gratis vence sola el 1 de enero de 2027 (hora de Chile): antes nada cambia, después ningún
// texto la ofrece y queda "Matrícula $30.000". Revisa los archivos reales con ambas fechas.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { aplicarPrecios, FIN_MATRICULA_GRATIS, matriculaGratisVigente, vencerMatriculaGratis } from "../shared/precios";
import { ESTATICOS_CON_VIGENCIA, PRERENDER_ROUTES, limpiarFallback, snapshotFile } from "../shared/prerender-routes";
import { reglaMatricula } from "../server/salesChatRoutes";

const antes = Date.parse("2026-12-31T23:59:59-03:00");
const despues = Date.parse("2027-01-01T00:00:00-03:00");
assert.equal(FIN_MATRICULA_GRATIS, despues);
assert.deepEqual([matriculaGratisVigente(antes), matriculaGratisVigente(despues)], [true, false]);

const OFERTA = /(matr[ií]cula[^."<\n]{0,60}(gratis|gratuit)|(gratis|gratuit)\w*[^."<\n]{0,40}matr[ií]cula|sin matrícula|gratis (si|para quienes))/i;
const DERECHO = /Quienes se inscribieron hasta el 31 de diciembre de 2026 no pagan matrícula\./g;
const archivos = [
  ...PRERENDER_ROUTES.map((r) => `client/public/prerendered/${snapshotFile(r)}`),
  ...Object.values(ESTATICOS_CON_VIGENCIA).map((a) => `client/public/${a}`),
];
let cambiados = 0;
for (const archivo of archivos) {
  const texto = aplicarPrecios(readFileSync(archivo, "utf8"));
  assert.equal(vencerMatriculaGratis(texto, antes), texto, `${archivo}: antes del corte no cambia`);
  const luego = vencerMatriculaGratis(texto, despues);
  // «sin matrícula» en Ruta PAES dice que el total no la incluye; no es la oferta.
  const sinDerecho = luego.replace(DERECHO, "").replace(/Total del módulo · sin matrícula/g, "");
  assert.ok(!sinDerecho.includes("31 de diciembre"), `${archivo}: queda el plazo`);
  assert.doesNotMatch(sinDerecho, OFERTA, `${archivo}: sigue ofreciendo matrícula gratis`);
  if (luego !== texto) { cambiados++; assert.match(luego, /Matrícula(\*\*:)? \$30\.000/, archivo); }
}
const retirado = readFileSync("client/public/blog/terminar-el-colegio-siendo-adulto/index.html", "utf8");
assert.doesNotMatch(retirado, /precio_adultos|matrícula|31 de diciembre/i);
assert.match(retirado, /noindex/);
assert.equal(cambiados, 5, "portada, admisión, formación, reembolso y llms.txt");
assert.match(vencerMatriculaGratis(aplicarPrecios(readFileSync("client/public/prerendered/reembolso.html", "utf8")), despues),
  /Matrícula \$30\.000\. Quienes se inscribieron hasta el 31 de diciembre de 2026 no pagan matrícula\./);
// Ningún otro archivo público menciona el plazo sin pasar por la función.
const { execFileSync } = await import("node:child_process");
const conPlazo = execFileSync("git", ["grep", "-l", "31 de diciembre", "--", "client/public"]).toString().split("\n").filter(Boolean);
assert.deepEqual(conPlazo.filter((a) => !archivos.includes(a)), []);

assert.match(reglaMatricula(antes), /Es gratis/);
assert.match(reglaMatricula(despues), /^Matrícula \$30\.000\./);
assert.doesNotMatch(reglaMatricula(despues), /Es gratis/);
for (const a of ["client/src/components/BloqueValor.tsx", "client/src/pages/Home.tsx", "client/src/pages/Legal.tsx", "server/notify.ts"]) {
  assert.match(readFileSync(a, "utf8"), /matriculaGratisVigente\(\)/, a);
}

// Vercel: la función sirve esos archivos, con rewrite, y no quedan como estáticos.
const { rewrites } = JSON.parse(readFileSync("vercel.json", "utf8")) as { rewrites: { source: string; destination: string }[] };
for (const ruta of Object.keys(ESTATICOS_CON_VIGENCIA)) {
  assert.ok(rewrites.some((r) => r.source.replace("{/}?", "") === ruta && r.destination === "/api/handler.js"), `rewrite de ${ruta}`);
}
assert.match(readFileSync("script/build.ts", "utf8"), /process\.env\.VERCEL\) \{\s+for \(const archivo of Object\.values\(ESTATICOS_CON_VIGENCIA\)\) await rm\(`dist\/public\/\$\{archivo\}`\);/);
// El shell de reserva (app.html en Vercel, server/static.ts en Render) es estático: se le quita el plazo.
assert.match(readFileSync("script/build.ts", "utf8"), /writeFile\("dist\/public\/app\.html", limpiarFallback\(/);
assert.match(readFileSync("client/index.html", "utf8"), /gratis hasta el 31 de diciembre/);
assert.doesNotMatch(limpiarFallback(readFileSync("client/index.html", "utf8")), /31 de diciembre/);
console.log("matricula-gratis: ok");
process.exit(0);
