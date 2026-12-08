// Lección de Aula de 8.º Básico. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica8b` en ../catalogo8bBasica.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta8b {
  enunciado: string;
  alternativas: [string, string, string]; // se publican como a, b, c
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica8b = Pregunta8b & { pistas: [string, string, string] };

export interface Leccion8b {
  oaId: string; // p. ej. "mat-8b-oa1"
  codigo: string; // "OA 1"
  titulo: string;
  modulo: string; // "Módulo 1 · ..." (el Aula ordena por este número y luego por el número de OA)
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta8b;
  practica: [Practica8b, Practica8b];
  comprobacion: [Pregunta8b, Pregunta8b, Pregunta8b];
}
