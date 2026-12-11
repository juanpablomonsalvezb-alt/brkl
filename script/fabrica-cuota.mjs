import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const CATEGORIAS = { video: 'video_overview', audio: 'audio_overview', infographic: 'infographic' };
const MINUTO = 60_000;
export const ESPERA_REINTENTO = MINUTO;

export function categoriaDe(cli, flags) {
  return cli === 'video' && flags.includes('short') ? 'shorts_video' : CATEGORIAS[cli];
}

export function proximaCuota(uso, categoria, ahora = Date.now()) {
  if (uso?.available !== true) return null;
  const accion = uso.actions?.find(a => a.kind === categoria);
  if (!uso.is_exhausted && accion?.has_sufficient_quota !== false) return null;

  const futuras = (uso.windows ?? []).flatMap(w => {
    const fecha = Date.parse(w.resets_at);
    return fecha > ahora ? [{ ...w, fecha }] : [];
  });
  const agotadas = futuras.filter(w => w.remaining_percent === 0);
  const relevantes = agotadas.length ? agotadas : futuras.filter(w => w.kind === uso.active_window);
  return (relevantes.length ? Math.max(...relevantes.map(w => w.fecha)) : ahora + 5 * MINUTO) + MINUTO;
}

export function candidatosAceptados(artefactos, idsAnteriores, piezas) {
  const ocupados = new Set([...idsAnteriores, ...Object.values(piezas).flatMap(p => [p.tareaId, p.artefactoId])]);
  return artefactos.filter(a =>
    typeof a.id === 'string' && !ocupados.has(a.id) && !['failed', 'error', 'not_found'].includes(a.status));
}

// Evita asignar un artefacto ajeno cuando dos procesos intentan generar el mismo lote.
export function reservarGeneracion(salida) {
  const archivo = `${salida}.fabrica.lock`;
  mkdirSync(path.dirname(archivo), { recursive: true });
  const reservar = () => writeFileSync(archivo, String(process.pid), { flag: 'wx' });
  try {
    reservar();
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    const pid = Number(readFileSync(archivo, 'utf8'));
    if (!Number.isSafeInteger(pid) || pid <= 1) throw Error(`No se pudo comprobar el bloqueo de ${salida}.`);
    try {
      process.kill(pid, 0);
      throw Error(`El lote ya está ejecutándose (PID ${pid}).`);
    } catch (vivo) {
      if (vivo.code !== 'ESRCH') throw vivo;
    }
    const reclamo = `${archivo}.recuperar-${pid}`;
    writeFileSync(reclamo, String(process.pid), { flag: 'wx' });
    try {
      if (readFileSync(archivo, 'utf8') === String(pid)) rmSync(archivo);
      reservar();
    } finally {
      rmSync(reclamo, { force: true });
    }
  }
  process.once('exit', () => rmSync(archivo, { force: true }));
  process.once('SIGINT', () => process.exit(130));
  process.once('SIGTERM', () => process.exit(143));
}
