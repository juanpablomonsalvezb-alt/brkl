#!/usr/bin/env tsx
/**
 * CLI seguro para validar y cargar archivos JSON del repositorio local de ejercicios
 * (`scripts/data/ejercicios/<curso>/<asignatura>.json`) hacia SQLite/Turso.
 *
 * Por defecto corre en modo validación (`--dry-run`, sin tocar la base de datos).
 *
 * Uso:
 *   npx tsx scripts/cargar-repositorio-ejercicios.ts scripts/data/ejercicios/1_medio/matematica.json
 *   npx tsx scripts/cargar-repositorio-ejercicios.ts scripts/data/ejercicios/1_medio/matematica.json --aplicar
 *   npx tsx scripts/cargar-repositorio-ejercicios.ts scripts/data/ejercicios/1_medio/matematica.json --aplicar --borrador
 */
import fs from "node:fs";
import path from "node:path";
import { repositorioAsignaturaSchema } from "../shared/repositorioEjercicios";

async function main() {
  const args = process.argv.slice(2);
  const aplicar = args.includes("--aplicar");
  const soloBorrador = args.includes("--borrador");
  const archivoArg = args.find((a) => !a.startsWith("--"));

  if (!archivoArg) {
    console.error("Uso: npx tsx scripts/cargar-repositorio-ejercicios.ts <ruta.json> [--aplicar] [--borrador]");
    process.exit(1);
  }

  const rutaAbs = path.resolve(process.cwd(), archivoArg);
  if (!fs.existsSync(rutaAbs)) {
    console.error(`Archivo no encontrado: ${rutaAbs}`);
    process.exit(1);
  }

  const raw = JSON.parse(fs.readFileSync(rutaAbs, "utf-8"));
  const parsed = repositorioAsignaturaSchema.safeParse(raw);
  if (!parsed.success) {
    console.error("Error de validación del repositorio JSON:");
    for (const issue of parsed.error.issues) {
      console.error(`  - ${issue.path.join(".") || "(raíz)"}: ${issue.message}`);
    }
    process.exit(1);
  }

  const repo = parsed.data;
  const practica = repo.ejercicios.filter((e) => e.banco === "practica").length;
  const evaluacion = repo.ejercicios.filter((e) => e.banco === "evaluacion").length;
  console.log(`JSON válido: ${repo.nombreDominio} (${repo.dominioId})`);
  console.log(`  Curso: ${repo.cursoNombre} (${repo.levelId}) | Asignatura: ${repo.asignaturaNombre} (${repo.asignaturaSlug})`);
  console.log(`  Ítems OA: ${repo.items.length} | Ejercicios: ${repo.ejercicios.length} (práctica: ${practica}, evaluación: ${evaluacion}) | Lecciones Aula: ${repo.leccionesAula.length}`);

  if (!aplicar) {
    console.log("Modo seco (--dry-run): no se realizaron cambios en la base de datos. Usa --aplicar para cargar.");
    return;
  }

  const { client } = await import("../server/db");
  const { cargarRepositorioAsignatura } = await import("../server/cargarRepositorioEjercicios");
  const resumen = await cargarRepositorioAsignatura(client, repo, {
    publicarAprobadas: !soloBorrador,
  });
  console.log("Carga completada:", JSON.stringify(resumen, null, 2));
}

main().catch((err) => {
  console.error("Fallo al cargar repositorio:", err);
  process.exit(1);
});
