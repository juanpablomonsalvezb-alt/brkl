// Persistencia real en Turso y evaluación en servidor de las Pruebas Finales de Módulo (70 %, o 50 % con perfil neurodivergente).
// Reemplaza localStorage para que el progreso y desbloqueo de módulos se mantenga
// entre dispositivos (computador, tablet, celular) y nunca pueda alterarse desde el navegador.
import { randomUUID } from "node:crypto";
import { and, eq } from "drizzle-orm";
import {
  agruparPorModulo, preguntasPruebaModulo, UMBRAL_PRUEBA_MODULO,
  type EstadoModulo, type EstadoModulos, type PreguntaPruebaModulo, type ResultadoPruebaModulo,
} from "@shared/pruebaModulo";
import { enrollments, universalLessons, userProfiles } from "@shared/schema";
import type { Client } from "@libsql/client";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import { z } from "zod";
import * as schema from "@shared/schema";
import { compararLecciones, obtenerLeccionesAulaDesdeDb } from "./aulaUniversalDb";
import { obtenerLeccionPrivadaPorOa } from "./aulaUniversalCatalogo";
import { buscarClaveServidor } from "./clavesServidor";
import { ventanaIntentoDiario } from "./intentoDiarioEvaluacion";

export const evaluarPruebaModuloSchema = z.object({
  levelSubjectId: z.string().min(1),
  moduleIndex: z.number().int().min(0).max(12),
  respuestas: z.record(z.string().max(200), z.string().max(200)),
});

export const pedirPruebaModuloSchema = z.object({
  levelSubjectId: z.string().min(1).max(200),
  moduleIndex: z.coerce.number().int().min(0).max(12),
});

type Lector = Pick<Client, "execute">;
type Db = LibSQLDatabase<typeof schema>;

// Un registro por intento, solo inserción. Guarda las lecciones evaluadas y no la posición del módulo:
// así la aprobación sigue a su contenido aunque se inserten, reordenen o renombren módulos.
const TABLA_INTENTOS = `
  CREATE TABLE IF NOT EXISTS module_exam_attempts (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    level_subject_id TEXT NOT NULL,
    anchor_oa_id TEXT NOT NULL,
    day TEXT NOT NULL,
    oa_ids_json TEXT NOT NULL,
    pct INTEGER NOT NULL,
    threshold INTEGER NOT NULL,
    passed INTEGER NOT NULL,
    answers_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE (user_id, anchor_oa_id, day)
  )`;

const preparados = new WeakMap<object, Promise<void>>();

/** Crea la tabla y trae una vez las aprobaciones guardadas por posición (`module_exam_unlocks`, que queda intacta). */
async function asegurarIntentos(client: Lector): Promise<void> {
  let lista = preparados.get(client);
  if (!lista) {
    lista = prepararIntentos(client);
    preparados.set(client, lista);
    lista.catch(() => preparados.delete(client));
  }
  return lista;
}

async function prepararIntentos(client: Lector): Promise<void> {
  await client.execute(TABLA_INTENTOS);
  const anterior = await client.execute("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'module_exam_unlocks'");
  if (anterior.rows.length === 0) return;
  const { rows } = await client.execute("SELECT user_id, level_subject_id, module_index, best_pct, passed, updated_at FROM module_exam_unlocks");
  if (rows.length === 0) return;
  const estructura = await estructuraModulos(client, [...new Set(rows.map((r) => String(r.level_subject_id)))]);
  for (const r of rows) {
    const ls = String(r.level_subject_id);
    const oaIds = estructura.get(ls)?.[Number(r.module_index)];
    if (!oaIds) continue;
    await client.execute({
      sql: `INSERT OR IGNORE INTO module_exam_attempts
              (id, user_id, level_subject_id, anchor_oa_id, day, oa_ids_json, pct, threshold, passed, answers_json, created_at)
            VALUES (?, ?, ?, ?, 'anterior', ?, ?, 70, ?, '{}', ?)`,
      args: [`anterior:${r.user_id}:${ls}:${r.module_index}`, r.user_id, ls, oaIds[0], JSON.stringify(oaIds), r.best_pct, r.passed, r.updated_at],
    });
  }
}

