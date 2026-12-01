// Recorrido de estudiante con navegador, OAuth de prueba y base temporal local:
// portal, permisos, lección, retomar avance, autonomía 7/10 y 6/10.
// Tras npm run build: env -u TURSO_DATABASE_URL -u TURSO_AUTH_TOKEN NODE_ENV=test node_modules/.bin/tsx script/vortice-recorrido-estudiante.integration.ts
import "./lib/relojAbril2027";
import assert from "node:assert/strict";
import { generateKeyPairSync, randomBytes, sign } from "node:crypto";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import express from "express";
import puppeteer, { type Page } from "puppeteer";
import { eq, inArray } from "drizzle-orm";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { users } from "../shared/models/auth";
import { assertBaseLocal } from "../server/dbGuard";

assertBaseLocal(process.env, ":memory:");
const dir = await mkdtemp(path.join(tmpdir(), "vortice-recorrido-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "fixture.db")}`;
const { db, client } = await import("../server/db");
const { setupGoogleAuth } = await import("../server/googleAuth");
const { registerRoutes } = await import("../server/routes");
const { migrar } = await import("../server/migrar");
const { sembrarLeccionesAulaUniversalSql } = await import("../server/aulaUniversalDb");
const { enrollStudentInLevel } = await import("../server/matricula");
const { BANCO_PRACTICA_INDEPENDIENTE_PILOTO: BANCO } = await import("../server/bancoPracticaPiloto");
const app = express();
app.use(express.json());
const server = createServer(app);
let browser: any;
const log = (...a: unknown[]) => console.log(...a);
try {
  const ddl = await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema));
  for (const s of ddl) await client.execute(s);
  await migrar(client);
  await db.insert(schema.levels).values({ id: "5b", name: "5.º Básico", programType: "menores", sortOrder: 5 });
  await db.insert(schema.subjects).values({ id: "mat", slug: "matematica", name: "Matemática" });
  await db.insert(schema.levelSubjects).values({ id: "ls-mat-5b", levelId: "5b", subjectId: "mat" });
  await sembrarLeccionesAulaUniversalSql(client);

  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  const port = (server.address() as AddressInfo).port;
  const base = `http://127.0.0.1:${port}`;
  const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const clientId = "recorrido-test";
  let identidad = "alumno", nonce = "";
  const fetchImpl: typeof fetch = async (input) => {
    const url = String(input);
    if (url === "https://www.googleapis.com/oauth2/v3/certs") return Response.json({ keys: [{ ...publicKey.export({ format: "jwk" }), kid: "t", alg: "RS256", use: "sig" }] });
    const perfil = { sub: `fixture-${identidad}`, email: `${identidad}@example.test`, email_verified: true, given_name: "Prueba" };
    if (url === "https://openidconnect.googleapis.com/v1/userinfo") return Response.json(perfil);
    const h = Buffer.from(JSON.stringify({ alg: "RS256", kid: "t" })).toString("base64url");
    const c = Buffer.from(JSON.stringify({ ...perfil, iss: "https://accounts.google.com", aud: clientId, exp: Math.floor(Date.now() / 1000) + 600, nonce })).toString("base64url");
    return Response.json({ access_token: "f", id_token: `${h}.${c}.${sign("RSA-SHA256", Buffer.from(`${h}.${c}`), privateKey).toString("base64url")}` });
  };
  await setupGoogleAuth(app, { env: { NODE_ENV: "test", GOOGLE_CLIENT_ID: clientId, GOOGLE_CLIENT_SECRET: randomBytes(32).toString("hex"), GOOGLE_CALLBACK_URL: `${base}/api/callback`, SESSION_SECRET: randomBytes(32).toString("hex"), ADMIN_EMAILS: "admin@example.test" }, sessionClient: client, fetchImpl });
  await registerRoutes(server, app);
  const assets = path.resolve("dist/public");
  app.use(express.static(assets, { redirect: false }));
  app.use((req, res, next) => req.method === "GET" && !req.path.startsWith("/api") ? res.sendFile(path.join(assets, "index.html")) : next());

  browser = await puppeteer.launch({ headless: true, pipe: true, args: ["--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1", "--no-proxy-server"] });
  const caps = process.env.CAPS ?? dir;
  const shot = (p: Page, n: string) => p.screenshot({ path: path.join(caps, `${n}.png`) as `${string}.png` });
  const texto = (p: Page) => p.evaluate(() => document.body.innerText);
  const espera = async (p: Page, v: string) => {
    try { await p.waitForFunction((x) => document.body.innerText.toLowerCase().includes(x.toLowerCase()), { timeout: 8000 }, v); }
    catch { await shot(p, "fallo"); log("FALTA:", v, "URL:", p.url(), "\n", (await texto(p)).slice(0, 1500)); throw new Error(`no aparece: ${v}`); }
  };
  const clic = async (p: Page, v: string) => {
    await espera(p, v);
    const ok = await p.evaluate((x) => {
      const els = [...document.querySelectorAll<HTMLElement>("button,a,[role=tab]")].filter((e) => e.offsetParent !== null && !(e as HTMLButtonElement).disabled);
      const el = els.find((e) => e.innerText.trim() === x) ?? els.find((e) => e.innerText.toLowerCase().includes(x.toLowerCase()));
      el?.click(); return Boolean(el);
    }, v);
    assert.ok(ok, `sin control clicable: ${v}`);
    await new Promise((r) => setTimeout(r, 350));
  };
  const estado = (p: Page, url: string) => p.evaluate(async (u) => (await fetch(u)).status, url);
  const login = async (p: Page, portal?: "alumno" | "familia") => {
    let destino = "";
    await p.setRequestInterception(true);
    const interceptar = (r: any) => {
      if (r.url().startsWith("https://accounts.google.com")) { destino = r.url(); void r.respond({ status: 200, contentType: "text/html", body: "ok" }); }
      else void r.continue();
    };
    p.on("request", interceptar);
    try {
      if (portal) {
        await p.goto(`${base}/`, { waitUntil: "domcontentloaded" });
        const enlace = `a[href="/api/portal/${portal}"]`;
        await p.waitForSelector(enlace, { visible: true });
        await Promise.all([p.waitForNavigation(), p.click(enlace)]);
      } else {
        await p.goto(`${base}/api/login`);
      }
    } catch (error) {
      p.off("request", interceptar);
      await p.setRequestInterception(false);
      throw error;
    }
    const u = new URL(destino);
    nonce = u.searchParams.get("nonce")!;
    await p.goto(`${base}/api/callback?${new URLSearchParams({ state: u.searchParams.get("state")!, code: "f" })}`);
    p.off("request", interceptar);
    await p.setRequestInterception(false);
    if (portal) assert.equal(new URL(p.url()).pathname, portal === "familia" ? "/familia" : "/vortice");
  };
  const errores: string[] = [];
  const nueva = async () => {
    const ctx = await browser.createBrowserContext();
    const p: Page = await ctx.newPage();
    await p.setViewport({ width: 1280, height: 900 });
    p.on("pageerror", (e) => errores.push(String(e)));
    p.on("response", (r) => { if (r.url().includes("/api/") && r.status() >= 500) errores.push(`${r.status()} ${r.url()}`); });
    return p;
  };

  // 1. Anónimo
  let p = await nueva();
  await p.goto(`${base}/`, { waitUntil: "domcontentloaded" });
  await espera(p, "PORTAL ALUMNO");
  assert.equal(await p.$eval('a[href="/api/portal/alumno"]', a => a.textContent?.trim()), "PORTAL ALUMNO");
  assert.equal(await p.$eval('a[href="/api/portal/familia"]', a => a.textContent?.trim()), "PORTAL FAMILIA");
  await p.goto(`${base}/vortice`, { waitUntil: "domcontentloaded" });
  await espera(p, "Iniciar sesión");
  assert.deepEqual([await estado(p, "/api/vortice/aula/piloto"), await estado(p, "/api/admin/vortice/institucional/resumen")], [401, 401]);
  assert.equal(await estado(p, "/api/vortice/aula/retomar"), 401);

  // 2. Alumno sin matrícula, luego matriculado
  await login(p, "alumno");
  assert.equal(await estado(p, "/api/vortice/aula/piloto"), 403);
  assert.equal(await estado(p, "/api/vortice/aula/retomar"), 403);
  await p.goto(`${base}/vortice`, { waitUntil: "domcontentloaded" });
  await espera(p, "Aún no tienes asignaturas");
  const [u] = await db.select().from(users).where(eq(users.email, "alumno@example.test"));
  await enrollStudentInLevel(db, u.id, "5b");
  const [perfil] = await db.select().from(schema.userProfiles).where(eq(schema.userProfiles.userId, u.id));
  log("2 rol:", perfil.role, "aula:", await estado(p, "/api/vortice/aula/piloto"), "admin:", await estado(p, "/api/admin/vortice/institucional/resumen"));
  assert.equal(perfil.role, "student");
  assert.deepEqual([await estado(p, "/api/vortice/aula/piloto"), await estado(p, "/api/admin/vortice/institucional/resumen")], [200, 403]);
  // Avance de la asignatura con calendario y evaluación de cierre reales.
  await p.setViewport({ width: 1440, height: 900 });
  const curso = `${base}/course/5b-matematica`;
  await p.goto(curso, { waitUntil: "domcontentloaded" });
  const avance = 'section[aria-labelledby="course-progress-title"]';
  const calendario = await p.evaluate(async () => {
    const res = await fetch("/api/level-subjects/5b-matematica/calendar");
    if (!res.ok) throw new Error(`Calendario HTTP ${res.status}`);
    return res.json() as Promise<{ modules: unknown[] }>;
  });
  const total = calendario.modules.length;
  assert.ok(total > 0, "la base de prueba debe devolver módulos");
  await espera(p, `0 de ${total} módulos completados`);
  assert.match(await p.$eval(avance, (e) => e.textContent ?? ""), /0%/);
  assert.doesNotMatch(await texto(p), /Tiempo de Conexión|15\.8h/i);

  const [objetivo] = await db.insert(schema.learningObjectives).values({
    levelSubjectId: "ls-mat-5b", code: "FIXTURE", title: "Objetivo de prueba", weekNumber: 1,
  }).returning();
  const [evaluacionProceso] = await db.insert(schema.moduleEvaluations).values({
    learningObjectiveId: objetivo.id, evaluationNumber: 1, evaluationFunction: "proceso",
    title: "Evaluación de prueba", releaseWeek: 1,
    questionsJson: JSON.stringify([{ id: 1, question: "¿Cuánto es 2 + 2?", options: ["3", "4"], correctAnswer: 1 }]),
  }).returning();
  const [cierre] = await db.insert(schema.moduleEvaluations).values({
    learningObjectiveId: objetivo.id, evaluationNumber: 4, evaluationFunction: "modulo",
    title: "Cierre de prueba", releaseWeek: 2,
  }).returning();
  await db.insert(schema.evaluationProgress).values({
    userId: u.id, evaluationId: cierre.id, completedAt: new Date(), passed: true,
  });
  await p.reload({ waitUntil: "domcontentloaded" });
  await espera(p, `1 de ${total} módulos completados`);
  assert.ok((await p.$eval(avance, (e) => e.textContent ?? "")).includes(`${Math.round(100 / total)}%`));
  const avanzarEvaluacion = '[data-testid="next-evaluation"]';
  await p.waitForSelector('[data-testid="evaluation-carousel-0"]', { visible: true });
  await p.click(avanzarEvaluacion);
  const abrirEvaluacion = '[data-testid="evaluation-carousel-1"]';
  await p.waitForSelector(abrirEvaluacion, { visible: true });
  await p.click(abrirEvaluacion);
  await p.waitForSelector('[data-testid="question-text"]');
  await p.click('[data-testid="option-0"]');
  await p.click('[data-testid="submit-evaluation-button"]');
  await espera(p, "No aprobado");
  await p.click('[data-testid="close-results-button"]');
  await p.click(abrirEvaluacion);
  await espera(p, "Intento de hoy utilizado");
  assert.equal(await p.$('[data-testid="question-text"]'), null);
  log("2 avance de asignatura y aviso de intento diario: ok");

  // Separar la evaluación de prueba del recorrido original de Aula.
  const evaluacionesDePrueba = [evaluacionProceso.id, cierre.id];
  await db.delete(schema.learningEvents).where(inArray(schema.learningEvents.referencia, evaluacionesDePrueba));
  await db.delete(schema.evaluationProgress).where(inArray(schema.evaluationProgress.evaluationId, evaluacionesDePrueba));
  await db.delete(schema.moduleEvaluations).where(inArray(schema.moduleEvaluations.id, evaluacionesDePrueba));
  await db.delete(schema.learningObjectives).where(eq(schema.learningObjectives.id, objetivo.id));
  await p.setViewport({ width: 1280, height: 900 });

  await db.update(schema.levelSubjects).set({ deliveryMode: "legacy" }).where(eq(schema.levelSubjects.id, "ls-mat-5b"));
  await p.goto(`${base}/vortice`, { waitUntil: "domcontentloaded" });
  await clic(p, "Ver mis asignaturas");
  await espera(p, "Sin contenido aún");
  assert.equal(new URL(p.url()).hash, "#asignaturas");
  await p.waitForFunction(() => {
    const image = document.querySelector<HTMLImageElement>(".ini-card img");
    return image?.complete && image.naturalWidth > 0;
  });
  await p.setViewport({ width: 390, height: 844 });
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth === window.innerWidth));
  await p.setViewport({ width: 1280, height: 900 });
  await db.update(schema.levelSubjects).set({ deliveryMode: "aula_universal" }).where(eq(schema.levelSubjects.id, "ls-mat-5b"));
  await p.goto(`${base}/vortice`, { waitUntil: "domcontentloaded" });
  await shot(p, "01-inicio");
  const cuenta = 'button[aria-label^="Mi cuenta y preferencias"]';
  for (const width of [1280, 390]) {
    await p.setViewport({ width, height: 844 });
    await p.waitForSelector(cuenta, { visible: true });
    await p.click(cuenta);
    await p.waitForSelector('[aria-label="Mi cuenta"]', { visible: true });
    const menu = await p.$eval('[aria-label="Mi cuenta"]', (el) => {
      const box = el.getBoundingClientRect();
      return { width: box.width, height: box.height, right: box.right, text: el.textContent ?? "" };
    });
    assert.ok(menu.width <= 290 && menu.height < 240 && menu.right <= width);
    assert.match(menu.text, /Preferencias de lectura/);
    assert.doesNotMatch(menu.text, /Calendario|Portafolio/);
    await p.keyboard.press("Escape");
    await p.waitForSelector('[aria-label="Mi cuenta"]', { hidden: true });
    assert.ok(await p.$eval(cuenta, (el) => el === document.activeElement));
  }
  await p.setViewport({ width: 1280, height: 900 });
  assert.deepEqual(await p.evaluate(async () => (await fetch("/api/vortice/aula/retomar")).json()), { oaId: null });
  await clic(p, "Abrir Aula Universal");
  await espera(p, "Empezar en Aprende");
  const codigos = (await (await p.evaluate(async () => (await fetch("/api/vortice/aula/piloto")).json()) as any)).lecciones.map((l: any) => l.oaId);
  log("2 url:", p.url().replace(base, ""), "objetivos:", codigos.join(","));
  await shot(p, "02-aula");

  await clic(p, "Estudiar esto en Together");
  const meta = await p.$eval<HTMLInputElement>("#together-meta", (input) => input.value);
  assert.ok(meta.trim(), "Together recibe el título de la lección");
  await p.locator("#together-meta").fill("Resolver los primeros tres ejercicios");
  await clic(p, "Fondo quieto");
  assert.equal(await p.$("video"), null);
  await clic(p, "Entrar a la sala");
  await espera(p, "1 conexión activa");
  const [pulso] = await db.select().from(schema.togetherPresence);
  assert.equal(pulso.displayName, "Anónimo");
  assert.equal(pulso.subject, null);
  assert.equal(await p.$eval('button[aria-label="10 minutos"]', (button) => button.getAttribute("aria-pressed")), "true");
  await clic(p, "Empezar");
  await espera(p, "Pausar");
  await p.waitForFunction(() => document.querySelector('[role="timer"] text')?.textContent === "09:59");
  await clic(p, "Modo simple");
  await espera(p, "Resolver los primeros tres ejercicios");
  assert.ok(!(await texto(p)).includes("conexión activa"));
  assert.equal(await p.$('button[aria-label="10 minutos"]'), null);
  assert.equal(await p.$("video"), null);
  await clic(p, "Pausar");
  const pausado = await p.$eval('[role="timer"] text', (el) => el.textContent);
  assert.ok(pausado?.startsWith("09:"), "Activar Modo simple conserva el tiempo transcurrido");
  await clic(p, "Modo simple");
  await espera(p, "1 conexión activa");
  assert.equal(await p.$eval('[role="timer"] text', (el) => el.textContent), pausado);
  await clic(p, "Salir");
  await clic(p, "Guardar para seguir después");
  await espera(p, "Siguiente paso de Together");
  await p.reload({ waitUntil: "domcontentloaded" });
  await espera(p, "Resolver los primeros tres ejercicios");
  await clic(p, "Retomar en Together");
  await p.waitForFunction(() => (document.querySelector("#together-meta") as HTMLInputElement)?.value === "Resolver los primeros tres ejercicios");
  assert.ok(!p.url().includes("ejercicios"), "La meta personal no aparece en la URL");
  await clic(p, "Entrar a la sala");
  await clic(p, "Salir");
  await clic(p, "Guardar que necesito ayuda");
  await espera(p, "Ver opciones de apoyo");
  await clic(p, "Ver opciones de apoyo");
  await clic(p, "Volver a mi lección");
  assert.match(new URL(p.url()).pathname, /^\/vortice\/aula\/oa7$/);
  await p.goto(`${base}/vortice/semana`, { waitUntil: "domcontentloaded" });
  await clic(p, "Retomar en Together");
  await clic(p, "Entrar a la sala");
  await clic(p, "Salir");
  await clic(p, "Lo terminé");
  await espera(p, "Empezar en Aprende");
  assert.match(new URL(p.url()).pathname, /^\/vortice\/aula\/[\w-]+$/);
  await p.goto(`${base}/vortice/semana`, { waitUntil: "domcontentloaded" });
  await espera(p, "Mis números");
  assert.ok(!(await texto(p)).includes("Siguiente paso de Together"));
  await p.goto(`${base}/vortice/aula`, { waitUntil: "domcontentloaded" });
  log("Together: modo simple conserva la meta y el cronómetro; presencia anónima, retomar y ayuda en Mi semana");

  // 3. Lección: avanzar, salir, volver
  await clic(p, "Empezar en Aprende");
  await clic(p, "Siguiente tramo");
  await clic(p, "Mostrar paso 2");
  for (const seccion of ["semana", "apoyo"]) {
    await p.goto(`${base}/vortice/${seccion}`, { waitUntil: "domcontentloaded" });
    await clic(p, "Volver a mi lección");
    assert.equal(new URL(p.url()).pathname, "/vortice/aula/oa7");
    await espera(p, "Retomaste donde quedaste");
    await espera(p, "tramo 2");
  }
  log("Navegación: menú compacto en escritorio y móvil; Mi semana y Apoyo retoman OA 7, tramo 2");
  await p.goto(`${base}/vortice`, { waitUntil: "domcontentloaded" });
  await clic(p, "Abrir Aula Universal");
  await espera(p, "Retomaste donde quedaste");
  log("3 retoma:", (await texto(p)).match(/Retomaste[^\n]*/)?.[0]);
  await shot(p, "03-retoma");
  // sesión nueva (otro navegador, mismas credenciales)
  await p.browserContext().close();
  p = await nueva();
  await login(p);
  await p.goto(`${base}/vortice/aula`, { waitUntil: "domcontentloaded" });
  await espera(p, "Retomaste donde quedaste");
  log("3 sesion nueva retoma: ok");

  // 4. Práctica y comprobación
  await clic(p, "Seguir con Inténtalo tú");
  await clic(p, "A.");
  await clic(p, "Pista 1");
  await clic(p, "Pasar a Comprueba");
  await shot(p, "04-comprueba");
  log("4 comprueba:\n", (await texto(p)).slice(-900));

  // 5. Autonomía por UI: 7/10 regular
  const responder = async (oa: string, aciertos: number) => {
    await clic(p, (await texto(p)).includes("Volver a comprobar") ? "Volver a comprobar" : "Empezar comprobación");
    const qs = BANCO.filter((q) => q.oaId === oa);
    for (let i = 0; i < qs.length; i++) {
      await espera(p, `Ejercicio ${i + 1} de 10`);
      const q = qs[i];
      const op = i < aciertos ? q.respuestaCorrecta : q.alternativas.find((a: any) => a.id !== q.respuestaCorrecta)!.id;
      const idx = q.alternativas.findIndex((a: any) => a.id === op);
      await p.evaluate((name, n) => (document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)[n]).click(), q.id, idx);
      await clic(p, i + 1 < qs.length ? "Siguiente" : "Ver resultado");
    }
    await espera(p, "aciertos · Umbral");
    return (await texto(p)).match(/\d+ de 10 aciertos · Umbral: \d+/)?.[0];
  };
  await espera(p, "Comprobación de autonomía");
  assert.equal(await responder("oa7", 6), "6 de 10 aciertos · Umbral: 7");
  assert.equal(await responder("oa7", 7), "7 de 10 aciertos · Umbral: 7");
  assert.ok(!(await texto(p)).includes("Aprobación pendiente"));
  await shot(p, "05-autonomia");
  log("5 botones continuar:", await p.evaluate(() => [...document.querySelectorAll("button")].map((b) => b.innerText).filter((t) => t.startsWith("Continuar"))));

  // 6. Continuar al siguiente tema, avanzar, salir y volver
  await clic(p, "Continuar con");
  await espera(p, "Empezar en Aprende");
  await clic(p, "Empezar en Aprende");
  const urlTema = p.url().replace(base, "");
  const h1 = async () => (await texto(p)).match(/(OA \d+)\n+(?:Del nivel|Prioridad de examen)/)?.[1];
  await new Promise((r) => setTimeout(r, 800));
  const antes = await h1();
  await p.goto(`${base}/vortice`, { waitUntil: "domcontentloaded" });
  await clic(p, "Abrir Aula Universal");
  await new Promise((r) => setTimeout(r, 2500));
  assert.ok(antes && antes !== "OA 7");
  assert.equal(await h1(), antes, "al volver debe abrir el último tema con avance");
  log("6 estaba en:", antes, urlTema, "| al volver:", await h1(), p.url().replace(base, ""));
  await shot(p, "06-vuelve");

  await p.goto(`${base}/vortice/aula/oa10`, { waitUntil: "domcontentloaded" });
  await espera(p, "Retomaste donde quedaste").catch(() => {});
  await espera(p, "Fracciones y su número decimal");
  assert.equal(await h1(), "OA 10", "el enlace directo manda sobre el último avance");

  // 7. Neurodivergente 6/10
  await p.browserContext().close();
  identidad = "alumna-nd";
  p = await nueva();
  await login(p);
  const [u2] = await db.select().from(users).where(eq(users.email, "alumna-nd@example.test"));
  await enrollStudentInLevel(db, u2.id, "5b");
  await db.update(schema.userProfiles).set({ evaluationProfile: "neurodivergente" }).where(eq(schema.userProfiles.userId, u2.id));
  await p.goto(`${base}/vortice/aula`, { waitUntil: "domcontentloaded" });
  await espera(p, "Empezar en Aprende");
  log("7 sin avance ajeno:", !(await texto(p)).includes("Retomaste"));
  await clic(p, "Ya lo sé, ir directo a comprobar");
  await espera(p, "Comprobación de autonomía");
  assert.equal(await responder("oa7", 6), "6 de 10 aciertos · Umbral: 6");
  assert.ok(!(await texto(p)).includes("Aprobación pendiente"));

  // 8. Móvil
  await p.setViewport({ width: 375, height: 812 });
  await p.reload({ waitUntil: "domcontentloaded" });
  await espera(p, "Comprobación de autonomía").catch(() => {});
  log("8 desborde movil:", await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth));
  await shot(p, "08-movil");
  await p.goto(`${base}/vortice`, { waitUntil: "domcontentloaded" });
  const barra = '.vx-barra[data-variante="estudiante"]';
  const mas = `${barra} button`;
  const panelMas = '.vx-hoja-mas[data-variante="estudiante"]';
  await p.waitForSelector(barra, { visible: true });
  assert.match(await p.$eval("#ini-saludo", (titulo) => titulo.textContent ?? ""),
    /^(Buenos días|Buenas tardes|Buenas noches|Ya está amaneciendo), Prueba\. Tu siguiente paso$/);
  assert.deepEqual(await p.$$eval(`${barra} .vx-enlace-nav`, (items) => items.map((item) => item.textContent?.trim())),
    ["Inicio", "Aula", "Mi semana", "Más"]);
  await p.click(`${barra} a[href="/vortice/aula"]`);
  await p.waitForSelector(`${barra} a[href="/vortice/aula"][aria-current="page"]`);
  await p.click(`${barra} a[href="/vortice/semana"]`);
  await p.waitForSelector(`${barra} a[href="/vortice/semana"][aria-current="page"]`);
  for (const ancho of [320, 390]) {
    await p.setViewport({ width: ancho, height: 740 });
    await p.click(mas);
    await p.waitForSelector(panelMas, { visible: true });
    assert.deepEqual(await p.$$eval(`${panelMas} .vx-mas-grupo`, (grupos) => grupos.map((grupo) => ({
      titulo: grupo.querySelector("h3")?.textContent,
      enlaces: Array.from(grupo.querySelectorAll("a"), (enlace) => enlace.textContent?.trim()),
    }))), [
      { titulo: "Aprendizaje", enlaces: ["Currículo", "Lo que sé", "Portafolio"] },
      { titulo: "Planificación", enlaces: ["Mi calendario", "Mi año"] },
      { titulo: "Ayuda", enlaces: ["Apoyo"] },
    ]);
    assert.ok(await p.$eval(panelMas, (panel) => panel.scrollWidth <= panel.clientWidth && panel.getBoundingClientRect().height <= window.innerHeight * 0.75));
    await p.keyboard.press("Escape");
    await p.waitForSelector(panelMas, { hidden: true });
    assert.ok(await p.$eval(mas, (boton) => boton === document.activeElement));
  }
  await p.click(mas);
  const portafolio = `${panelMas} a[href="/vortice/portafolio"]`;
  await p.waitForFunction((selector) => {
    const enlace = document.querySelector(selector);
    if (!enlace) return false;
    const { x, y, width, height } = enlace.getBoundingClientRect();
    return enlace.contains(document.elementFromPoint(x + width / 2, y + height / 2));
  }, {}, portafolio);
  await p.click(portafolio);
  await p.waitForSelector(`${mas}[aria-current="page"]`);
  await p.waitForSelector(panelMas, { hidden: true });
  assert.equal(new URL(p.url()).pathname, "/vortice/portafolio");
  await p.setViewport({ width: 1280, height: 900 });
  await p.waitForSelector(barra, { hidden: true });
  await p.waitForSelector('.vx-side a[href="/vortice/portafolio"][aria-current="page"]', { visible: true });
  log("Navegación móvil: Inicio, Aula, Mi semana y Más; grupos, Escape, foco y Portafolio");
  // 9. Familia entra desde portada, conserva el destino OAuth y ve solo sus vínculos.
  await p.browserContext().close();
  identidad = "apoderada";
  p = await nueva();
  await login(p, "familia");
  const [apoderada] = await db.select().from(users).where(eq(users.email, "apoderada@example.test"));
  await db.update(schema.userProfiles).set({ role: "guardian" }).where(eq(schema.userProfiles.userId, apoderada.id));
  await db.insert(schema.guardianLinks).values({ guardianUserId: apoderada.id, studentUserId: u.id, status: "activo" });
  await p.goto(`${base}/`, { waitUntil: "domcontentloaded" });
  await p.waitForSelector('a[href="/api/portal/familia"]', { visible: true });
  await Promise.all([p.waitForNavigation(), p.click('a[href="/api/portal/familia"]')]);
  assert.equal(new URL(p.url()).pathname, "/familia");
  await espera(p, "Acompañamiento semanal");
  const idsFamilia = await p.evaluate(async () => (await fetch("/api/familia/estudiantes")).json());
  assert.deepEqual(idsFamilia.map((v: { studentUserId: string }) => v.studentUserId), [u.id]);
  assert.equal(await estado(p, "/api/admin/vortice/institucional/resumen"), 403);
  log("9 portales: alumno y familia entran desde la portada; familia ve solo su vínculo");

  assert.deepEqual(errores, []);
  log("recorrido estudiante: ok");
} finally {
  await browser?.close();
  server.close();
  client.close();
  await rm(dir, { recursive: true, force: true });
}
process.exit(0);
