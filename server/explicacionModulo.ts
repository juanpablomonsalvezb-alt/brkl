// «Explícalo con tus palabras»: el estudiante escribe lo que entendió del módulo y el tutor lo corrige.
// Es una evidencia del portafolio que se entrega por la misma vía que cualquier trabajo escrito.
import { and, asc, eq, sql } from "drizzle-orm";
import type { Client } from "@libsql/client";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import type * as schema from "@shared/schema";
import { learningObjectives } from "@shared/schema";
import type { ExplicacionModulo } from "../shared/aprendizaje";
import { asegurarTablasApoyos } from "./apoyosContenido";
import { createEvidence, entregarEvidencia, listMyEvidences, updateEvidence, type PortafolioResult } from "./portafolio";

type Db = LibSQLDatabase<typeof schema>;

// Mientras el módulo no tenga su pregunta cargada, sirve para cualquier contenido.
const PREGUNTA_GENERAL = "Explica con tus palabras lo más importante de este módulo, como si se lo contaras a alguien que no lo ha estudiado. Incluye un ejemplo tuyo.";
const PAUTA_GENERAL = ["La idea principal está explicada con palabras propias.", "Hay un ejemplo propio que calza con la idea.", "Usa bien los conceptos del módulo."];

// ponytail: el título une la evidencia con su módulo; si el estudiante lo cambia en el Portafolio, aquí parte una nueva.
const titulo = (modulo: number) => `Explícalo con tus palabras: módulo ${modulo}`;

async function consigna(c: Pick<Client, "execute">, ls: string, modulo: number): Promise<{ pregunta: string; pauta: string[] }> {
  await asegurarTablasApoyos(c);
  const r = (await c.execute({ sql: "SELECT pregunta, pauta_json FROM module_explanations WHERE level_subject_id = ? AND module_number = ?", args: [ls, modulo] })).rows[0];
  return r ? { pregunta: String(r.pregunta), pauta: JSON.parse(String(r.pauta_json)) } : { pregunta: PREGUNTA_GENERAL, pauta: PAUTA_GENERAL };
}

const objetivos = (db: Db, ls: string) => db.select({ id: learningObjectives.id }).from(learningObjectives).where(eq(learningObjectives.levelSubjectId, ls));

async function miEvidencia(db: Db, userId: string, ls: string, modulo: number) {
  const propios = new Set((await objetivos(db, ls)).map((o) => o.id));
  return (await listMyEvidences(db, userId)).find((e) => e.kind === "texto" && e.title === titulo(modulo) && propios.has(e.learningObjectiveId));
}

// Sin control de acceso: la ruta ya verificó la matrícula en la asignatura.
export async function leerExplicacion(db: Db, c: Client, userId: string, ls: string, modulo: number): Promise<ExplicacionModulo> {
  const [q, ev] = await Promise.all([consigna(c, ls, modulo), miEvidencia(db, userId, ls, modulo)]);
  const ultima = ev?.entregas[0];
  return {
    ...q,
    entrega: ev ? { texto: ev.content ?? "", enviada: ultima?.version === ev.version, correccion: ultima?.response ?? null } : null,
  };
}

export async function enviarExplicacion(
  db: Db, c: Client, userId: string, p: { levelSubjectId: string; modulo: number; texto: string }, now: Date,
): Promise<PortafolioResult<{ version: number }>> {
  const [q, previa] = await Promise.all([consigna(c, p.levelSubjectId, p.modulo), miEvidencia(db, userId, p.levelSubjectId, p.modulo)]);
  // La bandeja del tutor pide un objetivo: el del mismo módulo o, si no hay, el primero de la asignatura.
  const [oa] = await db.select({ id: learningObjectives.id }).from(learningObjectives)
    .where(and(eq(learningObjectives.levelSubjectId, p.levelSubjectId)))
    .orderBy(sql`${learningObjectives.weekNumber} <> ${p.modulo}`, asc(learningObjectives.weekNumber), asc(learningObjectives.id)).limit(1);
  if (!oa) return { ok: false, status: 409, reason: "Esta asignatura todavía no recibe trabajos escritos." };

  const datos = { kind: "texto", learningObjectiveId: previa?.learningObjectiveId ?? oa.id, title: titulo(p.modulo), content: p.texto, reflection: previa?.reflection ?? "", visibility: previa && previa.visibility !== "privada" ? previa.visibility : "tutor" };
  const guardada = previa ? await updateEvidence(db, userId, previa.id, datos) : await createEvidence(db, userId, datos);
  if (!guardada.ok) return guardada;
  return entregarEvidencia(db, userId, guardada.value.id, now, `Pregunta: ${q.pregunta}\nPauta: ${q.pauta.join(" · ")}`);
}
