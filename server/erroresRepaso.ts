// Modo "Repasar mis errores" (Wrong Answer Mode · Punto 2).
// Identifica ítems con fallos recientes en `practice_answers` aún no superados con 2 aciertos
// posteriores, selecciona una variante fresca desde `question_versions` (sin claves al cliente)
// y corrige en servidor registrando la evidencia cuando aplica.
import type { Client } from "@libsql/client";
import {
  decodificarPreguntaDesdeBd,
  evaluarRespuestaInteractiva,
  type EjercicioInteractivoPublico,
  type RespuestaInteractiva,
} from "../shared/ejerciciosInteractivos";
import { registrarPracticaEnMotor } from "./mapaConocimiento";
import { registrarComprobacionRetencion } from "./retencionMapa";

export interface ErrorPendienteItem {
  itemId: string;
  dominioId: string;
  oaId: string;
  oaCodigo: string;
  oaTitulo: string;
  fallosRecientes: number;
  aciertosRecuperacion: number;
  metaRecuperacion: number;
  errorFrecuente: string | null;
  pregunta: EjercicioInteractivoPublico;
}

export interface ResumenErroresPendientes {
  totalPendientes: number;
  items: ErrorPendienteItem[];
}

export async function cargarErroresPendientes(
  client: Pick<Client, "execute">,
  userId: string,
  opts: { dominioId?: string; limite?: number } = {},
): Promise<ResumenErroresPendientes> {
  const limite = Math.max(1, Math.min(20, opts.limite ?? 8));

  let rows;
  try {
    const res = await client.execute({
      sql: `SELECT pa.item_id, pa.question_version_id, pa.is_correct, pa.sequence_no,
                   ki.domain_id, ki.code AS item_code,
                   COALESCE(kiv.name, ki.code) AS item_name
            FROM practice_answers pa
            INNER JOIN knowledge_items ki ON ki.id = pa.item_id
            LEFT JOIN knowledge_item_versions kiv
              ON kiv.item_id = ki.id
             AND kiv.domain_version_id = pa.domain_version_id
            WHERE pa.student_id = ?
              ${opts.dominioId ? "AND ki.domain_id = ?" : ""}
            ORDER BY pa.sequence_no ASC`,
      args: opts.dominioId ? [userId, opts.dominioId] : [userId],
    });
    rows = res.rows;
  } catch {
    return { totalPendientes: 0, items: [] };
  }

  if (rows.length === 0) return { totalPendientes: 0, items: [] };

  // Agrupar historial por item_id para detectar errores aún no superados con 2 aciertos posteriores.
  const estadoPorItem = new Map<string, {
    dominioId: string;
    code: string;
    name: string;
    fallosTotales: number;
    aciertosTrasUltimoFallo: number;
    ultimoFalloSeq: number;
    preguntasFalladas: Set<string>;
  }>();

  for (const r of rows) {
    const itemId = String(r.item_id);
    const ok = Number(r.is_correct) === 1;
    const seq = Number(r.sequence_no);
    const qvId = String(r.question_version_id);
    let est = estadoPorItem.get(itemId);
    if (!est) {
      est = {
        dominioId: String(r.domain_id),
        code: String(r.item_code),
        name: String(r.item_name),
        fallosTotales: 0,
        aciertosTrasUltimoFallo: 0,
        ultimoFalloSeq: 0,
        preguntasFalladas: new Set(),
      };
      estadoPorItem.set(itemId, est);
    }
    if (!ok) {
      est.fallosTotales++;
      est.aciertosTrasUltimoFallo = 0;
      est.ultimoFalloSeq = seq;
      est.preguntasFalladas.add(qvId);
    } else if (est.fallosTotales > 0) {
      est.aciertosTrasUltimoFallo++;
    }
  }

  const pendientes = Array.from(estadoPorItem.entries())
    .filter(([, e]) => e.fallosTotales > 0 && e.aciertosTrasUltimoFallo < 2)
    .sort((a, b) => b[1].ultimoFalloSeq - a[1].ultimoFalloSeq);

  const items: ErrorPendienteItem[] = [];
  for (const [itemId, est] of pendientes.slice(0, limite)) {
    const qRes = await client.execute({
      sql: `SELECT id, stem, options_json, correct_option_id
            FROM question_versions
            WHERE item_id = ? AND bank = 'practica' AND status = 'aprobada'
              AND NOT EXISTS (SELECT 1 FROM question_voids v WHERE v.question_version_id = question_versions.id)
            ORDER BY id ASC`,
      args: [itemId],
    });
    if (qRes.rows.length === 0) continue;

    // Priorizar una variante distinta de la que falló el estudiante.
    const candidata =
      qRes.rows.find((q) => !est.preguntasFalladas.has(String(q.id))) ?? qRes.rows[0];
    const { publico } = decodificarPreguntaDesdeBd({
      id: String(candidata.id),
      stem: String(candidata.stem),
      optionsJson: String(candidata.options_json),
      correctOptionId: String(candidata.correct_option_id),
    });

    // Buscar oaId y errorFrecuente desde universal_lessons si existe.
    let oaId = itemId;
    let errorFrecuente: string | null = null;
    try {
      const ul = await client.execute({
        sql: "SELECT oa_id, payload_json FROM universal_lessons WHERE knowledge_item_id = ? LIMIT 1",
        args: [itemId],
      });
      if (ul.rows[0]) {
        oaId = String(ul.rows[0].oa_id);
        const payload = JSON.parse(String(ul.rows[0].payload_json));
        if (typeof payload?.ejemploResuelto?.errorFrecuente === "string") {
          errorFrecuente = payload.ejemploResuelto.errorFrecuente;
        }
      }
    } catch {
      // Sin lección asociada
    }

    items.push({
      itemId,
      dominioId: est.dominioId,
      oaId,
      oaCodigo: est.code,
      oaTitulo: est.name,
      fallosRecientes: est.fallosTotales,
      aciertosRecuperacion: est.aciertosTrasUltimoFallo,
      metaRecuperacion: 2,
      errorFrecuente,
      pregunta: publico,
    });
  }

  return { totalPendientes: pendientes.length, items };
}

