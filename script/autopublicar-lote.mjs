import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { setTimeout as esperar } from 'node:timers/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAQUETE_CONTENIDO, PIEZAS_CONTENIDO } from './fabrica-contenido.mjs';
import { ESPERA_REINTENTO } from './fabrica-cuota.mjs';
import { CANAL_OFICIAL, ejecutarSubidaYouTube, resolverDirectorioSalida } from './subir-youtube.mjs';

// Pipeline completo de punta a punta para un lote MINEDUC de Vórtice:
//   1. NotebookLM + empaquetado (2 videos horizontales + 1 podcast + 2 infografías)
//   2. Subida automática a YouTube (@barkleyonline1) en visibilidad Oculto + registro de enlaces
//   3. Publicación de las infografías WebP en Cloudflare R2 + actualización de Turso
//
// Uso:
//   npm run fabrica:auto -- <lote.json> [--oa <id>] [--aplicar] [--visible] [--solo-publicar] [--esperar-cuota]

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const FABRICA_SCRIPT = path.join(SCRIPT_DIR, 'fabrica.mjs');
const PREPARAR_SCRIPT = path.join(SCRIPT_DIR, 'preparar-lote-vortice.mjs');
const PUBLICAR_SCRIPT = path.join(SCRIPT_DIR, 'publicar-media.ts');

export function parsearArgsAuto(argv) {
  const args = {
    lotePath: null,
    salida: null,
    oa: null,
    canal: CANAL_OFICIAL,
    aplicar: false,
    visible: false,
    soloPublicar: false,
    esperarCuota: false,
    omitirVerificacionCanal: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--aplicar') args.aplicar = true;
    else if (a === '--esperar-cuota') args.esperarCuota = true;
    else if (a === '--visible') args.visible = true;
    else if (a === '--solo-publicar' || a === '--sin-notebooklm') args.soloPublicar = true;
    else if (a === '--omitir-verificacion-canal') args.omitirVerificacionCanal = true;
    else if (a === '--oa') {
      args.oa = argv[++i];
      if (!args.oa || args.oa.startsWith('--')) throw Error('Indica el identificador del contenido después de --oa.');
    }
    else if (a === '--salida') args.salida = argv[++i] ?? null;
    else if (a === '--canal') args.canal = argv[++i] ?? CANAL_OFICIAL;
    else if (!a.startsWith('--') && !args.lotePath) args.lotePath = a;
    else throw new Error(`Opción no reconocida: ${a}`);
  }
  if (!args.lotePath) {
    throw new Error('Uso: npm run fabrica:auto -- <lote.json> [--oa <id>] [--aplicar] [--visible] [--solo-publicar] [--esperar-cuota]');
  }
  return args;
}

