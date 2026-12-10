import {
  catalogoLibrosCursoSchema,
  type LibroMineducAsignatura,
  type RangoOaLibro,
} from "@shared/libroMineduc";
import datos1b from "./1b.json";
import datos2b from "./2b.json";
import datos3b from "./3b.json";
import datos4b from "./4b.json";
import datos5b from "./5b.json";
import datos6b from "./6b.json";
import datos7b from "./7b.json";
import datos8b from "./8b.json";
import datos1m from "./1m.json";
import datos2m from "./2m.json";
import datos3m from "./3m.json";
import datos4m from "./4m.json";

export interface LibroResueltoParaOa {
  libro: LibroMineducAsignatura;
  rango: RangoOaLibro;
  /** URL efectiva para pdf.js (en desarrollo local permite previsualizar desde middleware local). */
  pdfUrlEfectiva: string | null;
}

const CATALOGOS_VAL = [
  datos1b,
  datos2b,
  datos3b,
  datos4b,
  datos5b,
  datos6b,
  datos7b,
  datos8b,
  datos1m,
  datos2m,
  datos3m,
  datos4m,
].map((cat) => catalogoLibrosCursoSchema.parse(cat));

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
