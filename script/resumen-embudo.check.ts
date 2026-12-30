import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { enviarResumenSemanal } from "../server/resumenEmbudo";

const c = createClient({ url: ":memory:" });
await c.execute("CREATE TABLE funnel_events (id TEXT PRIMARY KEY NOT NULL, step TEXT NOT NULL, path TEXT, source TEXT, session_id TEXT, created_at INTEGER)");
const t = (d: string) => Date.parse(d) / 1000;
const ev = (step: string, sid: string, dia: string) =>
  c.execute({ sql: "INSERT INTO funnel_events (id, step, source, session_id, created_at) VALUES (?, ?, 'directo', ?, ?)", args: [`${step}${sid}${dia}`, step, sid, t(dia)] });
await ev("llega_pagina", "a", "2026-12-15T10:00:00Z");
await ev("llega_pagina", "a", "2026-12-16T10:00:00Z");
await ev("llega_pagina", "b", "2026-12-20T23:00:00Z");
await ev("llega_pagina", "c", "2026-12-21T01:00:00Z"); // ya es la semana siguiente
await ev("ve_demo", "a", "2026-12-16T10:00:00Z");
await ev("demo_termina", "a", "2026-12-16T10:03:00Z");

const enviados: Record<string, string | undefined>[] = [];
const enviar = async (_: string, filas: Record<string, string | undefined>) => (enviados.push(filas), true);
assert.equal(await enviarResumenSemanal(c, new Date("2026-12-23T12:00:00Z"), enviar), true);
assert.equal(await enviarResumenSemanal(c, new Date("2026-12-24T12:00:00Z"), enviar), false, "una vez por semana");
assert.equal(enviados.length, 1);
assert.equal(enviados[0]["Llegan al sitio"], "2");
assert.equal(enviados[0]["Abren la demo de Vórtice"], "1");
assert.equal(enviados[0]["Demo: llegan al final"], "1");
assert.equal(enviados[0]["Demo: tocan Postular"], "0");

// Si el correo falla, la semana queda libre para reintentar.
assert.equal(await enviarResumenSemanal(c, new Date("2026-12-29T12:00:00Z"), async () => false), false);
assert.equal((await c.execute("SELECT COUNT(*) AS n FROM funnel_events WHERE path = '2026-12-28'")).rows[0].n, 0);
console.log("resumen-embudo: ok");
