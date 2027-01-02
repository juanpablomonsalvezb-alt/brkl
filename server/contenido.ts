// Carga de preguntas por curso y tablero de contenido (/vortice/contenido). Solo administración.
// Primero se revisa el archivo sin escribir; se publica únicamente con `aplicar`.
import { randomUUID } from "node:crypto";
import type { Client, InStatement } from "@libsql/client";
import { z } from "zod";
import { ejercicioRepositorioSchema, repositorioAsignaturaSchema } from "../shared/repositorioEjercicios";
import type { LeccionUniversalPublica } from "../shared/aulaUniversal";
import type { AsignaturaContenido, ResultadoMapa, RevisionPreguntas } from "../shared/contenido";
import { decodificarPreguntaDesdeBd } from "../shared/ejerciciosInteractivos";
import { validarGrafo } from "../shared/grafo";
import { FAMILIA_DE_LECCION, SIN_PREGUNTAS_DE_LECCION } from "./bancoPracticaPiloto";
import { obtenerLeccionPrivadaPorOa } from "./aulaUniversalCatalogo";
import { cambiarEstado, crearVersionDominio, versionPublicada } from "./catalogo";
import { buscarClaveServidor } from "./clavesServidor";
import { cargarRepositorioAsignatura } from "./cargarRepositorioEjercicios";
import { palabraSchema } from "../shared/juegos";
import { asegurarTablasJuegos, guardarPalabras } from "./juegosModulo";
import { asegurarTablasApoyos, basesExternas, guardarBases, guardarExplicacion, guardarNotas, idBase } from "./apoyosContenido";

type Lector = Pick<Client, "execute">;

const archivoSchema = z.object({
  curso: z.string().trim().min(2).max(16),
  asignatura: z.string().trim().min(2).max(64),
  preguntas: z.array(ejercicioRepositorioSchema).max(200).default([]),
  prerrequisitos: z.array(z.object({
    leccion: z.string().trim().min(2).max(64),
    requiere: z.array(z.string().trim().min(2).max(64)).max(10), // vacío: la lección deja de depender de otras
    motivo: z.string().trim().min(3).max(300),
  }).strict()).max(200).default([]),
  palabras: z.array(z.object({
    leccion: z.string().trim().min(2).max(64),
    lista: z.array(palabraSchema).max(30), // vacía: quita las cargadas y quedan las que trae la lección
    fuenteMineduc: z.string().trim().min(3).max(300),
  }).strict()).max(200).default([]),
  errores: z.array(z.object({
    pregunta: z.string().trim().min(2).max(96),
    alternativas: z.record(z.string().trim().min(1).max(40), z.string().trim().min(5).max(400)), // {}: quita las notas de esa pregunta
  }).strict()).max(200).default([]),
  explicaciones: z.array(z.object({
    modulo: z.number().int().min(1).max(31),
    pregunta: z.string().trim().min(10).max(600),
    pauta: z.array(z.string().trim().min(3).max(200)).min(1).max(6),
  }).strict()).max(31).default([]),
}).strict().refine((a) => a.preguntas.length + a.prerrequisitos.length + a.palabras.length + a.errores.length + a.explicaciones.length > 0,
  "El archivo no trae preguntas, prerrequisitos, palabras, errores ni explicaciones.");

