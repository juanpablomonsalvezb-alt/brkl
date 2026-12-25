// Apoyos al aprendizaje de Vórtice: repaso de hoy, notas por error, explicación del módulo y diagnóstico de bases.
import { z } from "zod";
import { respuestaInteractivaSchema, type EjercicioInteractivoPublico } from "./ejerciciosInteractivos";

/** Preguntas por día del «Repaso de hoy». */
export const REPASO_HOY = 5;

const id = z.string().trim().min(2).max(96);

export const repasoHoyRespuestaSchema = z.object({ preguntaId: id, respuesta: respuestaInteractivaSchema }).strict();

export const diagnosticoBaseSchema = z.object({
  oaId: id,
  respuestas: z.array(z.object({ preguntaId: id, respuesta: respuestaInteractivaSchema }).strict()).max(40),
}).strict();
export type RespuestaBase = z.infer<typeof diagnosticoBaseSchema>["respuestas"][number];

export const explicacionModuloSchema = z.object({
  levelSubjectId: z.string().trim().min(1).max(100),
  modulo: z.number().int().min(1).max(31),
  texto: z.string().trim().min(40).max(5000),
}).strict();

export interface PreguntaRepaso {
  motivo: "error" | "retencion" | "anterior";
  asignatura: string;
  tema: string;
  pregunta: EjercicioInteractivoPublico;
}
export interface RepasoHoy {
  total: number;
  hechas: number;
  /** Falso mientras el estudiante no tenga respuestas de días anteriores. */
  conHistorial: boolean;
  preguntas: PreguntaRepaso[];
}

export interface ExplicacionModulo {
  pregunta: string;
  pauta: string[];
  /** Null si todavía no la escribe. */
  entrega: { texto: string; enviada: boolean; correccion: string | null } | null;
}

/** Lo esencial de una lección para reforzarla sin salir, aunque sea de un curso anterior. */
export interface CapsulaBase {
  oaId: string;
  titulo: string;
  curso: string;
  asignatura: string;
  mismoCurso: boolean;
  motivo: string;
  objetivo: string;
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string } | null;
  ideas: { termino: string; definicion: string }[];
}
export type PasoDiagnosticoBase =
  | { estado: "pregunta"; numero: number; pregunta: EjercicioInteractivoPublico }
  | { estado: "base_debil"; base: CapsulaBase }
  | { estado: "bases_firmes" }
  | { estado: "sin_bases" };
