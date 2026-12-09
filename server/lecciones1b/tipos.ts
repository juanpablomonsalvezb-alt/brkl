// Lección de Aula de 1.º Básico. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica1b` en ../catalogo1bBasica.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta1b {
  enunciado: string;
  alternativas: [string, string, string];
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica1b = Pregunta1b & { pistas: [string, string, string] };

export interface Leccion1b {
  oaId: string;
  codigo: string;
  titulo: string;
  modulo: string;
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta1b;
  practica: [Practica1b, Practica1b];
  comprobacion: [Pregunta1b, Pregunta1b, Pregunta1b];
}
