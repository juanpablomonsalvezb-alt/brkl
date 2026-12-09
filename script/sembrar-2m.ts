// Siembra las lecciones de 2.º Medio en `universal_lessons` y activa
// `delivery_mode = 'aula_universal'` en las asignaturas con lecciones.
// Uso: TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx script/sembrar-2m.ts
import { createClient } from "@libsql/client";
import { sembrarLecciones2mSql } from "../server/catalogo2mMedia";

async function main() {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  const authToken = process.env.TURSO_AUTH_TOKEN?.trim();
  if (!url) throw new Error("Falta TURSO_DATABASE_URL en el entorno.");
  const client = createClient({ url, authToken });
  console.log("sembrar-2m:", JSON.stringify(await sembrarLecciones2mSql(client)));
  client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
