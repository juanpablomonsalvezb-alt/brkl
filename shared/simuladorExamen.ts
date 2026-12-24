// Tipos y contratos del Simulador de Examen Libre MINEDUC + Ruta de rescate (Punto 1).
import { z } from "zod";
import { respuestaInteractivaSchema, type EjercicioInteractivoPublico } from "./ejerciciosInteractivos";

export type NivelPreparacionExamen = "inicial" | "en_camino" | "listo";

export interface EnsayoDisponibleDTO {
  dominioId: string;
  nombre: string;
  levelSubjectId: string;
  nivel: string | null;
  asignatura: string | null;
  totalOas: number;
  totalPreguntasDisponibles: number;
  porcentajePreparacion: number;
  nivelPreparacion: NivelPreparacionExamen;
  oasDominados: number;
}

export interface PreguntaSimuladorPublica {
  preguntaId: string;
  itemId: string;
  oaId: string;
  oaCodigo: string;
  oaTitulo: string;
  ejercicio: EjercicioInteractivoPublico;
}

export interface SesionSimuladorDTO {
  dominioId: string;
  nombre: string;
  duracionSugeridaMin: number;
  modoCalmo: boolean;
  preguntas: PreguntaSimuladorPublica[];
}

export interface ItemRutaRescateDTO {
  itemId: string;
  oaId: string;
  oaCodigo: string;
  oaTitulo: string;
  correctas: number;
  total: number;
  prioridad: "alta" | "media" | "consolidar";
  errorFrecuente: string | null;
  aulaHref: string;
}

export interface ResultadoSimuladorDTO {
  dominioId: string;
  nombre: string;
  correctas: number;
  total: number;
  porcentaje: number;
  umbralAprobacion: number;
  nota: number;
  aprobado: boolean;
  nivelPreparacion: NivelPreparacionExamen;
  detallePreguntas: Array<{
    preguntaId: string;
    oaCodigo: string;
    correcta: boolean;
    explicacion: string | null;
  }>;
  rutaRescate: ItemRutaRescateDTO[];
}

export const iniciarSimuladorSchema = z.object({
  dominioId: z.string().trim().min(2).max(96),
  cantidad: z.number().int().min(5).max(35).default(15),
}).strict();

export const corregirSimuladorSchema = z.object({
  dominioId: z.string().trim().min(2).max(96),
  respuestas: z.record(z.string().trim().min(1).max(96), respuestaInteractivaSchema),
  preguntaIds: z.array(z.string().trim().min(1).max(96)).min(1).max(40),
}).strict();

// Escala chilena de 1,0 a 7,0 con 60 % de exigencia para el 4,0. Trunca a un decimal, sin regalar décimas.
export function notaEstimada(correctas: number, total: number): number {
  if (total <= 0) return 1;
  const p = correctas / total;
  const nota = p < 0.6 ? 1 + (3 * p) / 0.6 : 4 + (3 * (p - 0.6)) / 0.4;
  return Math.floor(nota * 10 + 1e-9) / 10;
}

export function clasificarPreparacion(porcentaje: number): NivelPreparacionExamen {
  if (porcentaje >= 75) return "listo";
  if (porcentaje >= 45) return "en_camino";
  return "inicial";
}
