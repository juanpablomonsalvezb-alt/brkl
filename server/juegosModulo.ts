// Palabras cargadas para los juegos de repaso y juegos terminados por cada estudiante. No ponen nota ni bloquean nada.
// Las tablas se crean al primer uso (mismo patrón que module_exam_unlocks): son aditivas y no tocan datos existentes.
import type { Client, InStatement } from "@libsql/client";
import type { EstadoJuegos, JuegoId, JuegoTerminado, PalabraCargada } from "../shared/juegos";

type Lector = Pick<Client, "execute">;

export async function asegurarTablasJuegos(c: Lector): Promise<void> {
  await c.execute(`CREATE TABLE IF NOT EXISTS lesson_game_words (
    oa_id TEXT PRIMARY KEY, words_json TEXT NOT NULL, fuente TEXT NOT NULL, updated_by TEXT NOT NULL, updated_at INTEGER NOT NULL)`);
  await c.execute(`CREATE TABLE IF NOT EXISTS module_games (
    user_id TEXT NOT NULL, level_subject_id TEXT NOT NULL, module_index INTEGER NOT NULL, juego TEXT NOT NULL,
    veces INTEGER NOT NULL DEFAULT 1, falladas_json TEXT NOT NULL, updated_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, level_subject_id, module_index, juego))`);
}

/** Las palabras de una lección reemplazan a las cargadas antes; una lista vacía las quita. */
export const guardarPalabras = (oaId: string, palabras: PalabraCargada[], fuente: string, adminId: string): InStatement => palabras.length
  ? {
    sql: `INSERT INTO lesson_game_words (oa_id, words_json, fuente, updated_by, updated_at) VALUES (?, ?, ?, ?, unixepoch())
          ON CONFLICT (oa_id) DO UPDATE SET words_json = excluded.words_json, fuente = excluded.fuente, updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
    args: [oaId, JSON.stringify(palabras), fuente, adminId],
  }
  : { sql: "DELETE FROM lesson_game_words WHERE oa_id = ?", args: [oaId] };

// Sin control de acceso: la ruta ya verificó la matrícula en la asignatura.
export async function leerJuegos(c: Lector, userId: string, levelSubjectId: string): Promise<EstadoJuegos> {
  await asegurarTablasJuegos(c);
  const [palabras, terminados] = await Promise.all([
    c.execute({ sql: "SELECT w.oa_id, w.words_json FROM lesson_game_words w JOIN universal_lessons l ON l.oa_id = w.oa_id WHERE l.level_subject_id = ?", args: [levelSubjectId] }),
    c.execute({ sql: "SELECT module_index, juego, falladas_json FROM module_games WHERE user_id = ? AND level_subject_id = ?", args: [userId, levelSubjectId] }),
  ]);
  return {
    palabras: Object.fromEntries(palabras.rows.map((r) => [String(r.oa_id), JSON.parse(String(r.words_json))])),
    terminados: terminados.rows.map((r) => ({ moduleIndex: Number(r.module_index), juego: String(r.juego) as JuegoId, falladas: JSON.parse(String(r.falladas_json)) })),
  };
}

export async function guardarJuego(c: Lector, userId: string, j: JuegoTerminado): Promise<void> {
  await asegurarTablasJuegos(c);
  await c.execute({
    sql: `INSERT INTO module_games (user_id, level_subject_id, module_index, juego, falladas_json, updated_at) VALUES (?, ?, ?, ?, ?, unixepoch())
          ON CONFLICT (user_id, level_subject_id, module_index, juego)
          DO UPDATE SET veces = veces + 1, falladas_json = excluded.falladas_json, updated_at = excluded.updated_at`,
    args: [userId, j.levelSubjectId, j.moduleIndex, j.juego, JSON.stringify([...new Set(j.falladas)])],
  });
}
