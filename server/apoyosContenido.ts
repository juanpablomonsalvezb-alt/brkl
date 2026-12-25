// Contenido de apoyo que se carga desde /vortice/contenido: por qué falla cada alternativa, la pregunta para
// explicar cada módulo y las bases de cursos anteriores. Tablas aditivas, creadas al primer uso.
import type { Client, InStatement } from "@libsql/client";

type Lector = Pick<Client, "execute">;

const listas = new WeakSet<object>();
export async function asegurarTablasApoyos(c: Lector): Promise<void> {
  if (listas.has(c)) return;
  await c.execute(`CREATE TABLE IF NOT EXISTS question_error_notes (
    question_id TEXT NOT NULL, option_id TEXT NOT NULL, texto TEXT NOT NULL,
    updated_by TEXT NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY (question_id, option_id))`);
  await c.execute(`CREATE TABLE IF NOT EXISTS module_explanations (
    level_subject_id TEXT NOT NULL, module_number INTEGER NOT NULL, pregunta TEXT NOT NULL, pauta_json TEXT NOT NULL,
    updated_by TEXT NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY (level_subject_id, module_number))`);
  await c.execute(`CREATE TABLE IF NOT EXISTS lesson_bases (
    oa_id TEXT NOT NULL, base_oa_id TEXT NOT NULL, motivo TEXT NOT NULL,
    updated_by TEXT NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY (oa_id, base_oa_id))`);
  listas.add(c);
}

/** Una pregunta conserva sus notas aunque su copia en el mapa lleve prefijo o número de versión. */
export const idBase = (preguntaId: string) => preguntaId.replace(/^qv-prac-/, "").split("~")[0];

// --- Por qué está mal esa alternativa ---

/** Las notas de una pregunta reemplazan a las anteriores; sin alternativas, se quitan. */
export const guardarNotas = (preguntaId: string, notas: Record<string, string>, adminId: string): InStatement[] => [
  { sql: "DELETE FROM question_error_notes WHERE question_id = ?", args: [idBase(preguntaId)] },
  ...Object.entries(notas).map(([opcion, texto]) => ({
    sql: "INSERT INTO question_error_notes (question_id, option_id, texto, updated_by, updated_at) VALUES (?, ?, ?, ?, unixepoch())",
    args: [idBase(preguntaId), opcion, texto, adminId],
  })),
];

/** Notas de las alternativas elegidas, por id de pregunta. Quien llama envía solo respuestas ya corregidas como erróneas. */
export async function notasDeError(c: Lector, falladas: Record<string, unknown>): Promise<Record<string, string>> {
  const pares = Object.entries(falladas).filter((p): p is [string, string] => typeof p[1] === "string");
  if (!pares.length) return {};
  try {
    await asegurarTablasApoyos(c);
    const { rows } = await c.execute({
      sql: `SELECT question_id, option_id, texto FROM question_error_notes WHERE question_id IN (${pares.map(() => "?").join(", ")})`,
      args: pares.map(([p]) => idBase(p)),
    });
    const notas = new Map(rows.map((r) => [`${r.question_id}#${r.option_id}`, String(r.texto)]));
    return Object.fromEntries(pares.flatMap(([p, o]) => {
      const nota = notas.get(`${idBase(p)}#${o}`);
      return nota ? [[p, nota]] : [];
    }));
  } catch (error) {
    // La corrección se entrega igual.
    console.error("Error leyendo las notas por alternativa:", error);
    return {};
  }
}

// --- Pregunta para explicar el módulo ---

export const guardarExplicacion = (levelSubjectId: string, modulo: number, pregunta: string, pauta: string[], adminId: string): InStatement => ({
  sql: `INSERT INTO module_explanations (level_subject_id, module_number, pregunta, pauta_json, updated_by, updated_at) VALUES (?, ?, ?, ?, ?, unixepoch())
        ON CONFLICT (level_subject_id, module_number) DO UPDATE SET pregunta = excluded.pregunta, pauta_json = excluded.pauta_json,
          updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
  args: [levelSubjectId, modulo, pregunta, JSON.stringify(pauta), adminId],
});

// --- Bases de cursos anteriores ---

export interface BaseExterna { leccion: string; requiere: string; motivo: string }

export async function basesExternas(c: Lector, levelSubjectId: string): Promise<BaseExterna[]> {
  await asegurarTablasApoyos(c);
  const { rows } = await c.execute({
    sql: "SELECT b.oa_id, b.base_oa_id, b.motivo FROM lesson_bases b JOIN universal_lessons l ON l.oa_id = b.oa_id WHERE l.level_subject_id = ?",
    args: [levelSubjectId],
  });
  return rows.map((r) => ({ leccion: String(r.oa_id), requiere: String(r.base_oa_id), motivo: String(r.motivo) }));
}

/** Las bases externas de cada lección reemplazan a las que tenía. */
export const guardarBases = (lecciones: string[], bases: BaseExterna[], adminId: string): InStatement[] => [
  ...lecciones.map((oa) => ({ sql: "DELETE FROM lesson_bases WHERE oa_id = ?", args: [oa] })),
  ...bases.map((b) => ({
    sql: "INSERT INTO lesson_bases (oa_id, base_oa_id, motivo, updated_by, updated_at) VALUES (?, ?, ?, ?, unixepoch())",
    args: [b.leccion, b.requiere, b.motivo, adminId],
  })),
];
