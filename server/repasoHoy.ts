// «Repaso de hoy»: hasta cinco preguntas al día que parten por lo que falló y mezclan temas y asignaturas anteriores.
// No tiene tabla propia: cada respuesta es práctica del mapa y su clientSubmissionId dice que se hizo en el repaso.
import type { Client } from "@libsql/client";
import { decodificarPreguntaDesdeBd, type RespuestaInteractiva } from "../shared/ejerciciosInteractivos";
import { oaIdDesdeCodigo } from "../shared/mapaConocimiento";
import { REPASO_HOY, type PreguntaRepaso, type RepasoHoy } from "../shared/aprendizaje";
import { dayKey } from "../shared/repaso";
import { notasDeError } from "./apoyosContenido";
import { responderRepasoError } from "./erroresRepaso";
import { relojMotor } from "./reloj";
import { cargarAgendaRetencion } from "./retencionMapa";

export interface DominioRepaso { dominioId: string; asignatura: string | null; nombre: string }

interface Tema {
  itemId: string;
  dominioId: string;
  tema: string;
  ultimoDia: string;
  ultimaSeq: number;
  /** Aciertos seguidos después del último fallo; null si nunca falló. */
  trasFallo: number | null;
  falladas: Set<string>;
}

const prefijoDia = (dia: string) => `repaso-hoy-${dia}-`;

/** Alterna asignaturas conservando el orden dentro de cada una. */
function intercalar(temas: Tema[]): Tema[] {
  const grupos = new Map<string, Tema[]>();
  for (const t of temas) grupos.set(t.dominioId, [...(grupos.get(t.dominioId) ?? []), t]);
  const listas = [...grupos.values()];
  return Array.from({ length: Math.max(0, ...listas.map((l) => l.length)) }, (_, i) => listas.flatMap((l) => l[i] ?? [])).flat();
}

const diaDeHoy = async (c: Client, ahora?: number) => dayKey(new Date((ahora ?? (await relojMotor(c).ahora())) * 1000));

