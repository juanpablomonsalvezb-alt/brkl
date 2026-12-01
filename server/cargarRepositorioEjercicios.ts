// Cargador idempotente del repositorio local de ejercicios y lecciones multi-curso (1.º Básico a 4.º Medio).
// Lee un objeto validado por `repositorioAsignaturaSchema` (`shared/repositorioEjercicios.ts`) y siembra:
// - `curriculum_objectives`, `knowledge_domains`, `knowledge_domain_versions` (publicada),
// - `knowledge_items`, `knowledge_item_versions`, `knowledge_item_oas`, `knowledge_prerequisites`,
// - `question_families` y `question_versions` (respetando todos los triggers de 0001/0002/0003),
// - `universal_lessons` (si el repositorio incluye `leccionesAula`, sin pauta ni claves en `payload_json`),
// - `mastery_policies` (si aún no hay política diaria aprobada).
import { createHash } from "node:crypto";
import type { Client, InArgs, ResultSet } from "@libsql/client";
import type {
  EjercicioConPistasPublico,
  EjercicioSimplePublico,
  LeccionUniversalPublica,
  PuertaAprendizaje,
  PuertaDetalle,
} from "../shared/aulaUniversal";
import {
  repositorioAsignaturaSchema,
  type EjercicioRepositorio,
  type RepositorioAsignatura,
} from "../shared/repositorioEjercicios";
import { serializarOpcionesBd } from "../shared/ejerciciosInteractivos";
import { POLITICA_PILOTO_DEMO } from "./sembrarPilotoPractica";

export type EjecutorRepositorioSql = (sql: string, args?: InArgs) => Promise<ResultSet>;

export interface OpcionesCargaRepositorio {
  autorId?: string;
  validadorId?: string;
  publicarAprobadas?: boolean;
  aprobarPolitica?: boolean;
  ahora?: number;
}

export interface ResumenCargaRepositorio {
  dominioId: string;
  levelSubjectId: string;
  yaPublicado: boolean;
  itemsCargados: number;
  prerrequisitosCargados: number;
  familiasInsertadas: number;
  preguntasInsertadas: number;
  preguntasOmitidas: number;
  leccionesUpsert: number;
  itemsPorOa: Record<string, string>;
}

const AUTOR_DEFECTO = "autor-repositorio-local";
const VALIDADOR_DEFECTO = "validador-repositorio-local";

function hashContenidoEjercicio(ej: EjercicioRepositorio): string {
  return createHash("sha256")
    .update(JSON.stringify({
      stem: ej.enunciado,
      options: ej.alternativas,
      correct: ej.respuestaCorrecta,
      explanation: ej.explicacion,
    }))
    .digest("hex");
}

async function asegurarActorX(x: EjecutorRepositorioSql, id: string, email: string): Promise<void> {
  const existe = (await x("SELECT 1 FROM users WHERE id = ? LIMIT 1", [id])).rows.length > 0;
  if (!existe) {
    await x(
      "INSERT INTO users (id, email, created_at, updated_at) VALUES (?, ?, unixepoch(), unixepoch())",
      [id, email],
    );
  }
}

async function resolverLevelSubjectX(
  x: EjecutorRepositorioSql,
  repo: RepositorioAsignatura,
): Promise<string> {
  if (repo.levelSubjectId) {
    const exact = await x("SELECT id FROM level_subjects WHERE id = ? LIMIT 1", [repo.levelSubjectId]);
    if (exact.rows[0]) return String(exact.rows[0].id);
  }
  const bySlug = await x(
    `SELECT ls.id
     FROM level_subjects ls
     INNER JOIN subjects s ON s.id = ls.subject_id
     WHERE ls.level_id = ? AND lower(s.slug) = lower(?)
     LIMIT 1`,
    [repo.levelId, repo.asignaturaSlug],
  );
  if (bySlug.rows[0]) return String(bySlug.rows[0].id);
  throw new Error(
    `No existe level_subject para nivel='${repo.levelId}', asignatura='${repo.asignaturaSlug}' (ni id='${repo.levelSubjectId ?? ""}').`,
  );
}

