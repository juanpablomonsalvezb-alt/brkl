// Lección de Aula de 7.º Básico. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica7b` en ../catalogo7bBasica.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta7b {
  enunciado: string;
  alternativas: [string, string, string]; // se publican como a, b, c
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica7b = Pregunta7b & { pistas: [string, string, string] };

export interface Leccion7b {
  oaId: string; // p. ej. "mat-7b-oa2"
  codigo: string; // "OA 2"
  titulo: string;
  modulo: string; // "Módulo 1 · ..." (el Aula ordena por este número y luego por el número de OA)
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta7b;
  practica: [Practica7b, Practica7b];
  comprobacion: [Pregunta7b, Pregunta7b, Pregunta7b];
}
