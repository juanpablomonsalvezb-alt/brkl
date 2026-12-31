// Motor puro de ejercicios interactivos multi-formato para Vórtice (Punto 3).
// Soporta 4 tipos: alternativas (A-D), respuesta numérica (decimales/fracciones equivalentes),
// respuesta corta (sin distinción de tildes/mayúsculas) y ordenar pasos.
// Se almacena de forma 100 % compatible dentro de `question_versions.options_json`.
import { z } from "zod";
import type { AlternativaItem } from "./aulaUniversal";
import { mezclarAlternativas } from "./pruebaModulo";

export const TIPOS_EJERCICIO = ["alternativas", "numerica", "respuesta_corta", "ordenar_pasos"] as const;
export type TipoEjercicio = (typeof TIPOS_EJERCICIO)[number];

export interface PasoOrdenable {
  id: string;
  texto: string;
}

export interface EjercicioInteractivoPublico {
  id: string;
  tipo: TipoEjercicio;
  enunciado: string;
  alternativas?: readonly AlternativaItem[];
  unidad?: string | null;
  placeholder?: string | null;
  pasosDesordenados?: readonly PasoOrdenable[];
}

export interface SpecCorreccionEjercicio {
  tipo: TipoEjercicio;
  correctOptionId: string;
  tolerancia?: number;
  respuestasAceptadas?: readonly string[];
  ordenCorrecto?: readonly string[];
}

export const respuestaInteractivaSchema = z.union([
  z.string().trim().min(1).max(200),
  z.array(z.string().trim().min(1).max(64)).min(2).max(10),
]);
export type RespuestaInteractiva = z.infer<typeof respuestaInteractivaSchema>;

