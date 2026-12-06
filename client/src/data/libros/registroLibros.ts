// Registro lazy-load de capítulos editoriales del Modo Libro.
// Cada capítulo JSON se divide automáticamente en su propio chunk pequeño bajo demanda,
// evitando inflar el bundle principal del cliente al escalar a cientos de capítulos.
import { validarCapituloLibro, type CapituloLibroJson } from "@shared/libroEditorial";

type CargadorCapitulo = () => Promise<{ default: unknown }>;

export const CARGADORES_LIBROS_POR_OA: Record<string, CargadorCapitulo> = {
  "mat-6b-oa2": () => import("./mat-6b-oa2.json"),
  "mat-6b-oa3": () => import("./mat-6b-oa3.json"),
  "mat-6b-oa4": () => import("./mat-6b-oa4.json"),
  "mat-6b-oa5": () => import("./mat-6b-oa5.json"),
  "mat-6b-oa8": () => import("./mat-6b-oa8.json"),
  "mat-6b-oa11": () => import("./mat-6b-oa11.json"),
  "mat-6b-oa16": () => import("./mat-6b-oa16.json"),
  "mat-6b-oa18": () => import("./mat-6b-oa18.json"),
  "mat-6b-oa19": () => import("./mat-6b-oa19.json"),
  "mat-6b-oa23": () => import("./mat-6b-oa23.json"),
  "mat-6b-oa24": () => import("./mat-6b-oa24.json"),
  "mat-5b-oa1": () => import("./mat-5b-oa1.json"),
  "mat-5b-oa3": () => import("./mat-5b-oa3.json"),
  "mat-5b-oa4": () => import("./mat-5b-oa4.json"),
  "mat-5b-oa6": () => import("./mat-5b-oa6.json"),
  oa7: () => import("./mat-5b-oa7.json"),
  oa8: () => import("./mat-5b-oa8.json"),
  oa10: () => import("./mat-5b-oa10.json"),
  oa11: () => import("./mat-5b-oa11.json"),
  "mat-5b-oa12": () => import("./mat-5b-oa12.json"),
  oa13: () => import("./mat-5b-oa13.json"),
  "mat-5b-oa14": () => import("./mat-5b-oa14.json"),
  "mat-5b-oa15": () => import("./mat-5b-oa15.json"),
  "mat-5b-oa24": () => import("./mat-5b-oa24.json"),
  "mat-5b-oa23": () => import("./mat-5b-oa23.json"),
  "mat-5b-oa22": () => import("./mat-5b-oa22.json"),
  "mat-5b-oa19": () => import("./mat-5b-oa19.json"),
  "cie-6b-oa1": () => import("./cie-6b-oa1.json"),
  "cie-6b-oa2": () => import("./cie-6b-oa2.json"),
  "cie-6b-oa5": () => import("./cie-6b-oa5.json"),
  "cie-6b-oa6": () => import("./cie-6b-oa6.json"),
  "cie-6b-oa8": () => import("./cie-6b-oa8.json"),
  "cie-6b-oa11": () => import("./cie-6b-oa11.json"),
  "cie-6b-oa13": () => import("./cie-6b-oa13.json"),
  "cie-6b-oa16": () => import("./cie-6b-oa16.json"),
  "cie-6b-oa18": () => import("./cie-6b-oa18.json"),
  "cie-5b-oa10": () => import("./cie-5b-oa10.json"),
  "cie-5b-oa7": () => import("./cie-5b-oa7.json"),
  "cie-5b-oa6": () => import("./cie-5b-oa6.json"),
  "ing-6b-oa5": () => import("./ing-6b-oa5.json"),
  "ing-6b-oa6": () => import("./ing-6b-oa6.json"),
  "ing-6b-oa8": () => import("./ing-6b-oa8.json"),
  "ing-6b-oa14": () => import("./ing-6b-oa14.json"),
  "ing-6b-oa15": () => import("./ing-6b-oa15.json"),
  "ing-5b-oa15": () => import("./ing-5b-oa15.json"),
  "ing-5b-oa7": () => import("./ing-5b-oa7.json"),
  "ing-5b-oa14": () => import("./ing-5b-oa14.json"),
  "ing-5b-oa6": () => import("./ing-5b-oa6.json"),
  "mat-5b-oa18": () => import("./mat-5b-oa18.json"),
  "mat-5b-oa17": () => import("./mat-5b-oa17.json"),
  "his-6b-oa1": () => import("./his-6b-oa1.json"),
  "his-6b-oa2": () => import("./his-6b-oa2.json"),
  "his-6b-oa3": () => import("./his-6b-oa3.json"),
  "his-6b-oa5": () => import("./his-6b-oa5.json"),
  "his-6b-oa7": () => import("./his-6b-oa7.json"),
  "his-6b-oa8": () => import("./his-6b-oa8.json"),
  "his-6b-oa9": () => import("./his-6b-oa9.json"),
  "his-6b-oa11": () => import("./his-6b-oa11.json"),
  "his-6b-oa12": () => import("./his-6b-oa12.json"),
  "his-6b-oa15": () => import("./his-6b-oa15.json"),
  "his-6b-oa16": () => import("./his-6b-oa16.json"),
  "his-6b-oa17": () => import("./his-6b-oa17.json"),
  "his-6b-oa18": () => import("./his-6b-oa18.json"),
  "his-5b-oa14": () => import("./his-5b-oa14.json"),
  "his-5b-oa13": () => import("./his-5b-oa13.json"),
  "his-5b-oa7": () => import("./his-5b-oa7.json"),
  "his-5b-oa6": () => import("./his-5b-oa6.json"),
  "len-6b-oa4": () => import("./len-6b-oa4.json"),
  "len-6b-oa5": () => import("./len-6b-oa5.json"),
  "len-6b-oa6": () => import("./len-6b-oa6.json"),
  "len-6b-oa7": () => import("./len-6b-oa7.json"),
  "len-6b-oa14": () => import("./len-6b-oa14.json"),
  "len-6b-oa15": () => import("./len-6b-oa15.json"),
  "len-5b-oa15": () => import("./len-5b-oa15.json"),
  "len-5b-oa14": () => import("./len-5b-oa14.json"),
  "len-5b-oa7": () => import("./len-5b-oa7.json"),
  "len-5b-oa3": () => import("./len-5b-oa3.json"),
  "len-5b-oa4": () => import("./len-5b-oa4.json"),
  "len-5b-oa5": () => import("./len-5b-oa5.json"),
  "len-5b-oa6": () => import("./len-5b-oa6.json"),
  "cie-5b-oa1": () => import("./cie-5b-oa1.json"),
  "cie-5b-oa5": () => import("./cie-5b-oa5.json"),
  "cie-5b-oa12": () => import("./cie-5b-oa12.json"),
  "cie-5b-oa14": () => import("./cie-5b-oa14.json"),
  "his-5b-oa2": () => import("./his-5b-oa2.json"),
  "his-5b-oa3": () => import("./his-5b-oa3.json"),
  "his-5b-oa9": () => import("./his-5b-oa9.json"),
  "his-5b-oa10": () => import("./his-5b-oa10.json"),
  "ing-5b-oa1": () => import("./ing-5b-oa1.json"),
  "ing-5b-oa5": () => import("./ing-5b-oa5.json"),
  "ing-5b-oa12": () => import("./ing-5b-oa12.json"),
  "ing-5b-oa13": () => import("./ing-5b-oa13.json"),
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
