// Repositorio BD para el Aula Universal UDL (M-R06 · D3 Fase 1).
// Migra las lecciones del piloto desde memoria (`aulaUniversalCatalogo.ts`) a la tabla
// `universal_lessons` y marca `level_subjects.delivery_mode = 'aula_universal'` en las unidades migradas.
// Nunca expone claves de respuesta (`respuestaCorrecta`) ni `explicacionCorrecta` al cliente.
import { and, asc, eq } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import type { Client } from "@libsql/client";
import * as schema from "@shared/schema";
import { enrollments, levels, levelSubjects, subjects, universalLessons, userProfiles } from "@shared/schema";
import type { AsignaturaAulaResumen, LeccionUniversalPublica, PuertaAprendizaje } from "@shared/aulaUniversal";
import { obtenerLeccionesPilotoPublicas } from "./aulaUniversalCatalogo";
import { DOMINIO_PILOTO_PRACTICA_ID } from "./sembrarPilotoPractica";

export const VERSION_CATALOGO_AULA_PILOTO = 2;

const PUERTAS_MULTIMEDIA: readonly PuertaAprendizaje[] = ["video", "podcast", "presentacion"];

function normalizarPuertasPublicas(leccion: LeccionUniversalPublica): LeccionUniversalPublica {
  const puertas = { ...leccion.puertas };
  for (const tipo of PUERTAS_MULTIMEDIA) {
    const p = puertas[tipo];
    if (p && p.mediaUrl === undefined) {
      puertas[tipo] = { ...p, mediaUrl: null };
    }
  }
  return { ...leccion, puertas };
}

async function asegurarTablaUniversalLessons(c: Pick<Client, "execute">): Promise<void> {
  await c.execute(`
    CREATE TABLE IF NOT EXISTS universal_lessons (
      id TEXT PRIMARY KEY,
      oa_id TEXT NOT NULL UNIQUE,
      level_subject_id TEXT NOT NULL,
      learning_objective_id TEXT,
      knowledge_item_id TEXT,
      version INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      payload_json TEXT NOT NULL,
      updated_at INTEGER
    )
  `);
}

/**
 * Siembra idempotentemente las 5 lecciones del piloto en `universal_lessons` y activa
 * `delivery_mode = 'aula_universal'` en la asignatura de Matemática 5.º Básico.
 */
