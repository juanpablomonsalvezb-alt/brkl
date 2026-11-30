// Límite de envíos: topes, ventana, rotación diaria de claves, falla abierto y rutas públicas.
// SQLite temporal y transporte de correo simulado.
import assert from "node:assert/strict";
import fs from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import express from "express";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { DIR_MIGRACIONES, asegurarIntegridad, migrar } from "../server/migrar";
import { LIMITES, permitido, sujetoIp } from "../server/limiteEnvios";
import { verificarSaludEsquemaVortice } from "../server/saludEsquema";
import { baseArchivo } from "./lib/basePrueba";

// IPv6 por prefijo /64; IPv4 y mapeadas quedan como IPv4.
assert.equal(sujetoIp("2001:db8:1:2:aaaa::1"), sujetoIp("2001:0DB8:0001:0002:ffff:ffff:ffff:ffff"));
assert.equal(sujetoIp("2001:db8:1:2::9"), "2001:db8:1:2::/64");
assert.notEqual(sujetoIp("2001:db8:1:3::1"), sujetoIp("2001:db8:1:2::1"));
assert.equal(sujetoIp("fe80::1%en0"), "fe80:0:0:0::/64");
assert.equal(sujetoIp("::1"), "0:0:0:0::/64");
for (const ip of ["203.0.113.7", "::ffff:203.0.113.7", "::FFFF:cb00:7107"]) assert.equal(sujetoIp(ip), "203.0.113.7", ip);
assert.equal(sujetoIp(""), "");

const avisos: string[] = [];
const warn = console.warn;
console.warn = (...a: unknown[]) => { avisos.push(a.join(" ")); };

const env = { LIMITE_SECRETO: "secreto-de-prueba" } as NodeJS.ProcessEnv;
const t0 = new Date("2026-12-01T23:00:00Z"); // una hora antes de que rote la clave
const mas = (seg: number) => new Date(t0.getTime() + seg * 1000);
const lim = { ambito: "x", max: 3, ventanaSeg: 7200 };

const dir007 = fs.mkdtempSync(path.join(os.tmpdir(), "limite-mig-"));
for (const f of fs.readdirSync(DIR_MIGRACIONES).filter((f) => f < "0008")) fs.copyFileSync(path.join(DIR_MIGRACIONES, f), path.join(dir007, f));

const b = baseArchivo();
const c = b.client;
try {
  for (const s of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any))) await c.execute(s);

  // Producción antes de la 0008: salud sin deriva, integridad estricta pasa y no se limita.
  await migrar(c, dir007);
  const salud = await verificarSaludEsquemaVortice(c);
  assert.deepEqual([salud.deriva.ok, salud.deriva.sinRegistro, salud.deriva.faltantes], [true, false, []]);
  assert.ok(!salud.tablasFaltantes.includes("limite_envios" as never), "no es tabla núcleo");
  await asegurarIntegridad(c, { estricto: true });
  for (let i = 0; i < 5; i++) assert.equal(await permitido(c, lim, "ip", env, t0), true, "sin tabla no limita");

  assert.deepEqual((await migrar(c)).aplicadas, ["0008_limite_envios.sql"]);
  assert.equal((await verificarSaludEsquemaVortice(c)).deriva.ok, true);

  // Sin secreto: no limita y avisa. No hay valor fijo de respaldo.
  for (let i = 0; i < 5; i++) assert.equal(await permitido(c, lim, "ip", {} as NodeJS.ProcessEnv, t0), true);
  assert.ok(avisos.some((a) => a.includes("LIMITE_SECRETO")));
  assert.equal((await c.execute("SELECT * FROM limite_envios")).rows.length, 0);

  // Envíos simultáneos: el upsert es atómico.
  const juntos = await Promise.all(Array.from({ length: 10 }, () => permitido(c, lim, "Persona@Example.test", env, t0)));
  assert.equal(juntos.filter(Boolean).length, 3);
  assert.equal(await permitido(c, lim, "otra@example.test", env, t0), true, "cada sujeto tiene su cupo");
  assert.ok(!JSON.stringify((await c.execute("SELECT * FROM limite_envios")).rows).includes("example"), "sin datos personales");
  // Pasada la medianoche UTC la clave rota, pero la ventana abierta sigue.
  assert.equal(await permitido(c, lim, "persona@example.test", env, mas(3700)), false);
  assert.equal(await permitido(c, lim, "persona@example.test", env, mas(7201)), true, "ventana vencida");
  // SESSION_SECRET sirve de respaldo.
  const sesion = { SESSION_SECRET: "otro-secreto" } as NodeJS.ProcessEnv;
  const uno = { ambito: "y", max: 1, ventanaSeg: 60 };
  assert.deepEqual([await permitido(c, uno, "a", sesion, t0), await permitido(c, uno, "a", sesion, t0)], [true, false]);
  assert.deepEqual([LIMITES.formulario.max, LIMITES.formulario.ventanaSeg, LIMITES.chat.max, LIMITES.chat.ventanaSeg], [20, 3600, 40, 600]);
} finally {
  await b.cerrar();
  fs.rmSync(dir007, { recursive: true, force: true });
}

