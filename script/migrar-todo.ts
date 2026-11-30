// Paridad de esquema y de fechas de una base existente. Por defecto en seco: lista lo pendiente y no escribe.
// Uso: tsx script/migrar-todo.ts [--aplicar]
// Base: TURSO_DATABASE_URL o TEST_DATABASE_URL (nunca ambas), o file:./db.sqlite. No lee archivos .env.
// --aplicar escribe en una base local; en cualquier otra exige CONFIRMO_ESCRITURA_PRODUCCION=<host de la base>,
// que se define solo tras respaldo verificado y aprobación explícita.
import { crearClienteDb } from "../server/cliente";
import { assertEscrituraAutorizada, hostDeUrl } from "../server/dbGuard";
import { aplicarMigracionesUnificadas, listarDdlPendiente } from "../server/migrarTodo";

const { TURSO_DATABASE_URL: turso, TEST_DATABASE_URL: pruebas } = process.env;
if (turso !== undefined && pruebas !== undefined) {
  console.error("Abortado: TURSO_DATABASE_URL y TEST_DATABASE_URL están ambas definidas. Deja solo una.");
  process.exit(1);
}
const aplicar = process.argv.includes("--aplicar");
const url = turso || pruebas || "file:./db.sqlite";
console.log(`Base: ${hostDeUrl(url) || "archivo local"}`);
if (aplicar) assertEscrituraAutorizada(process.env, url);

const c = crearClienteDb(url, turso ? process.env.TURSO_AUTH_TOKEN : undefined);
const pendiente = await listarDdlPendiente(c);
console.log(pendiente.length ? pendiente.map((s) => (s.startsWith("--") ? s : `${s};`)).join("\n") : "Sin cambios pendientes.");
if (aplicar) {
  console.log(`Escribiendo en: ${hostDeUrl(url) || "archivo local"}`);
  const { aplicadas, deriva, fechasConvertidas } = await aplicarMigracionesUnificadas(c);
  console.log(`Aplicado. Migraciones registradas ahora: ${aplicadas.join(", ") || "ninguna"}. Deriva ok: ${deriva.ok}`);
  for (const f of fechasConvertidas) console.log(`Fechas convertidas: ${f.tabla}.${f.columna}: ${f.filas} filas`);
} else {
  console.log("En seco: no se escribió nada. Usa --aplicar para escribir.");
}
c.close();