export async function estadoContenido(c: Lector): Promise<AsignaturaContenido[]> {
  await asegurarTablasJuegos(c);
  const { rows } = await c.execute(`
    SELECT ls.level_id AS curso, l.name AS nombre_curso, s.slug AS asignatura, s.name AS nombre_asignatura,
      COUNT(x.oa_id) AS lecciones, COALESCE(SUM(x.video), 0) AS video, COALESCE(SUM(x.podcast), 0) AS podcast,
      COALESCE(SUM(x.infografia), 0) AS infografia, COALESCE(SUM(x.preguntas), 0) AS preguntas,
      COALESCE(SUM(x.preguntas >= 10), 0) AS con_diez, COALESCE(SUM(x.en_mapa), 0) AS en_mapa, COALESCE(SUM(x.palabras), 0) AS palabras,
      json_group_array(json_array(x.sort_order, x.oa_id, x.titulo, x.modulo, x.video, x.podcast, x.infografia, x.presentacion, x.preguntas >= 10)) AS detalle
    FROM level_subjects ls
    JOIN levels l ON l.id = ls.level_id
    JOIN subjects s ON s.id = ls.subject_id
    JOIN (
      SELECT ul.oa_id, ul.level_subject_id, ul.sort_order,
        json_extract(payload_json, '$.titulo') AS titulo, json_extract(payload_json, '$.modulo') AS modulo,
        json_extract(payload_json, '$.puertas.presentacion.mediaUrl') IS NOT NULL AS presentacion,
        COALESCE(json_array_length(payload_json, '$.vocabulario'), 0)
          + COALESCE((SELECT json_array_length(w.words_json) FROM lesson_game_words w WHERE w.oa_id = ul.oa_id), 0) AS palabras,
        COALESCE(json_extract(payload_json, '$.puertas.video.mediaUrl'), json_extract(payload_json, '$.puertas.video.videos[0].url')) IS NOT NULL AS video,
        json_extract(payload_json, '$.puertas.podcast.mediaUrl') IS NOT NULL AS podcast,
        COALESCE(json_extract(payload_json, '$.apoyos.infografiaUrl'), json_extract(payload_json, '$.apoyos.infografias[0].url')) IS NOT NULL AS infografia,
        (SELECT COUNT(*) FROM question_versions q
          WHERE q.item_id = ul.knowledge_item_id AND q.bank = 'practica' AND q.status = 'aprobada' AND q.${SIN_PREGUNTAS_DE_LECCION}) AS preguntas,
        -- Dominar exige dos preguntas distintas: con menos, la lección no puede encenderse en el mapa.
        (SELECT COUNT(DISTINCT q.family_id) FROM question_versions q
          JOIN knowledge_item_versions v ON v.item_id = q.item_id
          JOIN knowledge_domain_versions d ON d.id = v.domain_version_id AND d.status = 'publicada'
          WHERE q.item_id = ul.knowledge_item_id AND q.bank = 'practica' AND q.status = 'aprobada') >= 2 AS en_mapa
      FROM universal_lessons ul
    ) x ON x.level_subject_id = ls.id
    GROUP BY ls.id ORDER BY COALESCE(l.sort_order, 999), s.name`);
  return rows.map((r) => ({
    curso: String(r.curso), nombreCurso: String(r.nombre_curso),
    asignatura: String(r.asignatura), nombreAsignatura: String(r.nombre_asignatura),
    lecciones: Number(r.lecciones), video: Number(r.video), podcast: Number(r.podcast),
    infografia: Number(r.infografia), preguntas: Number(r.preguntas), conDiez: Number(r.con_diez), enMapa: Number(r.en_mapa), palabras: Number(r.palabras),
    detalle: (JSON.parse(String(r.detalle)) as [number, string, string, string, number, number, number, number, number][])
      .sort((a, b) => a[0] - b[0])
      .map(([, oaId, titulo, modulo, video, podcast, infografia, presentacion, diez]) => ({
        oaId, titulo, modulo, video: !!video, podcast: !!podcast, infografia: !!infografia, presentacion: !!presentacion, preguntas: !!diez,
      })),
  }));
}

const rechazo = (errores: string[]) => ({ ok: false as const, errores: errores.slice(0, 30) });

const AUTOR = "autor-repositorio-local"; // el mismo del cargador: quien publica nunca es quien valida