function construirPayloadLeccionPublica(
  repo: RepositorioAsignatura,
  leccion: RepositorioAsignatura["leccionesAula"][number],
  ejerciciosPorId: Map<string, EjercicioRepositorio>,
  ejerciciosPorOa: Map<string, EjercicioRepositorio[]>,
): LeccionUniversalPublica {
  const delOa = (ejerciciosPorOa.get(leccion.oaId) ?? []).filter(
    (e) => e.tipo === "alternativas" && Array.isArray(e.alternativas) && e.alternativas.length >= 3,
  );
  const toSimple = (ej: EjercicioRepositorio): EjercicioSimplePublico => ({
    id: ej.id,
    enunciado: ej.enunciado,
    alternativas: ej.alternativas ?? [],
  });
  const toConPistas = (ej: EjercicioRepositorio): EjercicioConPistasPublico => ({
    id: ej.id,
    enunciado: ej.enunciado,
    alternativas: ej.alternativas ?? [],
    pistas: ej.pistas ?? [
      "Relee el enunciado e identifica los datos clave antes de calcular.",
      "Revisa el ejemplo resuelto de esta lección y compáralo paso a paso.",
      "Descarta las alternativas que no coinciden con el orden o la unidad pedida.",
    ],
  });

  const diagEj = (leccion.preguntaDiagnosticoId && ejerciciosPorId.get(leccion.preguntaDiagnosticoId))
    ?? delOa[0];
  if (!diagEj) {
    throw new Error(`La lección '${leccion.oaId}' requiere al menos un ejercicio en el repositorio.`);
  }

  const pracLista = (leccion.ejerciciosPracticaIds ?? [])
    .map((id) => ejerciciosPorId.get(id))
    .filter((x): x is EjercicioRepositorio => Boolean(x));
  const pracFinal = [
    pracLista[0] ?? delOa[0],
    pracLista[1] ?? delOa[1] ?? delOa[0],
  ] as [EjercicioRepositorio, EjercicioRepositorio];

  const compLista = (leccion.ejerciciosComprobacionIds ?? [])
    .map((id) => ejerciciosPorId.get(id))
    .filter((x): x is EjercicioRepositorio => Boolean(x));
  const compFinal = [
    compLista[0] ?? delOa[2] ?? delOa[0],
    compLista[1] ?? delOa[3] ?? delOa[1] ?? delOa[0],
    compLista[2] ?? delOa[4] ?? delOa[2] ?? delOa[0],
  ] as [EjercicioRepositorio, EjercicioRepositorio, EjercicioRepositorio];

  const puertaDefecto = (tipo: PuertaAprendizaje, etiqueta: string): PuertaDetalle => ({
    tipo,
    etiqueta,
    duracion: "5 min",
    descripcion: leccion.objetivo,
    transcripcion: leccion.objetivo,
    mediaUrl: null,
  });

  const puertasNormalizadas: Record<PuertaAprendizaje, PuertaDetalle> = {
    video: leccion.puertas.video ?? puertaDefecto("video", "Video"),
    podcast: leccion.puertas.podcast ?? puertaDefecto("podcast", "Audio"),
    presentacion: leccion.puertas.presentacion ?? puertaDefecto("presentacion", "Presentación"),
    explorar: leccion.puertas.explorar ?? puertaDefecto("explorar", "Explorar"),
  };

  return {
    oaId: leccion.oaId,
    codigo: leccion.codigo,
    titulo: leccion.titulo,
    modulo: leccion.modulo,
    curso: repo.cursoNombre,
    asignatura: repo.asignaturaNombre,
    evaluacionHref: null,
    prioridad: leccion.prioridad,
    objetivo: leccion.objetivo,
    tiempoEstimadoMin: leccion.tiempoEstimadoMin,
    vocabulario: leccion.vocabulario,
    microTramos: leccion.microTramos,
    ejemploResuelto: leccion.ejemploResuelto,
    puertaSugerida: leccion.puertaSugerida,
    puertas: puertasNormalizadas,
    apoyos: leccion.apoyos,
    preguntaDiagnostico: toSimple(diagEj),
    ejerciciosPractica: [toConPistas(pracFinal[0]), toConPistas(pracFinal[1])],
    ejerciciosComprobacion: [toSimple(compFinal[0]), toSimple(compFinal[1]), toSimple(compFinal[2])],
  };
}

