// Prueba de integración local. Solo el proveedor externo de identidad es un fixture.
// OAuth, sesiones, autorización, consultas y respuestas de Vórtice son del repositorio.
// Tras npm run build: NODE_ENV=test node_modules/.bin/tsx script/vortice-admin-http.integration.ts
import assert from "node:assert/strict";
import { generateKeyPairSync, randomBytes, sign } from "node:crypto";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import express from "express";
import puppeteer, { type Page } from "puppeteer";
import { eq } from "drizzle-orm";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { assertBaseLocal } from "../server/dbGuard";

assertBaseLocal(process.env, ":memory:");
for (const name of ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "REPLIT_DEPLOYMENT"]) {
  assert.ok(!(name in process.env), "Ejecutar en entorno de prueba sin credenciales OAuth");
}
assert.equal(process.env.NODE_ENV, "test");
const directorioDb = await mkdtemp(path.join(tmpdir(), "vortice-admin-http-"));
process.env.TEST_DATABASE_URL = `file:${path.join(directorioDb, "fixture.db")}`;

const { db, client } = await import("../server/db");
const { setupGoogleAuth } = await import("../server/googleAuth");
const { registerRoutes } = await import("../server/routes");
const app = express();
const server = createServer(app);
let browser: Awaited<ReturnType<typeof puppeteer.launch>> | undefined;