export async function responderRepasoError(
  client: Client,
  params: {
    userId: string;
    dominioId: string;
    oaId: string;
    preguntaId: string;
    respuesta: RespuestaInteractiva;
    clientSubmissionId: string;
    /** El tema ya estaba dominado y tocaba comprobarlo: la respuesta avanza su agenda. */
    retencion?: boolean;
  },
): Promise<
  | { ok: true; correcta: boolean; explicacion: string | null; registradoEnMotor: boolean }
  | { ok: false; status: 400 | 404; reason: string }
> {
  const qRes = await client.execute({
    sql: `SELECT qv.id, qv.stem, qv.options_json, qv.correct_option_id, qv.explanation
          FROM question_versions qv
          INNER JOIN knowledge_items ki ON ki.id = qv.item_id
          WHERE qv.id = ? AND ki.domain_id = ? AND qv.bank = 'practica' AND qv.status = 'aprobada'
            AND NOT EXISTS (SELECT 1 FROM question_voids v WHERE v.question_version_id = qv.id)
          LIMIT 1`,
    args: [params.preguntaId, params.dominioId],
  });
  const row = qRes.rows[0];
  if (!row) return { ok: false, status: 404, reason: "Ejercicio no encontrado" };

  const { spec } = decodificarPreguntaDesdeBd({
    id: String(row.id),
    stem: String(row.stem),
    optionsJson: String(row.options_json),
    correctOptionId: String(row.correct_option_id),
  });
  const correcta = evaluarRespuestaInteractiva(spec, params.respuesta);

  let opcionParaMotor: string | null = null;
  if (spec.tipo === "alternativas") {
    opcionParaMotor = typeof params.respuesta === "string" ? params.respuesta.trim() : null;
  } else {
    const controlId = spec.correctOptionId === "__vortice_control__"
      ? "__vortice_control_2__"
      : "__vortice_control__";
    opcionParaMotor = correcta ? spec.correctOptionId : controlId;
  }

  let registradoEnMotor = false;
  if (opcionParaMotor) {
    try {
      const envio = {
        estudianteId: params.userId,
        dominioId: params.dominioId,
        oaId: params.oaId,
        preguntaId: params.preguntaId,
        opcionId: opcionParaMotor,
        clientSubmissionId: params.clientSubmissionId,
      };
      const m = params.retencion
        ? await registrarComprobacionRetencion(client, envio)
        : await registrarPracticaEnMotor(client, { ...envio, usoPista: false });
      registradoEnMotor = Boolean(m.registrado);
    } catch (error) {
      // No bloquear feedback pedagógico si la sesión de motor tiene restricción
      console.error("Error registrando el repaso en el mapa:", error);
    }
  }

  return {
    ok: true,
    correcta,
    explicacion: row.explanation ? String(row.explanation) : null,
    registradoEnMotor,
  };
}
