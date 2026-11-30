// .defaultNow() sobre integer mode "timestamp" guarda milisegundos y drizzle lee segundos (año ~58000).
// El valor por defecto lo pone la aplicación con $defaultFn. Base local desechable.
import assert from "node:assert/strict";
import { getTableColumns, is } from "drizzle-orm";
import { drizzle } from "drizzle-orm/libsql";
import { SQLiteTable, SQLiteTimestamp } from "drizzle-orm/sqlite-core";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { getTableName } from "drizzle-orm";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { baseArchivo } from "./lib/basePrueba";

// Ninguna columna de fecha vuelve a usar un valor por defecto SQL (en milisegundos).
for (const tabla of Object.values(schema).filter((v) => is(v, SQLiteTable))) {
  for (const col of Object.values(getTableColumns(tabla as SQLiteTable))) {
    if (is(col, SQLiteTimestamp)) assert.equal(col.default, undefined, `${col.name}: usar $defaultFn, no defaultNow`);
  }
}

// Los INSERT en SQL crudo del servidor también deben dar la fecha (en segundos): no hay $defaultFn ahí.
const conDefecto = new Map<string, string[]>();
for (const t of Object.values(schema).filter((v) => is(v, SQLiteTable)) as SQLiteTable[]) {
  const cols = Object.values(getTableColumns(t)).filter((c) => is(c, SQLiteTimestamp) && c.defaultFn).map((c) => c.name);
  if (cols.length) conDefecto.set(getTableName(t), cols);
}
for (const archivo of execFileSync("git", ["ls-files", "server/*.ts"]).toString().split("\n").filter(Boolean)) {
  for (const m of readFileSync(archivo, "utf8").matchAll(/insert\s+(?:or\s+\w+\s+)?into\s+(\w+)\s*\(([^)]*)\)/gi)) {
    for (const col of conDefecto.get(m[1]) ?? []) assert.ok(m[2].includes(col), `${archivo}: INSERT en ${m[1]} sin ${col}`);
  }
}

const b = baseArchivo();
try {
  for (const s of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any))) {
    await b.client.execute(s);
  }
  // Bases reales: la columna conserva su DEFAULT en milisegundos; la aplicación no debe depender de él.
  await b.client.execute("DROP TABLE users");
  await b.client.execute(`CREATE TABLE users (id text PRIMARY KEY NOT NULL, email text, name text, first_name text, last_name text,
    profile_image_url text, provider text,
    created_at integer DEFAULT (cast((julianday('now') - 2440587.5)*86400000 as integer)),
    updated_at integer DEFAULT (cast((julianday('now') - 2440587.5)*86400000 as integer)))`);
  const db = drizzle(b.client);
  await db.insert(schema.users).values({ id: "u" });
  await db.insert(schema.flowSubscriptionInvoices).values({ invoiceId: "i", subscriptionId: "s" });
  const [u] = await db.select().from(schema.users);
  const [f] = await db.select().from(schema.flowSubscriptionInvoices);
  for (const fecha of [u.createdAt, u.updatedAt, f.processedAt]) {
    assert.ok(fecha && Math.abs(fecha.getTime() - Date.now()) < 60_000, `fecha fuera de rango: ${fecha?.getTime()}`);
  }
} finally {
  await b.cerrar();
}
console.log("timestamps-defecto: ok");
