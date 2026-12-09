// Claves de corrección SOLO-SERVIDOR para las lecciones de 3.º Medio.
// Nunca importar desde client/. Se indexa al arrancar el proceso en un Map.
import { ASIGNATURAS_3M } from "./catalogo3mMedia";
import type { Pregunta3m } from "./lecciones3m/tipos";

export interface ClavePregunta3m {
  correcta: "a" | "b" | "c";
  explicacion: string;
}

const CLAVES = new Map<string, ClavePregunta3m>();
const registrar = (id: string, p: Pregunta3m) => CLAVES.set(id, { correcta: p.correcta, explicacion: p.explicacion });

for (const asig of ASIGNATURAS_3M) {
  for (const l of asig.lecciones) {
    registrar(`${l.oaId}-d1`, l.diagnostico);
    l.practica.forEach((p, i) => registrar(`${l.oaId}-p${i + 1}`, p));
    l.comprobacion.forEach((p, i) => registrar(`${l.oaId}-c${i + 1}`, p));
  }
}

export function buscarClave3mServidor(preguntaId: string): ClavePregunta3m | null {
  return CLAVES.get(preguntaId) ?? null;
}
