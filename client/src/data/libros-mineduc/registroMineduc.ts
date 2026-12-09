import {
  catalogoLibrosCursoSchema,
  type LibroMineducAsignatura,
  type RangoOaLibro,
} from "@shared/libroMineduc";
import datos7b from "./7b.json";

export interface LibroResueltoParaOa {
  libro: LibroMineducAsignatura;
  rango: RangoOaLibro;
  /** URL efectiva para pdf.js (en desarrollo local permite previsualizar desde middleware local). */
  pdfUrlEfectiva: string | null;
}

const CATALOGOS_VAL = [catalogoLibrosCursoSchema.parse(datos7b)];

const INDICE_POR_OA = new Map<string, { libro: LibroMineducAsignatura; rango: RangoOaLibro }>();
for (const cat of CATALOGOS_VAL) {
  for (const libro of cat.asignaturas) {
    for (const [oaId, rango] of Object.entries(libro.oas)) {
      INDICE_POR_OA.set(oaId.toLowerCase(), { libro, rango });
    }
  }
}

export function obtenerLibroMineducParaOa(oaId: string | null | undefined): LibroResueltoParaOa | null {
  if (!oaId) return null;
  const hit = INDICE_POR_OA.get(oaId.trim().toLowerCase());
  if (!hit) return null;

  // En desarrollo local (Vite dev), permite probar el PDF local sin subir archivos al repositorio.
  const pdfUrlEfectiva =
    hit.libro.pdfUrl ??
    (import.meta.env.DEV ? `/__dev_pdf__/${encodeURIComponent(hit.libro.codigoMineduc)}.pdf` : null);

  return {
    libro: hit.libro,
    rango: hit.rango,
    pdfUrlEfectiva,
  };
}
