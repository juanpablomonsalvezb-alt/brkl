// Lección de Aula de 4.º Medio. Vive solo en el servidor: `correcta` y `explicacion`
// nunca viajan al cliente (ver `aLeccionPublica4m` en ../catalogo4mMedia.ts).
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";

export interface Pregunta4m {
  enunciado: string;
  alternativas: [string, string, string];
  correcta: "a" | "b" | "c";
  explicacion: string;
}

export type Practica4m = Pregunta4m & { pistas: [string, string, string] };

export interface Leccion4m {
  oaId: string;
  codigo: string;
  titulo: string;
  modulo: string;
  objetivo: string;
  vocabulario: LeccionUniversalPublica["vocabulario"];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: Pregunta4m;
  practica: [Practica4m, Practica4m];
  comprobacion: [Pregunta4m, Pregunta4m, Pregunta4m];
}
