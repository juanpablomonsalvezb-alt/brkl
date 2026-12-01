// Siembra las 4 asignaturas complementarias de 5.º Básico (Lenguaje, Ciencias, Historia e Inglés)
// en `universal_lessons` y activa `delivery_mode = 'aula_universal'` en Turso.
// Uso: TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx script/sembrar-5b-completo.ts
import { createClient } from "@libsql/client";
import { sembrarOtrasAsignaturas5bSql } from "../server/catalogo5bOtrasAsignaturas";

async function main() {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  const authToken = process.env.TURSO_AUTH_TOKEN?.trim();
  if (!url) {
    throw new Error("Falta TURSO_DATABASE_URL en el entorno.");
  }
  const client = createClient({ url, authToken });
  const res = await sembrarOtrasAsignaturas5bSql(client);
  console.log("sembrar-5b-completo:", JSON.stringify(res));
  client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
