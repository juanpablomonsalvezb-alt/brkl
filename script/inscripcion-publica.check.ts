// Regresión de la inscripción pública. SQLite temporal y transporte de correo simulado.
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as esperar } from "node:timers/promises";
import express from "express";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { assertBaseLocal } from "../server/dbGuard";

assertBaseLocal(process.env, ":memory:");
const dir = await mkdtemp(path.join(tmpdir(), "inscripcion-publica-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "fixture.db")}`;
process.env.RESEND_API_KEY = "clave-ficticia";
process.env.NOTIFY_EMAIL = "admisiones@example.test";
for (const nombre of ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "REPLIT_DEPLOYMENT"]) {
  delete process.env[nombre];
}

// Promise.withResolvers no existe en Node 20.
const conResolver = () => {
  let resolve!: () => void;
  const promise = new Promise<void>(r => { resolve = r; });
  return { promise, resolve };
};

const fetchLocal = globalThis.fetch;
const correos: Array<{ to: string[]; subject: string; html: string }> = [];
let bloqueos = new Map<string, Promise<void>>();
globalThis.fetch = async (input, options) => {
  if (String(input) === "https://api.resend.com/emails") {
    assert.equal(options?.method, "POST");
    const mensaje = JSON.parse(String(options?.body)) as (typeof correos)[number];
    correos.push(mensaje);
    await bloqueos.get(mensaje.to[0]);
    return Response.json({ id: "envio-ficticio" });
  }
  throw new Error("La prueba no permite solicitudes externas");
};

const app = express();
app.use(express.json());
const server = createServer(app);
const { client, db } = await import("../server/db");
const { registerRoutes } = await import("../server/routes");
try {
  const vacia = await generateSQLiteDrizzleJson({});
  const definida = await generateSQLiteDrizzleJson(schema);
  for (const sentencia of await generateSQLiteMigration(vacia, definida)) await client.execute(sentencia);
  await registerRoutes(server, app);
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const email = "estudiante@example.test";
  const post = (correo = email) => fetchLocal(`${base}/api/waitlist`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: correo, name: "<b>Prueba</b>", levelInterest: "5.º Básico" }),
  });

  const comprobarEspera = async (primero: string) => {
    const destinatarios = [email, "admisiones@example.test"];
    const barreras = new Map(destinatarios.map(to => [to, conResolver()]));
    bloqueos = new Map([...barreras].map(([to, barrera]) => [to, barrera.promise]));
    const antes = correos.length;
    const respuesta = post();
    try {
      for (let i = 0; correos.length < antes + 2 && i < 80; i++) await esperar(25);
      assert.equal(correos.length, antes + 2, "se iniciaron ambos envíos");
      barreras.get(primero)!.resolve();
      assert.equal(await Promise.race([respuesta.then(() => true), esperar(50, false)]), false,
        "la respuesta debe esperar al correo que sigue pendiente");
    } finally {
      for (const barrera of barreras.values()) barrera.resolve();
      bloqueos.clear();
    }
    return respuesta;
  };

  assert.equal((await comprobarEspera("admisiones@example.test")).status, 201);
  assert.equal((await db.select().from(schema.waitlistSignups)).length, 1);
  const confirmacion = correos.find(correo => correo.to.includes(email));
  assert.ok(confirmacion?.html.includes("&lt;b&gt;Prueba&lt;/b&gt;"));
  assert.ok(!confirmacion?.html.includes("<b>Prueba</b>"));
  assert.ok(correos.some(correo => correo.to.includes("admisiones@example.test")));

  const repetida = await comprobarEspera(email);
  assert.equal(repetida.status, 200);
  assert.equal((await repetida.json()).alreadySubscribed, true);
  assert.equal((await db.select().from(schema.waitlistSignups)).length, 1);
  assert.equal(correos.length, 4, "la reinscripción avisa sin duplicar");

  assert.equal((await post("invalido")).status, 400);
  assert.equal(correos.length, 4);

  // Simula la indisponibilidad del almacenamiento de esta base desechable.
  await client.execute("DROP TABLE waitlist_signups");
  const respaldo = await post("respaldo@example.test");
  assert.equal(respaldo.status, 201);
  assert.equal(correos.length, 6);
  assert.ok(correos.some(correo => correo.to.includes("respaldo@example.test")));
  assert.ok(correos.some(correo => correo.to.includes("admisiones@example.test")
    && correo.subject.includes("SIN GUARDAR EN LA BASE")));
  console.log("inscripcion-publica: ok");
} finally {
  globalThis.fetch = fetchLocal;
  server.close();
  client.close();
  await rm(dir, { recursive: true, force: true });
}
