// Lección de Aula de 3.º Básico. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica3b` en ../catalogo3bBasica.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta3b {
  enunciado: string;
  alternativas: [string, string, string]; // se publican como a, b, c
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica3b = Pregunta3b & { pistas: [string, string, string] };

export interface Leccion3b {
  oaId: string; // p. ej. "mat-3b-oa2"
  codigo: string; // "OA 2"
  titulo: string;
  modulo: string; // "Módulo 1 · ..." (el Aula ordena por este número y luego por el número de OA)
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta3b;
  practica: [Practica3b, Practica3b];
  comprobacion: [Pregunta3b, Pregunta3b, Pregunta3b];
}