interface Temario {
  dominioId: string;
  lsId: string;
  levelId: string;
  slug: string;
  curso: string;
  asignatura: string;
  /** Nombre del módulo de cada lección. */
  modulos: string[];
  lecciones: { oaId: string; titulo: string; objetivo: string; payload: LeccionUniversalPublica }[];
  /** Lecciones con banco propio en otro dominio (piloto de 5.º). */
  ajenas: Set<string>;
  versionId: string | null;
  publicadas: Set<string>;
  aristas: Dependencia[];
}
interface Dependencia { leccion: string; requiere: string; motivo: string }

async function leerTemario(c: Lector, curso: string, asignatura: string): Promise<Temario | null> {
  const dominioId = `d-${curso}-${asignatura}`;
  const { rows } = await c.execute({
    sql: `SELECT ul.oa_id, ul.payload_json, k.domain_id, ls.id AS ls_id, l.name AS curso, s.name AS asignatura
          FROM universal_lessons ul
          JOIN level_subjects ls ON ls.id = ul.level_subject_id
          JOIN levels l ON l.id = ls.level_id
          JOIN subjects s ON s.id = ls.subject_id
          LEFT JOIN knowledge_items k ON k.id = ul.knowledge_item_id
          WHERE ls.level_id = ? AND s.slug = ? ORDER BY ul.sort_order`,
    args: [curso, asignatura],
  });
  // En producción, Ciencias para la Ciudadanía de 3.º y 4.º medio está guardada como «ciencias-naturales».
  if (!rows.length && asignatura === "ciencias-para-la-ciudadania") return leerTemario(c, curso, "ciencias-naturales");
  if (!rows.length) return null;
  const esAjena = (r: (typeof rows)[number]) => r.domain_id != null && String(r.domain_id) !== dominioId;
  const pub = await versionPublicada(c as Client, dominioId);
  const aristas = pub ? (await c.execute({
    sql: `SELECT i.code AS leccion, p.code AS requiere, k.justification AS motivo FROM knowledge_prerequisites k
          JOIN knowledge_items i ON i.id = k.item_id JOIN knowledge_items p ON p.id = k.prerequisite_item_id
          WHERE k.domain_version_id = ?`, args: [pub.id],
  })).rows.map((r) => ({ leccion: String(r.leccion), requiere: String(r.requiere), motivo: String(r.motivo) })) : [];
  const publicadas = pub ? (await c.execute({
    sql: "SELECT i.code FROM knowledge_item_versions v JOIN knowledge_items i ON i.id = v.item_id WHERE v.domain_version_id = ?", args: [pub.id],
  })).rows.map((r) => String(r.code)) : [];
  return {
    dominioId, levelId: curso, slug: asignatura, lsId: String(rows[0].ls_id), curso: String(rows[0].curso), asignatura: String(rows[0].asignatura),
    lecciones: rows.filter((r) => !esAjena(r)).map((r) => {
      const payload = JSON.parse(String(r.payload_json)) as LeccionUniversalPublica;
      return { oaId: String(r.oa_id), titulo: payload.titulo.slice(0, 180), objetivo: payload.objetivo, payload };
    }),
    modulos: rows.map((r) => (JSON.parse(String(r.payload_json)) as LeccionUniversalPublica).modulo || "Módulo 1"),
    ajenas: new Set(rows.filter(esAjena).map((r) => String(r.oa_id))),
    versionId: pub?.id ?? null, publicadas: new Set(publicadas), aristas,
  };
}

