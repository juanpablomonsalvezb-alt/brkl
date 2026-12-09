// Claves de corrección SOLO-SERVIDOR para las lecciones de 4.º Medio.
// Nunca importar desde client/. Se indexa al arrancar el proceso en un Map.
import { ASIGNATURAS_4M } from "./catalogo4mMedia";
import type { Pregunta4m } from "./lecciones4m/tipos";

export interface ClavePregunta4m {
  correcta: "a" | "b" | "c";
  explicacion: string;
}

const CLAVES = new Map<string, ClavePregunta4m>();
const registrar = (id: string, p: Pregunta4m) => CLAVES.set(id, { correcta: p.correcta, explicacion: p.explicacion });

for (const asig of ASIGNATURAS_4M) {
  for (const l of asig.lecciones) {
    registrar(`${l.oaId}-d1`, l.diagnostico);
    l.practica.forEach((p, i) => registrar(`${l.oaId}-p${i + 1}`, p));
    l.comprobacion.forEach((p, i) => registrar(`${l.oaId}-c${i + 1}`, p));
  }
}

export function buscarClave4mServidor(preguntaId: string): ClavePregunta4m | null {
  return CLAVES.get(preguntaId) ?? null;
}
