// Prueba final de módulo y orden de alternativas. Lo usan el aula (qué se muestra) y el servidor (qué se corrige).
import type { LeccionUniversalPublica } from "./aulaUniversal";

/** Diagnósticos de relleno de 5.º Básico: no sirven para evaluar. */
const RELLENO = "¿Qué aborda principalmente";

/**
 * Dos preguntas por contenido: la de diagnóstico, que el aula no muestra en ningún paso, y la tercera de
 * «Compruebo». Sin diagnóstico útil, quedan las dos primeras de «Compruebo».
 */
export function preguntasPruebaModulo(lecciones: readonly LeccionUniversalPublica[]) {
  return lecciones.flatMap((l) => {
    const d = l.preguntaDiagnostico;
    const elegidas = d && !d.enunciado.startsWith(RELLENO)
      ? [d, l.ejerciciosComprobacion[2] ?? l.ejerciciosComprobacion[0]]
      : l.ejerciciosComprobacion.slice(0, 2);
    return elegidas.map((ej) => ({ ...ej, oaId: l.oaId, tema: l.titulo }));
  });
}

function hash(texto: string): number {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619);
  // Remezcla final (murmur3): sin ella, ids que solo difieren en la última letra salen casi siempre igual.
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}

/**
 * Orden al azar pero estable para una misma semilla. En los catálogos la correcta suele ser la primera.
 * No mezcla si una pista cita una letra, y deja al final las del tipo «ninguna de las anteriores».
 */
export function mezclarAlternativas<T extends { id: string; texto: string }>(
  alternativas: readonly T[],
  semilla: string,
  pistas: readonly string[] = [],
): T[] {
  if (pistas.some((p) => /(alternativa|opci[oó]n|letra) +[A-D]\b/.test(p))) return [...alternativas];
  const alFinal = (a: T) => (/anteriores/i.test(a.texto) ? 1 : 0);
  return [...alternativas].sort((a, b) => alFinal(a) - alFinal(b) || hash(`${semilla}|${a.id}`) - hash(`${semilla}|${b.id}`));
}
