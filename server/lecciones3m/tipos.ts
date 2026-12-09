// Lección de Aula de 3.º Medio. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica3m` en ../catalogo3mMedia.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta3m {
  enunciado: string;
  alternativas: [string, string, string];
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica3m = Pregunta3m & { pistas: [string, string, string] };

export interface Leccion3m {
  oaId: string;
  codigo: string;
  titulo: string;
  modulo: string;
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta3m;
  practica: [Practica3m, Practica3m];
  comprobacion: [Pregunta3m, Pregunta3m, Pregunta3m];
}
