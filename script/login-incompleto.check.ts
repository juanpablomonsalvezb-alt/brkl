// Una configuración de Google OAuth incompleta no debe tumbar el sitio público:
// el login queda deshabilitado y las rutas protegidas siguen respondiendo 401.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import express from "express";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "login-incompleto-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "x.db")}`;
for (const k of ["GOOGLE_CLIENT_SECRET", "GOOGLE_CALLBACK_URL", "PUBLIC_BASE_URL", "REPLIT_DEPLOYMENT"]) delete process.env[k];
process.env.GOOGLE_CLIENT_ID = "solo-el-id.apps.googleusercontent.com";

const errores: string[] = [];
const original = console.error;
console.error = (...a: unknown[]) => { errores.push(a.map(String).join(" ")); };

const { registerRoutes } = await import("../server/routes");
const app = express();
app.use(express.json());
const server = createServer(app);
try {
  await registerRoutes(server, app);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  assert.equal((await fetch(`${base}/api/health`)).status, 200, "el sitio sigue arriba");
  assert.equal((await fetch(`${base}/api/admin/users`)).status, 401, "lo protegido sigue cerrado");
  for (const [portal, titulo] of [["alumno", "Portal Alumno"], ["familia", "Portal Familia"]]) {
    const res = await fetch(`${base}/api/portal/${portal}`, { redirect: "manual" });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("cache-control"), "private, no-store");
    const pagina = await res.text();
    assert.ok(pagina.includes(`${titulo} aún no está disponible`));
    assert.match(pagina, /href="\/#inscripcion"/);
  }

  assert.ok(errores.some((e) => e.includes("Login deshabilitado")), "el error queda registrado");
} finally {
  console.error = original;
  server.close();
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log("login-incompleto: ok");
