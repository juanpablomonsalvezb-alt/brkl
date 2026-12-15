import { ACTIVIDADES_CIENCIAS_8B_M1 } from "./ciencias8bM1";
import type { PaqueteActividadesModulo } from "./tipos";

const PAQUETES: PaqueteActividadesModulo[] = [ACTIVIDADES_CIENCIAS_8B_M1];

/**
 * Matemática queda excluida de las actividades lúdicas de cierre de módulo
 * (Rosco, Crucigrama, Sopa de letras, etc.), ya que prioriza ejercitación procedimental.
 */
export function esAsignaturaExcluidaActividades(asignaturaNombre?: string | null): boolean {
  const norm = String(asignaturaNombre ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
  return norm.includes("matematic");
}

export function obtenerActividadesModulo(
  asignaturaNombre: string | null | undefined,
  oaIdsDelModulo: string[],
): PaqueteActividadesModulo | null {
  if (esAsignaturaExcluidaActividades(asignaturaNombre)) return null;
  if (!oaIdsDelModulo.length) return null;
  const conjunto = new Set(oaIdsDelModulo);
  return PAQUETES.find((p) => p.oaIdsRelacionados.some((id) => conjunto.has(id))) ?? null;
}
