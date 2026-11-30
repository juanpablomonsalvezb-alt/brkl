// Runner unificado e idempotente de migraciones de Vórtice (M-R08).
// Aplica en una sola operación verificada:
// 1. Migraciones SQL protegidas `migrations/vortice/0001..0007` con registro `vortice_migraciones`.
// 2. Migraciones incrementales (`flow-brujula2`, `aula-universal`, `flow-facturas`) + tabla `universal_lessons`.
// 3. Paridad con shared/schema.ts en bases antiguas: columnas aditivas (solo si faltan), índices únicos de
//    `program_calendar` y reconstrucción de esa tabla solo si `level_id` sigue siendo NOT NULL.
// 4. Conversión idempotente de fechas guardadas en milisegundos.
// 5. Verificación final `verificarDeriva(c)` (falla si existe deriva de esquema).
// Antes de escribir aborta si program_calendar tiene filas duplicadas o huérfanas.
// `listarDdlPendiente(c)` solo lee: es el modo en seco de script/migrar-todo.ts.
import fs from "node:fs";
import path from "node:path";
import type { Client } from "@libsql/client";
import { leerMigraciones, migrar, REGISTRO, verificarDeriva, type Deriva } from "./migrar";

const INCREMENTALES_SQL = [
  "docs/vortice-migracion-incremental-flow-brujula2.sql",
  "docs/vortice-migracion-incremental-aula-universal.sql",
  "docs/vortice-migracion-incremental-flow-facturas.sql",
] as const;

const DDL_UNIVERSAL_LESSONS = `CREATE TABLE IF NOT EXISTS universal_lessons (
  id TEXT PRIMARY KEY NOT NULL,
  oa_id TEXT NOT NULL UNIQUE,
  level_subject_id TEXT NOT NULL,
  learning_objective_id TEXT,
  knowledge_item_id TEXT,
  version INTEGER DEFAULT 1 NOT NULL,
  sort_order INTEGER DEFAULT 0 NOT NULL,
  payload_json TEXT NOT NULL,
  updated_at INTEGER DEFAULT (cast((julianday('now') - 2440587.5)*86400000 as integer)) NOT NULL
)`;

// Columnas que alguna base real no tiene. [tabla, columna, definición según shared/schema.ts]
const COLUMNAS: ReadonlyArray<readonly [string, string, string]> = [
  ["user_profiles", "evaluation_profile", "text DEFAULT 'regular' NOT NULL CHECK(`evaluation_profile` IN ('regular', 'neurodivergente'))"],
  ["user_profiles", "evaluation_profile_set_by", "text"],
  ["user_profiles", "evaluation_profile_set_at", "integer"],
  ["user_profiles", "tutor_user_id", "text"],
  ["module_evaluations", "evaluation_function", "text CHECK(`evaluation_function` IS NULL OR `evaluation_function` IN ('diagnostico', 'proceso', 'modulo'))"],
  ["level_subjects", "delivery_mode", "text DEFAULT 'legacy' NOT NULL CHECK(`delivery_mode` IN ('legacy', 'aula_universal'))"],
  ...["student_full_name", "student_rut", "student_email", "guardian_full_name", "guardian_rut", "guardian_email",
    "age", "course_of_interest", "selected_plan", "payment_status", "flow_order", "flow_token", "payment_date"]
    .map((col) => ["reservations", col, "text"] as const),
  ["reservations", "payment_amount", "integer"],
  ["weekly_resources", "pedagogical_step", "text"],
  ["weekly_resources", "reflection_prompts", "text"],
  ["notification_preferences", "recordatorio_inactividad", "integer DEFAULT true NOT NULL"],
  ["notification_preferences", "aviso_inactividad_apoderado", "integer DEFAULT true NOT NULL"],
  ["together_presence", "email", "text DEFAULT '' NOT NULL"],
];

const INDICES_CALENDARIO = [
  "CREATE UNIQUE INDEX IF NOT EXISTS `program_calendar_year_level_unique` ON `program_calendar` (`academic_year`,`level_id`)",
  "CREATE UNIQUE INDEX IF NOT EXISTS `program_calendar_year_all_levels_unique` ON `program_calendar` (`academic_year`) WHERE `level_id` IS NULL",
];

