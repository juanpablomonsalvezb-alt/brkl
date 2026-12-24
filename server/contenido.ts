// Carga de preguntas por curso y tablero de contenido (/vortice/contenido). Solo administración.
// Primero se revisa el archivo sin escribir; se publica únicamente con `aplicar`.
import type { Client } from "@libsql/client";
import { z } from "zod";
import { ejercicioRepositorioSchema, repositorioAsignaturaSchema } from "../shared/repositorioEjercicios";
import type { AsignaturaContenido, RevisionPreguntas } from "../shared/contenido";
import { cargarRepositorioAsignatura } from "./cargarRepositorioEjercicios";

type Lector = Pick<Client, "execute">;

const archivoSchema = z.object({
  curso: z.string().trim().min(2).max(16),
  asignatura: z.string().trim().min(2).max(64),
  preguntas: z.array(ejercicioRepositorioSchema).min(1).max(200),
}).strict();

export async function estadoContenido(c: Lector): Promise<AsignaturaContenido[]> {
  const { rows } = await c.execute(`
    SELECT ls.level_id AS curso, l.name AS nombre_curso, s.slug AS asignatura, s.name AS nombre_asignatura,
      COUNT(x.oa_id) AS lecciones, COALESCE(SUM(x.video), 0) AS video, COALESCE(SUM(x.podcast), 0) AS podcast,
      COALESCE(SUM(x.infografia), 0) AS infografia, COALESCE(SUM(x.preguntas), 0) AS preguntas,
      COALESCE(SUM(x.preguntas >= 10), 0) AS con_diez
    FROM level_subjects ls
    JOIN levels l ON l.id = ls.level_id
    JOIN subjects s ON s.id = ls.subject_id
    JOIN (
      SELECT ul.oa_id, ul.level_subject_id,
        COALESCE(json_extract(payload_json, '$.puertas.video.mediaUrl'), json_extract(payload_json, '$.puertas.video.videos[0].url')) IS NOT NULL AS video,
        json_extract(payload_json, '$.puertas.podcast.mediaUrl') IS NOT NULL AS podcast,
        COALESCE(json_extract(payload_json, '$.apoyos.infografiaUrl'), json_extract(payload_json, '$.apoyos.infografias[0].url')) IS NOT NULL AS infografia,
        (SELECT COUNT(*) FROM question_versions q
          WHERE q.item_id = ul.knowledge_item_id AND q.bank = 'practica' AND q.status = 'aprobada') AS preguntas
      FROM universal_lessons ul
    ) x ON x.level_subject_id = ls.id
    GROUP BY ls.id ORDER BY COALESCE(l.sort_order, 999), s.name`);
  return rows.map((r) => ({
    curso: String(r.curso), nombreCurso: String(r.nombre_curso),
    asignatura: String(r.asignatura), nombreAsignatura: String(r.nombre_asignatura),
    lecciones: Number(r.lecciones), video: Number(r.video), podcast: Number(r.podcast),
    infografia: Number(r.infografia), preguntas: Number(r.preguntas), conDiez: Number(r.con_diez),
  }));
}

const rechazo = (errores: string[]): RevisionPreguntas => ({ ok: false, errores: errores.slice(0, 30) });

