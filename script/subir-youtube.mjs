import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { PAQUETE_CONTENIDO } from './fabrica-contenido.mjs';

export const CANAL_OFICIAL = '@barkleyonline1';
export const TIPOS_YOUTUBE = ['video1', 'video2', 'video', 'podcast'];

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PYTHON_SCRIPT = path.join(SCRIPT_DIR, 'subir-youtube.py');
const PREPARAR_SCRIPT = path.join(SCRIPT_DIR, 'preparar-lote-vortice.mjs');

export function normalizarUrlYouTube(valor) {
  const m = String(valor ?? '').trim().match(
    /^https:\/\/(?:youtu\.be\/|(?:www\.)?youtube\.com\/(?:shorts\/|watch\?v=|embed\/))([\w-]{11})(?:[?&].*)?$/,
  );
  return m ? `https://youtu.be/${m[1]}` : null;
}

export function tituloYouTube(tipo, tituloBase, paquete) {
  if (paquete === PAQUETE_CONTENIDO) {
    const sufijo = tipo === 'podcast' ? ' · Podcast' : ` · Video ${tipo === 'video1' ? 1 : 2}`;
    const base = tituloBase.replace(/\s+/g, ' ').trim();
    const limite = 100 - sufijo.length;
    return `${base.length > limite ? base.slice(0, limite - 1).trimEnd() + '…' : base}${sufijo}`;
  }
  const prefijo =
    tipo === 'podcast'
      ? 'Podcast | '
      : tipo === 'video1'
        ? 'Parte 1 | '
        : tipo === 'video2'
          ? 'Parte 2 | '
          : '';
  let candidato = `${prefijo}${tituloBase}`.replace(/\s+/g, ' ').trim();
  if (candidato.length <= 100) return candidato;

  const abreviaciones = [
    ['Ciencias Naturales', 'Ciencias'],
    ['Ciencias para la Ciudadanía', 'Ciencias'],
    ['Lenguaje y Comunicación', 'Lenguaje'],
    ['Lengua y Literatura', 'Lenguaje'],
    ['Historia, Geografía y Ciencias Sociales', 'Historia'],
    ['Educación Ciudadana', 'Ed. Ciudadana'],
    [' · Módulo ', ' · M'],
    [' Básico', ''],
    [' Medio', 'M'],
  ];
  for (const [largo, corto] of abreviaciones) {
    if (candidato.length <= 100) break;
    candidato = candidato.replace(largo, corto).replace(/\s+/g, ' ').trim();
  }
  if (candidato.length <= 100) return candidato;
  return candidato.slice(0, 99).trimEnd().replace(/[\s|·,:;-]+$/, '') + '…';
}

export function descripcionYouTube(lote, oaId, tipo, tituloBase, paginas) {
  const orientacion = lote.paquete === PAQUETE_CONTENIDO ? 'horizontal' : 'vertical';
  const etiqueta =
    tipo === 'podcast'
      ? 'Podcast explicativo'
      : tipo === 'video1'
        ? `Video ${orientacion} · Parte 1 de 2`
        : tipo === 'video2'
          ? `Video ${orientacion} · Parte 2 de 2`
          : 'Video explicativo';
  return [
    `${etiqueta} · Barkley Instituto`,
    `${lote.curso} · ${lote.asignatura} · Módulo ${lote.modulo}`,
    tituloBase,
    ...(paginas ? [`Fuente: Texto del Estudiante MINEDUC, páginas ${paginas.join('–')}.`] : []),
    `Referencia interna: ${oaId}`,
  ].join('\n');
}

export function resolverDirectorioSalida(lotePath, salidaExplicita = null) {
  if (salidaExplicita) return path.resolve(salidaExplicita);
  const abs = path.resolve(lotePath);
  return path.join(path.dirname(abs), path.basename(abs, path.extname(abs)));
}

export function resolverPythonPlaywright(env = process.env, exists = existsSync) {
  if (env.BARKLEY_YT_PYTHON) return env.BARKLEY_YT_PYTHON;
  const venvPy = path.join(homedir(), '.notebooklm-venv', 'bin', 'python');
  if (exists(venvPy)) return venvPy;
  return 'python3';
}

