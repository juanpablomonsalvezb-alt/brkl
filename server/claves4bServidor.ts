// Claves de corrección de 4.º Básico (solo servidor, nunca enviadas al cliente).
// Se derivan de las definiciones en ./lecciones4b.
import { ASIGNATURAS_4B } from "./catalogo4bBasica";
import type { ClaveEjercicioServidor } from "./claves5bServidor";

const CLAVES = new Map<string, ClaveEjercicioServidor>(
  ASIGNATURAS_4B.flatMap((a) => a.lecciones).flatMap((l) =>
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

export function buscarClave4bServidor(preguntaId: string): ClaveEjercicioServidor | null {
  return CLAVES.get(preguntaId) ?? null;
}
