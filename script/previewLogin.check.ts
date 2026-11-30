// Chequeo del acceso de prueba de Preview. Ejecutar: npm run check:vortice
import assert from "node:assert/strict";
import express from "express";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { previewTestLogin, registerPreviewLoginPages } from "../server/previewLogin";

const secret = "s".repeat(40);
const run = (env: Record<string, string>, headers: Record<string, string>) => {
  const mw = previewTestLogin(env as NodeJS.ProcessEnv);
  if (!mw) return "sin middleware";
  const req: any = { headers };
  mw(req, {} as any, () => {});
  return req.user?.id ?? null;
};
const preview = { VERCEL_ENV: "preview", PREVIEW_TEST_LOGIN_SECRET: secret };
const ok = { "x-preview-secret": secret, "x-preview-user": "ficticio-estudiante" };

// Fuera de Preview, o sin secreto suficiente: no existe.
assert.equal(run({ VERCEL_ENV: "production", PREVIEW_TEST_LOGIN_SECRET: secret }, ok), "sin middleware");
assert.equal(run({ PREVIEW_TEST_LOGIN_SECRET: secret }, ok), "sin middleware");
assert.equal(run({ VERCEL_ENV: "preview" }, ok), "sin middleware");
assert.equal(run({ VERCEL_ENV: "preview", PREVIEW_TEST_LOGIN_SECRET: "corto" }, ok), "sin middleware");

// En Preview: solo con secreto exacto y cuenta ficticia.
assert.equal(run(preview, ok), "ficticio-estudiante");
assert.equal(run(preview, { ...ok, "x-preview-secret": secret + "x" }), null);
assert.equal(run(preview, { ...ok, "x-preview-secret": "" }), null);
assert.equal(run(preview, { ...ok, "x-preview-user": "admin-real" }), null);
assert.equal(run(preview, { ...ok, "x-preview-user": "ficticio-x; drop" }), null);

// Cookie firmada (navegador): válida solo con la firma del secreto y cuenta ficticia.
const { createHmac } = await import("node:crypto");
const firma = (contenido: string, s = secret) => createHmac("sha256", s).update(contenido).digest("hex");
const conCookie = (valor: string) => run(preview, { cookie: `otra=1; brkl_preview=${encodeURIComponent(valor)}` });
const ahora = Math.floor(Date.now() / 1000);
const expira = ahora + 3600;
const contenido = `ficticio-tutor.${expira}`;
const vigente = `${contenido}.${firma(contenido)}`;
assert.equal(conCookie(vigente), "ficticio-tutor");
assert.equal(conCookie(`${contenido}.${firma(contenido, "x".repeat(40))}`), null, "firma con otro secreto");
assert.equal(conCookie(`ficticio-admin.${expira}.${firma(contenido)}`), null, "firma de otra cuenta");
assert.equal(conCookie(`admin.${expira}.${firma(`admin.${expira}`)}`), null, "cuenta no ficticia");
const vencido = `ficticio-tutor.${ahora - 60}`;
assert.equal(conCookie(`${vencido}.${firma(vencido)}`), null, "cookie vencida");
assert.equal(conCookie(`ficticio-tutor.${expira + 60}.${firma(contenido)}`), null, "vigencia alterada");
assert.equal(conCookie(`ficticio-tutor.${firma("ficticio-tutor")}`), null, "formato anterior sin vigencia");
assert.equal(run({ VERCEL_ENV: "production", PREVIEW_TEST_LOGIN_SECRET: secret }, { cookie: `brkl_preview=${vigente}` }), "sin middleware");

const app = express();
app.use(express.urlencoded({ extended: false }));
registerPreviewLoginPages(app, preview);
const server = createServer(app);
await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
try {
  const html = await (await fetch(`${base}/api/preview/entrar?returnTo=%2Ffamilia`)).text();
  assert.match(html, /name="returnTo" value="\/familia"/);
  const entrar = (cuenta: string, returnTo = "") => fetch(`${base}/api/preview/entrar`, {
    method: "POST", body: new URLSearchParams({ cuenta, returnTo }), redirect: "manual",
  });
  const familia = await entrar("ficticio-apoderado", "/familia");
  assert.equal(familia.status, 303);
  assert.equal(familia.headers.get("location"), "/familia");
  assert.equal((await entrar("ficticio-estudiante", "/vortice")).headers.get("location"), "/vortice");
  assert.equal((await entrar("ficticio-apoderado", "//example.test")).headers.get("location"), "/vortice");
  assert.equal((await entrar("ficticio-admin")).headers.get("location"), "/barkley-admin");
  assert.equal((await entrar("cuenta-real", "/familia")).status, 400);
} finally {
  server.close();
}
console.log("previewLogin: ok");
