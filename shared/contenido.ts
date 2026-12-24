export interface AsignaturaContenido {
  curso: string;
  nombreCurso: string;
  asignatura: string;
  nombreAsignatura: string;
  lecciones: number;
  video: number;
  podcast: number;
  infografia: number;
  preguntas: number;
  /** Lecciones con 10 preguntas o más: activan la práctica de autonomía. */
  conDiez: number;
}

export type RevisionPreguntas =
  | { ok: false; errores: string[] }
  | { ok: true; publicado: boolean; curso: string; asignatura: string; nuevas: number; repetidas: number; temas: number };

// Tipo propio: el lector JSON general corta en 100 KB y un formulario de otro sitio no puede enviarlo.
export const TIPO_ARCHIVO_PREGUNTAS = "application/vnd.barkley.preguntas+json";