try {
  // Crear exclusivamente el esquema del archivo efímero. El login abre
  // transacciones y el almacén de sesiones debe ver el mismo esquema.
  const ddl = await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema));
  for (const statement of ddl) await client.execute(statement);
  const sinAsignaturas = { id: "8b", name: "8.º Básico", programType: "menores" as const };
  await db.insert(schema.levels).values([
    { id: "7b", name: "7.º Básico", programType: "menores", sortOrder: 0 },
    { ...sinAsignaturas, sortOrder: 1 },
    { id: "nb1", name: "Nivel Básico 1 (adultos)", programType: "adultos" },
  ]);
  await db.insert(schema.subjects).values([
    { id: "mat", slug: "matematica", name: "Matemática" },
    { id: "his", slug: "historia", name: "Historia" },
  ]);
  const historia = { id: "ls-his", levelId: "7b", subjectId: "his" };
  await db.insert(schema.levelSubjects).values([{ id: "ls-mat", levelId: "7b", subjectId: "mat" }, historia]);
  const objetivoVacio = { id: "oa-vacio", title: "Fracciones", code: "OA 2", levelSubjectId: "ls-mat", weekNumber: 2 };
  await db.insert(schema.learningObjectives).values([
    { id: "oa-mat", title: "Números enteros", code: "OA 1", levelSubjectId: "ls-mat", weekNumber: 1 },
    objetivoVacio,
  ]);
  await db.insert(schema.weeklyResources).values({
    id: "recurso-mat", learningObjectiveId: "oa-mat", title: "Video de números enteros", resourceType: "video",
  });
  await db.insert(schema.moduleEvaluations).values({
    id: "eval-mat", learningObjectiveId: "oa-mat", evaluationNumber: 2, title: "Cierre de números enteros", releaseWeek: 2,
  });

  await new Promise<void>((resolve, reject) => server.once("error", reject).listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const clientId = "vortice-admin-test";
  let identidad: "admin" | "student" = "student";
  let nonce = "";

  const fetchProveedor: typeof fetch = async (input) => {
    const url = String(input);
    if (url === "https://www.googleapis.com/oauth2/v3/certs") {
      return Response.json({ keys: [{ ...publicKey.export({ format: "jwk" }), kid: "test", alg: "RS256", use: "sig" }] });
    }
    const perfil = { sub: `fixture-${identidad}`, email: `${identidad}@example.test`, email_verified: true };
    if (url === "https://openidconnect.googleapis.com/v1/userinfo") return Response.json(perfil);
    assert.equal(url, "https://oauth2.googleapis.com/token");
    const header = Buffer.from(JSON.stringify({ alg: "RS256", kid: "test" })).toString("base64url");
    const claims = Buffer.from(JSON.stringify({
      ...perfil, iss: "https://accounts.google.com", aud: clientId,
      exp: Math.floor(Date.now() / 1000) + 600, nonce,
    })).toString("base64url");
    const message = `${header}.${claims}`;
    const signature = sign("RSA-SHA256", Buffer.from(message), privateKey).toString("base64url");
    return Response.json({ access_token: "fixture", id_token: `${message}.${signature}` });
  };
  await setupGoogleAuth(app, {
    env: {
      NODE_ENV: "test",
      GOOGLE_CLIENT_ID: clientId,
      GOOGLE_CLIENT_SECRET: randomBytes(32).toString("hex"),
      GOOGLE_CALLBACK_URL: `${base}/api/callback`,
      SESSION_SECRET: randomBytes(32).toString("hex"),
      ADMIN_EMAILS: "admin@example.test",
    },
    sessionClient: client,
    fetchImpl: fetchProveedor,
  });
  await registerRoutes(server, app);
  const assets = path.resolve("dist/public");
  app.use(express.static(assets));
  const html = (await readFile(path.join(assets, "index.html"), "utf8"))
    .replace("</head>", '<meta name="vortice-local-review" content="fixtures"></head>');
  app.get("/vortice/admin", (_req, res) => res.type("html").send(html));

  const routes = [
    "resumen", "niveles/7b/asignaturas", "asignaturas/ls-mat/objetivos", "objetivos/oa-mat/contenido",
  ].map((route) => `/api/admin/vortice/institucional/${route}`);
  browser = await puppeteer.launch({
    headless: true,
    args: ["--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1", "--no-proxy-server"],
  });
  const capturas = process.env.VORTICE_ADMIN_CAPTURAS;
  if (capturas) await mkdir(capturas, { recursive: true });
  const capturar = async (page: Page, nombre: string, selector?: string) => {
    if (!capturas) return;
    const archivo = path.join(capturas, `${nombre}.png`) as `${string}.png`;
    if (selector) await (await page.waitForSelector(selector))!.screenshot({ path: archivo });
    else await page.screenshot({ path: archivo, fullPage: true });
  };
  const waitText = (page: Page, selector: string, value: string) =>
    page.waitForFunction((sel, v) => [...document.querySelectorAll(sel)].some((el) => el.textContent?.includes(v)), {}, selector, value);
  const clickText = async (page: Page, selector: string, value: string) => {
    await waitText(page, selector, value);
    const handle = await page.evaluateHandle((sel, v) =>
      [...document.querySelectorAll(sel)].find((el) => el.textContent?.includes(v)), selector, value);
    const button = handle.asElement();
    assert.ok(button, `No se encontró el control: ${value}`);
    try { await button.click(); } finally { await handle.dispose(); }
  };
  async function abrir(rol?: typeof identidad) {
    const context = await browser!.createBrowserContext();
    const page = await context.newPage();
    await page.setViewport({ width: 1440, height: 1100 });
    if (rol) {
      identidad = rol;
      const redirect = page.waitForResponse((response) => response.url().startsWith(`${base}/api/login`) && response.status() === 302);
      const navegar = page.goto(`${base}/api/login?returnTo=/vortice/admin`).catch(() => null);
      const autorizacion = new URL((await redirect).headers().location);
      assert.equal(autorizacion.origin, "https://accounts.google.com");
      nonce = autorizacion.searchParams.get("nonce")!;
      const state = autorizacion.searchParams.get("state")!;
      await navegar;
      const callback = page.waitForResponse((res) => res.url().startsWith(`${base}/api/callback`));
      await page.goto(`${base}/api/callback?${new URLSearchParams({ state, code: "fixture" })}`);
      assert.equal((await callback).status(), 302);
    } else {
      assert.equal((await page.goto(`${base}/vortice/admin`))?.status(), 200);
    }
    return page;
  }
  for (const [rol, status, heading] of [
    [undefined, 401, "Inicia sesión"],
    ["student", 403, "Acceso administrativo requerido"],
    ["admin", 200, "Dirección académica"],
  ] as const) {
    const page = await abrir(rol);
    await waitText(page, "h1", heading);
    const resultados = await page.evaluate(async (paths) => Promise.all(paths.map(async (url) => {
      const res = await fetch(url);
      return { status: res.status, body: await res.json() };
    })), routes);
    assert.deepEqual(resultados.map((r) => r.status), [status, status, status, status]);
    console.log(`HTTP ${rol ?? "sin sesión"}: ${resultados.map((r) => r.status).join(", ")}`);
    if (rol !== "admin") {
      assert.ok(resultados.every((r) => !("estructura" in r.body) && !("items" in r.body) && !("recursos" in r.body)));
      await page.browserContext().close();
      continue;
    }
    assert.equal(resultados[0].body.actividad.matriculas, 0);
    assert.equal(resultados[0].body.actividad.evaluacionesAprobadas, 0);
    assert.equal(resultados[0].body.estructura.objetivos, 2);
    await capturar(page, "01-inicio");
    await capturar(page, "02-navegacion", ".vxa-sidebar");

    const headingFocused = () => page.evaluate(() => document.activeElement?.tagName === "H1");
    const nav = ".vxa-nav-group a";
    const ir = async (label: string) => {
      await clickText(page, nav, label);
      await waitText(page, "h1", label === "Inicio" ? "Dirección académica" : label);
    };
    await ir("Preparación institucional");
    assert.ok(await headingFocused());
    await waitText(page, ".vxa-readiness-row", "Sin verificar");
    await waitText(page, ".vxa-readiness-row", "cierre histórico");
    await capturar(page, "07-preparacion");
    await ir("Actividad estudiantil");
    await waitText(page, ".vxa-info", "Aún no hay matrículas");
    await capturar(page, "08-actividad");
    await page.goBack();
    await waitText(page, "h1", "Preparación institucional");
    await ir("Estructura académica");
    assert.equal(await page.$$(".vxa-level-grid .vxa-level").then((items) => items.length), 12);
    assert.equal(await page.$$(".vxa-level-grid button.vxa-level").then((items) => items.length), 2);
    assert.equal(await page.$$(".vxa-level-grid [data-previsto]").then((items) => items.length), 10);
    await waitText(page, ".vxa-level-grid", "4.º Medio");
    await clickText(page, ".vxa-secondary summary", "Catálogo fuera del alcance regular");
    await waitText(page, ".vxa-outside", "Nivel Básico 1 (adultos)");
    await capturar(page, "03-doce-niveles");

    const nivel = ".vxa-level";
    const fila = ".vxa-list-row";
    const alerta = ".vxa-query-error";
    const verificarError = async (selector: string, label: string, sufijo: string, status: number) => {
      const respuesta = page.waitForResponse((res) => res.url() === base + sufijo ||
        res.url().startsWith(base + sufijo + "?"));
      await clickText(page, selector, label);
      assert.equal((await respuesta).status(), status);
      await waitText(page, alerta, status === 403 ? "no tiene permiso" : "No pudimos cargar");
      assert.ok(await page.$(".vxa-explorer"));
    };
    await db.delete(schema.levels).where(eq(schema.levels.id, "8b"));
    await verificarError(nivel, "8.º Básico", routes[1].replace("/7b/", "/8b/"), 404);
    await capturar(page, "12-error");
    await db.insert(schema.levels).values(sinAsignaturas);
    await clickText(page, `${alerta} button`, "Reintentar");
    await waitText(page, ".vxa-empty", "no tiene asociaciones");
    await clickText(page, ".vxa-explorer-head button", "Volver");
    await clickText(page, nivel, "7.º Básico");
    await waitText(page, fila, "Historia");
    await capturar(page, "04-explorador");
    await db.delete(schema.levelSubjects).where(eq(schema.levelSubjects.id, historia.id));
    await verificarError(fila, "Historia", routes[2].replace("ls-mat", "ls-his"), 404);
    await db.insert(schema.levelSubjects).values(historia);
    await clickText(page, `${alerta} button`, "Reintentar");
    await waitText(page, ".vxa-empty", "No hay objetivos");
    await clickText(page, fila, "Matemática");
    await waitText(page, fila, "Fracciones");
    await capturar(page, "05-asignatura");
    await db.delete(schema.learningObjectives).where(eq(schema.learningObjectives.id, objetivoVacio.id));
    await verificarError(fila, "Fracciones", routes[3].replace("oa-mat", "oa-vacio"), 404);
    await db.insert(schema.learningObjectives).values(objetivoVacio);
    await clickText(page, `${alerta} button`, "Reintentar");
    await waitText(page, ".vxa-detail", "Sin recursos asociados.");
    await waitText(page, ".vxa-detail", "Sin evaluaciones asociadas.");
    await capturar(page, "13-sin-registros");

    const perfil = await db.query.userProfiles.findFirst({ where: eq(schema.userProfiles.role, "admin") });
    assert.ok(perfil);
    await db.update(schema.userProfiles).set({ role: "student" }).where(eq(schema.userProfiles.id, perfil.id));
    await verificarError(fila, "Números enteros", routes[3], 403);
    assert.equal(await page.$(`${alerta} button`), null);
    await capturar(page, "14-sin-permiso");
    await db.update(schema.userProfiles).set({ role: "admin" }).where(eq(schema.userProfiles.id, perfil.id));
    await clickText(page, fila, "Fracciones");
    await clickText(page, fila, "Números enteros");
    await waitText(page, ".vxa-detail", "Video de números enteros");
    await waitText(page, ".vxa-detail", "Cierre de números enteros");
    await capturar(page, "06-recursos-y-evaluaciones");
    assert.ok(await page.$(".vxa-sidebar"));
    await ir("Inicio");
    await page.setViewport({ width: 1280, height: 800 });
    await capturar(page, "09-notebook");
    for (const [width, height] of [[1440, 1100], [1280, 800], [820, 1180], [390, 844], [320, 720]]) {
      await page.setViewport({ width, height });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `Desborde en ${width}px`);
    }
    await page.setViewport({ width: 820, height: 1180 });
    await capturar(page, "10-tablet");
    await page.setViewport({ width: 390, height: 844 });
    await capturar(page, "11-movil");
    const menu = ".vxa-menu";
    await page.focus(menu);
    await page.keyboard.press("Enter");
    assert.equal(await page.$eval(menu, (el) => el.getAttribute("aria-expanded")), "true");
    await page.keyboard.press("Escape");
    assert.equal(await page.$eval(menu, (el) => el.getAttribute("aria-expanded")), "false");
    await page.keyboard.press("Enter");
    await ir("Estructura académica");
    await clickText(page, nivel, "7.º Básico");
    await clickText(page, fila, "Matemática");
    await clickText(page, fila, "Números enteros");
    await waitText(page, ".vxa-detail", "Video de números enteros");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
    assert.equal(await page.$eval('[data-pane="objetivos"]', (el) => getComputedStyle(el).display), "none");
    await capturar(page, "15-movil-explorador");
    await clickText(page, ".vxa-explorer-head button", "Volver");
    assert.notEqual(await page.$eval('[data-pane="objetivos"]', (el) => getComputedStyle(el).display), "none");
    await page.setViewport({ width: 1440, height: 1100 });
    await ir("Actividad estudiantil");
    const estudiante = await db.query.users.findFirst({ where: eq(schema.users.email, "student@example.test") });
    assert.ok(estudiante);
    await db.insert(schema.evaluationProgress).values([
      { userId: estudiante.id, evaluationId: "eval-mat", completedAt: new Date(), passed: true, score: 80 },
      { userId: estudiante.id, evaluationId: "eval-mat", completedAt: new Date(), passed: false, score: 25 },
      { userId: estudiante.id, evaluationId: "eval-mat", completedAt: new Date(), passed: false,
        answersJson: '{"estado":"pendiente_revision"}' },
    ]);
    await page.reload();
    for (const [label, valor] of [
      ["Evaluaciones realizadas", "3"], ["Resultados registrados", "2"],
      ["Evaluaciones aprobadas", "1"], ["Evaluaciones reprobadas", "1"],
    ]) {
      await waitText(page, ".vxa-activity > div", label + valor);
    }
    console.log("Actividad: 3 entregas, 2 resultados, 1 aprobación, 1 reprobación.");
    console.log("Navegador: datos, tres 404 con recuperación, vacíos y 403 dentro del explorador.");
    console.log("Navegación: doce niveles, enlaces, historial, teclado, y cinco anchos sin desborde.");
  }
} finally {
  await browser?.close();
  if (server.listening) await new Promise<void>((resolve) => server.close(() => resolve()));
  client.close();
  await rm(directorioDb, { recursive: true });
}
