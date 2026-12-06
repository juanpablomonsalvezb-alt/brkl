// Siembra las lecciones de 6.º Básico en `universal_lessons` y activa
// `delivery_mode = 'aula_universal'` en las asignaturas con lecciones.
// Uso: TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx script/sembrar-6b.ts
import { createClient } from "@libsql/client";
import { sembrarLecciones6bSql } from "../server/catalogo6bBasica";

async function main() {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  const authToken = process.env.TURSO_AUTH_TOKEN?.trim();
  if (!url) throw new Error("Falta TURSO_DATABASE_URL en el entorno.");
  const client = createClient({ url, authToken });
  console.log("sembrar-6b:", JSON.stringify(await sembrarLecciones6bSql(client)));
  client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
