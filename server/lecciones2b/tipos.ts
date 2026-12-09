// Lección de Aula de 2.º Básico. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica2b` en ../catalogo2bBasica.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta2b {
  enunciado: string;
  alternativas: [string, string, string];
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica2b = Pregunta2b & { pistas: [string, string, string] };

export interface Leccion2b {
  oaId: string;
  codigo: string;
  titulo: string;
  modulo: string;
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta2b;
  practica: [Practica2b, Practica2b];
  comprobacion: [Pregunta2b, Pregunta2b, Pregunta2b];
}
