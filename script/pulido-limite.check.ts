// Un 429 sin JSON no muestra SyntaxError, y la rama de Replit también marca el acceso como disponible.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { mensajeLimite } from "../client/src/lib/mensajeLimite";

const POR_DEFECTO = "Ya usaste el intento de hoy.";
assert.equal(await mensajeLimite(new Response("<html>Too Many Requests</html>", { status: 429 })), POR_DEFECTO);
assert.equal(await mensajeLimite(new Response("", { status: 429 })), POR_DEFECTO);
assert.equal(await mensajeLimite(Response.json({}, { status: 429 })), POR_DEFECTO);
assert.equal(await mensajeLimite(Response.json({ message: "Mañana" }, { status: 429 })), "Mañana");

for (const archivo of ["client/src/components/EvaluationQuiz.tsx", "client/src/pages/CoursePlayer.tsx"]) {
  assert.match(readFileSync(archivo, "utf8"), /res\.status === 429[\s\S]{0,160}mensajeLimite\(res\)/, archivo);
}
// ponytail: comprobación del texto; setupAuth de Replit necesita su proveedor OIDC en red.
assert.match(readFileSync("server/routes.ts", "utf8"),
  /await setupAuth\(app\);\s+app\.set\("googleOAuthDisponible", true\);/);
console.log("pulido-limite: ok");
