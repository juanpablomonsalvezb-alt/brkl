// Siembra las lecciones de 3.º Básico en `universal_lessons` y activa
// `delivery_mode = 'aula_universal'` en las asignaturas con lecciones.
// Uso: TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx script/sembrar-3b.ts
import { createClient } from "@libsql/client";
import { sembrarLecciones3bSql } from "../server/catalogo3bBasica";

async function main() {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  const authToken = process.env.TURSO_AUTH_TOKEN?.trim();
  if (!url) throw new Error("Falta TURSO_DATABASE_URL en el entorno.");
  const client = createClient({ url, authToken });
  console.log("sembrar-3b:", JSON.stringify(await sembrarLecciones3bSql(client)));
  client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