export async function cargarPreguntas(c: Client, texto: unknown, aplicar: boolean, adminId: string): Promise<RevisionPreguntas> {
  let crudo: unknown;
  try {
    crudo = JSON.parse(String(texto));
  } catch {
    return rechazo(["El archivo no es un JSON válido."]);
  }
  const leido = archivoSchema.safeParse(crudo);
  if (!leido.success) return rechazo(leido.error.issues.map((i) => `${i.path.join(" › ") || "archivo"}: ${i.message}`));
  const { curso, asignatura, preguntas } = leido.data;

  const { rows: lecciones } = await c.execute({
    sql: `SELECT ul.oa_id, ul.knowledge_item_id, ls.id AS ls_id, l.name AS curso, s.name AS asignatura,
            json_extract(ul.payload_json, '$.codigo') AS codigo, json_extract(ul.payload_json, '$.titulo') AS titulo,
            json_extract(ul.payload_json, '$.objetivo') AS objetivo
          FROM universal_lessons ul
          JOIN level_subjects ls ON ls.id = ul.level_subject_id
          JOIN levels l ON l.id = ls.level_id
          JOIN subjects s ON s.id = ls.subject_id
          WHERE ls.level_id = ? AND s.slug = ? ORDER BY ul.sort_order`,
    args: [curso, asignatura],
  });
  if (!lecciones.length) return rechazo([`No hay lecciones de «${asignatura}» en el curso «${curso}». Carga primero las lecciones.`]);

  const dominioId = `d-${curso}-${asignatura}`;
  const oas = new Set(lecciones.map((l) => String(l.oa_id)));
  const { rows: publicados } = await c.execute({
    sql: `SELECT v.item_id FROM knowledge_item_versions v
          JOIN knowledge_domain_versions d ON d.id = v.domain_version_id
          WHERE d.domain_id = ? AND d.status = 'publicada'`,
    args: [dominioId],
  });
  // ponytail: el temario queda fijo con la primera carga. Una lección agregada después exige publicar otra versión del dominio.
  const conEspacio = publicados.length ? new Set(publicados.map((r) => String(r.item_id))) : null;

  const { rows: previas } = await c.execute({
    sql: `SELECT q.id, q.family_id, q.version FROM question_versions q
          WHERE q.id IN (${preguntas.map(() => "?").join(", ")}) OR q.item_id IN (SELECT id FROM knowledge_items WHERE domain_id = ?)`,
    args: [...preguntas.map((p) => p.id), dominioId],
  });
  const yaCargadas = new Set(previas.map((r) => String(r.id)));
  const variantes = new Set(previas.map((r) => `${r.family_id}#${r.version}`));

  const errores: string[] = [];
  const ids = new Set<string>();
  // La familia se guarda junto al OA: dos temas pueden repetir el mismo nombre de familia.
  const ejercicios = preguntas.map((p) => ({ ...p, familia: `${p.oaId}-${p.familia}` }));
  for (const p of ejercicios) {
    if (ids.has(p.id)) errores.push(`${p.id}: identificador repetido en el archivo.`);
    ids.add(p.id);
    if (!oas.has(p.oaId)) errores.push(`${p.id}: no existe la lección «${p.oaId}» en este curso y asignatura.`);
    else if (conEspacio && !conEspacio.has(`${dominioId}-${p.oaId}`)) errores.push(`${p.id}: la lección «${p.oaId}» se agregó después de la primera carga y aún no admite preguntas.`);
    if (yaCargadas.has(p.id)) continue;
    const variante = `fam-${dominioId}-${p.banco}-${p.familia}#${p.variante}`;
    if (variantes.has(variante)) errores.push(`${p.id}: la familia ya tiene la variante ${p.variante}; usa otro número.`);
    variantes.add(variante);
  }
  if (errores.length) return rechazo(errores);

  const primera = lecciones[0];
  const repo = repositorioAsignaturaSchema.safeParse({
    dominioId,
    nombreDominio: `${primera.asignatura} · ${primera.curso}`,
    levelId: curso, cursoNombre: String(primera.curso),
    asignaturaSlug: asignatura, asignaturaNombre: String(primera.asignatura),
    levelSubjectId: String(primera.ls_id),
    codigoCurricularOficial: dominioId,
    descripcionCurricular: `Temario de ${primera.asignatura}, ${primera.curso}`,
    // El código lleva el OA completo porque «OA 1» se repite entre asignaturas y el Aula busca por código.
    items: lecciones.map((l) => ({
      oaId: String(l.oa_id), codigo: String(l.oa_id), titulo: String(l.titulo).slice(0, 180), definicionOperacional: String(l.objetivo),
    })),
    ejercicios,
  });
  if (!repo.success) return rechazo(repo.error.issues.map((i) => `${i.path.join(" › ")}: ${i.message}`));

  const nuevas = preguntas.filter((p) => !yaCargadas.has(p.id)).length;
  const resumen = { ok: true as const, publicado: aplicar, curso: String(primera.curso), asignatura: String(primera.asignatura), nuevas, repetidas: preguntas.length - nuevas, temas: new Set(preguntas.map((p) => p.oaId)).size };
  if (!aplicar) return resumen;

  await cargarRepositorioAsignatura(c, repo.data, { validadorId: adminId });
  // Une cada lección con sus preguntas. No toca las que ya tenían un banco propio (piloto de 5.º).
  await c.execute({
    sql: `UPDATE universal_lessons SET knowledge_item_id = ? || '-' || oa_id
          WHERE level_subject_id = ? AND knowledge_item_id IS NULL
            AND EXISTS (SELECT 1 FROM knowledge_items k WHERE k.id = ? || '-' || universal_lessons.oa_id)`,
    args: [dominioId, String(primera.ls_id), dominioId],
  });
  return resumen;
}
