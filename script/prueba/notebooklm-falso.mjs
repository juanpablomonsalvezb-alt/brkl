#!/usr/bin/env node
// Simulado de la CLI notebooklm 0.8.7 para las pruebas: imita la forma de su salida --json.
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
appendFileSync(process.env.FALSO_LOG, `${JSON.stringify(args)}\n`);
const [a, b, c] = args;
const n = readFileSync(process.env.FALSO_LOG, 'utf8').split('\n').filter(l => l.startsWith(`["${a}"`)).length;
const responder = (dato, codigo = 0) => { console.log(JSON.stringify(dato)); process.exit(codigo); };
const [cupoDe, cupoEn] = (process.env.FALSO_CUPO ?? '').split(':');
if (a === cupoDe && n === Number(cupoEn)) responder({ error: true, code: 'RATE_LIMITED', message: 'Video generation rate limited by Google.' }, 1);
if (a === 'list') {
  const titulos = (process.env.FALSO_CUADERNOS ?? '').split(',').filter(Boolean);
  responder({ notebooks: titulos.map((title, i) => ({ id: `existente-${i}`, title })), count: titulos.length });
}
if (a === 'create') responder({ notebook: { id: `nb-${n}`, title: b } });
if (a === 'source' && b === 'add') responder({ source: { id: `fuente-${n}`, title: 'Guía' } });
// FALSO_GUIA=error|not_found: la primera espera de fuente falla así (código 1).
if (a === 'source' && process.env.FALSO_GUIA && c === 'fuente-1') responder({ source_id: c, status: process.env.FALSO_GUIA, error: 'fuente fallida' }, 1);
if (a === 'source') responder({ source_id: c, status: 'ready' });
if (a === 'generate') responder({ task_id: `tarea-${b}-${n}`, status: 'pending' });
if (a === 'artifact' && b === 'poll') responder({ task_id: c, status: 'in_progress', error: null });
if (a === 'artifact') responder({ artifact_id: c, status: 'completed', error: null });
if (a === 'download') { writeFileSync(c, 'simulado'); responder({ output_path: c, status: 'downloaded' }); }
responder({ error: true, code: 'VALIDATION_ERROR', message: 'comando no simulado' }, 1);
