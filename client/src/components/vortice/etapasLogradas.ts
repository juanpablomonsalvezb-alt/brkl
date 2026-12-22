export type EtapaContenido = "ubicar" | "estudiar" | "practicar" | "comprobar";

/**
 * Etapas con ✓. Cambiar de pestaña no cuenta: «ubicar» y «estudiar» las cierra el estudiante
 * con su botón, «practicar» exige todos los ejercicios correctos y «comprobar», la evaluación lograda.
 * Una comprobación lograda acredita el contenido completo.
 */
export function etapasLogradas({ cerradas, ejercicios, correctos, comprobado }: {
  cerradas: ReadonlySet<EtapaContenido>;
  ejercicios: readonly string[];
  correctos: ReadonlySet<string>;
  comprobado: boolean;
}): ReadonlySet<EtapaContenido> {
  if (comprobado) return new Set<EtapaContenido>(["ubicar", "estudiar", "practicar", "comprobar"]);
  const logradas = new Set<EtapaContenido>();
  if (cerradas.has("ubicar")) logradas.add("ubicar");
  if (cerradas.has("estudiar")) logradas.add("estudiar");
  if (ejercicios.length > 0 && ejercicios.every((id) => correctos.has(id))) logradas.add("practicar");
  return logradas;
}
