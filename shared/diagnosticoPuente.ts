// Diagnóstico puente entre cursos (Diagnostic Placement · Punto 5).
// Mapa curricular puente oficial MINEDUC (1.º Básico a 4.º Medio) + evaluación de lagunas previas
// que entrega cápsulas de nivelación rápidas sin hacer sentir al estudiante que retrocedió de curso.
import { z } from "zod";
import { respuestaInteractivaSchema, type EjercicioInteractivoPublico } from "./ejerciciosInteractivos";

export interface CapsulaNivelacion {
  id: string;
  cursoOrigen: string;
  tema: string;
  resumen: string;
  ejemploClave: string;
  oaRelacionadoHref: string;
}

export interface PreguntaPuentePublica {
  id: string;
  cursoOrigen: string;
  tema: string;
  ejercicio: EjercicioInteractivoPublico;
}

export interface DiagnosticoPuenteDTO {
  cursoActual: string;
  asignatura: string;
  descripcion: string;
  preguntas: PreguntaPuentePublica[];
}

export interface ResultadoDiagnosticoPuenteDTO {
  cursoActual: string;
  correctas: number;
  total: number;
  listoSinLagunas: boolean;
  capsulasRecomendadas: CapsulaNivelacion[];
}

export const evaluarPuenteSchema = z.object({
  levelId: z.string().trim().min(2).max(16),
  asignaturaSlug: z.string().trim().min(2).max(64).default("matematica"),
  respuestas: z.record(z.string().trim().min(1).max(64), respuestaInteractivaSchema),
}).strict();