/** Lecciones de cada módulo, en el mismo orden y con la misma agrupación que muestra el Aula. */
async function estructuraModulos(client: Lector, asignaturas: readonly string[]): Promise<Map<string, string[][]>> {
  if (asignaturas.length === 0) return new Map();
  const { rows } = await client.execute({
    sql: `SELECT oa_id, level_subject_id, sort_order,
                 json_extract(payload_json, '$.modulo') AS modulo, json_extract(payload_json, '$.codigo') AS codigo
          FROM universal_lessons WHERE level_subject_id IN (${asignaturas.map(() => "?").join(", ")})
          ORDER BY sort_order`,
    args: [...asignaturas],
  });
  const porAsignatura = new Map<string, { oaId: string; modulo: string; codigo: string; sortOrder: number }[]>();
  for (const r of rows) {
    const ls = String(r.level_subject_id);
    const lista = porAsignatura.get(ls) ?? [];
    lista.push({ oaId: String(r.oa_id), modulo: String(r.modulo ?? ""), codigo: String(r.codigo ?? ""), sortOrder: Number(r.sort_order ?? 0) });
    porAsignatura.set(ls, lista);
  }
  return new Map([...porAsignatura].map(([ls, lecciones]) =>
    [ls, agruparPorModulo(lecciones.sort(compararLecciones)).map(([, items]) => items.map((l) => l.oaId))]));
}

interface Intento { oaIds: string[]; pct: number; aprobado: boolean; dia: string }

/** Cada intento pertenece al módulo actual que reúne más lecciones de las que evaluó. */
export function calcularEstadoModulos(modulos: readonly (readonly string[])[], intentos: readonly Intento[], hoy: string): EstadoModulo[] {
  const propios = modulos.map(() => [] as Intento[]);
  for (const intento of intentos) {
    const comunes = modulos.map((oas) => oas.filter((oa) => intento.oaIds.includes(oa)).length);
    const mayor = Math.max(0, ...comunes);
    if (mayor > 0) propios[comunes.indexOf(mayor)].push(intento);
  }
  const aprobado = propios.map((lista) => lista.some((i) => i.aprobado));
  return propios.map((lista, i) => ({
    abierto: i === 0 || aprobado[i] || aprobado[i - 1],
    aprobado: aprobado[i],
    pct: Math.max(0, ...lista.map((x) => x.pct)),
    rendidaHoy: lista.some((x) => x.dia === hoy),
  }));
}

const claveDia = (ahora: Date) => ventanaIntentoDiario(ahora).inicio.toISOString();

async function estadoPorAsignatura(client: Lector, userId: string, asignaturas: readonly string[], ahora: Date) {
  await asegurarIntentos(client);
  const [estructura, { rows }] = await Promise.all([
    estructuraModulos(client, asignaturas),
    client.execute({ sql: "SELECT level_subject_id, oa_ids_json, pct, passed, day FROM module_exam_attempts WHERE user_id = ?", args: [userId] }),
  ]);
  const hoy = claveDia(ahora);
  return new Map([...estructura].map(([ls, modulos]) => [ls, {
    modulos,
    estado: calcularEstadoModulos(modulos, rows.filter((r) => String(r.level_subject_id) === ls).map((r) => ({
      oaIds: JSON.parse(String(r.oa_ids_json)), pct: Number(r.pct), aprobado: Number(r.passed) === 1, dia: String(r.day),
    })), hoy),
  }]));
}

async function perfilDe(db: Db, userId: string): Promise<{ esAdmin: boolean; umbral: number }> {
  const [p] = await db.select({ role: userProfiles.role, evaluacion: userProfiles.evaluationProfile })
    .from(userProfiles).where(eq(userProfiles.userId, userId)).limit(1);
  return { esAdmin: p?.role === "admin", umbral: UMBRAL_PRUEBA_MODULO[p?.evaluacion === "neurodivergente" ? "neurodivergente" : "regular"] };
}

/** Estado de los módulos de todas las asignaturas del estudiante, con clave `<asignatura>::m<número>`. */
export async function obtenerEstadoModulos(db: Db, client: Lector, userId: string, ahora: Date): Promise<EstadoModulos> {
  const { esAdmin, umbral } = await perfilDe(db, userId);
  const filas = esAdmin
    ? await db.selectDistinct({ ls: universalLessons.levelSubjectId }).from(universalLessons)
    : await db.select({ ls: enrollments.levelSubjectId }).from(enrollments)
      .where(and(eq(enrollments.userId, userId), eq(enrollments.isActive, true)));
  const porAsignatura = await estadoPorAsignatura(client, userId, filas.map((f) => f.ls), ahora);
  const modulos: EstadoModulos["modulos"] = {};
  for (const [ls, { estado }] of porAsignatura) estado.forEach((m, i) => { modulos[`${ls}::m${i + 1}`] = m; });
  return { umbral, modulos };
}

