// Código de matrícula gratis que se entrega en un video. Vive solo en el servidor: así no se lee en el código
// de la página. Para abrir otra campaña basta agregar una línea.
import { like, sql } from "drizzle-orm";
import { waitlistSignups } from "@shared/schema";
import { db } from "./db";

export interface Campana { vence: Date; hasta: string; cupos: number }
export type EstadoCodigo = "vigente" | "vencido" | "agotado" | "invalido";

export const CAMPANAS: Record<string, Campana> = {
  // Hasta el 15 de enero a medianoche, hora de Chile (UTC-3 en verano).
  BRKL: { vence: new Date("2027-01-16T03:00:00Z"), hasta: "15 de enero de 2027", cupos: 20 },
};

export const normalizarCodigo = (v: unknown) => (typeof v === "string" ? v.replace(/\s+/g, "").toUpperCase().slice(0, 20) : "");
export const marca = (codigo: string) => `[código ${codigo}: matrícula $0]`;
/** La marca solo la pone el servidor: se borra si viene escrita en las notas del formulario. */
export const sinMarca = (notas: string | null | undefined) => (notas ?? "").replace(/\[c[oó]digo[^\]]*\]?/gi, "").trim();
export const conMarca = (notas: string | null | undefined, codigo: string) => [notas?.trim(), marca(codigo)].filter(Boolean).join("\n");

export function estadoCodigo(codigo: string, usados: number, ahora = new Date()): EstadoCodigo {
  const c = Object.hasOwn(CAMPANAS, codigo) ? CAMPANAS[codigo] : undefined;
  if (!c) return "invalido";
  if (ahora >= c.vence) return "vencido";
  return usados >= c.cupos ? "agotado" : "vigente";
}

// ponytail: cuenta por la marca en las notas y sin bloqueo; dos envíos simultáneos podrían pasar el cupo en uno.
export async function usosDe(codigo: string): Promise<number> {
  const [r] = await db.select({ n: sql<number>`count(*)` }).from(waitlistSignups).where(like(waitlistSignups.notes, `%${marca(codigo)}%`));
  return Number(r?.n ?? 0);
}

export const MENSAJE_CODIGO: Record<Exclude<EstadoCodigo, "vigente">, string> = {
  invalido: "Ese código no existe. Revísalo, o déjalo en blanco para seguir.",
  vencido: "Ese código ya venció. Déjalo en blanco para seguir.",
  agotado: "Los cupos de ese código ya se usaron. Déjalo en blanco para seguir.",
};

// Todo texto que ofrece la matrícula a cero vive aquí: script/matricula-gratis.check.ts lo prohíbe en el resto del sitio.
export const textoVigente = (codigo: string) => `Código aplicado: matrícula $0. Postula hasta el ${CAMPANAS[codigo].hasta}.`;
export const APLICADO = "Tu código quedó aplicado: matrícula $0.";
export const resumenCodigo = (codigo: string) => `${codigo}: matrícula $0`;