function sentenciasDeArchivo(rutaRelativa: string): string[] {
  return fs
    .readFileSync(path.resolve(rutaRelativa), "utf8")
    .split("\n")
    .filter((l) => !l.trimStart().startsWith("--"))
    .join("\n")
    .replaceAll("--> statement-breakpoint", ";")
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function columnasDeTabla(c: Client, tabla: string) {
  const r = await c.execute(`PRAGMA table_info(${tabla})`);
  return new Map(r.rows.map((row) => [String(row.name), { notnull: Number(row.notnull) === 1 }]));
}

// DDL aditivo que falta. Solo lee.
async function ddlAditivoPendiente(c: Client): Promise<string[]> {
  const existentes = new Set((await c.execute("SELECT name FROM sqlite_master")).rows.map((r) => String(r.name)));
  const falta = (s: string) => {
    const nombre = /^CREATE\s+(?:UNIQUE\s+)?(?:TABLE|INDEX)\s+IF\s+NOT\s+EXISTS\s+`?(\w+)/i.exec(s)?.[1];
    return !nombre || !existentes.has(nombre);
  };
  const ddl = [...INCREMENTALES_SQL.flatMap(sentenciasDeArchivo), DDL_UNIVERSAL_LESSONS].filter(falta);
  for (const [tabla, columna, definicion] of COLUMNAS) {
    const cols = await columnasDeTabla(c, tabla);
    if (cols.size > 0 && !cols.has(columna)) ddl.push(`ALTER TABLE \`${tabla}\` ADD \`${columna}\` ${definicion}`);
  }
  if (existentes.has("program_calendar")) ddl.push(...INDICES_CALENDARIO.filter(falta));
  return ddl;
}

// Antes de cualquier escritura (también en seco): filas que impedirían los índices únicos o la reconstrucción.
// La corrección de esos datos es manual; aquí solo se informan.
async function verificarCalendario(c: Client): Promise<void> {
  const cols = await columnasDeTabla(c, "program_calendar");
  if (!cols.size) return;
  if (!cols.has("academic_year")) {
    throw new Error("program_calendar sin la columna academic_year: forma no soportada. No se escribió nada.");
  }
  const duplicadas = (await c.execute(
    "SELECT academic_year, level_id, count(*) AS n FROM program_calendar GROUP BY academic_year, level_id HAVING count(*) > 1",
  )).rows.map((r) => `año ${r.academic_year} nivel ${r.level_id ?? "(todos)"}: ${r.n} filas`);
  const huerfanas = (await c.execute("PRAGMA foreign_key_check(program_calendar)")).rows
    .map((r) => `fila rowid ${r.rowid} sin referencia en ${r.parent}`);
  if (duplicadas.length || huerfanas.length) {
    throw new Error(`program_calendar tiene datos que corregir; no se escribió nada. ${[...duplicadas, ...huerfanas].join("; ")}`);
  }
}

