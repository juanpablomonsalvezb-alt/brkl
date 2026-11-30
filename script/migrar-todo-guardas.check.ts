// script/migrar-todo.ts no escribe en una base remota sin confirmar su host. Sin red: solo rechazos.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { assertEscrituraAutorizada } from "../server/dbGuard";

const host = "brkl-ficticia.example.invalid";
const remota = `libsql://${host}`;
const env = (v: Record<string, string>) => v as NodeJS.ProcessEnv;
for (const confirmo of [undefined, "si", "", "otro.example.invalid"]) {
  assert.throws(() => assertEscrituraAutorizada(env({ TURSO_DATABASE_URL: remota, ...(confirmo === undefined ? {} : { CONFIRMO_ESCRITURA_PRODUCCION: confirmo }) }), remota), /Escritura bloqueada/);
}
assertEscrituraAutorizada(env({ TURSO_DATABASE_URL: remota, CONFIRMO_ESCRITURA_PRODUCCION: host }), remota);
assertEscrituraAutorizada(env({}), "file:./db.sqlite");
assert.throws(() => assertEscrituraAutorizada(env({ NODE_ENV: "production", CONFIRMO_ESCRITURA_PRODUCCION: "" }), "file:./db.sqlite"), /Escritura bloqueada/);

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "migrar-todo-"));
const archivo = path.join(dir, "base.db");
const correr = (extra: Record<string, string>) => spawnSync(process.execPath, ["--import", "tsx", "script/migrar-todo.ts", "--aplicar"],
  { encoding: "utf8", env: { PATH: process.env.PATH ?? "", ...extra } });
try {
  const ambas = correr({ TURSO_DATABASE_URL: remota, TEST_DATABASE_URL: `file:${archivo}` });
  assert.equal(ambas.status, 1);
  assert.match(ambas.stderr, /ambas definidas/);
  assert.ok(!fs.existsSync(archivo), "no llegó a abrir la base");

  const sinHost = correr({ TURSO_DATABASE_URL: remota, CONFIRMO_ESCRITURA_PRODUCCION: "si" });
  assert.notEqual(sinHost.status, 0);
  assert.match(sinHost.stdout, new RegExp(`Base: ${host}`));
  assert.match(sinHost.stderr, /Escritura bloqueada/);

  const local = correr({ TEST_DATABASE_URL: `file:${archivo}` });
  assert.equal(local.status, 0, local.stderr);
  assert.match(local.stdout, /Escribiendo en: archivo local/);
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log("migrar-todo-guardas: ok");
