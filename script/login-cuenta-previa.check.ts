// Una cuenta creada antes de Google (otro id) se vincula por correo y debe poder volver a entrar;
// un correo ya ligado a otra identidad Google sigue rechazándose.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "login-previa-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "x.db")}`;
const { client } = await import("../server/db");
const { authStorage } = await import("../server/replit_integrations/auth/storage");

try {
  await client.execute(`CREATE TABLE users (id TEXT PRIMARY KEY, email TEXT UNIQUE, name TEXT, first_name TEXT,
    last_name TEXT, profile_image_url TEXT, provider TEXT, created_at INTEGER, updated_at INTEGER)`);
  await client.execute("INSERT INTO users (id, email, provider) VALUES ('previa-1', 'apoderado@example.test', 'replit')");

  const perfil = { sub: "1001", email: "apoderado@example.test", emailVerified: true };
  const primero = await authStorage.upsertGoogleUser(perfil as any);
  assert.equal(primero.id, "previa-1", "conserva el id de la cuenta previa");
  const segundo = await authStorage.upsertGoogleUser(perfil as any);
  assert.equal(segundo.id, "previa-1", "el segundo ingreso entra a la misma cuenta");

  await assert.rejects(
    authStorage.upsertGoogleUser({ ...perfil, sub: "2002" } as any),
    (e: Error) => e.constructor.name === "GoogleAccountConflictError",
    "otra identidad Google con el mismo correo se rechaza",
  );

  // Quien sale de ADMIN_EMAILS pierde el rol; la lista vacía no toca nada; cuentas no Google tampoco.
  await client.execute("CREATE TABLE user_profiles (id TEXT PRIMARY KEY, user_id TEXT, role TEXT)");
  await client.execute("INSERT INTO users (id, email, provider) VALUES ('g-ex', 'ex@example.test', 'google'), ('g-ok', 'ok@example.test', 'google'), ('ficticio', 'f@example.test', NULL)");
  await client.execute("INSERT INTO user_profiles VALUES ('p1', 'g-ex', 'admin'), ('p2', 'g-ok', 'admin'), ('p3', 'ficticio', 'admin'), ('p4', 'previa-1', 'admin')");
  const rol = async (u: string) => String((await client.execute({ sql: "SELECT role FROM user_profiles WHERE user_id = ?", args: [u] })).rows[0].role);
  assert.equal(await authStorage.revocarAdminsFueraDeLista([]), 0, "lista vacía: sin cambios");
  assert.equal(await authStorage.revocarAdminsFueraDeLista(["ok@example.test"]), 2);
  assert.deepEqual([await rol("g-ex"), await rol("g-ok"), await rol("ficticio"), await rol("previa-1")], ["student", "admin", "admin", "student"]);
} finally {
  client.close();
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log("login-cuenta-previa: ok");