/** Lecciones de módulos aún cerrados para este estudiante. Administración no tiene módulos cerrados. */
export async function leccionesCerradas(db: Db, client: Lector, userId: string, levelSubjectId: string): Promise<Set<string>> {
  if ((await perfilDe(db, userId)).esAdmin) return new Set();
  const a = (await estadoPorAsignatura(client, userId, [levelSubjectId], new Date())).get(levelSubjectId);
  return new Set((a?.modulos ?? []).filter((_, i) => !a!.estado[i].abierto).flat());
}

export async function resolverRespuestaCorrecta(
  client: Pick<Client, "execute">,
  oaId: string,
  preguntaId: string,
): Promise<string | null> {
  const privada = obtenerLeccionPrivadaPorOa(oaId);
  if (privada) {
    const ej = privada.ejerciciosComprobacion.find((e) => e.id === preguntaId)
      ?? privada.ejerciciosPractica.find((e) => e.id === preguntaId)
      ?? (privada.preguntaDiagnostico.id === preguntaId ? privada.preguntaDiagnostico : undefined);
    if (ej?.respuestaCorrecta) return ej.respuestaCorrecta;
  }

  const clave = buscarClaveServidor(preguntaId);
  if (clave) return clave.correcta;

  const qRes = await client.execute({
    sql: `SELECT correct_option_id
          FROM question_versions
          WHERE status = 'aprobada' AND id IN (?, ?)
          ORDER BY version DESC LIMIT 1`,
    args: [preguntaId, `qv-prac-${preguntaId}`],
  });
  const row = qRes.rows[0];
  return row?.correct_option_id ? String(row.correct_option_id) : null;
}

const MIN_RESERVADAS = 2;
const MAX_RESERVADAS = 3;

/**
 * Preguntas de la prueba, sin clave. Usa las reservadas (`bank = 'evaluacion'`), que ninguna otra pantalla muestra;
 * el contenido que aún no las tiene conserva las de su lección. Los contenidos de la evaluación de cierre (E2) quedan fuera: su banco sirve para el intento extra.
 */
async function armarPruebaModulo(client: Lector, grupo: Parameters<typeof preguntasPruebaModulo>[0]): Promise<PreguntaPruebaModulo[]> {
  const { rows } = await client.execute({
    sql: `SELECT ul.oa_id, q.id, q.stem, q.options_json
          FROM universal_lessons ul JOIN question_versions q ON q.item_id = ul.knowledge_item_id
          WHERE ul.oa_id IN (${grupo.map(() => "?").join(", ")}) AND q.bank = 'evaluacion' AND q.status = 'aprobada'
            AND json_type(q.options_json) = 'array'
            AND NOT EXISTS (SELECT 1 FROM question_voids v WHERE v.question_version_id = q.id)
            AND NOT EXISTS (SELECT 1 FROM evaluation_version_questions e WHERE e.item_id = q.item_id)
          ORDER BY q.id`,
    args: grupo.map((l) => l.oaId),
  });
  return grupo.flatMap((l) => {
    const reservadas = rows.filter((r) => String(r.oa_id) === l.oaId).slice(0, MAX_RESERVADAS);
    if (reservadas.length < MIN_RESERVADAS) return preguntasPruebaModulo([l]);
    return reservadas.map((r) => ({
      id: String(r.id), enunciado: String(r.stem), oaId: l.oaId, tema: l.titulo,
      alternativas: (JSON.parse(String(r.options_json)) as { id: string; texto: string }[]).map((a) => ({ id: a.id, texto: a.texto })),
    }));
  });
}

