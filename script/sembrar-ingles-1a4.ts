// Siembra Inglés complementario (1.º a 4.º Básico) en los niveles que ya tengan lecciones.
// Uso: TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx script/sembrar-ingles-1a4.ts
import { createClient } from "@libsql/client";
import { sembrarIngles1a4Sql } from "../server/catalogoIngles1a4";

async function main() {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  if (!url) throw new Error("Falta TURSO_DATABASE_URL en el entorno.");
  const client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN?.trim() });
  console.log("sembrar-ingles-1a4:", JSON.stringify(await sembrarIngles1a4Sql(client)));
  client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
