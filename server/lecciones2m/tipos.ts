// Lección de Aula de 1.º Medio. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica2m` en ../catalogo2mMedia.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta2m {
  enunciado: string;
  alternativas: [string, string, string];
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica2m = Pregunta2m & { pistas: [string, string, string] };

export interface Leccion2m {
  oaId: string; // p. ej. "mat-2m-oa1"
  codigo: string; // "OA 1"
  titulo: string;
  modulo: string; // "Módulo 1 · ..."
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta2m;
  practica: [Practica2m, Practica2m];
  comprobacion: [Pregunta2m, Pregunta2m, Pregunta2m];
}