/** Publica otra versión del temario con las lecciones que faltan y las dependencias dadas. Conserva la evidencia. */
async function publicarVersion(c: Client, t: Temario, aristas: Dependencia[], adminId: string): Promise<void> {
  const oa = (await c.execute({
    sql: `SELECT o.curriculum_objective_id AS id FROM knowledge_item_oas o
          JOIN knowledge_item_versions v ON v.id = o.item_version_id WHERE v.domain_version_id = ? LIMIT 1`,
    args: [t.versionId],
  })).rows[0];
  // Si algo falla antes del último paso queda un borrador sin efecto: la versión publicada no cambia.
  const { id: version } = await crearVersionDominio(c, t.dominioId, AUTOR);
  const item = (oaId: string) => `${t.dominioId}-${oaId}`;
  const pasos: InStatement[] = [];
  for (const l of t.lecciones.filter((x) => !t.publicadas.has(x.oaId))) {
    const iv = `${item(l.oaId)}-${version}`;
    pasos.push(
      { sql: "INSERT INTO knowledge_items (id, domain_id, code) SELECT ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM knowledge_items WHERE id = ?)", args: [item(l.oaId), t.dominioId, l.oaId, item(l.oaId)] },
      { sql: "INSERT INTO knowledge_item_versions (id, item_id, domain_version_id, domain_id, name, operational_definition) VALUES (?, ?, ?, ?, ?, ?)", args: [iv, item(l.oaId), version, t.dominioId, l.titulo, l.objetivo] },
      { sql: "INSERT INTO knowledge_item_oas (item_version_id, curriculum_objective_id) VALUES (?, ?)", args: [iv, String(oa.id)] },
    );
  }
  pasos.push({ sql: "DELETE FROM knowledge_prerequisites WHERE domain_version_id = ?", args: [version] });
  for (const a of aristas) pasos.push({
    sql: `INSERT INTO knowledge_prerequisites (id, domain_version_id, item_id, prerequisite_item_id, relation, alt_group, justification, confidence, validated_by, validated_at)
          VALUES (?, ?, ?, ?, 'necesaria', NULL, ?, 'curricular_mineduc', NULL, NULL)`,
    args: [randomUUID(), version, item(a.leccion), item(a.requiere), a.motivo],
  });
  pasos.push(
    { sql: "UPDATE knowledge_prerequisites SET validated_by = ?, validated_at = unixepoch() WHERE domain_version_id = ?", args: [adminId, version] },
    { sql: "UPDATE knowledge_item_versions SET evidence_continuity = 'compatible', continuity_decided_by = ? WHERE domain_version_id = ? AND supersedes_version_id IS NOT NULL", args: [adminId, version] },
  );
  await c.batch(pasos, "write");
  const ahora = Number((await c.execute("SELECT unixepoch()")).rows[0][0]);
  for (const estado of ["en_revision", "validada", "publicada"] as const) await cambiarEstado(c, version, estado, adminId, ahora);
}

type EjercicioLeccion = { id: string; enunciado: string; alternativas: readonly { id: string; texto: string }[]; respuestaCorrecta: string; explicacion: string };

/**
 * Una pregunta aprobada no se edita: si la lección cambió, se retira la versión vigente y se publica otra
 * (`<id>~<n>`). Sin esto el mapa seguiría corrigiendo con la clave antigua.
 */
async function renovarPreguntas(c: Client, dominioId: string, ejercicios: EjercicioLeccion[], adminId: string): Promise<void> {
  const { rows } = await c.execute({
    sql: `SELECT q.id, q.family_id, q.item_id, q.version, q.stem, q.options_json, q.correct_option_id, q.explanation
          FROM question_versions q JOIN knowledge_items k ON k.id = q.item_id
          WHERE k.domain_id = ? AND q.status = 'aprobada' AND q.family_id LIKE '%-${FAMILIA_DE_LECCION}-%'`,
    args: [dominioId],
  });
  const vigentes = new Map(rows.map((r) => [String(r.id).split("~")[0], r]));
  for (const e of ejercicios) {
    const v = vigentes.get(e.id);
    if (!v) continue;
    const opciones = JSON.stringify(e.alternativas.map((a) => ({ id: a.id, texto: a.texto })));
    const previas = JSON.stringify((JSON.parse(String(v.options_json)) as { id: string; texto: string }[]).map((a) => ({ id: a.id, texto: a.texto })));
    if (v.stem === e.enunciado.trim() && previas === opciones && v.correct_option_id === e.respuestaCorrecta && v.explanation === e.explicacion.trim()) continue;
    const n = Number(v.version) + 1, id = `${e.id}~${n}`;
    await c.batch([
      { sql: "UPDATE question_versions SET status = 'retirada', retired_kind = 'renovacion', retired_reason = 'La lección cambió', retired_by = ?, retired_at = unixepoch() WHERE id = ?", args: [adminId, String(v.id)] },
      { sql: `INSERT INTO question_versions (id, family_id, item_id, bank, version, status, stem, options_json, correct_option_id, explanation, origin, authored_by)
              VALUES (?, ?, ?, 'practica', ?, 'borrador', ?, ?, ?, ?, 'humano', ?)`, args: [id, String(v.family_id), String(v.item_id), n, e.enunciado.trim(), opciones, e.respuestaCorrecta, e.explicacion.trim(), AUTOR] },
      { sql: "UPDATE question_versions SET status = 'en_revision' WHERE id = ?", args: [id] },
      { sql: "UPDATE question_versions SET status = 'aprobada', reviewed_by = ?, reviewed_at = unixepoch() WHERE id = ?", args: [adminId, id] },
    ], "write");
  }
}

