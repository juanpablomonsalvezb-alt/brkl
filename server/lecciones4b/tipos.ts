// Lección de Aula de 4.º Básico. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica4b` en ../catalogo4bBasica.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta4b {
  enunciado: string;
  alternativas: [string, string, string]; // se publican como a, b, c
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica4b = Pregunta4b & { pistas: [string, string, string] };

export interface Leccion4b {
  oaId: string; // p. ej. "mat-4b-oa2"
  codigo: string; // "OA 2"
  titulo: string;
  modulo: string; // "Módulo 1 · ..." (el Aula ordena por este número y luego por el número de OA)
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta4b;
  practica: [Practica4b, Practica4b];
  comprobacion: [Pregunta4b, Pregunta4b, Pregunta4b];
}
