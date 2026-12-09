// Siembra las lecciones de 3.º Medio (Aula Universal + Modo Libro Editorial) en Turso.
// Idempotente: puede ejecutarse cuantas veces se quiera.
// Uso: TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx script/sembrar-3m.ts
import { createClient } from "@libsql/client";
import { sembrarLecciones3mSql } from "../server/catalogo3mMedia";

async function main() {
  const url = process.env.TURSO_DATABASE_URL;
  if (!url) throw new Error("Falta TURSO_DATABASE_URL");
  const client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  console.log("sembrar-3m:", JSON.stringify(await sembrarLecciones3mSql(client)));
  client.close();
}

main().catch((err) => {
  console.error("sembrar-3m FAILED:", err);
  process.exit(1);
});
