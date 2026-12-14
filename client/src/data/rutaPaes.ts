export const pruebas = [
  ["CL", "Competencia Lectora", "Obligatoria", 15000],
  ["M1", "Competencia Matemática 1", "Obligatoria", 19990],
  ["CIE", "Ciencias", "Electiva", 15000],
  ["HIS", "Historia y Ciencias Sociales", "Electiva", 15000],
  ["M2", "Competencia Matemática 2", "Adicional según carrera", 15000],
] as const;

export function leerSeleccionPaes(busqueda: string) {
  const parametros = new URLSearchParams(busqueda);
  if (parametros.get("programa") !== "ruta-paes") return null;
  const codigos = parametros.getAll("prueba");
  const nombres = pruebas.filter(([id]) => codigos.includes(id)).map(([, nombre]) => nombre);
  const curso = parametros.get("curso");
  if (!nombres.length || (curso !== "3" && curso !== "4")) return null;
  const modalidad = parametros.get("pago") === "anual" ? "Pago anual" : "En cuotas";
  const programa = parametros.get("colegio") === "1" ? "Colegio y Ruta PAES" : "Solo Ruta PAES";
  return { nivel: curso + "° Medio", resumen: [programa, nombres.join(", "), modalidad].join(" · ") };
}