/** Deja el temario publicado y las preguntas dentro, y une cada lección con su contenido del mapa. */
async function publicar(c: Client, t: Temario, ejercicios: unknown[], aristas: Dependencia[], cambianAristas: boolean, adminId: string): Promise<void> {
  if (t.versionId && (cambianAristas || t.lecciones.some((l) => !t.publicadas.has(l.oaId)))) await publicarVersion(c, t, aristas, adminId);
  if (ejercicios.length) await cargarRepositorioAsignatura(c, armarRepositorio(t, ejercicios, aristas), { validadorId: adminId });
  // No toca las lecciones con banco propio (piloto de 5.º).
  await c.execute({
    sql: `UPDATE universal_lessons SET knowledge_item_id = ? || '-' || oa_id
          WHERE level_subject_id = ? AND (knowledge_item_id IS NULL OR knowledge_item_id NOT IN (SELECT id FROM knowledge_items))
            AND EXISTS (SELECT 1 FROM knowledge_items k WHERE k.id = ? || '-' || universal_lessons.oa_id)`,
    args: [t.dominioId, t.lsId, t.dominioId],
  });
}

const armarRepositorio = (t: Temario, ejercicios: unknown[], aristas: Dependencia[]) => ({
  dominioId: t.dominioId,
  nombreDominio: `${t.asignatura} · ${t.curso}`,
  levelId: t.levelId, cursoNombre: t.curso,
  asignaturaSlug: t.slug, asignaturaNombre: t.asignatura,
  levelSubjectId: t.lsId,
  codigoCurricularOficial: t.dominioId,
  descripcionCurricular: `Temario de ${t.asignatura}, ${t.curso}`,
  // El código lleva el OA completo porque «OA 1» se repite entre asignaturas y el Aula busca por código.
  items: t.lecciones.map((l) => ({
    oaId: l.oaId, codigo: l.oaId, titulo: l.titulo, definicionOperacional: l.objetivo,
    prerrequisitos: aristas.filter((a) => a.leccion === l.oaId).map((a) => ({ prereqOaId: a.requiere, justificacion: a.motivo })),
  })),
  ejercicios,
});

/**
 * Conecta una asignatura al mapa «Lo que sé» con las preguntas que sus lecciones ya tienen (práctica guiada y
 * Comprueba). El diagnóstico queda fuera: la prueba final lo usa como pregunta nueva. Repetirla no duplica y pone al día las lecciones corregidas.
 */
