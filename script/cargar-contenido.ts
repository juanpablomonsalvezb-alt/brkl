// Revisa o publica los archivos de docs/vortice/contenido con las mismas reglas de /vortice/contenido.
//   Revisar (no escribe preguntas): TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx script/cargar-contenido.ts <archivo.json> [...]
//   Publicar (con respaldo previo): agregar --aplicar
import fs from "node:fs";
import { createClient } from "@libsql/client";
import { cargarPreguntas } from "../server/contenido";

const aplicar = process.argv.includes("--aplicar");
const archivos = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const url = process.env.TURSO_DATABASE_URL;
if (!url || !archivos.length) throw new Error("Falta TURSO_DATABASE_URL o el archivo a cargar.");
const c = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
const admin = (await c.execute("SELECT user_id FROM user_profiles WHERE role = 'admin' ORDER BY user_id LIMIT 1")).rows[0];
if (!admin) throw new Error("La base no tiene una cuenta de administración que firme la carga.");

for (const archivo of archivos) {
  const r = await cargarPreguntas(c, fs.readFileSync(archivo, "utf8"), aplicar, String(admin.user_id));
  console.log(archivo, JSON.stringify(r));
  if (!r.ok) { process.exitCode = 1; break; }
}
c.close();
