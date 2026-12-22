// Persistencia real en Turso y evaluación en servidor de las Pruebas Finales de Módulo (≥ 70 %).
// Reemplaza localStorage para que el progreso y desbloqueo de módulos se mantenga
// entre dispositivos (computador, tablet, celular) y nunca pueda alterarse desde el navegador.
import { preguntasPruebaModulo } from "@shared/pruebaModulo";
import type { Client } from "@libsql/client";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import { z } from "zod";
import * as schema from "@shared/schema";
import { obtenerLeccionAulaDesdeDb, obtenerLeccionesAulaDesdeDb } from "./aulaUniversalDb";
import { obtenerLeccionPrivadaPorOa } from "./aulaUniversalCatalogo";
import { buscarClave5bServidor } from "./claves5bServidor";
import { buscarClave6bServidor } from "./claves6bServidor";
import { buscarClave4bServidor } from "./claves4bServidor";
import { buscarClave3bServidor } from "./claves3bServidor";
import { buscarClaveInglesServidor } from "./catalogoIngles1a4";
import { buscarClave7bServidor } from "./claves7bServidor";
import { buscarClave8bServidor } from "./claves8bServidor";
import { buscarClave1mServidor } from "./claves1mServidor";
import { buscarClave2mServidor } from "./claves2mServidor";
import { buscarClave3mServidor } from "./claves3mServidor";
import { buscarClave4mServidor } from "./claves4mServidor";
import { buscarClave2bServidor } from "./claves2bServidor";
import { buscarClave1bServidor } from "./claves1bServidor";

export const evaluarPruebaModuloSchema = z.object({
  levelSubjectId: z.string().min(1),
  moduleIndex: z.number().int().min(0).max(12),
  respuestas: z.record(z.string(), z.string()),
});

let tablaInicializada = false;

async function asegurarTablaModulos(client: Pick<Client, "execute">): Promise<void> {
  if (tablaInicializada) return;
  await client.execute(`
    CREATE TABLE IF NOT EXISTS module_exam_unlocks (
      user_id TEXT NOT NULL,
      level_subject_id TEXT NOT NULL,
      module_index INTEGER NOT NULL,
      best_pct INTEGER NOT NULL DEFAULT 0,
      passed INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, level_subject_id, module_index)
    )
  `);
  tablaInicializada = true;
}

export async function obtenerModulosAprobadosUsuario(
  client: Pick<Client, "execute">,
  userId: string,
): Promise<Record<string, number>> {
  await asegurarTablaModulos(client);
  const res = await client.execute({
    sql: `SELECT level_subject_id, module_index, best_pct
          FROM module_exam_unlocks
          WHERE user_id = ?`,
    args: [userId],
  });
  const mapa: Record<string, number> = {};
  for (const row of res.rows) {
    const ls = String(row.level_subject_id);
    const idx = Number(row.module_index);
    const pct = Number(row.best_pct);
    mapa[`${ls}::m${idx + 1}`] = pct;
  }
  return mapa;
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

  const clave5b = buscarClave5bServidor(preguntaId) ?? buscarClave6bServidor(preguntaId) ?? buscarClave4bServidor(preguntaId) ?? buscarClave3bServidor(preguntaId) ?? buscarClave7bServidor(preguntaId) ?? buscarClave8bServidor(preguntaId) ?? buscarClave1mServidor(preguntaId) ?? buscarClave2mServidor(preguntaId) ?? buscarClave3mServidor(preguntaId) ?? buscarClave4mServidor(preguntaId) ?? buscarClave2bServidor(preguntaId) ?? buscarClave1bServidor(preguntaId) ?? buscarClaveInglesServidor(preguntaId);
  if (clave5b) return clave5b.correcta;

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

export async function evaluarYGuardarPruebaModulo(
  db: LibSQLDatabase<typeof schema>,
  client: Pick<Client, "execute">,
  params: {
    userId: string;
    levelSubjectId: string;
    moduleIndex: number;
    respuestas: Record<string, string>;
  },
): Promise<{
  ok: true;
  pct: number;
  aprobado: boolean;
  aciertos: number;
  total: number;
  detalle: Record<string, boolean>;
  modulosAprobados: Record<string, number>;
} | { ok: false; status: 400 | 404; reason: string }> {
  await asegurarTablaModulos(client);

  const lecciones = await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId: params.levelSubjectId });
  if (lecciones.length === 0) {
    return { ok: false, status: 404, reason: "Asignatura sin lecciones configuradas." };
  }

  // Agrupación idéntica al Aula: por nombre de módulo en orden de aparición.
  const grupos = new Map<string, typeof lecciones>();
  for (const l of lecciones) {
    const clave = l.modulo || "Módulo 1";
    const arr = grupos.get(clave) ?? [];
    arr.push(l);
    grupos.set(clave, arr);
  }
  const listaGrupos = Array.from(grupos.entries());
  const grupo = listaGrupos[params.moduleIndex];
  if (!grupo) {
    return { ok: false, status: 404, reason: "Módulo no encontrado." };
  }

  const preguntas = preguntasPruebaModulo(grupo[1]);
  if (preguntas.length === 0) {
    return { ok: false, status: 400, reason: "Este módulo no tiene preguntas de evaluación todavía." };
  }

  let aciertos = 0;
  let total = 0;
  const detalle: Record<string, boolean> = {};
  for (const ej of preguntas) {
    const { oaId } = ej;
    const elegida = params.respuestas[ej.id];
    const correcta = await resolverRespuestaCorrecta(client, oaId, ej.id);
    if (!correcta) continue; // sin clave no se puede corregir: no cuenta contra el alumno
    total++;
    const ok = elegida === correcta;
    detalle[ej.id] = ok;
    if (ok) aciertos++;
  }

  if (total === 0) return { ok: false, status: 400, reason: "Este módulo no tiene preguntas de evaluación todavía." };
  const pct = Math.floor((aciertos / total) * 100);
  const aprobado = pct >= 70;
  const ahoraIso = new Date().toISOString();

  await client.execute({
    sql: `INSERT INTO module_exam_unlocks (user_id, level_subject_id, module_index, best_pct, passed, updated_at)
          VALUES (?, ?, ?, ?, ?, ?)
          ON CONFLICT(user_id, level_subject_id, module_index) DO UPDATE SET
            best_pct = CASE WHEN excluded.best_pct > module_exam_unlocks.best_pct THEN excluded.best_pct ELSE module_exam_unlocks.best_pct END,
            passed = CASE WHEN module_exam_unlocks.passed = 1 OR excluded.passed = 1 THEN 1 ELSE 0 END,
            updated_at = excluded.updated_at`,
    args: [params.userId, params.levelSubjectId, params.moduleIndex, pct, aprobado ? 1 : 0, ahoraIso],
  });

  const modulosAprobados = await obtenerModulosAprobadosUsuario(client, params.userId);
  return {
    ok: true,
    pct,
    aprobado,
    aciertos,
    total,
    detalle,
    modulosAprobados,
  };
}