export async function ejecutarAutopublicacion(args, deps = {}) {
  const execFn = deps.execFn ?? execFileSync;
  const subirFn = deps.subirFn ?? ejecutarSubidaYouTube;
  const esperarFn = deps.esperarFn ?? esperar;
  const absLote = path.resolve(args.lotePath);
  const salidaDir = resolverDirectorioSalida(absLote, args.salida);
  const registroPath = path.join(salidaDir, 'registro.json');
  const leer = archivo => JSON.parse(readFileSync(archivo, 'utf8'));
  const lote = args.aplicar ? leer(absLote) : null;
  const esContenido = lote?.paquete === PAQUETE_CONTENIDO;
  if (args.esperarCuota && (!esContenido || args.soloPublicar)) {
    throw new Error('--esperar-cuota requiere --aplicar y un lote MINEDUC del paquete contenido en generación.');
  }

  const ids = esContenido ? lote.objetivos.filter(oa => !args.oa || oa.id === args.oa).map(oa => oa.id) : [];
  if (esContenido && !ids.length) throw new Error(`El lote no contiene ${args.oa ?? 'contenidos'}.`);
  const publicados = new Set();
  const comprobar = (registro, id) => PIEZAS_CONTENIDO.filter(tipo => {
    const pieza = registro[id]?.recursos?.[tipo];
    const archivo = pieza?.archivo && existsSync(pieza.archivo);
    return tipo.startsWith('infografia') ? !archivo : !archivo && !pieza?.url;
  });
  async function publicar(oa) {
    console.log(`\n=== PASO 2/3 · YouTube Oculto (@barkleyonline1)${oa ? ` · ${oa}` : ''} ===`);
    const yt = await subirFn({
      lotePath: absLote, salida: salidaDir, oa, canal: args.canal, aplicar: args.aplicar,
      visible: args.visible, omitirVerificacionCanal: args.omitirVerificacionCanal,
    });
    if (yt.exitCode !== 0) {
      throw new Error(`La subida a YouTube terminó con código ${yt.exitCode}. Corrige el error y vuelve a ejecutar (es reanudable).`);
    }
    console.log('\n=== PASO 3/3 · Publicación en Cloudflare R2 y Turso (Vórtice) ===');
    if (!existsSync(registroPath)) throw new Error(`No existe ${registroPath} para publicar en Vórtice.`);
    const pubArgs = ['--import', 'tsx', PUBLICAR_SCRIPT, '--lote', registroPath];
    if (oa) pubArgs.push('--oa', oa);
    if (args.aplicar) pubArgs.push('--aplicar', '--estricto');
    execFn(process.execPath, pubArgs, { stdio: 'inherit' });
    return yt;
  }

  // Paso 1: Fábrica NotebookLM + empaquetado
  if (!args.soloPublicar) {
    console.log('\n=== PASO 1/3 · NotebookLM + Empaquetado ===');
    const fabricaArgs = [FABRICA_SCRIPT, absLote, '--salida', salidaDir];
    if (args.oa) fabricaArgs.push('--oa', args.oa);
    if (args.aplicar) fabricaArgs.push('--aplicar');
    for (;;) {
      try {
        execFn(process.execPath, fabricaArgs, { stdio: 'inherit' });
        break;
      } catch (error) {
        if (error.status !== 75) throw error;
        if (!args.esperarCuota) {
          const pausado = new Error('Fábrica tiene piezas pendientes. Repite el comando para reanudar.');
          pausado.codigo = 75;
          throw pausado;
        }
        if (existsSync(registroPath)) {
          const registro = leer(registroPath);
          for (const id of ids.filter(id => !publicados.has(id) && !comprobar(registro, id).length)) {
            await publicar(id);
            publicados.add(id);
          }
        }
        const estadoPath = path.join(salidaDir, 'fabrica-estado.json');
        const sugerida = existsSync(estadoPath) ? Date.parse(leer(estadoPath).proximoReintento) : NaN;
        const ms = Math.max(ESPERA_REINTENTO, sugerida - Date.now() || ESPERA_REINTENTO);
        console.log(`Fábrica en espera. Próxima comprobación: ${new Date(Date.now() + ms).toISOString()}.`);
        await esperarFn(ms);
      }
    }
  } else {
    console.log('\n=== PASO 1/3 · Omitido (--solo-publicar) ===');
    if (esContenido) {
      const prepararArgs = [PREPARAR_SCRIPT, absLote, salidaDir];
      if (args.oa) prepararArgs.push('--oa', args.oa);
      execFn(process.execPath, prepararArgs, { stdio: 'inherit' });
    }
  }

  if (esContenido) {
    const registro = leer(registroPath);
    const faltan = ids.flatMap(id => comprobar(registro, id).map(tipo => `${id}:${tipo}`));
    if (faltan.length) throw new Error(`Piezas pendientes antes de publicar: ${faltan.join(', ')}.`);
  }
  let yt;
  if (publicados.size) {
    for (const id of ids.filter(id => !publicados.has(id))) {
      yt = await publicar(id);
      publicados.add(id);
    }
  } else {
    yt = await publicar(args.oa);
  }

  console.log(
    args.aplicar
      ? '\nPipeline completo finalizado: videos/podcast en YouTube Oculto, infografías en R2 y lección publicada en Vórtice.'
      : '\nSimulación completa finalizada. Agrega --aplicar para ejecutar toda la cadena.',
  );
  return { salidaDir, registroPath, yt };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parsearArgsAuto(process.argv.slice(2));
  ejecutarAutopublicacion(args).catch(err => {
    console.error(err.message);
    process.exit(err.codigo === 75 ? 75 : 1);
  });
}
