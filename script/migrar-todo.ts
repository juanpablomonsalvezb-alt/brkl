// Paridad de esquema de una base existente. Por defecto en seco: lista el DDL pendiente y no escribe.
// Uso: tsx script/migrar-todo.ts [--aplicar]
// Base: TURSO_DATABASE_URL, o TEST_DATABASE_URL, o file:./db.sqlite. No lee archivos .env.
// --aplicar escribe solo en una base local (assertBaseLocal) o con CONFIRMO_ESCRITURA_PRODUCCION=si,
// que se define solo tras respaldo verificado y aprobación explícita.
import { crearClienteDb } from "../server/cliente";
import { assertBaseLocal } from "../server/dbGuard";
import { aplicarMigracionesUnificadas, listarDdlPendiente } from "../server/migrarTodo";

const aplicar = process.argv.includes("--aplicar");
const url = process.env.TURSO_DATABASE_URL || process.env.TEST_DATABASE_URL || "file:./db.sqlite";
if (aplicar && process.env.CONFIRMO_ESCRITURA_PRODUCCION !== "si") assertBaseLocal(process.env, url);

const c = crearClienteDb(url, process.env.TURSO_AUTH_TOKEN);
const pendiente = await listarDdlPendiente(c);
console.log(pendiente.length ? pendiente.map((s) => (s.startsWith("--") ? s : `${s};`)).join("\n") : "Sin DDL pendiente.");
if (aplicar) {
  const { aplicadas, deriva } = await aplicarMigracionesUnificadas(c);
  console.log(`Aplicado. Migraciones registradas ahora: ${aplicadas.join(", ") || "ninguna"}. Deriva ok: ${deriva.ok}`);
} else {
  console.log("En seco: no se escribió nada. Usa --aplicar para escribir.");
}
c.close();
