const NIVELES_CIENCIAS_TRES_BLOQUES = new Set(["7b", "8b", "1m", "2m", "7_basico", "8_basico", "1_medio", "2_medio"]);

export const NOMBRE_CIENCIAS_TRES_BLOQUES = "Ciencias Naturales: Biología, Física y Química";

export function nombreVisibleAsignatura(
  levelId: string | null | undefined,
  subjectSlug: string | null | undefined,
  subjectName: string,
): string {
  const nivel = (levelId ?? "").toLowerCase();
  const slug = (subjectSlug ?? "").toLowerCase();
  if (NIVELES_CIENCIAS_TRES_BLOQUES.has(nivel) && slug === "ciencias-naturales") {
    return NOMBRE_CIENCIAS_TRES_BLOQUES;
  }
  return subjectName;
}