export async function cargarRepositorioAsignaturaX(
  x: EjecutorRepositorioSql,
  rawInput: unknown,
  opts: OpcionesCargaRepositorio = {},
): Promise<ResumenCargaRepositorio> {
  const repo = repositorioAsignaturaSchema.parse(rawInput);
  const autorId = opts.autorId ?? AUTOR_DEFECTO;
  const validadorId = opts.validadorId ?? VALIDADOR_DEFECTO;
  if (autorId === validadorId) {
    throw new Error("autorId y validadorId deben ser distintos (regla de doble control K13).");
  }
  const publicarAprobadas = opts.publicarAprobadas ?? true;
  const ahora = opts.ahora ?? Number((await x("SELECT unixepoch('subsec')")).rows[0][0]);

  await asegurarActorX(x, autorId, `${autorId}@barkley.local`);
  await asegurarActorX(x, validadorId, `${validadorId}@barkley.local`);

  const levelSubjectId = await resolverLevelSubjectX(x, repo);
  const itemsPorOa: Record<string, string> = {};
  let prerrequisitosCargados = 0;

  const pubRes = await x(
    "SELECT id FROM knowledge_domain_versions WHERE domain_id = ? AND status = 'publicada' LIMIT 1",
    [repo.dominioId],
  );
  const yaPublicado = pubRes.rows.length > 0;

  if (yaPublicado) {
    const pubId = String(pubRes.rows[0].id);
    const itemsRes = await x(
      `SELECT v.item_id, i.code
       FROM knowledge_item_versions v
       INNER JOIN knowledge_items i ON i.id = v.item_id
       WHERE v.domain_version_id = ?`,
      [pubId],
    );
    const byCode = new Map<string, string>();
    for (const r of itemsRes.rows) byCode.set(String(r.code).toUpperCase(), String(r.item_id));
    for (const item of repo.items) {
      const found = byCode.get(item.codigo.toUpperCase())
        ?? byCode.get(`${repo.dominioId}-${item.oaId}`.toUpperCase());
      if (found) itemsPorOa[item.oaId] = found;
    }
  } else {
    const oaCurricularId = `co-${repo.dominioId}`;
    const oaExistente = (
      await x(
        "SELECT id FROM curriculum_objectives WHERE id = ? OR (level_subject_id = ? AND official_code = ? AND source_year = ?) LIMIT 1",
        [oaCurricularId, levelSubjectId, repo.codigoCurricularOficial, repo.anioFuente],
      )
    ).rows[0];
    const coEfectivo = oaExistente ? String(oaExistente.id) : oaCurricularId;
    if (!oaExistente) {
      await x(
        `INSERT INTO curriculum_objectives (id, level_subject_id, official_code, text, source_url, source_year)
         VALUES (?, ?, ?, ?, 'https://catalogotextos.mineduc.cl/', ?)`,
        [coEfectivo, levelSubjectId, repo.codigoCurricularOficial, repo.descripcionCurricular, repo.anioFuente],
      );
    }

    const domExiste = (await x("SELECT id FROM knowledge_domains WHERE id = ? LIMIT 1", [repo.dominioId])).rows.length > 0;
    if (!domExiste) {
      await x("INSERT INTO knowledge_domains (id, level_subject_id, name) VALUES (?, ?, ?)", [
        repo.dominioId,
        levelSubjectId,
        repo.nombreDominio,
      ]);
    }

    const verMaxRow = (
      await x("SELECT COALESCE(MAX(version), 0) AS v FROM knowledge_domain_versions WHERE domain_id = ?", [repo.dominioId])
    ).rows[0];
    const nextVer = Number(verMaxRow?.v ?? 0) + 1;
    const dvId = `${repo.dominioId}-v${nextVer}`;
    await x(
      "INSERT INTO knowledge_domain_versions (id, domain_id, version, status, created_by) VALUES (?, ?, ?, 'borrador', ?)",
      [dvId, repo.dominioId, nextVer, autorId],
    );

    const itemVerPorOa = new Map<string, { itemId: string; itemVersionId: string }>();
    for (const item of repo.items) {
      const itemExistente = (
        await x("SELECT id FROM knowledge_items WHERE domain_id = ? AND code = ? LIMIT 1", [repo.dominioId, item.codigo])
      ).rows[0];
      const itemId = itemExistente ? String(itemExistente.id) : `${repo.dominioId}-${item.oaId}`;
      if (!itemExistente) {
        await x("INSERT INTO knowledge_items (id, domain_id, code) VALUES (?, ?, ?)", [
          itemId,
          repo.dominioId,
          item.codigo,
        ]);
      }
      const itemVersionId = `${itemId}-v${nextVer}`;
      await x(
        "INSERT INTO knowledge_item_versions (id, item_id, domain_version_id, domain_id, name, operational_definition) VALUES (?, ?, ?, ?, ?, ?)",
        [itemVersionId, itemId, dvId, repo.dominioId, item.titulo, item.definicionOperacional],
      );
      await x("INSERT INTO knowledge_item_oas (item_version_id, curriculum_objective_id) VALUES (?, ?)", [
        itemVersionId,
        coEfectivo,
      ]);
      itemVerPorOa.set(item.oaId, { itemId, itemVersionId });
      itemsPorOa[item.oaId] = itemId;
    }

    for (const item of repo.items) {
      const dest = itemVerPorOa.get(item.oaId);
      if (!dest) continue;
      for (const pre of item.prerrequisitos) {
        const orig = itemVerPorOa.get(pre.prereqOaId);
        if (!orig) continue;
        const pid = `${dvId}-pre-${item.oaId}-${pre.prereqOaId}`;
        await x(
          `INSERT INTO knowledge_prerequisites
             (id, domain_version_id, item_id, prerequisite_item_id, relation, alt_group, justification, confidence, validated_by, validated_at)
           VALUES (?, ?, ?, ?, ?, NULL, ?, 'curricular_mineduc', NULL, NULL)`,
          [pid, dvId, dest.itemId, orig.itemId, pre.relacion, pre.justificacion],
        );
        await x("UPDATE knowledge_prerequisites SET validated_by = ?, validated_at = ? WHERE id = ?", [
          validadorId,
          ahora,
          pid,
        ]);
        prerrequisitosCargados++;
      }
    }

    await x("UPDATE knowledge_domain_versions SET status = 'en_revision' WHERE id = ?", [dvId]);
    await x("UPDATE knowledge_domain_versions SET status = 'validada', validated_by = ? WHERE id = ?", [validadorId, dvId]);
    await x("UPDATE knowledge_domain_versions SET status = 'publicada', published_at = ? WHERE id = ?", [ahora, dvId]);
  }

  let familiasInsertadas = 0;
  let preguntasInsertadas = 0;
  let preguntasOmitidas = 0;

  for (const ej of repo.ejercicios) {
    const itemId = itemsPorOa[ej.oaId];
    if (!itemId) {
      preguntasOmitidas++;
      continue;
    }
    const famId = `fam-${repo.dominioId}-${ej.banco}-${ej.familia}`;
    const qvId = ej.id;
    const famExiste = (await x("SELECT 1 FROM question_families WHERE id = ? LIMIT 1", [famId])).rows.length > 0;
    if (!famExiste) {
      await x("INSERT INTO question_families (id, item_id, bank, label) VALUES (?, ?, ?, ?)", [
        famId,
        itemId,
        ej.banco,
        `${ej.fuenteMineduc} · ${ej.dificultad}`,
      ]);
      familiasInsertadas++;
    }
    const qvExiste = (await x("SELECT 1 FROM question_versions WHERE id = ? LIMIT 1", [qvId])).rows.length > 0;
    if (qvExiste) {
      preguntasOmitidas++;
      continue;
    }
    const correctOptionId = ej.tipo === "ordenar_pasos" && ej.ordenCorrecto
      ? ej.ordenCorrecto.join(",")
      : ej.respuestaCorrecta;
    const optionsJson = serializarOpcionesBd({
      tipo: ej.tipo,
      correctOptionId,
      alternativas: ej.alternativas,
      unidad: ej.unidad,
      placeholder: ej.placeholder,
      tolerancia: ej.tolerancia,
      respuestasAceptadas: ej.respuestasAceptadas,
      pasos: ej.pasos,
      ordenCorrecto: ej.ordenCorrecto,
    });
    await x(
      `INSERT INTO question_versions
         (id, family_id, item_id, bank, version, status, stem, options_json, correct_option_id, explanation, origin, content_hash, authored_by)
       VALUES (?, ?, ?, ?, ?, 'borrador', ?, ?, ?, ?, 'humano', ?, ?)`,
      [
        qvId,
        famId,
        itemId,
        ej.banco,
        ej.variante,
        ej.enunciado,
        optionsJson,
        correctOptionId,
        ej.explicacion,
        hashContenidoEjercicio(ej),
        autorId,
      ],
    );
    if (publicarAprobadas) {
      await x("UPDATE question_versions SET status = 'en_revision' WHERE id = ?", [qvId]);
      await x("UPDATE question_versions SET status = 'aprobada', reviewed_by = ?, reviewed_at = ? WHERE id = ?", [
        validadorId,
        ahora,
        qvId,
      ]);
    }
    preguntasInsertadas++;
  }

  let leccionesUpsert = 0;
  if (repo.leccionesAula.length > 0) {
    const ejerciciosPorId = new Map(repo.ejercicios.map((e) => [e.id, e]));
    const ejerciciosPorOa = new Map<string, EjercicioRepositorio[]>();
    for (const e of repo.ejercicios) {
      const lista = ejerciciosPorOa.get(e.oaId) ?? [];
      lista.push(e);
      ejerciciosPorOa.set(e.oaId, lista);
    }

    const ahoraSeg = Math.floor(ahora);
    for (let idx = 0; idx < repo.leccionesAula.length; idx++) {
      const leccion = repo.leccionesAula[idx];
      const payloadPublico = construirPayloadLeccionPublica(repo, leccion, ejerciciosPorId, ejerciciosPorOa);
      const itemId = itemsPorOa[leccion.oaId] ?? null;
      const ulId = `ul-${leccion.oaId}`;
      const existente = (
        await x("SELECT version FROM universal_lessons WHERE oa_id = ? LIMIT 1", [leccion.oaId])
      ).rows[0];
      if (!existente) {
        await x(
          `INSERT INTO universal_lessons
             (id, oa_id, level_subject_id, learning_objective_id, knowledge_item_id, version, sort_order, payload_json, updated_at)
           VALUES (?, ?, ?, NULL, ?, 1, ?, ?, ?)`,
          [ulId, leccion.oaId, levelSubjectId, itemId, idx + 1, JSON.stringify(payloadPublico), ahoraSeg],
        );
      } else {
        const nextVer = Number(existente.version ?? 1) + 1;
        await x(
          `UPDATE universal_lessons
           SET level_subject_id = ?, knowledge_item_id = ?, version = ?, sort_order = ?, payload_json = ?, updated_at = ?
           WHERE oa_id = ?`,
          [levelSubjectId, itemId, nextVer, idx + 1, JSON.stringify(payloadPublico), ahoraSeg, leccion.oaId],
        );
      }
      leccionesUpsert++;
    }

    try {
      await x("UPDATE level_subjects SET delivery_mode = 'aula_universal' WHERE id = ?", [levelSubjectId]);
    } catch (err) {
      if (!/no such column/i.test((err as Error)?.message ?? "")) throw err;
    }
  }

  if (opts.aprobarPolitica !== false) {
    const vigente = (
      await x("SELECT id FROM mastery_policies WHERE status = 'aprobada' ORDER BY version DESC LIMIT 1")
    ).rows[0];
    if (!vigente) {
      const maxVer = Number((await x("SELECT COALESCE(MAX(version), 0) AS v FROM mastery_policies")).rows[0]?.v ?? 0);
      const polId = `pol-repo-${maxVer + 1}`;
      await x("INSERT INTO mastery_policies (id, version, rules_json, status) VALUES (?, ?, ?, 'borrador')", [
        polId,
        maxVer + 1,
        JSON.stringify(POLITICA_PILOTO_DEMO),
      ]);
      await x("UPDATE mastery_policies SET status = 'aprobada', approved_by = ?, approved_at = ? WHERE id = ?", [
        validadorId,
        ahora,
        polId,
      ]);
    }
  }

  return {
    dominioId: repo.dominioId,
    levelSubjectId,
    yaPublicado,
    itemsCargados: Object.keys(itemsPorOa).length,
    prerrequisitosCargados,
    familiasInsertadas,
    preguntasInsertadas,
    preguntasOmitidas,
    leccionesUpsert,
    itemsPorOa,
  };
}

export async function cargarRepositorioAsignatura(
  c: Client,
  rawInput: unknown,
  opts: OpcionesCargaRepositorio = {},
): Promise<ResumenCargaRepositorio> {
  const x: EjecutorRepositorioSql = (sql, args = []) => c.execute({ sql, args });
  return cargarRepositorioAsignaturaX(x, rawInput, opts);
}
