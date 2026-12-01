import { z } from "zod";
import type { EjercicioSimplePublico, OaLeccionId } from "./aulaUniversal";
import type { PerfilEstudiante } from "./perfiles";

export const TOTAL_AUTONOMIA = 10;
export const MINIMO_AUTONOMIA: Record<PerfilEstudiante, number> = {
  regular: 7,
  neurodivergente: 6,
};

export const envioAutonomiaSchema = z.object({
  envioId: z.string().uuid(),
  respuestas: z.record(z.string().min(1).max(64), z.enum(["A", "B", "C", "D"])),
}).strict();

export interface ResultadoAutonomia {
  aciertos: number;
  minimo: number;
  aprobado: boolean;
}

export interface EstadoAutonomia {
  preguntas: EjercicioSimplePublico[];
  minimo: number;
  resultado: ResultadoAutonomia | null;
  siguientes: OaLeccionId[];
  unidadTerminada: boolean;
}
