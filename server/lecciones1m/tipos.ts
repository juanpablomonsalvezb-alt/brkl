// Lección de Aula de 1.º Medio. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica1m` en ../catalogo1mMedia.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta1m {
  enunciado: string;
  alternativas: [string, string, string];
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica1m = Pregunta1m & { pistas: [string, string, string] };

export interface Leccion1m {
  oaId: string; // p. ej. "mat-1m-oa1"
  codigo: string; // "OA 1"
  titulo: string;
  modulo: string; // "Módulo 1 · ..."
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta1m;
  practica: [Practica1m, Practica1m];
  comprobacion: [Pregunta1m, Pregunta1m, Pregunta1m];
}