export function construirPlanYouTube({
  lote,
  registro,
  oaFiltro = null,
  canal = CANAL_OFICIAL,
  exists = existsSync,
  stat = statSync,
}) {
  const pendientes = [];
  const yaRegistrados = [];
  const faltantes = [];

  for (const oa of lote.objetivos ?? []) {
    if (oaFiltro && oa.id !== oaFiltro) continue;
    const fila = registro[oa.id];
    if (!fila) {
      faltantes.push({ oa: oa.id, motivo: 'Sin entrada en registro.json' });
      continue;
    }
    const esContenido = lote.paquete === PAQUETE_CONTENIDO;
    if (esContenido && fila.paquete !== lote.paquete) throw Error(`${oa.id}: prepara un registro del paquete contenido antes de subirlo.`);
    const tipos = esContenido ? ['video1', 'video2', 'podcast'] : TIPOS_YOUTUBE;
    for (const tipo of tipos) {
      const rec = fila.recursos?.[tipo];
      if (!rec || rec.destino !== 'youtube_no_listado') {
        if (esContenido) faltantes.push({ oa: oa.id, tipo, motivo: 'Falta preparar la pieza' });
        continue;
      }
      if (esContenido && tipo !== 'podcast' && rec.orientacion !== 'horizontal') {
        faltantes.push({ oa: oa.id, tipo, motivo: 'Falta validar el video horizontal' });
        continue;
      }
      if (rec.url) {
        yaRegistrados.push({ oa: oa.id, tipo, url: rec.url });
        continue;
      }
      if (rec.estado !== 'listo_para_subir' || !rec.archivo) {
        faltantes.push({ oa: oa.id, tipo, motivo: `estado=${rec.estado ?? 'desconocido'}` });
        continue;
      }
      if (!exists(rec.archivo)) {
        faltantes.push({ oa: oa.id, tipo, motivo: `archivo no existe: ${rec.archivo}` });
        continue;
      }
      const bytes = typeof rec.bytes === 'number' ? rec.bytes : stat(rec.archivo).size;
      pendientes.push({
        oa: oa.id,
        tipo,
        archivo: path.resolve(rec.archivo),
        bytes,
        miniatura: rec.miniatura && exists(rec.miniatura) ? path.resolve(rec.miniatura) : null,
        titulo: tituloYouTube(tipo, fila.titulo, lote.paquete),
        descripcion: descripcionYouTube(lote, oa.id, tipo, fila.titulo, rec.paginas),
        canalEsperado: canal,
        visibilidad: 'UNLISTED',
        madeForKids: false,
      });
    }
  }

  return { pendientes, yaRegistrados, faltantes };
}