export async function activarMapa(c: Client, curso: string, asignatura: string, adminId: string): Promise<ResultadoMapa> {
  const t = await leerTemario(c, curso, asignatura);
  if (!t) return rechazo([`No hay lecciones de «${asignatura}» en el curso «${curso}».`]);
  const ejercicios = t.lecciones.flatMap((l) => {
    const piloto = obtenerLeccionPrivadaPorOa(l.oaId);
    const delPiloto = new Map([...(piloto?.ejerciciosPractica ?? []), ...(piloto?.ejerciciosComprobacion ?? [])]
      .map((e) => [e.id, { correcta: e.respuestaCorrecta, explicacion: e.explicacionCorrecta }]));
    return [...l.payload.ejerciciosPractica, ...l.payload.ejerciciosComprobacion].flatMap((p) => {
      const clave = delPiloto.get(p.id) ?? buscarClaveServidor(p.id);
      return clave ? [{
        id: p.id, oaId: l.oaId, familia: `${l.oaId}-${FAMILIA_DE_LECCION}-${p.id.slice(-2)}`, dificultad: "basico",
        enunciado: p.enunciado, alternativas: p.alternativas, respuestaCorrecta: clave.correcta, explicacion: clave.explicacion,
        fuenteMineduc: "Lección del Aula",
      }] : [];
    });
  });
  if (!ejercicios.length) return rechazo([`${t.asignatura}, ${t.curso}: sus lecciones no tienen preguntas con clave.`]);
  const repo = repositorioAsignaturaSchema.safeParse(armarRepositorio(t, ejercicios, t.aristas));
  if (!repo.success) return rechazo(repo.error.issues.map((i) => `${i.path.join(" › ")}: ${i.message}`));
  await publicar(c, t, ejercicios, t.aristas, false, adminId);
  await renovarPreguntas(c, t.dominioId, ejercicios, adminId);
  return { ok: true, lecciones: t.lecciones.length, preguntas: ejercicios.length };
}

/** De esos ids, los que son lecciones de un curso anterior a `curso`. */
async function leccionesAnteriores(c: Lector, ids: string[], curso: string): Promise<string[]> {
  if (!ids.length) return [];
  const { rows } = await c.execute({
    sql: `SELECT u.oa_id FROM universal_lessons u JOIN level_subjects ls ON ls.id = u.level_subject_id JOIN levels l ON l.id = ls.level_id
          WHERE u.oa_id IN (${ids.map(() => "?").join(", ")}) AND l.sort_order < (SELECT sort_order FROM levels WHERE id = ?)`,
    args: [...ids, curso],
  });
  return rows.map((r) => String(r.oa_id));
}

/** Alternativas y clave de las preguntas que admiten notas: las del archivo, las del banco y las de cada lección. */
async function alternativasDe(c: Lector, t: Temario, delArchivo: z.infer<typeof ejercicioRepositorioSchema>[]) {
  const mapa = new Map<string, { opciones: string[]; correcta: string }>();
  const { rows } = await c.execute({
    sql: `SELECT q.id, q.options_json, q.correct_option_id FROM question_versions q
          WHERE q.bank = 'practica' AND q.status = 'aprobada' AND q.item_id IN (SELECT knowledge_item_id FROM universal_lessons WHERE level_subject_id = ?)`,
    args: [t.lsId],
  });
  for (const r of rows) {
    const { publico } = decodificarPreguntaDesdeBd({ id: String(r.id), stem: "", optionsJson: String(r.options_json), correctOptionId: String(r.correct_option_id) });
    if (publico.tipo === "alternativas") mapa.set(idBase(String(r.id)), { opciones: (publico.alternativas ?? []).map((a) => a.id), correcta: String(r.correct_option_id) });
  }
  for (const p of delArchivo) if (p.tipo === "alternativas" && p.banco === "practica") {
    mapa.set(idBase(p.id), { opciones: (p.alternativas ?? []).map((a) => a.id), correcta: String(p.respuestaCorrecta) });
  }
  return mapa;
}

