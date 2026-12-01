// Resumen semanal accionable para el apoderado (Weekly Guardian Digest · Punto 4).
// Construye un resumen claro y sin porcentajes punitivos con 1 acción concreta para acompañar
// en casa, reutilizando el vínculo activo de Portal Familia y las preferencias de notificaciones.
import type { Client } from "@libsql/client";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "@shared/schema";
import { loadFamiliaResumen } from "./familia";
import { guardarPreferencias, leerPreferencias } from "./notificaciones";

type Db = LibSQLDatabase<typeof schema>;

export interface DigestSemanalApoderadoDTO {
  studentUserId: string;
  studentName: string;
  curso: string;
  mes: string;
  diasEstudioMes: number;
  estadoRitmo: string;
  bloquesCompletados: number;
  bloquesPlanificados: number;
  proximaEvaluacion: { titulo: string; asignatura: string; dias: number } | null;
  accionSugerida: {
    tipo: "felicitar" | "acompanar" | "recordar";
    titulo: string;
    detalle: string;
  };
  mensajeCompartible: string;
  correoSemanalActivo: boolean;
}

export async function cargarDigestSemanalApoderado(
  db: Db,
  _client: Pick<Client, "execute">,
  guardianUserId: string,
  studentUserId: string,
  now: Date,
): Promise<DigestSemanalApoderadoDTO | null> {
  const resumen = await loadFamiliaResumen(db, guardianUserId, studentUserId, now);
  if (!resumen) return null;

  const prefs = await leerPreferencias(db, studentUserId);
  const b = resumen.brujula;
  const studentName = resumen.student.name ?? "tu estudiante";
  const curso = resumen.overview.level?.name ?? "Curso escolar";

  let accionSugerida: DigestSemanalApoderadoDTO["accionSugerida"];
  if (b.estadoGeneral === "por_recuperar") {
    accionSugerida = {
      tipo: "acompanar",
      titulo: "Acordar un bloque corto hoy",
      detalle: `Conversa con ${studentName} para elegir juntos un horario tranquilo de 25 minutos y retomar el ritmo sin presión.`,
    };
  } else if (b.proximaEvaluacion && b.proximaEvaluacion.dias <= 4) {
    accionSugerida = {
      tipo: "recordar",
      titulo: `Acompañar la preparación de ${b.proximaEvaluacion.subjectName}`,
      detalle: `La evaluación «${b.proximaEvaluacion.titulo}» es ${b.proximaEvaluacion.dias === 0 ? "hoy" : `en ${b.proximaEvaluacion.dias} día(s)`}. Invítale a hacer un ensayo breve antes de rendirla.`,
    };
  } else {
    accionSugerida = {
      tipo: "felicitar",
      titulo: "Reconocer la constancia de esta semana",
      detalle: `${studentName} lleva ${b.bloquesCompletados} de ${b.bloquesPlanificados} bloques completados y ${resumen.studyDays} día(s) de estudio este mes. Un reconocimiento específico refuerza el hábito autónomo.`,
    };
  }

  const lineas = [
    `Resumen semanal Barkley · ${studentName} (${curso})`,
    `• Ritmo: ${b.etiquetaEstado} (${b.bloquesCompletados}/${b.bloquesPlanificados} bloques esta semana; ${resumen.studyDays} días de estudio en ${resumen.month}).`,
    b.proximaEvaluacion
      ? `• Próxima evaluación: ${b.proximaEvaluacion.titulo} (${b.proximaEvaluacion.subjectName}) ${b.proximaEvaluacion.dias === 0 ? "hoy" : `en ${b.proximaEvaluacion.dias} día(s)`}.`
      : null,
    `• Sugerencia para casa: ${accionSugerida.titulo}. ${accionSugerida.detalle}`,
  ].filter(Boolean);

  return {
    studentUserId,
    studentName,
    curso,
    mes: resumen.month,
    diasEstudioMes: resumen.studyDays,
    estadoRitmo: b.etiquetaEstado,
    bloquesCompletados: b.bloquesCompletados,
    bloquesPlanificados: b.bloquesPlanificados,
    proximaEvaluacion: b.proximaEvaluacion
      ? {
          titulo: b.proximaEvaluacion.titulo,
          asignatura: b.proximaEvaluacion.subjectName,
          dias: b.proximaEvaluacion.dias,
        }
      : null,
    accionSugerida,
    mensajeCompartible: lineas.join("\n"),
    correoSemanalActivo: Boolean(prefs.resumenSemanalApoderado),
  };
}

export async function actualizarOptInResumenSemanalApoderado(
  db: Db,
  _client: Pick<Client, "execute">,
  guardianUserId: string,
  studentUserId: string,
  activo: boolean,
  now: Date,
): Promise<{ ok: true; correoSemanalActivo: boolean } | { ok: false; status: 404 }> {
  const resumen = await loadFamiliaResumen(db, guardianUserId, studentUserId, now);
  if (!resumen) return { ok: false, status: 404 };
  const prefs = await guardarPreferencias(db, studentUserId, { resumenSemanalApoderado: activo });
  return { ok: true, correoSemanalActivo: Boolean(prefs.resumenSemanalApoderado) };
}
