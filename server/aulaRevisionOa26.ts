import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { z } from "zod";
import type { CorreccionEjercicioGrafico, EjercicioGraficoPublico } from "@shared/aulaEjercicioGrafico";

const rutaBanco = resolve("docs/vortice/piloto/mat5_resto/oa26");
const leer = (archivo: string): unknown => JSON.parse(readFileSync(resolve(rutaBanco, archivo), "utf8"));

const pregunta = z.array(z.object({
  id: z.string(),
  enunciado: z.string(),
  alternativas: z.array(z.object({ id: z.string(), texto: z.string() })),
  respuesta_correcta: z.string(),
  explicacion_distractores: z.record(z.string()),
  estimulos: z.array(z.string()),
})).parse(leer("preguntas.json")).find((pregunta) => pregunta.id === "mat5r-oa26-02");

if (!pregunta) throw new Error("No se encontró el ejercicio gráfico de revisión del OA 26.");

const recursos = z.record(z.unknown()).parse(leer("estimulos.json"));
const grafico = z.object({
  tipo: z.literal("barras"),
  titulo: z.string(),
  columnas: z.tuple([z.string(), z.string()]),
  filas: z.array(z.tuple([z.string(), z.number().nonnegative()])).nonempty(),
  escala: z.object({ min: z.literal(0), max: z.number().positive(), paso: z.number().positive() }),
}).parse(recursos[pregunta.estimulos[0]]);

const { id, enunciado, alternativas, respuesta_correcta: clave, explicacion_distractores: distractores } = pregunta;
const [lugar, cantidad] = grafico.filas.reduce((mayor, fila) => fila[1] > mayor[1] ? fila : mayor);
if (alternativas.find((alternativa) => alternativa.id === clave)?.texto !== lugar ||
    grafico.filas.filter((fila) => fila[1] === cantidad).length !== 1) {
  throw new Error("La clave de revisión no coincide con un único máximo del gráfico.");
}

export const ejercicioOa26: EjercicioGraficoPublico = {
  id, enunciado, alternativas,
  grafico: { titulo: grafico.titulo, columnas: grafico.columnas, filas: grafico.filas,
    escala: { max: grafico.escala.max, paso: grafico.escala.paso } },
};

export function corregirEjercicioOa26(body: unknown): CorreccionEjercicioGrafico | null {
  const entrada = z.object({ alternativaId: z.string() }).strict().safeParse(body);
  if (!entrada.success || !alternativas.some((alternativa) => alternativa.id === entrada.data.alternativaId)) {
    return null;
  }

  const elegida = entrada.data.alternativaId;
  return elegida === clave
    ? { correcta: true, explicacion: `La barra de ${lugar} llega a ${cantidad} y es la más larga del gráfico.` }
    : { correcta: false, explicacion: distractores[elegida] ?? "Compara la longitud de las barras y vuelve a intentarlo." };
}