export async function cargarPreguntas(c: Client, texto: unknown, aplicar: boolean, adminId: string): Promise<RevisionPreguntas> {
  let crudo: unknown;
  try {
    crudo = JSON.parse(String(texto));
  } catch {
    return rechazo(["El archivo no es un JSON válido."]);
  }
  const leido = archivoSchema.safeParse(crudo);
  if (!leido.success) return rechazo(leido.error.issues.map((i) => `${i.path.join(" › ") || "archivo"}: ${i.message}`));
  const { curso, asignatura, preguntas, prerrequisitos, palabras, errores: notas, explicaciones } = leido.data;

  const t = await leerTemario(c, curso, asignatura);
  if (!t) return rechazo([`No hay lecciones de «${asignatura}» en el curso «${curso}». Carga primero las lecciones.`]);
  const { dominioId } = t;
  const oas = new Set(t.lecciones.map((l) => l.oaId));

  const { rows: previas } = await c.execute({
    sql: `SELECT q.id, q.family_id, q.version FROM question_versions q
          WHERE q.id IN (${preguntas.map(() => "?").join(", ") || "NULL"}) OR q.item_id IN (SELECT id FROM knowledge_items WHERE domain_id = ?)`,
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
    if (t.ajenas.has(p.oaId)) errores.push(`${p.id}: la lección «${p.oaId}» tiene su propio banco (piloto) y no recibe preguntas por aquí.`);
    else if (!oas.has(p.oaId)) errores.push(`${p.id}: no existe la lección «${p.oaId}» en este curso y asignatura.`);
    if (yaCargadas.has(p.id)) continue;
    const variante = `fam-${dominioId}-${p.banco}-${p.familia}#${p.variante}`;
    if (variantes.has(variante)) errores.push(`${p.id}: la familia ya tiene la variante ${p.variante}; usa otro número.`);
    variantes.add(variante);
  }

  // Las dependencias de una lección reemplazan a las que tenía; las demás se conservan.
  const reemplazadas = new Set(prerrequisitos.map((p) => p.leccion));
  if (reemplazadas.size < prerrequisitos.length) errores.push("prerrequisitos: cada lección va una sola vez.");
  const pedidas = prerrequisitos.flatMap((p) => [...new Set(p.requiere)].map((requiere) => ({ leccion: p.leccion, requiere, motivo: p.motivo })));
  for (const id of reemplazadas) if (!oas.has(id)) errores.push(`prerrequisitos: no existe la lección «${id}» en este curso y asignatura.`);
  // Una base de un curso anterior no entra al mapa de este curso: solo la usa el diagnóstico que retrocede.
  const fuera = [...new Set(pedidas.map((a) => a.requiere))].filter((id) => !oas.has(id));
  const anteriores = new Set(await leccionesAnteriores(c, fuera, curso));
  for (const id of fuera) if (!anteriores.has(id)) errores.push(`prerrequisitos: «${id}» no es una lección de esta asignatura ni de un curso anterior.`);
  const nuevasAristas = pedidas.filter((a) => oas.has(a.requiere));
  const externas = pedidas.filter((a) => anteriores.has(a.requiere));
  const externasPrevias = prerrequisitos.length ? (await basesExternas(c, t.lsId)).filter((b) => reemplazadas.has(b.leccion)) : [];
  const aristas = [...t.aristas.filter((a) => !reemplazadas.has(a.leccion)), ...nuevasAristas];
  if (prerrequisitos.length && !errores.length) {
    const grafo = validarGrafo({
      nodos: t.lecciones.map((l) => ({ itemId: l.oaId, code: l.oaId })),
      aristas: aristas.map((a) => ({ itemId: a.leccion, prerequisiteItemId: a.requiere, relation: "necesaria", altGroup: null, validatedBy: adminId })),
    }, 1);
    if (!grafo.ok) for (const e of grafo.errores) errores.push(e.tipo === "ciclo"
      ? `prerrequisitos: ${e.codes.join(", ")} dependen unas de otras en círculo.`
      : `prerrequisitos: ${e.tipo === "autorreferencia" ? `«${e.itemId}» no puede depender de sí misma.` : "hay dependencias que no se pueden ordenar."}`);
    if (!t.versionId && !preguntas.length && nuevasAristas.length) errores.push("prerrequisitos: activa primero el mapa de esta asignatura.");
  }
  if (palabras.length && asignatura === "matematica") errores.push("palabras: Matemática no usa juegos de palabras.");
  if (new Set(palabras.map((p) => p.leccion)).size < palabras.length) errores.push("palabras: cada lección va una sola vez.");
  for (const p of palabras) {
    if (!oas.has(p.leccion) && !t.ajenas.has(p.leccion)) errores.push(`palabras: no existe la lección «${p.leccion}» en este curso y asignatura.`);
    const terminos = p.lista.map((x) => x.termino.toLowerCase());
    if (new Set(terminos).size < terminos.length) errores.push(`palabras: la lección «${p.leccion}» repite un término.`);
  }
  if (new Set(notas.map((n) => idBase(n.pregunta))).size < notas.length) errores.push("errores: cada pregunta va una sola vez.");
  if (notas.length) {
    const alternativas = await alternativasDe(c, t, preguntas);
    for (const n of notas) {
      const p = alternativas.get(idBase(n.pregunta));
      if (!p) { errores.push(`errores: no existe la pregunta de alternativas «${n.pregunta}» en este curso y asignatura.`); continue; }
      for (const opcion of Object.keys(n.alternativas)) {
        if (!p.opciones.includes(opcion)) errores.push(`errores: «${n.pregunta}» no tiene la alternativa ${opcion}.`);
        else if (opcion === p.correcta) errores.push(`errores: en «${n.pregunta}» la alternativa ${opcion} es la correcta; explica solo las incorrectas.`);
      }
    }
  }
  if (new Set(explicaciones.map((e) => e.modulo)).size < explicaciones.length) errores.push("explicaciones: cada módulo va una sola vez.");
  const modulos = new Set(t.modulos).size;
  for (const e of explicaciones) if (e.modulo > modulos) errores.push(`explicaciones: esta asignatura tiene ${modulos} módulos; no existe el ${e.modulo}.`);
  if (errores.length) return rechazo(errores);

  if (ejercicios.length) {
    const repo = repositorioAsignaturaSchema.safeParse(armarRepositorio(t, ejercicios, aristas));
    if (!repo.success) return rechazo(repo.error.issues.map((i) => `${i.path.join(" › ")}: ${i.message}`));
  }

  const nuevas = preguntas.filter((p) => !yaCargadas.has(p.id)).length;
  const firma = (lista: Dependencia[]) => lista.map((a) => JSON.stringify([a.leccion, a.requiere, a.motivo])).sort().join();
  const cambianAristas = firma(aristas) !== firma(t.aristas);
  const cambianExternas = firma(externas) !== firma(externasPrevias);
  if (aplicar) {
    if (ejercicios.length || cambianAristas) await publicar(c, t, ejercicios, aristas, cambianAristas, adminId);
    if (palabras.length) {
      await asegurarTablasJuegos(c);
      await c.batch(palabras.map((p) => guardarPalabras(p.leccion, p.lista, p.fuenteMineduc, adminId)), "write");
    }
    const apoyos = [
      ...(cambianExternas ? guardarBases([...reemplazadas], externas, adminId) : []),
      ...notas.flatMap((n) => guardarNotas(n.pregunta, n.alternativas, adminId)),
      ...explicaciones.map((e) => guardarExplicacion(t.lsId, e.modulo, e.pregunta, e.pauta, adminId)),
    ];
    if (apoyos.length) {
      await asegurarTablasApoyos(c);
      await c.batch(apoyos, "write");
    }
  }
  return {
    ok: true, publicado: aplicar, curso: t.curso, asignatura: t.asignatura, nuevas, repetidas: preguntas.length - nuevas,
    temas: new Set(preguntas.map((p) => p.oaId)).size, dependencias: cambianAristas || cambianExternas ? prerrequisitos.length : 0,
    palabras: palabras.length, errores: notas.length, explicaciones: explicaciones.length,
  };
}
