// Siembra las lecciones de 1.º Básico (Aula Universal + Modo Libro Editorial) en Turso.
// Idempotente: puede ejecutarse cuantas veces se quiera.
// Uso: TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx script/sembrar-1b.ts
import { createClient } from "@libsql/client";
import { sembrarLecciones1bSql } from "../server/catalogo1bBasica";

async function main() {
  const url = process.env.TURSO_DATABASE_URL;
  if (!url) throw new Error("Falta TURSO_DATABASE_URL");
  const client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  console.log("sembrar-1b:", JSON.stringify(await sembrarLecciones1bSql(client)));
  client.close();
}

main().catch((err) => {
  console.error("sembrar-1b FAILED:", err);
  process.exit(1);
});