// Reconstrucción de program_calendar: solo si level_id es NOT NULL. Parte del CREATE real de la base, así
// que conserva todas sus columnas, valores por defecto y claves foráneas. Devuelve [] si no hace falta.
async function ddlReconstruirCalendario(c: Client): Promise<string[]> {
  if (!(await columnasDeTabla(c, "program_calendar")).get("level_id")?.notnull) return [];
  const objetos = (await c.execute(
    "SELECT type, sql FROM sqlite_master WHERE tbl_name = 'program_calendar' AND sql IS NOT NULL",
  )).rows.map((r) => ({ type: String(r.type), sql: String(r.sql) }));
  const original = objetos.find((o) => o.type === "table")!.sql;
  const nueva = original
    .replace(/^CREATE TABLE\s+[`"[]?program_calendar[`"\]]?/i, "CREATE TABLE `__nuevo_program_calendar`")
    .replace(/([`"[]?level_id[`"\]]?\s+text)\s+NOT\s+NULL/i, "$1");
  if (nueva === original || !nueva.includes("__nuevo_program_calendar")) {
    throw new Error("program_calendar: definición inesperada, no se reconstruye");
  }
  return [
    nueva,
    "INSERT INTO `__nuevo_program_calendar` SELECT * FROM `program_calendar`",
    "DROP TABLE `program_calendar`",
    "ALTER TABLE `__nuevo_program_calendar` RENAME TO `program_calendar`",
    ...objetos.filter((o) => o.type !== "table").map((o) => o.sql),
    ...INDICES_CALENDARIO, // en la misma transacción
  ];
}

async function reconstruirCalendario(c: Client): Promise<void> {
  const ddl = await ddlReconstruirCalendario(c);
  if (!ddl.length) return;
  const tablas = (await c.execute("SELECT name FROM sqlite_master WHERE type = 'table'")).rows.map((r) => String(r.name));
  for (const t of tablas) {
    const fks = await c.execute(`PRAGMA foreign_key_list(\`${t}\`)`);
    if (fks.rows.some((r) => String(r.table) === "program_calendar")) {
      throw new Error(`program_calendar: la tabla ${t} la referencia; no se reconstruye`);
    }
  }
  const t = await c.transaction("write");
  try {
    for (const s of ddl) await t.execute(s);
    const rotas = await t.execute("PRAGMA foreign_key_check(program_calendar)");
    if (rotas.rows.length) throw new Error(`program_calendar: ${rotas.rows.length} claves foráneas rotas`);
    await t.commit();
  } catch (e) {
    await t.rollback().catch(() => {});
    throw e;
  }
}

// Columnas `integer mode "timestamp"` que tenían DEFAULT en milisegundos (.defaultNow()). Drizzle las lee en
// segundos y ningún código escribe milisegundos en ellas. Ninguna migración tiene disparadores sobre estas
// tablas. No agregar aquí columnas del motor que sí guardan milisegundos.
export const FECHAS_CON_DEFAULT_EN_MS: Record<string, readonly string[]> = {
  ...Object.fromEntries(["waitlist_signups", "funnel_events", "user_profiles", "subjects", "program_calendar",
    "module_evaluations", "guardian_links", "review_items", "portfolio_evidence_versions", "rubrics"]
    .map((t) => [t, ["created_at"]])),
  ...Object.fromEntries(["weekly_resources", "portfolio_evidences", "reflection_responses", "reservations",
    "flow_subscriptions", "plan_configurations", "level_plan_configurations", "evaluation_links", "gemini_copilots",
    "faqs", "paes_subjects", "paes_plans", "paes_subscriptions", "brujula_weeks", "brujula_study_blocks", "users"]
    .map((t) => [t, ["created_at", "updated_at"]])),
  ...Object.fromEntries(["site_configuration", "adult_cycle_configurations", "brujula_preferences",
    "notification_preferences", "lesson_study_progress", "universal_lessons"].map((t) => [t, ["updated_at"]])),
  enrollments: ["enrolled_at"],
  student_progress: ["completed_at"],
  flow_subscription_invoices: ["processed_at"],
};

// Un valor sobre 1e11 en segundos sería posterior al año 5000: son milisegundos. typeof evita tocar texto.
const enMs = (col: string) => `typeof(\`${col}\`) IN ('integer', 'real') AND \`${col}\` > 100000000000`;

export async function contarFechasEnMs(c: Client): Promise<Array<{ tabla: string; columna: string; filas: number }>> {
  const res: Array<{ tabla: string; columna: string; filas: number }> = [];
  for (const [tabla, columnas] of Object.entries(FECHAS_CON_DEFAULT_EN_MS)) {
    const existentes = await columnasDeTabla(c, tabla);
    for (const columna of columnas.filter((col) => existentes.has(col))) {
      const filas = Number((await c.execute(`SELECT count(*) AS n FROM \`${tabla}\` WHERE ${enMs(columna)}`)).rows[0].n);
      if (filas) res.push({ tabla, columna, filas });
    }
  }
  return res;
}

// Idempotente y en una sola transacción.
async function convertirFechas(c: Client) {
  const pendientes = await contarFechasEnMs(c);
  if (pendientes.length) {
    await c.batch(pendientes.map(({ tabla, columna }) =>
      `UPDATE \`${tabla}\` SET \`${columna}\` = CAST(\`${columna}\` / 1000 AS INTEGER) WHERE ${enMs(columna)}`), "write");
  }
  return pendientes;
}

// Modo en seco: lista lo que aplicarMigracionesUnificadas haría, sin escribir.
export async function listarDdlPendiente(c: Client, opts: { dirMigraciones?: string } = {}): Promise<string[]> {
  await verificarCalendario(c);
  const hayRegistro = (await c.execute({ sql: "SELECT 1 FROM sqlite_master WHERE name = ?", args: [REGISTRO] })).rows.length > 0;
  const aplicadas = new Set(
    hayRegistro ? (await c.execute(`SELECT nombre FROM ${REGISTRO}`)).rows.map((r) => String(r.nombre)) : [],
  );
  const migraciones = leerMigraciones(opts.dirMigraciones)
    .filter((m) => !aplicadas.has(m.nombre))
    .map((m) => `-- migración registrada pendiente: ${m.nombre}`);
  const ddl = new Set([...(await ddlReconstruirCalendario(c)), ...(await ddlAditivoPendiente(c))]);
  const fechas = (await contarFechasEnMs(c))
    .map((f) => `-- fechas en milisegundos por convertir: ${f.tabla}.${f.columna}: ${f.filas} filas`);
  return [...migraciones, ...ddl, ...fechas];
}

export async function aplicarMigracionesUnificadas(
  c: Client,
  opts: { dirMigraciones?: string } = {},
): Promise<{ aplicadas: string[]; deriva: Deriva; fechasConvertidas: Awaited<ReturnType<typeof contarFechasEnMs>> }> {
  await verificarCalendario(c);
  const { aplicadas } = await migrar(c, opts.dirMigraciones);

  await reconstruirCalendario(c);
  for (const s of await ddlAditivoPendiente(c)) await c.execute(s);
  const fechasConvertidas = await convertirFechas(c);

  const deriva = await verificarDeriva(c);
  if (!deriva.ok) {
    throw new Error(`Deriva de esquema tras migración unificada: faltan [${deriva.faltantes.join(", ")}], alterados [${deriva.alterados.join(", ")}]`);
  }

  return { aplicadas, deriva, fechasConvertidas };
}
