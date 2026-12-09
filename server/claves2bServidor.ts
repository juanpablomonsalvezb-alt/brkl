// Claves de corrección SOLO-SERVIDOR para las lecciones de 2.º Básico.
// Nunca importar desde client/. Se indexa al arrancar el proceso en un Map.
import { ASIGNATURAS_2B } from "./catalogo2bBasica";
import type { Pregunta2b } from "./lecciones2b/tipos";

export interface ClavePregunta2b {
  correcta: "a" | "b" | "c";
  explicacion: string;
}

const CLAVES = new Map<string, ClavePregunta2b>();
const registrar = (id: string, p: Pregunta2b) => CLAVES.set(id, { correcta: p.correcta, explicacion: p.explicacion });

for (const asig of ASIGNATURAS_2B) {
  for (const l of asig.lecciones) {
    registrar(`${l.oaId}-d1`, l.diagnostico);
    l.practica.forEach((p, i) => registrar(`${l.oaId}-p${i + 1}`, p));
    l.comprobacion.forEach((p, i) => registrar(`${l.oaId}-c${i + 1}`, p));
  }
}

export function buscarClave2bServidor(preguntaId: string): ClavePregunta2b | null {
  return CLAVES.get(preguntaId) ?? null;
}
