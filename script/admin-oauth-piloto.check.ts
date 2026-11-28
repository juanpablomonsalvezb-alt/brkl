// Verificación de asignación segura de rol admin (ADMIN_EMAILS) y acceso administrativo al piloto.
// Ejecutar con: npx tsx script/admin-oauth-piloto.check.ts
import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "../shared/schema";
import { esCorreoAdminAutorizado } from "../server/googleAuth";
import { verificarAccesoEstudiantePiloto } from "../server/accesoAulaMapa";

async function main() {
  // 1. esCorreoAdminAutorizado falla cerrado sin ADMIN_EMAILS
  assert.equal(esCorreoAdminAutorizado("propietaria@gmail.com", {}), false);
  assert.equal(esCorreoAdminAutorizado("propietaria@gmail.com", { ADMIN_EMAILS: "   " }), false);

  // 2. Coincidencia exacta (insensible a mayúsculas/espacios) y rechazo de lookalikes
  const env = { ADMIN_EMAILS: " Propietaria@BarkleyInstituto.cl , otro@example.com " };
  assert.equal(esCorreoAdminAutorizado("propietaria@barkleyinstituto.cl", env), true);
  assert.equal(esCorreoAdminAutorizado("PROPIETARIA@BARKLEYINSTITUTO.CL", env), true);
  assert.equal(esCorreoAdminAutorizado("otro@example.com", env), true);
  assert.equal(esCorreoAdminAutorizado("intruso@barkleyinstituto.cl", env), false);
  assert.equal(esCorreoAdminAutorizado("propietaria@barkleyinstituto.cl.evil.com", env), false);
  assert.equal(esCorreoAdminAutorizado("", env), false);

  // 3. verificarAccesoEstudiantePiloto: admin accede sin matrícula; externos/sin matrícula siguen en 403
  const client = createClient({ url: ":memory:" });
  await client.execute(`
    CREATE TABLE user_profiles (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'student',
      level_id TEXT,
      tutor_user_id TEXT,
      evaluation_profile_id TEXT,
      created_at INTEGER
    );
  `);
  await client.execute(`
    CREATE TABLE subjects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL,
      description TEXT,
      icon TEXT,
      created_at INTEGER
    );
  `);
  await client.execute(`
    CREATE TABLE level_subjects (
      id TEXT PRIMARY KEY,
      level_id TEXT NOT NULL,
      subject_id TEXT NOT NULL,
      textbook_pdf_url TEXT,
      textbook_title TEXT,
      total_pages INTEGER,
      delivery_mode TEXT NOT NULL DEFAULT 'async',
      created_at INTEGER
    );
  `);
  await client.execute(`
    CREATE TABLE enrollments (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      level_subject_id TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      enrolled_at INTEGER
    );
  `);

  await client.execute(
    "INSERT INTO user_profiles (id, user_id, role) VALUES ('p1', 'u-admin', 'admin'), ('p2', 'u-ext', 'student'), ('p3', 'u-tutor', 'tutor')",
  );

  const db = drizzle(client, { schema });

  const resAdmin = await verificarAccesoEstudiantePiloto(db, client, "u-admin");
  assert.deepEqual(resAdmin, { ok: true }, "admin debe poder acceder al piloto sin matrícula de estudiante");

  const resSinPerfil = await verificarAccesoEstudiantePiloto(db, client, "u-desconocido");
  assert.equal(resSinPerfil.ok, false);
  if (!resSinPerfil.ok) assert.equal(resSinPerfil.status, 403);

  const resTutor = await verificarAccesoEstudiantePiloto(db, client, "u-tutor");
  assert.equal(resTutor.ok, false);
  if (!resTutor.ok) assert.equal(resTutor.status, 403);

  const resSinMatricula = await verificarAccesoEstudiantePiloto(db, client, "u-ext");
  assert.equal(resSinMatricula.ok, false);
  if (!resSinMatricula.ok) assert.equal(resSinMatricula.status, 403);

  console.log("OK · Rol admin Google OAuth y acceso administrativo al piloto verificados.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