function normalizarTexto(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

/**
 * Parsea números en formato chileno/estándar: enteros (-12), decimales (0,5 o 0.5),
 * fracciones simples (3/4, -6/8) y números mixtos (2 1/2).
 */
export function parsearNumeroChileno(raw: string): number | null {
  const limpio = raw.trim().replace(/\s+/g, " ").replace(/,/g, ".");
  if (!limpio) return null;

  // Número mixto: ej. "2 1/4" o "-2 1/4"
  const mixto = /^([+-]?\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(limpio);
  if (mixto) {
    const entero = Number(mixto[1]);
    const num = Number(mixto[2]);
    const den = Number(mixto[3]);
    if (!Number.isFinite(entero) || den === 0) return null;
    const signo = limpio.startsWith("-") ? -1 : 1;
    return signo * (Math.abs(entero) + num / den);
  }

  // Fracción simple: ej. "-3/4" o "6/8"
  const frac = /^([+-]?\d+(?:\.\d+)?)\s*\/\s*([+-]?\d+(?:\.\d+)?)$/.exec(limpio);
  if (frac) {
    const num = Number(frac[1]);
    const den = Number(frac[2]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    return num / den;
  }

  // Decimal o entero simple (permite % al final como proporción o literal solo si coincide)
  if (!/^[+-]?\d+(?:\.\d+)?$/.test(limpio)) return null;
  const val = Number(limpio);
  return Number.isFinite(val) ? val : null;
}

export function evaluarRespuestaInteractiva(
  spec: SpecCorreccionEjercicio,
  respuesta: RespuestaInteractiva,
): boolean {
  if (spec.tipo === "alternativas") {
    return typeof respuesta === "string" && respuesta.trim().toUpperCase() === spec.correctOptionId.trim().toUpperCase();
  }

  if (spec.tipo === "numerica") {
    if (typeof respuesta !== "string") return false;
    const esperado = parsearNumeroChileno(spec.correctOptionId);
    const dado = parsearNumeroChileno(respuesta);
    if (esperado === null || dado === null) {
      return normalizarTexto(respuesta) === normalizarTexto(spec.correctOptionId);
    }
    const tol = spec.tolerancia ?? 1e-6;
    return Math.abs(dado - esperado) <= tol;
  }

  if (spec.tipo === "respuesta_corta") {
    if (typeof respuesta !== "string") return false;
    const dado = normalizarTexto(respuesta);
    const aceptadas = spec.respuestasAceptadas && spec.respuestasAceptadas.length > 0
      ? spec.respuestasAceptadas
      : [spec.correctOptionId];
    return aceptadas.some((a) => normalizarTexto(a) === dado);
  }

  if (spec.tipo === "ordenar_pasos") {
    const esperado = spec.ordenCorrecto && spec.ordenCorrecto.length > 0
      ? spec.ordenCorrecto
      : spec.correctOptionId.split(",").map((x) => x.trim()).filter(Boolean);
    const dado = Array.isArray(respuesta)
      ? respuesta.map((x) => x.trim())
      : respuesta.split(",").map((x) => x.trim()).filter(Boolean);
    if (dado.length !== esperado.length) return false;
    return esperado.every((id, idx) => dado[idx] === id);
  }

  return false;
}

interface PayloadOpcionesEstructurado {
  __vorticeTipo: Exclude<TipoEjercicio, "alternativas">;
  unidad?: string | null;
  placeholder?: string | null;
  tolerancia?: number;
  respuestasAceptadas?: string[];
  pasos?: PasoOrdenable[];
  ordenCorrecto?: string[];
}

export function serializarOpcionesBd(input: {
  tipo: TipoEjercicio;
  correctOptionId: string;
  alternativas?: readonly AlternativaItem[];
  unidad?: string | null;
  placeholder?: string | null;
  tolerancia?: number;
  respuestasAceptadas?: readonly string[];
  pasos?: readonly PasoOrdenable[];
  ordenCorrecto?: readonly string[];
}): string {
  if (input.tipo === "alternativas") {
    return JSON.stringify(input.alternativas ?? []);
  }
  const meta: PayloadOpcionesEstructurado = {
    __vorticeTipo: input.tipo,
    unidad: input.unidad ?? null,
    placeholder: input.placeholder ?? null,
    ...(input.tolerancia !== undefined ? { tolerancia: input.tolerancia } : {}),
    ...(input.respuestasAceptadas ? { respuestasAceptadas: [...input.respuestasAceptadas] } : {}),
    ...(input.pasos ? { pasos: [...input.pasos] } : {}),
    ...(input.ordenCorrecto ? { ordenCorrecto: [...input.ordenCorrecto] } : {}),
  };
  // Cumple con los triggers SQL de `question_versions` (arreglo JSON de >= 2 objetos con id/texto no vacíos).
  const controlId = input.correctOptionId === "__vortice_control__" ? "__vortice_control_2__" : "__vortice_control__";
  return JSON.stringify([
    { id: input.correctOptionId, texto: "Respuesta esperada", __vorticeMeta: meta },
    { id: controlId, texto: "Alternativa de control" },
  ]);
}

/**
 * Extrae la vista pública (sin claves) y el spec de corrección (solo servidor) desde `options_json` y `correct_option_id`.
 */
export function decodificarPreguntaDesdeBd(row: {
  id: string;
  stem: string;
  optionsJson: string;
  correctOptionId: string;
}): { publico: EjercicioInteractivoPublico; spec: SpecCorreccionEjercicio } {
  const parsed = JSON.parse(row.optionsJson);
  if (Array.isArray(parsed)) {
    const meta = parsed[0]?.__vorticeMeta as PayloadOpcionesEstructurado | undefined;
    if (meta && meta.__vorticeTipo) {
      return {
        publico: {
          id: row.id,
          tipo: meta.__vorticeTipo,
          enunciado: row.stem,
          unidad: meta.unidad ?? null,
          placeholder: meta.placeholder ?? null,
          pasosDesordenados: meta.pasos,
        },
        spec: {
          tipo: meta.__vorticeTipo,
          correctOptionId: row.correctOptionId,
          tolerancia: meta.tolerancia,
          respuestasAceptadas: meta.respuestasAceptadas,
          ordenCorrecto: meta.ordenCorrecto,
        },
      };
    }
    return {
      publico: {
        id: row.id,
        tipo: "alternativas",
        enunciado: row.stem,
        // En el banco la correcta suele ser la primera: se muestran en un orden al azar, estable por pregunta.
        alternativas: mezclarAlternativas(parsed.map((o: any) => ({ id: String(o.id), texto: String(o.texto) })), row.id),
      },
      spec: {
        tipo: "alternativas",
        correctOptionId: row.correctOptionId,
      },
    };
  }
  const obj = parsed as PayloadOpcionesEstructurado;
  const tipo: TipoEjercicio = obj.__vorticeTipo ?? "alternativas";
  return {
    publico: {
      id: row.id,
      tipo,
      enunciado: row.stem,
      unidad: obj.unidad ?? null,
      placeholder: obj.placeholder ?? null,
      pasosDesordenados: obj.pasos,
    },
    spec: {
      tipo,
      correctOptionId: row.correctOptionId,
      tolerancia: obj.tolerancia,
      respuestasAceptadas: obj.respuestasAceptadas,
      ordenCorrecto: obj.ordenCorrecto,
    },
  };
}
