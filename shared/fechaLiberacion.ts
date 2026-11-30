// Día de liberación de las evaluaciones guardadas en evaluation_links, como fecha civil "YYYY-MM-DD".
// La usan el servidor (que la guarda a medianoche de Chile) y EvaluationLinksAdmin (que la muestra).
export function diaLiberacion(moduleNumber: number, evaluationNumber: number): string {
  // Módulos de dos semanas, más una semana de evaluaciones generales después del 7 y del 15.
  const semanas = (moduleNumber - 1) * 2 + (moduleNumber > 7 ? 1 : 0) + (moduleNumber > 15 ? 1 : 0);
  // Semana 1 miércoles y viernes (días 2 y 4 del módulo), semana 2 miércoles y viernes (9 y 11).
  const dia = [2, 4, 9][evaluationNumber - 1] ?? 11;
  // Inicio del programa: lunes 9 de marzo de 2026.
  return new Date(Date.UTC(2026, 2, 9 + semanas * 7 + dia)).toISOString().slice(0, 10);
}
