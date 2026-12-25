// Prueba final de módulo y orden de alternativas. Lo usan el aula (qué se muestra) y el servidor (qué se corrige).
import type { LeccionUniversalPublica } from "./aulaUniversal";

/** Porcentaje de aprobación según el perfil de evaluación. */
export const UMBRAL_PRUEBA_MODULO = { regular: 70, neurodivergente: 50 } as const;

export interface EstadoModulo { abierto: boolean; aprobado: boolean; pct: number; rendidaHoy: boolean }
/** Clave de `modulos`: `<asignatura>::m<número>`, según el orden actual del curso. */
export interface EstadoModulos { umbral: number; modulos: Record<string, EstadoModulo> }
export interface PreguntaPruebaModulo { id: string; enunciado: string; alternativas: readonly { id: string; texto: string }[]; oaId: string; tema: string }
export interface ResultadoPruebaModulo { pct: number; umbral: number; aprobado: boolean; temasPorRepasar: string[] }

/** Módulos por nombre, en orden de aparición. El Aula y el servidor deben agrupar igual. */
export function agruparPorModulo<T extends { modulo: string }>(lecciones: readonly T[]): [string, T[]][] {
  const grupos = new Map<string, T[]>();
  for (const l of lecciones) {
    const clave = l.modulo || "Módulo 1";
    grupos.set(clave, [...(grupos.get(clave) ?? []), l]);
  }
  return [...grupos];
}

/**
 * Lección de un módulo cerrado: conserva lo que muestra el índice (y el vocabulario, que usan los juegos
 * de otros módulos) y vacía el contenido, las preguntas y los enlaces.
 */
export function ocultarContenido(l: LeccionUniversalPublica): LeccionUniversalPublica {
  const vacia = { id: "", enunciado: "", alternativas: [] };
  return {
    ...l,
    microTramos: [],
    ejemploResuelto: { titulo: "", pasos: [], errorFrecuente: "" },
    puertas: Object.fromEntries(Object.entries(l.puertas).map(([k, p]) => [k, { ...p, transcripcion: "", mediaUrl: null, videos: undefined }])) as LeccionUniversalPublica["puertas"],
    apoyos: { mapaMental: [], infografiaResumen: [], tarjetas: [] },
    preguntaDiagnostico: vacia,
    ejerciciosPractica: [{ ...vacia, pistas: ["", "", ""] }, { ...vacia, pistas: ["", "", ""] }],
    ejerciciosComprobacion: [vacia, vacia, vacia],
  };
}

/** Diagnósticos de relleno de 5.º Básico: no sirven para evaluar. */
const RELLENO = "¿Qué aborda principalmente";

/**
 * Respaldo para los contenidos sin preguntas reservadas (ver `armarPruebaModulo` en el servidor).
 * Dos preguntas por contenido: la de diagnóstico, que el aula no muestra en ningún paso, y la tercera de
 * «Compruebo». Sin diagnóstico útil, quedan las dos primeras de «Compruebo».
 */
export function preguntasPruebaModulo(lecciones: readonly LeccionUniversalPublica[]): PreguntaPruebaModulo[] {
  return lecciones.flatMap((l) => {
    const d = l.preguntaDiagnostico;
    const elegidas = d && !d.enunciado.startsWith(RELLENO)
      ? [d, l.ejerciciosComprobacion[2] ?? l.ejerciciosComprobacion[0]]
      : l.ejerciciosComprobacion.slice(0, 2);
    return elegidas.map((ej) => ({ id: ej.id, enunciado: ej.enunciado, alternativas: ej.alternativas, oaId: l.oaId, tema: l.titulo }));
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
