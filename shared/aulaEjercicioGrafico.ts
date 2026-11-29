import type { EjercicioSimplePublico } from "./aulaUniversal";

export interface EjercicioGraficoPublico extends EjercicioSimplePublico {
  grafico: {
    titulo: string;
    columnas: [string, string];
    filas: [string, number][];
    escala: { max: number; paso: number };
  };
}

export interface CorreccionEjercicioGrafico {
  correcta: boolean;
  explicacion: string;
}
