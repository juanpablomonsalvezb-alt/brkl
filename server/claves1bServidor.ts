// Claves de corrección SOLO-SERVIDOR para las lecciones de 1.º Básico.
// Nunca importar desde client/. Se indexa al arrancar el proceso en un Map.
import { ASIGNATURAS_1B } from "./catalogo1bBasica";
import type { Pregunta1b } from "./lecciones1b/tipos";

export interface ClavePregunta1b {
  correcta: "a" | "b" | "c";
  explicacion: string;
}

const CLAVES = new Map<string, ClavePregunta1b>();
const registrar = (id: string, p: Pregunta1b) => CLAVES.set(id, { correcta: p.correcta, explicacion: p.explicacion });

for (const asig of ASIGNATURAS_1B) {
  for (const l of asig.lecciones) {
    registrar(`${l.oaId}-d1`, l.diagnostico);
    l.practica.forEach((p, i) => registrar(`${l.oaId}-p${i + 1}`, p));
    l.comprobacion.forEach((p, i) => registrar(`${l.oaId}-c${i + 1}`, p));
  }
}

export function buscarClave1bServidor(preguntaId: string): ClavePregunta1b | null {
  return CLAVES.get(preguntaId) ?? null;
}
