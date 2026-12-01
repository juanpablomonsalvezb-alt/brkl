// Registro lazy-load de capítulos editoriales del Modo Libro.
// Cada capítulo JSON se divide automáticamente en su propio chunk pequeño bajo demanda,
// evitando inflar el bundle principal del cliente al escalar a cientos de capítulos.
import { validarCapituloLibro, type CapituloLibroJson } from "@shared/libroEditorial";

type CargadorCapitulo = () => Promise<{ default: unknown }>;

export const CARGADORES_LIBROS_POR_OA: Record<string, CargadorCapitulo> = {
  oa7: () => import("./mat-5b-oa7.json"),
};

const cacheCapitulos = new Map<string, CapituloLibroJson>();

export function tieneCapituloEditorial(oaId: string): boolean {
  return oaId in CARGADORES_LIBROS_POR_OA;
}

export async function cargarCapituloEditorial(oaId: string): Promise<CapituloLibroJson | null> {
  const existente = cacheCapitulos.get(oaId);
  if (existente) return existente;
  const loader = CARGADORES_LIBROS_POR_OA[oaId];
  if (!loader) return null;
  const mod = await loader();
  const validado = validarCapituloLibro(mod.default);
  cacheCapitulos.set(oaId, validado);
  return validado;
}
