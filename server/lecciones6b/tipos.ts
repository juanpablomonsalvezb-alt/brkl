// Lección de Aula de 6.º Básico. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica6b` en ../catalogo6bBasica.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta6b {
  enunciado: string;
  alternativas: [string, string, string]; // se publican como a, b, c
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica6b = Pregunta6b & { pistas: [string, string, string] };

export interface Leccion6b {
  oaId: string; // p. ej. "mat-6b-oa2"
  codigo: string; // "OA 2"
  titulo: string;
  modulo: string; // "Módulo 1 · ..." (el Aula ordena por este número y luego por el número de OA)
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta6b;
  practica: [Practica6b, Practica6b];
  comprobacion: [Pregunta6b, Pregunta6b, Pregunta6b];
}
