// Claves de corrección de 3.º Básico (solo servidor, nunca enviadas al cliente).
// Se derivan de las definiciones en ./lecciones3b.
import { ASIGNATURAS_3B } from "./catalogo3bBasica";
import type { ClaveEjercicioServidor } from "./claves5bServidor";

const CLAVES = new Map<string, ClaveEjercicioServidor>(
  ASIGNATURAS_3B.flatMap((a) => a.lecciones).flatMap((l) =>
    ([
      ["d1", l.diagnostico],
      ["p1", l.practica[0]],
      ["p2", l.practica[1]],
      ["c1", l.comprobacion[0]],
      ["c2", l.comprobacion[1]],
      ["c3", l.comprobacion[2]],
    ] as const).map(([sufijo, p]) => [`${l.oaId}-${sufijo}`, { correcta: p.correcta, explicacion: p.explicacion }] as const),
  ),
);

export function buscarClave3bServidor(preguntaId: string): ClaveEjercicioServidor | null {
  return CLAVES.get(preguntaId) ?? null;
}
