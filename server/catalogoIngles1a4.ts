// Inglés complementario de 1.º a 4.º Básico: no se rinde en exámenes libres (parte en 5.º).
// Mismo molde de lección que 3.º Básico; se publica con prioridad `solo_nivel`.
// Sin lecciones, la asignatura no aparece en el Aula del estudiante.
import { randomUUID } from "node:crypto";
import type { Client } from "@libsql/client";
import type { LeccionUniversalPublica } from "@shared/aulaUniversal";
import type { Leccion3b } from "./lecciones3b/tipos";
import { aLeccionPublica3b } from "./catalogo3bBasica";
import { INGLES_1A4 } from "./leccionesIngles1a4";

export type NivelIngles = "1b" | "2b" | "3b" | "4b";

export function aLeccionPublicaIngles(def: Leccion3b, nivel: NivelIngles): LeccionUniversalPublica {
  return { ...aLeccionPublica3b(def, "Inglés"), curso: `${nivel[0]}.º Básico`, prioridad: "solo_nivel" };
}

export function buscarClaveInglesServidor(preguntaId: string): { correcta: string; explicacion: string } | null {
  for (const { lecciones } of Object.values(INGLES_1A4)) {
    for (const def of lecciones) {
      const preguntas = [
        ["d1", def.diagnostico],
        ...def.practica.map((p, i) => [`p${i + 1}`, p] as const),
        ...def.comprobacion.map((p, i) => [`c${i + 1}`, p] as const),
      ] as const;
      for (const [sufijo, p] of preguntas) {
        if (`${def.oaId}-${sufijo}` === preguntaId) return { correcta: p.correcta, explicacion: p.explicacion };
      }
    }
  }
  return null;
}

export async function sembrarIngles1a4Sql(
  c: Pick<Client, "execute">,
  catalogo = INGLES_1A4,
): Promise<{ sembradas: number; asignaturasActivadas: string[] }> {
  let sembradas = 0;
  const activadas: string[] = [];
  const ahora = Math.floor(Date.now() / 1000);

  for (const [nivel, { lecciones }] of Object.entries(catalogo) as [NivelIngles, (typeof INGLES_1A4)[NivelIngles]][]) {
    // Sin contenido no se crea ni la asignatura: el estudiante no ve cursos vacíos.
    if (lecciones.length === 0) continue;

    const subject = (await c.execute("SELECT id FROM subjects WHERE slug = 'ingles'")).rows[0];
    if (!subject) throw new Error("Falta la asignatura 'ingles' en subjects.");
    const buscar = { sql: "SELECT id FROM level_subjects WHERE level_id = ? AND subject_id = ?", args: [nivel, subject.id as string] };
    let ls = (await c.execute(buscar)).rows[0];
    if (!ls) {
      await c.execute({
        sql: "INSERT INTO level_subjects (id, level_id, subject_id, total_oas) VALUES (?, ?, ?, ?)",
        args: [`${nivel}-ingles`, nivel, subject.id as string, lecciones.length],
      });
      ls = (await c.execute(buscar)).rows[0];
    }
    const lsId = String(ls.id);

    for (const [i, def] of lecciones.entries()) {
      await c.execute({
        sql: `INSERT INTO universal_lessons
                (id, oa_id, level_subject_id, learning_objective_id, knowledge_item_id, version, sort_order, payload_json, updated_at)
              VALUES (?, ?, ?, NULL, NULL, 1, ?, ?, ?)
              ON CONFLICT(oa_id) DO UPDATE SET level_subject_id = excluded.level_subject_id,
                sort_order = excluded.sort_order, payload_json = excluded.payload_json, updated_at = excluded.updated_at`,
        args: [`ul-${def.oaId}`, def.oaId, lsId, i + 1, JSON.stringify(aLeccionPublicaIngles(def, nivel)), ahora],
      });
      sembradas++;
    }
    await c.execute({ sql: "UPDATE level_subjects SET delivery_mode = 'aula_universal' WHERE id = ?", args: [lsId] });

    // Los estudiantes ya matriculados en el nivel reciben Inglés; no se reactiva ni borra nada.
    const usuarios = await c.execute({
      sql: `SELECT DISTINCT e.user_id FROM enrollments e
            JOIN level_subjects x ON x.id = e.level_subject_id
            WHERE x.level_id = ? AND e.is_active = 1`,
      args: [nivel],
    });
    for (const u of usuarios.rows) {
      await c.execute({
        sql: `INSERT INTO enrollments (id, user_id, level_subject_id, is_active, enrolled_at)
              SELECT ?, ?, ?, 1, unixepoch()
              WHERE NOT EXISTS (SELECT 1 FROM enrollments WHERE user_id = ? AND level_subject_id = ?)`,
        args: [randomUUID(), String(u.user_id), lsId, String(u.user_id), lsId],
      });
    }
    activadas.push(lsId);
  }

  return { sembradas, asignaturasActivadas: activadas };
}