/** Preguntas que verá el estudiante: solo si el módulo está abierto. */
export async function obtenerPruebaModulo(
  db: Db, client: Lector, params: { userId: string; levelSubjectId: string; moduleIndex: number },
): Promise<{ ok: true; preguntas: PreguntaPruebaModulo[] } | { ok: false; status: 403 | 404; reason: string }> {
  const { userId, levelSubjectId, moduleIndex } = params;
  const grupo = agruparPorModulo(await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId }))[moduleIndex]?.[1];
  if (!grupo) return { ok: false, status: 404, reason: "Módulo no encontrado." };
  const cerradas = await leccionesCerradas(db, client, userId, levelSubjectId);
  if (grupo.some((l) => cerradas.has(l.oaId))) return { ok: false, status: 403, reason: `Primero aprueba la prueba final del Módulo ${moduleIndex}.` };
  return { ok: true, preguntas: await armarPruebaModulo(client, grupo) };
}

export async function evaluarYGuardarPruebaModulo(
  db: Db,
  client: Lector,
  params: {
    userId: string;
    levelSubjectId: string;
    moduleIndex: number;
    respuestas: Record<string, string>;
    ahora: Date;
  },
): Promise<({ ok: true } & ResultadoPruebaModulo) | { ok: false; status: 400 | 403 | 404 | 429; reason: string }> {
  const { userId, levelSubjectId, moduleIndex, respuestas, ahora } = params;
  const lecciones = await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId });
  if (lecciones.length === 0) {
    return { ok: false, status: 404, reason: "Asignatura sin lecciones configuradas." };
  }
  const grupo = agruparPorModulo(lecciones)[moduleIndex]?.[1];
  if (!grupo) {
    return { ok: false, status: 404, reason: "Módulo no encontrado." };
  }

  const [{ esAdmin, umbral }, porAsignatura] = await Promise.all([
    perfilDe(db, userId),
    estadoPorAsignatura(client, userId, [levelSubjectId], ahora),
  ]);
  const estado = porAsignatura.get(levelSubjectId)?.estado[moduleIndex];
  if (!esAdmin && !estado?.abierto) {
    return { ok: false, status: 403, reason: `Primero aprueba la prueba final del Módulo ${moduleIndex}.` };
  }
  const yaRendida = { ok: false, status: 429, reason: "Ya rendiste esta prueba hoy. Puedes volver a rendirla mañana, según la hora de Chile continental." } as const;
  if (!esAdmin && estado?.rendidaHoy) return yaRendida;

  const claves = await Promise.all((await armarPruebaModulo(client, grupo)).map(async (ej) =>
    ({ ej, correcta: await resolverRespuestaCorrecta(client, ej.oaId, ej.id) })));
  // Sin clave no se puede corregir: esa pregunta no cuenta contra el estudiante.
  const corregibles = claves.filter((c) => c.correcta !== null);
  if (corregibles.length === 0) return { ok: false, status: 400, reason: "Este módulo no tiene preguntas de evaluación todavía." };
  // Un envío incompleto no gasta el intento del día.
  if (corregibles.some(({ ej }) => !Object.hasOwn(respuestas, ej.id))) {
    return { ok: false, status: 400, reason: "Faltan respuestas. Recarga la página y responde todas las preguntas." };
  }

  const falladas = corregibles.filter(({ ej, correcta }) => respuestas[ej.id] !== correcta);
  const pct = Math.floor(((corregibles.length - falladas.length) / corregibles.length) * 100);
  const aprobado = pct >= umbral;
  const oaIds = grupo.map((l) => l.oaId);
  // Solo se guardan las respuestas de la prueba: el cuerpo puede traer cualquier otra cosa.
  const propias = Object.fromEntries(corregibles.map(({ ej }) => [ej.id, respuestas[ej.id].slice(0, 40)]));

  // La restricción única decide si dos envíos llegan a la vez: solo uno cuenta y solo ese entrega resultado.
  const guardado = await client.execute({
    sql: `INSERT INTO module_exam_attempts
            (id, user_id, level_subject_id, anchor_oa_id, day, oa_ids_json, pct, threshold, passed, answers_json, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT (user_id, anchor_oa_id, day) DO NOTHING`,
    args: [randomUUID(), userId, levelSubjectId, oaIds[0], esAdmin ? `admin:${randomUUID()}` : claveDia(ahora),
      JSON.stringify(oaIds), pct, umbral, aprobado ? 1 : 0, JSON.stringify(propias), ahora.toISOString()],
  });
  if (guardado.rowsAffected === 0) return yaRendida;

  // Se informan los temas y no cada pregunta: con el detalle se podría deducir la clave.
  return { ok: true, pct, umbral, aprobado, temasPorRepasar: [...new Set(falladas.map(({ ej }) => ej.tema))] };
}
