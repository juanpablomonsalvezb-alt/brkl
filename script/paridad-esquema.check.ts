// Paridad de esquema: bases con las brechas reales de "production" y "preview" quedan iguales al modelo,
// sin perder filas, y una segunda corrida no cambia nada. Solo bases locales desechables.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { Client } from "@libsql/client";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { DIR_MIGRACIONES, migrar, verificarDeriva } from "../server/migrar";
import { aplicarMigracionesUnificadas, listarDdlPendiente } from "../server/migrarTodo";
import { baseArchivo } from "./lib/basePrueba";

const ddl = await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any));
const q = async (c: Client, s: string) => (await c.execute(s)).rows;
const tablas = async (c: Client) =>
  (await q(c, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")).map((r) => String(r.name));
const foto = async (c: Client) => JSON.stringify(await q(c, "SELECT type, name, sql FROM sqlite_master ORDER BY type, name"));

// Las bases reales tienen registradas 0001..0007; la 0008 la debe aplicar el runner unificado.
const dirReal = fs.mkdtempSync(path.join(os.tmpdir(), "paridad-mig-"));
for (const f of fs.readdirSync(DIR_MIGRACIONES).filter((f) => f < "0008")) {
  fs.copyFileSync(path.join(DIR_MIGRACIONES, f), path.join(dirReal, f));
}

async function crearModelo(c: Client, dir?: string) {
  for (const s of ddl) await c.execute(s);
  await migrar(c, dir);
}

const AGREGADAS = ["reservations.payment_amount", "user_profiles.tutor_user_id", "notification_preferences.recordatorio_inactividad",
  "notification_preferences.aviso_inactividad_apoderado", "together_presence.email", "level_subjects.delivery_mode"];
async function columnas(c: Client, t: string) {
  return (await q(c, `PRAGMA table_info(${t})`)).map((r) => {
    const dflt = AGREGADAS.includes(`${t}.${r.name}`) ? ` default=${r.dflt_value}` : "";
    return `${r.name} ${String(r.type).toLowerCase()} notnull=${r.notnull} pk=${r.pk}${dflt}`;
  }).sort();
}
async function indices(c: Client, t: string) {
  const res: string[] = [];
  for (const i of await q(c, `PRAGMA index_list(${t})`)) {
    if (String(i.name).startsWith("sqlite_autoindex_")) continue;
    const cols = (await q(c, `PRAGMA index_info(${i.name})`)).map((r) => String(r.name));
    res.push(`${i.name} unique=${i.unique} partial=${i.partial} (${cols})`);
  }
  return res.sort();
}

const BRECHAS = {
  production: {
    reservations: ["student_full_name", "student_rut", "student_email", "guardian_full_name", "guardian_rut", "guardian_email",
      "age", "course_of_interest", "selected_plan", "payment_status", "flow_order", "flow_token", "payment_date", "payment_amount"],
    user_profiles: ["tutor_user_id"],
    weekly_resources: ["pedagogical_step", "reflection_prompts"],
  },
  preview: {
    level_subjects: ["delivery_mode"],
    notification_preferences: ["recordatorio_inactividad", "aviso_inactividad_apoderado"],
    together_presence: ["email"],
  },
} as const;

const CAL = "id, academic_year, level_id, start_date, module_duration_weeks, total_modules, general_evaluation_weeks, breaks, holidays, created_at, updated_at";

const modelo = baseArchivo();
try {
  await crearModelo(modelo.client);
  for (const [entorno, brechas] of Object.entries(BRECHAS)) {
    const b = baseArchivo();
    const c = b.client;
    try {
      await crearModelo(c, dirReal);
      await c.execute("DROP TABLE flow_subscription_invoices");
      for (const [t, cols] of Object.entries(brechas)) for (const col of cols) await c.execute(`ALTER TABLE ${t} DROP COLUMN ${col}`);
      if (entorno === "production") {
        // Forma antigua: level_id NOT NULL, otro orden de columnas y sin los índices únicos.
        await c.execute("DROP TABLE program_calendar");
        await c.execute(`CREATE TABLE \`program_calendar\` (
          \`id\` text PRIMARY KEY NOT NULL,
          \`level_id\` text NOT NULL REFERENCES \`levels\`(\`id\`),
          \`start_date\` integer NOT NULL,
          \`module_duration_weeks\` integer DEFAULT 2 NOT NULL,
          \`created_at\` integer DEFAULT (cast((julianday('now') - 2440587.5)*86400000 as integer)),
          \`academic_year\` integer DEFAULT 2027 NOT NULL,
          \`total_modules\` integer DEFAULT 15 NOT NULL,
          \`general_evaluation_weeks\` text DEFAULT '[]' NOT NULL,
          \`breaks\` text DEFAULT '[]' NOT NULL,
          \`holidays\` text DEFAULT '[]' NOT NULL,
          \`updated_at\` integer
        )`);
      }
      if (entorno === "production") {
        // En producción together_presence.email es TEXT y admite NULL.
        await c.execute("ALTER TABLE together_presence DROP COLUMN email");
        await c.execute("ALTER TABLE together_presence ADD email text");
        await c.execute("INSERT INTO together_presence (client_id, display_name, last_seen, email) VALUES ('p-1', 'F', 1, NULL)");
      }
      await c.execute("INSERT INTO levels (id, name, program_type) VALUES ('5b', '5° Básico', 'menores')");
      await c.execute(`INSERT INTO program_calendar (${CAL}) VALUES ('cal-1', 2027, '5b', 1804464000, 3, 14, '[]', '[]', '["2027-05-21"]', 1700000000, 1800000000)`);
      await c.execute("INSERT INTO reservations (id, full_name, rut, email, phone, date_of_birth, program_type) VALUES ('r-1', 'Ficticia', '1-9', 'f@example.test', '0', '2012-01-01', 'focus')");
      const calAntes = JSON.stringify(await q(c, `SELECT ${CAL} FROM program_calendar`));

      const fotoAntes = await foto(c);
      const pendiente = await listarDdlPendiente(c);
      assert.ok(pendiente.some((s) => s.includes("flow_subscription_invoices")), `${entorno}: el modo en seco lista la tabla`);
      assert.equal(await foto(c), fotoAntes, `${entorno}: el modo en seco no escribe`);

      assert.equal((await aplicarMigracionesUnificadas(c)).deriva.ok, true);
      const fotoUno = await foto(c);
      assert.equal((await aplicarMigracionesUnificadas(c)).deriva.ok, true);
      assert.equal(await foto(c), fotoUno, `${entorno}: la segunda corrida no cambia el esquema`);
      assert.deepEqual(await listarDdlPendiente(c), [], `${entorno}: no queda DDL pendiente`);

      for (const t of await tablas(modelo.client)) {
        let esperadas = await columnas(modelo.client, t);
        // Diferencia conocida y conservada: no se reconstruye la tabla para exigir NOT NULL.
        if (entorno === "production" && t === "together_presence") {
          esperadas = esperadas.map((x) => (x.startsWith("email ") ? "email text notnull=0 pk=0 default=null" : x)).sort();
        }
        assert.deepEqual(await columnas(c, t), esperadas, `${entorno}: columnas de ${t}`);
        const reales = await indices(c, t);
        for (const i of await indices(modelo.client, t)) assert.ok(reales.includes(i), `${entorno}: falta el índice ${i} en ${t}`);
      }
      assert.equal(JSON.stringify(await q(c, `SELECT ${CAL} FROM program_calendar`)), calAntes, `${entorno}: calendario conservado`);
      assert.equal((await q(c, "SELECT id FROM reservations")).length, 1, `${entorno}: reserva conservada`);
      assert.equal((await q(c, "PRAGMA foreign_key_check")).length, 0, `${entorno}: 0 FK rotas`);
      assert.equal((await verificarDeriva(c)).ok, true);
      await c.execute("INSERT INTO program_calendar (id, academic_year, level_id, start_date) VALUES ('cal-todos', 2027, NULL, 1)");
    } finally {
      await b.cerrar();
    }
  }

  // Duplicadas o huérfanas: se informa y la base queda intacta, en seco y al aplicar.
  const CASOS = [
    { nombre: "duplicadas", filas: ["('a', 2027, '5b', 1)", "('b', 2027, '5b', 2)"], error: /año 2027 nivel 5b: 2 filas/ },
    { nombre: "huérfanas", filas: ["('a', 2027, 'no-existe', 1)"], error: /sin referencia en levels/ },
  ];
  for (const caso of CASOS) {
    const b = baseArchivo();
    const c = b.client;
    try {
      // Sin registro de migraciones: cualquier escritura se notaría.
      for (const s of ddl) await c.execute(s);
      await c.execute("DROP INDEX program_calendar_year_level_unique");
      await c.execute("INSERT INTO levels (id, name, program_type) VALUES ('5b', '5° Básico', 'menores')");
      await c.execute("PRAGMA foreign_keys = OFF");
      for (const f of caso.filas) await c.execute(`INSERT INTO program_calendar (id, academic_year, level_id, start_date) VALUES ${f}`);
      await c.execute("PRAGMA foreign_keys = ON");
      const estado = async () => (await foto(c)) + JSON.stringify(await q(c, "SELECT * FROM program_calendar ORDER BY id"));
      const antes = await estado();
      await assert.rejects(listarDdlPendiente(c), caso.error, `${caso.nombre}: en seco`);
      await assert.rejects(aplicarMigracionesUnificadas(c), caso.error, `${caso.nombre}: al aplicar`);
      assert.equal(await estado(), antes, `${caso.nombre}: la base queda intacta`);
    } finally {
      await b.cerrar();
    }
  }
} finally {
  await modelo.cerrar();
  fs.rmSync(dirReal, { recursive: true, force: true });
}
console.log("paridad-esquema: ok");
