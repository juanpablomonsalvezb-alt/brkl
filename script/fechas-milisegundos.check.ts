// Conversión de fechas guardadas en milisegundos: cuenta en seco, convierte una vez y la segunda no cambia nada.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { getTableColumns, getTableName, is } from "drizzle-orm";
import { SQLiteTable, SQLiteTimestamp } from "drizzle-orm/sqlite-core";
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from "drizzle-kit/api";
import * as schema from "../shared/schema";
import { aplicarMigracionesUnificadas, contarFechasEnMs, FECHAS_CON_DEFAULT_EN_MS, listarDdlPendiente } from "../server/migrarTodo";
import { baseArchivo } from "./lib/basePrueba";

// Cada columna de la lista existe en el modelo y es de tipo timestamp (segundos).
const modelo = new Map((Object.values(schema).filter((v) => is(v, SQLiteTable)) as SQLiteTable[])
  .map((t) => [getTableName(t), Object.values(getTableColumns(t))]));
for (const [tabla, columnas] of Object.entries(FECHAS_CON_DEFAULT_EN_MS)) {
  for (const col of columnas) {
    assert.ok(modelo.get(tabla)?.some((c) => c.name === col && is(c, SQLiteTimestamp)), `${tabla}.${col} no es timestamp en el modelo`);
  }
}
// Ningún disparador de las migraciones protege estas tablas.
const disparadores = execFileSync("sh", ["-c", "cat migrations/vortice/*.sql"]).toString()
  .matchAll(/CREATE TRIGGER\s+\w+\s+(?:BEFORE|AFTER)\s+\w+(?:\s+OF\s+[\w, ]+?)?\s+ON\s+(\w+)/g);
for (const [, tabla] of disparadores) assert.ok(!(tabla in FECHAS_CON_DEFAULT_EN_MS), `disparador sobre ${tabla}`);

const b = baseArchivo();
const c = b.client;
try {
  for (const s of await generateSQLiteMigration(await generateSQLiteDrizzleJson({}), await generateSQLiteDrizzleJson(schema as any))) {
    await c.execute(s);
  }
  await c.execute("INSERT INTO users (id, created_at, updated_at) VALUES ('ms', 1796006719412, 1796006719)");
  await c.execute("INSERT INTO users (id, created_at, updated_at) VALUES ('seg', 1700000000, NULL)");
  await aplicarMigracionesUnificadas(c);
  await c.execute("UPDATE users SET created_at = 1796006719412 WHERE id = 'ms'");
  const fotoFechas = async () => JSON.stringify((await c.execute("SELECT id, created_at, updated_at FROM users ORDER BY id")).rows);
  const registro = async () => JSON.stringify((await c.execute("SELECT aplicada_en FROM vortice_migraciones")).rows);
  const aplicadaEn = await registro();

  const antes = await fotoFechas();
  assert.deepEqual(await contarFechasEnMs(c), [{ tabla: "users", columna: "created_at", filas: 1 }]);
  assert.ok((await listarDdlPendiente(c)).includes("-- fechas en milisegundos por convertir: users.created_at: 1 filas"));
  assert.equal(await fotoFechas(), antes, "el modo en seco no escribe");

  assert.deepEqual((await aplicarMigracionesUnificadas(c)).fechasConvertidas, [{ tabla: "users", columna: "created_at", filas: 1 }]);
  const despues = await fotoFechas();
  assert.deepEqual(JSON.parse(despues).map((r: any) => [r.id, r.created_at, r.updated_at]),
    [["ms", 1796006719, 1796006719], ["seg", 1700000000, null]]);
  assert.deepEqual((await aplicarMigracionesUnificadas(c)).fechasConvertidas, []);
  assert.equal(await fotoFechas(), despues, "la segunda corrida no cambia nada");
  assert.equal(await registro(), aplicadaEn, "el registro de migraciones conserva sus milisegundos");
} finally {
  await b.cerrar();
}
console.log("fechas-milisegundos: ok");