export async function sembrarLeccionesAulaUniversalSql(
  c: Pick<Client, "execute">,
  opts: { levelSubjectId?: string; learningObjectiveId?: string | null } = {},
): Promise<{ sembradas: number; levelSubjectId: string | null }> {
  await asegurarTablaUniversalLessons(c);
  let lsId = opts.levelSubjectId ?? null;
  if (!lsId) {
    const lsRow = (
      await c.execute(
        `SELECT ls.id
         FROM level_subjects ls
         LEFT JOIN subjects s ON s.id = ls.subject_id
         WHERE ls.id IN ('5b-matematica', 'ls-mat-5b')
            OR (ls.level_id = '5b' AND s.slug = 'matematica')
         ORDER BY CASE WHEN ls.id = '5b-matematica' THEN 0 WHEN ls.id = 'ls-mat-5b' THEN 1 ELSE 2 END
         LIMIT 1`,
      )
    ).rows[0];
    lsId = lsRow ? String(lsRow.id) : null;
  }

  const lsEfectivo = lsId ?? "5b-matematica";
  const lecciones = obtenerLeccionesPilotoPublicas().map(normalizarPuertasPublicas);
  const ahora = Math.floor(Date.now() / 1000);
  let sembradas = 0;

  for (let idx = 0; idx < lecciones.length; idx++) {
    const l = lecciones[idx];
    const id = `ul-${l.oaId}`;
    const knowledgeItemId = `${DOMINIO_PILOTO_PRACTICA_ID}-${l.oaId}`;
    const payload = JSON.stringify(l);
    const existente = (
      await c.execute({ sql: "SELECT version FROM universal_lessons WHERE oa_id = ? LIMIT 1", args: [l.oaId] })
    ).rows[0];
    if (!existente) {
      await c.execute({
        sql: `INSERT INTO universal_lessons
                (id, oa_id, level_subject_id, learning_objective_id, knowledge_item_id, version, sort_order, payload_json, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [id, l.oaId, lsEfectivo, opts.learningObjectiveId ?? null, knowledgeItemId, VERSION_CATALOGO_AULA_PILOTO, idx + 1, payload, ahora],
      });
      sembradas++;
    } else if (Number(existente.version ?? 0) < VERSION_CATALOGO_AULA_PILOTO) {
      await c.execute({
        sql: `UPDATE universal_lessons
              SET level_subject_id = ?, knowledge_item_id = ?, version = ?, sort_order = ?, payload_json = ?, updated_at = ?
              WHERE oa_id = ?`,
        args: [lsEfectivo, knowledgeItemId, VERSION_CATALOGO_AULA_PILOTO, idx + 1, payload, ahora, l.oaId],
      });
      sembradas++;
    }
  }

  if (lsId) {
    try {
      await c.execute({
        sql: "UPDATE level_subjects SET delivery_mode = 'aula_universal' WHERE id = ?",
        args: [lsId],
      });
    } catch (err) {
      if (!/no such column/i.test((err as Error)?.message ?? "")) {
        throw err;
      }
    }
  }

  return { sembradas, levelSubjectId: lsId };
}

export function extraerNumeroModulo(modulo: string | undefined): number {
  if (!modulo) return 99;
  const m = modulo.match(/(?:m[oó]dulo|unidad|unit)\s*(\d+)/i);
  return m ? Number(m[1]) : 99;
}

function extraerNumeroOa(codigo: string | undefined): number {
  if (!codigo) return 999;
  const m = codigo.match(/(\d+)/);
  return m ? Number(m[1]) : 999;
}

type OrdenLeccion = { modulo?: string; codigo?: string; sortOrder: number };
/** Orden de las lecciones en el Aula: módulo, orden cargado y número de OA. */
export const compararLecciones = (a: OrdenLeccion, b: OrdenLeccion): number =>
  extraerNumeroModulo(a.modulo) - extraerNumeroModulo(b.modulo)
  || a.sortOrder - b.sortOrder
  || extraerNumeroOa(a.codigo) - extraerNumeroOa(b.codigo);

export async function obtenerLeccionesAulaDesdeDb(
  db: LibSQLDatabase<typeof schema>,
  opts: { levelSubjectId?: string } = {},
): Promise<LeccionUniversalPublica[]> {
  const query = db.select().from(universalLessons);
  const rows = opts.levelSubjectId
    ? await query.where(eq(universalLessons.levelSubjectId, opts.levelSubjectId)).orderBy(asc(universalLessons.sortOrder))
    : await query.orderBy(asc(universalLessons.sortOrder));
  const items = rows.map((r) => ({
    sortOrder: r.sortOrder ?? 0,
    leccion: normalizarPuertasPublicas(JSON.parse(r.payloadJson) as LeccionUniversalPublica),
  }));
  items.sort((a, b) => compararLecciones({ ...a.leccion, sortOrder: a.sortOrder }, { ...b.leccion, sortOrder: b.sortOrder }));
  return items.map((x) => x.leccion);
}

export async function obtenerMetaLeccionAulaDesdeDb(
  db: LibSQLDatabase<typeof schema>,
  oaId: string,
): Promise<{
  leccion: LeccionUniversalPublica;
  levelSubjectId: string;
  knowledgeItemId: string | null;
} | null> {
  const norm = oaId.trim().toLowerCase();
  const [row] = await db.select().from(universalLessons).where(eq(universalLessons.oaId, norm));
  if (!row) return null;
  return {
    leccion: normalizarPuertasPublicas(JSON.parse(row.payloadJson) as LeccionUniversalPublica),
    levelSubjectId: row.levelSubjectId,
    knowledgeItemId: row.knowledgeItemId ?? null,
  };
}

export async function obtenerLeccionAulaDesdeDb(
  db: LibSQLDatabase<typeof schema>,
  oaId: string,
): Promise<LeccionUniversalPublica | null> {
  const meta = await obtenerMetaLeccionAulaDesdeDb(db, oaId);
  return meta ? meta.leccion : null;
}

export interface DominioResumenUsuario {
  dominioId: string;
  nombre: string;
  levelSubjectId: string;
  levelId: string | null;
  nivel: string | null;
  asignatura: string | null;
}

export async function listarAsignaturasAulaParaUsuario(
  db: LibSQLDatabase<typeof schema>,
  client: Pick<Client, "execute">,
  userId: string,
): Promise<AsignaturaAulaResumen[]> {
  const [perfil] = await db
    .select({ role: userProfiles.role })
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);
  const esAdmin = perfil?.role === "admin";

  const enrolledIds = new Set<string>();
  if (!esAdmin) {
    const enr = await db
      .select({ levelSubjectId: enrollments.levelSubjectId })
      .from(enrollments)
      .where(and(eq(enrollments.userId, userId), eq(enrollments.isActive, true)));
    for (const row of enr) enrolledIds.add(row.levelSubjectId);
  }

  const lessonRows = await db
    .select({ levelSubjectId: universalLessons.levelSubjectId })
    .from(universalLessons);
  const conteoPorLs = new Map<string, number>();
  for (const r of lessonRows) {
    conteoPorLs.set(r.levelSubjectId, (conteoPorLs.get(r.levelSubjectId) ?? 0) + 1);
  }
  if (conteoPorLs.size === 0) return [];

  const lsRows = await db
    .select({
      levelSubjectId: levelSubjects.id,
      levelId: levelSubjects.levelId,
      nivel: levels.name,
      asignatura: subjects.name,
      slug: subjects.slug,
      sortOrder: levels.sortOrder,
    })
    .from(levelSubjects)
    .innerJoin(levels, eq(levelSubjects.levelId, levels.id))
    .innerJoin(subjects, eq(levelSubjects.subjectId, subjects.id));

  const domPorLs = new Map<string, string>();
  try {
    const domRes = await client.execute(
      `SELECT d.id, d.level_subject_id
       FROM knowledge_domains d
       WHERE EXISTS (
         SELECT 1 FROM knowledge_domain_versions v
         WHERE v.domain_id = d.id AND v.status = 'publicada'
       )`,
    );
    for (const r of domRes.rows) {
      if (r.level_subject_id && !domPorLs.has(String(r.level_subject_id))) {
        domPorLs.set(String(r.level_subject_id), String(r.id));
      }
    }
  } catch {
    // Tolerar entornos de prueba sin tabla knowledge_domains
  }

  const out: AsignaturaAulaResumen[] = [];
  for (const row of lsRows.sort((a, b) => a.sortOrder - b.sortOrder || a.asignatura.localeCompare(b.asignatura))) {
    const total = conteoPorLs.get(row.levelSubjectId) ?? 0;
    if (total === 0) continue;
    if (!esAdmin && !enrolledIds.has(row.levelSubjectId)) {
      if (!(process.env.VERCEL_ENV === "preview" && userId === "ficticio-estudiante" && enrolledIds.size > 0)) {
        continue;
      }
    }
    const esPilotoMat5 = row.levelSubjectId === "5b-matematica" || row.levelSubjectId === "ls-mat-5b"
      || (row.levelId === "5b" && row.slug === "matematica");
    out.push({
      levelSubjectId: row.levelSubjectId,
      levelId: row.levelId,
      nivel: row.nivel,
      asignatura: row.asignatura,
      slug: row.slug,
      dominioId: domPorLs.get(row.levelSubjectId) ?? (esPilotoMat5 ? DOMINIO_PILOTO_PRACTICA_ID : null),
      totalLecciones: total,
      evaluacionHref: esPilotoMat5 ? "/vortice/evaluacion/me-e2" : null,
    });
  }
  return out;
}

export async function listarDominiosConocimientoParaUsuario(
  db: LibSQLDatabase<typeof schema>,
  client: Pick<Client, "execute">,
  userId: string,
): Promise<DominioResumenUsuario[]> {
  const [perfil] = await db
    .select({ role: userProfiles.role })
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);
  const esAdmin = perfil?.role === "admin";

  const enrolledIds = new Set<string>();
  if (!esAdmin) {
    const enr = await db
      .select({ levelSubjectId: enrollments.levelSubjectId })
      .from(enrollments)
      .where(and(eq(enrollments.userId, userId), eq(enrollments.isActive, true)));
    for (const row of enr) enrolledIds.add(row.levelSubjectId);
  }

  try {
    const res = await client.execute(
      `SELECT d.id, d.name, d.level_subject_id, ls.level_id, l.name AS level_name, s.name AS subject_name
       FROM knowledge_domains d
       LEFT JOIN level_subjects ls ON ls.id = d.level_subject_id
       LEFT JOIN levels l ON l.id = ls.level_id
       LEFT JOIN subjects s ON s.id = ls.subject_id
       WHERE EXISTS (
         SELECT 1 FROM knowledge_domain_versions v
         WHERE v.domain_id = d.id AND v.status = 'publicada'
       )
       ORDER BY COALESCE(l.sort_order, 999), d.name`,
    );
    const out: DominioResumenUsuario[] = [];
    for (const r of res.rows) {
      const lsId = r.level_subject_id ? String(r.level_subject_id) : "";
      if (!esAdmin && lsId && !enrolledIds.has(lsId)) {
        if (!(process.env.VERCEL_ENV === "preview" && userId === "ficticio-estudiante" && enrolledIds.size > 0)) {
          continue;
        }
      }
      out.push({
        dominioId: String(r.id),
        nombre: String(r.name),
        levelSubjectId: lsId,
        levelId: r.level_id ? String(r.level_id) : null,
        nivel: r.level_name ? String(r.level_name) : null,
        asignatura: r.subject_name ? String(r.subject_name) : null,
      });
    }
    return out;
  } catch {
    return [];
  }
}
