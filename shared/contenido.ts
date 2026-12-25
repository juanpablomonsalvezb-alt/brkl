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
  /** Lecciones cuyas respuestas ya actualizan el mapa «Lo que sé». */
  enMapa: number;
  /** Palabras con definición: las de las lecciones más las cargadas. Con ellas se arman los juegos. */
  palabras: number;
}

export type RevisionPreguntas =
  | { ok: false; errores: string[] }
  | { ok: true; publicado: boolean; curso: string; asignatura: string; nuevas: number; repetidas: number; temas: number; dependencias: number; palabras: number; errores: number; explicaciones: number };

export type ResultadoMapa = { ok: false; errores: string[] } | { ok: true; lecciones: number; preguntas: number };

// Tipo propio: el lector JSON general corta en 100 KB y un formulario de otro sitio no puede enviarlo.
export const TIPO_ARCHIVO_PREGUNTAS = "application/vnd.barkley.preguntas+json";