export async function cargarRepasoHoy(c: Client, userId: string, dominios: DominioRepaso[], ahora?: number): Promise<RepasoHoy> {
  const hoy = await diaDeHoy(c, ahora);
  const vacio = { total: REPASO_HOY, hechas: 0, conHistorial: false, preguntas: [] };
  if (!dominios.length) return vacio;
  const porDominio = new Map(dominios.map((d) => [d.dominioId, d]));

  const { rows } = await c.execute({
    sql: `SELECT pa.item_id, pa.question_version_id, pa.is_correct, pa.sequence_no, pa.study_day, pa.client_submission_id,
                 ki.domain_id, COALESCE(v.name, ki.code) AS tema
          FROM practice_answers pa
          JOIN knowledge_items ki ON ki.id = pa.item_id
          LEFT JOIN knowledge_item_versions v ON v.item_id = ki.id AND v.domain_version_id = pa.domain_version_id
          WHERE pa.student_id = ? AND ki.domain_id IN (${dominios.map(() => "?").join(", ")})
          ORDER BY pa.sequence_no`,
    args: [userId, ...porDominio.keys()],
  });

  const temas = new Map<string, Tema>();
  const usos = new Map<string, number>();
  const hechas = new Set<string>();
  for (const r of rows) {
    const itemId = String(r.item_id), qv = String(r.question_version_id), envio = String(r.client_submission_id);
    if (envio.startsWith(prefijoDia(hoy))) hechas.add(envio);
    usos.set(qv, (usos.get(qv) ?? 0) + 1);
    const t: Tema = temas.get(itemId) ?? { itemId, dominioId: String(r.domain_id), tema: "", ultimoDia: "", ultimaSeq: 0, trasFallo: null, falladas: new Set() };
    t.tema = String(r.tema);
    t.ultimoDia = String(r.study_day);
    t.ultimaSeq = Number(r.sequence_no);
    if (Number(r.is_correct) !== 1) {
      t.trasFallo = 0;
      t.falladas.add(qv);
    } else if (t.trasFallo !== null) t.trasFallo++;
    temas.set(itemId, t);
  }

  const cupo = REPASO_HOY - hechas.size;
  // Lo estudiado hoy espera a mañana: repasar enseguida no ayuda a recordar.
  const anteriores = [...temas.values()].filter((t) => t.ultimoDia < hoy);
  const base = { total: REPASO_HOY, hechas: Math.min(hechas.size, REPASO_HOY), conHistorial: anteriores.length > 0 || hechas.size > 0 };
  if (cupo <= 0 || !anteriores.length) return { ...base, preguntas: [] };

  const { rows: banco } = await c.execute({
    sql: `SELECT id, item_id, stem, options_json, correct_option_id FROM question_versions
          WHERE item_id IN (${anteriores.map(() => "?").join(", ")}) AND bank = 'practica' AND status = 'aprobada'
            AND NOT EXISTS (SELECT 1 FROM question_voids x WHERE x.question_version_id = question_versions.id)
          ORDER BY id`,
    args: anteriores.map((t) => t.itemId),
  });
  const conPregunta = new Set(banco.map((q) => String(q.item_id)));
  const disponibles = anteriores.filter((t) => conPregunta.has(t.itemId));

  const agendas = await Promise.all([...new Set(disponibles.map((t) => t.dominioId))]
    .map((dominioId) => cargarAgendaRetencion(c, { estudianteId: userId, dominioId, ahora })));
  const vencidos = new Set(agendas.flatMap((a) => a.vencidosIds));

  const esError = (t: Tema) => t.trasFallo !== null && t.trasFallo < 2;
  const errores = intercalar(disponibles.filter(esError).sort((a, b) => b.ultimaSeq - a.ultimaSeq));
  const retencion = intercalar(disponibles.filter((t) => !esError(t) && vencidos.has(t.itemId)));
  const otros = intercalar(disponibles.filter((t) => !esError(t) && !vencidos.has(t.itemId)).sort((a, b) => a.ultimaSeq - b.ultimaSeq));
  // Tres errores como máximo mientras haya otros temas que mezclar.
  const elegidos = [...errores.slice(0, 3), ...retencion, ...otros, ...errores.slice(3)].slice(0, cupo);

  const preguntas = elegidos.map((t): PreguntaRepaso => {
    const peso = (qv: string) => (usos.get(qv) ?? 0) + (t.falladas.has(qv) ? 0.5 : 0);
    const q = banco.filter((x) => String(x.item_id) === t.itemId).sort((a, b) => peso(String(a.id)) - peso(String(b.id)))[0];
    const d = porDominio.get(t.dominioId)!;
    return {
      motivo: esError(t) ? "error" : vencidos.has(t.itemId) ? "retencion" : "anterior",
      asignatura: d.asignatura ?? d.nombre,
      tema: t.tema,
      pregunta: decodificarPreguntaDesdeBd({
        id: String(q.id), stem: String(q.stem), optionsJson: String(q.options_json), correctOptionId: String(q.correct_option_id),
      }).publico,
    };
  });
  return { ...base, preguntas };
}

/** Dominio y contenido de una pregunta: los decide el servidor, nunca el navegador. */
export async function ubicarPregunta(c: Client, preguntaId: string): Promise<{ dominioId: string; itemId: string; oaId: string } | null> {
  const r = (await c.execute({
    sql: "SELECT k.id, k.domain_id, k.code FROM question_versions q JOIN knowledge_items k ON k.id = q.item_id WHERE q.id = ? AND q.bank = 'practica' AND q.status = 'aprobada'",
    args: [preguntaId],
  })).rows[0];
  return r ? { dominioId: String(r.domain_id), itemId: String(r.id), oaId: oaIdDesdeCodigo(String(r.code)) } : null;
}

export async function responderRepasoHoy(
  c: Client,
  p: { userId: string; preguntaId: string; respuesta: RespuestaInteractiva; lugar: { dominioId: string; itemId: string; oaId: string }; ahora?: number },
) {
  const hoy = await diaDeHoy(c, p.ahora);
  const agenda = await cargarAgendaRetencion(c, { estudianteId: p.userId, dominioId: p.lugar.dominioId, ahora: p.ahora });
  const r = await responderRepasoError(c, {
    userId: p.userId, dominioId: p.lugar.dominioId, oaId: p.lugar.oaId, preguntaId: p.preguntaId, respuesta: p.respuesta,
    clientSubmissionId: `${prefijoDia(hoy)}${p.preguntaId}`,
    retencion: agenda.vencidosIds.includes(p.lugar.itemId),
  });
  if (!r.ok) return r;
  const nota = r.correcta ? null : (await notasDeError(c, { [p.preguntaId]: p.respuesta }))[p.preguntaId] ?? null;
  return { ...r, nota };
}