// Rutas públicas.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "limite-http-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "fixture.db")}`;
process.env.LIMITE_SECRETO = "secreto-de-prueba";
process.env.RESEND_API_KEY = "clave-ficticia";
process.env.NOTIFY_EMAIL = "admisiones@example.test";
for (const n of ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "REPLIT_DEPLOYMENT", "GROQ_API_KEY"]) delete process.env[n];

const fetchLocal = globalThis.fetch;
const correos: { to: string[]; subject: string }[] = [];
globalThis.fetch = async (input, options) => {
  assert.equal(String(input), "https://api.resend.com/emails", "la prueba no permite solicitudes externas");
  correos.push(JSON.parse(String(options?.body)));
  return Response.json({ id: "envio-ficticio" });
};
const log = console.log;
console.log = () => {};

const app = express();
app.use(express.json());
const server = createServer(app);
const { client, db } = await import("../server/db");
const { registerRoutes } = await import("../server/routes");
try {
  for (const s of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any))) await client.execute(s);
  await migrar(client);
  await registerRoutes(server, app);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const post = (ruta: string, cuerpo: object, ip: string) => fetchLocal(base + ruta, {
    method: "POST", headers: { "Content-Type": "application/json", "X-Forwarded-For": ip }, body: JSON.stringify(cuerpo),
  });
  const inscripcion = { email: "familia@example.test", name: "Prueba", levelInterest: "5.º Básico" };
  const consulta = { email: "consulta@example.test", name: "Prueba", message: "Una pregunta" };

  // Confirmación 1 cada 24 h y aviso interno 3 al día por correo; el formulario sigue respondiendo bien.
  for (let i = 0; i < 5; i++) assert.ok((await post("/api/waitlist", inscripcion, "10.0.0.1")).ok);
  assert.equal(correos.filter((m) => m.to.includes(inscripcion.email)).length, 1);
  assert.equal(correos.filter((m) => m.to.includes("admisiones@example.test")).length, 3);

  // Las consultas tienen su propio cupo (5 al día): no las agotan los avisos de inscripción del mismo correo.
  const mismaFamilia = { ...consulta, email: inscripcion.email };
  for (let i = 0; i < 5; i++) assert.equal((await post("/api/consultas", mismaFamilia, "10.0.0.2")).status, 201);
  const sexta = await post("/api/consultas", mismaFamilia, "10.0.0.2");
  assert.equal(sexta.status, 429);
  assert.match((await sexta.json()).message, /admisiones@barkleyinstituto\.cl/);
  // Y por /64: otra dirección del mismo prefijo comparte el cupo por IP.
  for (let i = 0; i < 20; i++) assert.equal((await post("/api/waitlist", { email: "mal" }, `2001:db8:9:9::${i + 1}`)).status, 400);
  assert.equal((await post("/api/waitlist", { email: "mal" }, "2001:db8:9:9:ffff::1")).status, 429);

  // 20 por hora y por IP, compartidos entre los formularios.
  for (let i = 0; i < 20; i++) assert.equal((await post("/api/waitlist", { email: "mal" }, "10.0.0.3")).status, 400);
  for (const ruta of ["/api/waitlist", "/api/consultas", "/api/reservations"]) {
    const res = await post(ruta, {}, "10.0.0.3");
    assert.equal(res.status, 429, ruta);
    assert.ok((await res.json()).message, ruta);
  }
  assert.equal((await post("/api/waitlist", { email: "mal" }, "10.0.0.4")).status, 400, "otra IP no se ve afectada");

  for (let i = 0; i < 40; i++) assert.equal((await post("/api/chat/sales", { message: "hola" }, "10.0.0.5")).status, 200);
  const chat = await post("/api/chat/sales", { message: "hola" }, "10.0.0.5");
  assert.equal(chat.status, 429);
  assert.ok((await chat.json()).response, "el chat muestra el aviso");
  assert.equal((await db.select().from(schema.waitlistSignups)).length, 1);
} finally {
  globalThis.fetch = fetchLocal;
  console.log = log;
  console.warn = warn;
  server.close();
  client.close();
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log("limite-envios: ok");
