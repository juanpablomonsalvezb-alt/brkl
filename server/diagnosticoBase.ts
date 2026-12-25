// Diagnóstico que retrocede: si un contenido cuesta, pregunta por sus bases y baja, incluso a cursos anteriores,
// hasta encontrar por dónde partir. No guarda sesión: el navegador envía sus respuestas y el servidor rehace el camino.
// Orienta y nada más: no pone nota, no bloquea y no cambia el mapa.
import type { Client } from "@libsql/client";
import type { LeccionUniversalPublica } from "../shared/aulaUniversal";
import type { CapsulaBase, PasoDiagnosticoBase, RespuestaBase } from "../shared/aprendizaje";
import { decodificarPreguntaDesdeBd, evaluarRespuestaInteractiva } from "../shared/ejerciciosInteractivos";
import { asegurarTablasApoyos } from "./apoyosContenido";

type Lector = Pick<Client, "execute">;

const POR_BASE = 2;
const PROFUNDIDAD = 6;

// Dependencias del mismo curso (temario publicado) y de cursos anteriores (lesson_bases).
const BASES = `
  SELECT l.oa_id AS leccion, b.oa_id AS base, p.justification AS motivo, 0 AS externa
  FROM knowledge_prerequisites p
  JOIN knowledge_domain_versions d ON d.id = p.domain_version_id AND d.status = 'publicada'
  JOIN universal_lessons l ON l.knowledge_item_id = p.item_id
  JOIN universal_lessons b ON b.knowledge_item_id = p.prerequisite_item_id
  UNION ALL
  SELECT x.oa_id, x.base_oa_id, x.motivo, 1 FROM lesson_bases x JOIN universal_lessons u ON u.oa_id = x.base_oa_id`;

/** Lecciones de la asignatura que tienen al menos una base cargada: solo ahí se ofrece el diagnóstico. */
export async function leccionesConBases(c: Lector, levelSubjectId: string): Promise<string[]> {
  await asegurarTablasApoyos(c);
  const { rows } = await c.execute({
    sql: `SELECT DISTINCT x.leccion FROM (${BASES}) x JOIN universal_lessons u ON u.oa_id = x.leccion WHERE u.level_subject_id = ?`,
    args: [levelSubjectId],
  });
  return rows.map((r) => String(r.leccion));
}

async function basesDe(c: Lector, oaId: string) {
  const { rows } = await c.execute({ sql: `SELECT base, motivo FROM (${BASES}) WHERE leccion = ? ORDER BY externa, base`, args: [oaId] });
  return rows.map((r) => ({ oaId: String(r.base), motivo: String(r.motivo) }));
}

async function preguntasDe(c: Lector, oaId: string) {
  const { rows } = await c.execute({
    sql: `SELECT q.id, q.family_id, q.stem, q.options_json, q.correct_option_id FROM question_versions q
          JOIN universal_lessons u ON u.knowledge_item_id = q.item_id
          WHERE u.oa_id = ? AND q.bank = 'practica' AND q.status = 'aprobada'
            AND NOT EXISTS (SELECT 1 FROM question_voids x WHERE x.question_version_id = q.id)
          ORDER BY q.id`,
    args: [oaId],
  });
  const familias = new Set<string>();
  return rows.filter((r) => !familias.has(String(r.family_id)) && familias.add(String(r.family_id))).slice(0, POR_BASE)
    .map((r) => decodificarPreguntaDesdeBd({ id: String(r.id), stem: String(r.stem), optionsJson: String(r.options_json), correctOptionId: String(r.correct_option_id) }));
}

async function capsula(c: Lector, oaId: string, motivo: string, origen: string): Promise<CapsulaBase> {
  const r = (await c.execute({
    sql: `SELECT u.payload_json, l.name AS curso, s.name AS asignatura,
                 u.level_subject_id = (SELECT level_subject_id FROM universal_lessons WHERE oa_id = ?) AS mismo
          FROM universal_lessons u JOIN level_subjects ls ON ls.id = u.level_subject_id
          JOIN levels l ON l.id = ls.level_id JOIN subjects s ON s.id = ls.subject_id WHERE u.oa_id = ?`,
    args: [origen, oaId],
  })).rows[0];
  const p = JSON.parse(String(r.payload_json)) as LeccionUniversalPublica;
  return {
    oaId, titulo: p.titulo, curso: String(r.curso), asignatura: String(r.asignatura), mismoCurso: Number(r.mismo) === 1, motivo, objetivo: p.objetivo,
    ejemplo: p.ejemploResuelto?.pasos?.length ? { titulo: p.ejemploResuelto.titulo, pasos: [...p.ejemploResuelto.pasos], errorFrecuente: p.ejemploResuelto.errorFrecuente ?? "" } : null,
    ideas: (p.vocabulario ?? []).slice(0, 5).map((v) => ({ termino: v.termino, definicion: v.definicion })),
  };
}

export async function diagnosticarBase(c: Lector, oaId: string, respuestas: RespuestaBase[]): Promise<PasoDiagnosticoBase> {
  await asegurarTablasApoyos(c);
  const dadas = new Map(respuestas.map((r) => [r.preguntaId, r.respuesta]));
  const vistas = new Set([oaId]);
  let respondidas = 0;

  // Devuelve la pregunta que falta, la base más profunda que falla, o null si todo está firme.
  const visitar = async (leccion: string, nivel: number): Promise<PasoDiagnosticoBase | null> => {
    if (nivel >= PROFUNDIDAD) return null;
    for (const base of await basesDe(c, leccion)) {
      if (vistas.has(base.oaId)) continue;
      vistas.add(base.oaId);
      let falla = false;
      for (const { publico, spec } of await preguntasDe(c, base.oaId)) {
        const respuesta = dadas.get(publico.id);
        if (respuesta === undefined) return { estado: "pregunta", numero: respondidas + 1, pregunta: publico };
        respondidas++;
        falla = !evaluarRespuestaInteractiva(spec, respuesta);
        if (falla) break; // con un error basta para bajar
      }
      if (falla) return (await visitar(base.oaId, nivel + 1)) ?? { estado: "base_debil", base: await capsula(c, base.oaId, base.motivo, oaId) };
    }
    return null;
  };

  const paso = await visitar(oaId, 0);
  if (paso) return paso;
  return { estado: respondidas ? "bases_firmes" : "sin_bases" };
}
