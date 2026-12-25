import { z } from "zod";

export const JUEGOS = ["rosco", "parejas", "clasificador", "sopa"] as const;
export type JuegoId = (typeof JUEGOS)[number];

export const palabraSchema = z.object({
  termino: z.string().trim().min(2).max(60),
  definicion: z.string().trim().min(5).max(300),
  ejemplo: z.string().trim().min(3).max(300).optional(),
}).strict();
export type PalabraCargada = z.infer<typeof palabraSchema>;

export const juegoTerminadoSchema = z.object({
  levelSubjectId: z.string().min(1).max(100),
  moduleIndex: z.number().int().min(0).max(30),
  juego: z.enum(JUEGOS),
  falladas: z.array(z.string().trim().min(1).max(80)).max(30),
}).strict();
export type JuegoTerminado = z.infer<typeof juegoTerminadoSchema>;

export interface EstadoJuegos {
  /** Palabras cargadas por lección, además del vocabulario que la lección ya trae. */
  palabras: Record<string, PalabraCargada[]>;
  terminados: { moduleIndex: number; juego: JuegoId; falladas: string[] }[];
}
