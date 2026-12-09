import { z } from "zod";

/**
 * Esquema Zod para los rangos de páginas de textos escolares oficiales (o libros propios).
 * Convención de numeración:
 * - Todos los campos `desde`, `hasta` y `pagina` son **páginas impresas** del texto escolar.
 * - La página real del PDF se calcula como: `paginaPdf = paginaImpresa + desfase`.
 */
export const subtemaLibroSchema = z.object({
  titulo: z.string().min(2),
  pagina: z.number().int().positive(),
});

export const rangoOaLibroSchema = z.object({
  desde: z.number().int().positive(),
  hasta: z.number().int().positive(),
  unidad: z.string().min(2),
  leccion: z.string().min(2),
  subtemas: z.array(subtemaLibroSchema).optional(),
}).refine((r) => r.hasta >= r.desde, {
  message: "La página final (`hasta`) debe ser mayor o igual a la inicial (`desde`).",
});

export const unidadIndiceLibroSchema = z.object({
  titulo: z.string().min(2),
  desde: z.number().int().positive(),
  hasta: z.number().int().positive(),
});

export const libroMineducAsignaturaSchema = z.object({
  libroId: z.string().min(3),
  asignaturaSlug: z.string().min(2),
  titulo: z.string().min(3),
  codigoMineduc: z.string().min(3),
  editorial: z.string().min(2),
  /** URL del PDF cuando exista autorización o archivo propio; null si solo se enlaza a fuente oficial. */
  pdfUrl: z.string().min(1).nullable(),
  /** Enlace oficial de respaldo en Currículum Nacional / Catálogo de Textos MINEDUC. */
  enlaceOficial: z.string().url(),
  /** Total de páginas del archivo PDF. */
  paginasTotales: z.number().int().positive(),
  /** Última página impresa numerada del libro. */
  paginasImpresas: z.number().int().positive(),
  /** Desfase fijo: paginaPdf = paginaImpresa + desfase. */
  desfase: z.number().int().min(0),
  unidades: z.array(unidadIndiceLibroSchema).min(1),
  oas: z.record(z.string(), rangoOaLibroSchema),
});

export const catalogoLibrosCursoSchema = z.object({
  curso: z.string().min(2),
  asignaturas: z.array(libroMineducAsignaturaSchema),
});

export type SubtemaLibro = z.infer<typeof subtemaLibroSchema>;
export type RangoOaLibro = z.infer<typeof rangoOaLibroSchema>;
export type UnidadIndiceLibro = z.infer<typeof unidadIndiceLibroSchema>;
export type LibroMineducAsignatura = z.infer<typeof libroMineducAsignaturaSchema>;
export type CatalogoLibrosCurso = z.infer<typeof catalogoLibrosCursoSchema>;
