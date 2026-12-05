// Verificación automática del motor declarativo JSON del Modo Libro Editorial.
// Valida todos los capítulos en client/src/data/libros/*.json contra shared/libroEditorial.ts
// (Zod estricto, cero rayas largas, numeración continua, figuras válidas y registro lazy-load).
// Ejecutar: npx tsx script/libros-editoriales.check.ts
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { validarCapituloLibro } from "../shared/libroEditorial";
import { CARGADORES_LIBROS_POR_OA, cargarCapituloEditorial } from "../client/src/data/libros/registroLibros";

async function main() {
  const dir = path.resolve("client/src/data/libros");
  const archivos = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
  assert.ok(archivos.length >= 1, "Debe existir al menos un capítulo JSON en client/src/data/libros");

  const ids = new Set<string>();
  for (const archivo of archivos) {
    const texto = fs.readFileSync(path.join(dir, archivo), "utf8");
    assert.ok(!texto.includes("`"), `${archivo}: comilla invertida literal (el lector no interpreta ese formato)`);
    const raw = JSON.parse(texto);
    const cap = validarCapituloLibro(raw);
    assert.ok(!ids.has(cap.id), `ID de capítulo duplicado: ${cap.id}`);
    ids.add(cap.id);
    assert.ok(cap.oaId in CARGADORES_LIBROS_POR_OA, `El capítulo ${archivo} (oaId=${cap.oaId}) debe estar registrado en registroLibros.ts`);
  }

  for (const oaId of Object.keys(CARGADORES_LIBROS_POR_OA)) {
    const cargado = await cargarCapituloEditorial(oaId);
    assert.ok(cargado && cargado.oaId === oaId, `No pudo cargarse lazy el capítulo para ${oaId}`);
  }

  // Verificar que el router no conserva la ruta temporal /vortice/libro-demo
  const appSrc = fs.readFileSync(path.resolve("client/src/App.tsx"), "utf8");
  assert.equal(appSrc.includes("/vortice/libro-demo"), false, "La ruta temporal /vortice/libro-demo debe estar retirada");

  // Verificar enlace directo por asignatura desde VorticeInicio al Aula
  const inicioSrc = fs.readFileSync(path.resolve("client/src/pages/vortice/VorticeInicio.tsx"), "utf8");
  assert.ok(inicioSrc.includes("levelSubjectId="), "VorticeInicio debe enlazar con ?levelSubjectId= al Aula Universal");

  console.log(`libros-editoriales: ok (${archivos.length} capítulo(s) JSON validados + lazy-load + enlace por asignatura)`);
}

main().catch((err) => {
  console.error("libros-editoriales FAILED:", err);
  process.exit(1);
});
