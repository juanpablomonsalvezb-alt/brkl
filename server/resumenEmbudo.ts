// Resumen semanal del recorrido de las familias, por correo a NOTIFY_EMAIL. Sin cron: lo dispara la
// primera visita de cada semana. La marca de envío vive en la misma tabla, así que no hay migración.
import type { Client } from "@libsql/client";
import { notifyByEmail } from "./notify";

const PASOS = [
  ["llega_pagina", "Llegan al sitio"],
  ["ve_demo", "Abren la demo de Vórtice"],
  ["demo_clase", "Demo: entran a la clase"],
  ["demo_practica", "Demo: aciertan la práctica"],
  ["demo_termina", "Demo: llegan al final"],
  ["demo_postula", "Demo: tocan Postular"],
  ["demo_test", "Demo: van al test"],
  ["ve_admision", "Abren Admisión"],
  ["consulta_arancel", "Consultan aranceles"],
  ["ve_formulario", "Ven el formulario"],
  ["empieza_formulario", "Empiezan a llenarlo"],
  ["envia_formulario", "Envían la inscripción"],
] as const;

let revisada = "";

export async function enviarResumenSemanal(
  c: Pick<Client, "execute">,
  ahora = new Date(),
  enviar: typeof notifyByEmail = notifyByEmail,
): Promise<boolean> {
  const lunes = Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), ahora.getUTCDate() - ((ahora.getUTCDay() + 6) % 7));
  const semana = new Date(lunes).toISOString().slice(0, 10);
  if (revisada === semana) return false;
  revisada = semana;

  const hasta = lunes / 1000, desde = hasta - 7 * 86400;
  // Una sola sentencia: dos visitas a la vez no pueden reclamar la misma semana.
  const marca = await c.execute({
    sql: "INSERT OR IGNORE INTO funnel_events (id, step, path, created_at) VALUES (?, 'resumen_enviado', ?, ?)",
    args: [`resumen-${semana}`, semana, Math.floor(ahora.getTime() / 1000)],
  });
  if (!marca.rowsAffected) return false;

  const rango = "created_at >= ? AND created_at < ?";
  const pasos = await c.execute({
    sql: `SELECT step, COUNT(DISTINCT COALESCE(session_id, id)) AS n FROM funnel_events WHERE ${rango} GROUP BY step`,
    args: [desde, hasta],
  });
  const origenes = await c.execute({
    sql: `SELECT source, COUNT(*) AS n FROM funnel_events WHERE step = 'llega_pagina' AND ${rango}
          GROUP BY source ORDER BY n DESC LIMIT 5`,
    args: [desde, hasta],
  });
  const n = new Map(pasos.rows.map((r) => [String(r.step), Number(r.n)]));
  const ok = await enviar(
    `Recorrido de las familias, semana del ${new Date(desde * 1000).toISOString().slice(0, 10)}`,
    {
      ...Object.fromEntries(PASOS.map(([paso, nombre]) => [nombre, String(n.get(paso) ?? 0)])),
      "De dónde llegan": origenes.rows.map((r) => `${r.source ?? "sin dato"}: ${r.n}`).join("\n") || "sin datos",
      "Cómo leerlo": "Cada número es una visita (una pestaña), no una persona. Demo y Admisión se cuentan desde el 23-12-2026; los pasos dentro de la demo, desde el 30-12-2026.",
    },
  );
  if (!ok) await c.execute({ sql: "DELETE FROM funnel_events WHERE id = ?", args: [`resumen-${semana}`] });
  return ok;
}
