import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CANAL_OFICIAL, ejecutarSubidaYouTube, resolverDirectorioSalida } from './subir-youtube.mjs';

// Pipeline completo de punta a punta para un lote MINEDUC de Vórtice:
//   1. NotebookLM + empaquetado (2 videos horizontales + 1 podcast + 2 infografías)
//   2. Subida automática a YouTube (@barkleyonline1) en visibilidad Oculto + registro de enlaces
//   3. Publicación de las infografías WebP en Cloudflare R2 + actualización de Turso
//
// Uso:
//   npm run fabrica:auto -- <lote.json> [--oa <id>] [--aplicar] [--visible] [--solo-publicar]

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const FABRICA_SCRIPT = path.join(SCRIPT_DIR, 'fabrica.mjs');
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
    omitirVerificacionCanal: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--aplicar') args.aplicar = true;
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
    throw new Error('Uso: npm run fabrica:auto -- <lote.json> [--oa <id>] [--aplicar] [--visible] [--solo-publicar]');
  }
  return args;
}

export async function ejecutarAutopublicacion(args, deps = {}) {
  const execFn = deps.execFn ?? execFileSync;
  const subirFn = deps.subirFn ?? ejecutarSubidaYouTube;
  const absLote = path.resolve(args.lotePath);
  const salidaDir = resolverDirectorioSalida(absLote, args.salida);
  const registroPath = path.join(salidaDir, 'registro.json');

  // Paso 1: Fábrica NotebookLM + empaquetado
  if (!args.soloPublicar) {
    console.log('\n=== PASO 1/3 · NotebookLM + Empaquetado ===');
    const fabricaArgs = [FABRICA_SCRIPT, absLote, '--salida', salidaDir];
    if (args.oa) fabricaArgs.push('--oa', args.oa);
    if (args.aplicar) fabricaArgs.push('--aplicar');
    execFn(process.execPath, fabricaArgs, { stdio: 'inherit' });
  } else {
    console.log('\n=== PASO 1/3 · Omitido (--solo-publicar) ===');
  }

  // Paso 2: Subida automática a YouTube (@barkleyonline1) como Oculto
  console.log('\n=== PASO 2/3 · Subida automática a YouTube (@barkleyonline1 · Oculto) ===');
  const yt = await subirFn({
    lotePath: absLote,
    salida: salidaDir,
    oa: args.oa,
    canal: args.canal,
    aplicar: args.aplicar,
    visible: args.visible,
    omitirVerificacionCanal: args.omitirVerificacionCanal,
  });
  if (yt.exitCode !== 0) {
    throw new Error(`La subida a YouTube terminó con código ${yt.exitCode}. Corrige el error y vuelve a ejecutar (es reanudable).`);
  }

  // Paso 3: Publicación en Cloudflare R2 + Turso
  console.log('\n=== PASO 3/3 · Publicación en Cloudflare R2 y Turso (Vórtice) ===');
  if (!existsSync(registroPath)) {
    throw new Error(`No existe ${registroPath} para publicar en Vórtice.`);
  }
  const pubArgs = ['--import', 'tsx', PUBLICAR_SCRIPT, '--lote', registroPath];
  if (args.oa) pubArgs.push('--oa', args.oa);
  if (args.aplicar) pubArgs.push('--aplicar', '--estricto');
  execFn(process.execPath, pubArgs, { stdio: 'inherit' });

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
    process.exit(1);
  });
}