export function parsearArgs(argv) {
  const args = {
    lotePath: null,
    salida: null,
    oa: null,
    canal: CANAL_OFICIAL,
    aplicar: false,
    visible: false,
    login: false,
    verificar: false,
    omitirVerificacionCanal: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--aplicar') args.aplicar = true;
    else if (a === '--visible') args.visible = true;
    else if (a === '--login') args.login = true;
    else if (a === '--verificar') args.verificar = true;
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
  return args;
}

function registrarEnlaceEnLote(lotePath, oa, tipo, url, exec = execFileSync) {
  exec(process.execPath, [PREPARAR_SCRIPT, lotePath, '--enlace', oa, tipo, url], { stdio: 'inherit' });
}

function refrescarPreparacion(lotePath, salidaDir, exec = execFileSync, oa) {
  const args = [PREPARAR_SCRIPT, lotePath, salidaDir];
  if (oa) args.push('--oa', oa);
  exec(process.execPath, args, { stdio: 'inherit' });
}

export async function ejecutarSubidaYouTube({
  lotePath,
  salida = null,
  oa = null,
  canal = CANAL_OFICIAL,
  aplicar = false,
  visible = false,
  omitirVerificacionCanal = false,
  pythonBin = resolverPythonPlaywright(),
  pythonScript = PYTHON_SCRIPT,
  spawnFn = spawn,
  execFn = execFileSync,
}) {
  if (!lotePath) throw new Error('Indica un lote JSON: node script/subir-youtube.mjs <lote.json> [--oa <id>] [--aplicar] [--visible]');
  const absLote = path.resolve(lotePath);
  const salidaDir = resolverDirectorioSalida(absLote, salida);
  const registroPath = path.join(salidaDir, 'registro.json');

  const lote = JSON.parse(readFileSync(absLote, 'utf8'));
  if (!existsSync(registroPath) || lote.paquete === PAQUETE_CONTENIDO) {
    console.log(`Preparando registro del lote en ${salidaDir}...`);
    refrescarPreparacion(absLote, salidaDir, execFn, oa);
  }

  const registro = JSON.parse(readFileSync(registroPath, 'utf8'));
  const plan = construirPlanYouTube({ lote, registro, oaFiltro: oa, canal });

  console.log(`\nCanal destino: ${canal} · Visibilidad obligatoria: Oculto (Unlisted)`);
  console.log(`Pendientes de subir: ${plan.pendientes.length} · Ya registrados: ${plan.yaRegistrados.length} · Sin fuente: ${plan.faltantes.length}`);

  for (const item of plan.pendientes) {
    const mb = (item.bytes / (1024 * 1024)).toFixed(1);
    console.log(`  - ${item.oa} · ${item.tipo} (${mb} MB)`);
    console.log(`    Archivo:   ${item.archivo}`);
    console.log(`    Miniatura: ${item.miniatura ?? '(sin portada)'}`);
    console.log(`    Título:    ${item.titulo}`);
  }

  if (plan.pendientes.length === 0) {
    console.log('\nNada pendiente por subir a YouTube.');
    return { ...plan, subidos: [], fallos: [], exitCode: 0 };
  }

  if (!aplicar) {
    console.log('\n[simulación] No se subió nada. Agrega --aplicar (y opcionalmente --visible) para subir automáticamente como Oculto.');
    return { ...plan, subidos: [], fallos: [], exitCode: 0 };
  }

  const tmpDir = path.join(tmpdir(), 'barkley-youtube');
  mkdirSync(tmpDir, { recursive: true });
  const planFile = path.join(tmpDir, `plan-${Date.now()}-${process.pid}.json`);
  writeFileSync(planFile, `${JSON.stringify(plan.pendientes, null, 2)}\n`);

  const pyArgs = [pythonScript, 'subir', '--plan', planFile, '--canal', canal];
  if (visible) pyArgs.push('--visible');
  if (omitirVerificacionCanal) pyArgs.push('--omitir-verificacion-canal');

  const subidos = [];
  const fallos = [];

  try {
    const exitCode = await new Promise((resolve, reject) => {
      const child = spawnFn(pythonBin, pyArgs, { stdio: ['ignore', 'pipe', 'inherit'] });
      const rl = readline.createInterface({ input: child.stdout, crlfDelay: Infinity });
      rl.on('line', line => {
        const trimmed = line.trim();
        if (!trimmed) return;
        let evento;
        try {
          evento = JSON.parse(trimmed);
        } catch {
          console.log(trimmed);
          return;
        }
        if (evento.ok && evento.oa && evento.tipo && evento.url) {
          const urlNorm = normalizarUrlYouTube(evento.url);
          if (!urlNorm || (lote.paquete === PAQUETE_CONTENIDO && /\/shorts\//i.test(evento.url))) {
            fallos.push({ ...evento, motivo: `URL inválida devuelta por YouTube: ${evento.url}` });
            return;
          }
          try {
            registrarEnlaceEnLote(absLote, evento.oa, evento.tipo, urlNorm, execFn);
            subidos.push({ ...evento, url: urlNorm });
          } catch (err) {
            fallos.push({ oa: evento.oa, tipo: evento.tipo, url: urlNorm, motivo: err.message });
          }
        } else {
          fallos.push(evento);
          console.error(`Error en YouTube (${evento.oa ?? evento.codigo ?? 'sesión'}): ${evento.motivo ?? 'desconocido'}`);
        }
      });
      child.on('error', reject);
      child.on('close', code => resolve(code ?? 1));
    });

    if (subidos.length > 0) {
      refrescarPreparacion(absLote, salidaDir, execFn, oa);
    }

    console.log(`\nResumen YouTube (@barkleyonline1 · Oculto): ${subidos.length} subido(s), ${fallos.length} fallo(s).`);
    return { ...plan, subidos, fallos, exitCode: fallos.length > 0 ? (exitCode || 1) : exitCode };
  } finally {
    rmSync(planFile, { force: true });
  }
}

async function main() {
  const args = parsearArgs(process.argv.slice(2));
  const pythonBin = resolverPythonPlaywright();

  if (args.login) {
    try {
      execFileSync(pythonBin, [PYTHON_SCRIPT, 'login', '--canal', args.canal], { stdio: 'inherit' });
    } catch (err) {
      process.exit(err.status || 1);
    }
    return;
  }
  if (args.verificar) {
    const pyArgs = [PYTHON_SCRIPT, 'verificar', '--canal', args.canal];
    if (args.visible) pyArgs.push('--visible');
    try {
      execFileSync(pythonBin, pyArgs, { stdio: 'inherit' });
    } catch (err) {
      process.exit(err.status || 1);
    }
    return;
  }

  const res = await ejecutarSubidaYouTube(args);
  if (res.exitCode !== 0) process.exit(res.exitCode);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(err => {
    console.error(err.message);
    process.exit(1);
  });
}
