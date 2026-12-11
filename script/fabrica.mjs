import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { PAQUETE_CONTENIDO, PIEZAS_CONTENIDO, paginasContenido, validarVideoHorizontal } from './fabrica-contenido.mjs';
import { tituloYouTube } from './subir-youtube.mjs';
import { candidatosAceptados, categoriaDe, ESPERA_REINTENTO, proximaCuota, reservarGeneracion } from './fabrica-cuota.mjs';

// Uso:
//   node script/fabrica.mjs <lote.json> [--fuente mineduc|guia] [--paquete contenido|completo|clasico] [--tipos ...] [--oa <id>] [--aplicar] [--reintentar <id>:<pieza>] [--sin-preparar]
// - Paquete `clasico`: 1 video horizontal + 1 podcast + 1 infografía (compatible con lotes piloto).
// - Paquete `contenido`: 2 videos horizontales + 1 podcast + 2 infografías desde MINEDUC.
// - Paquete `completo` (histórico): 2 videos verticales (9:16) + 1 podcast + 3 infografías por Contenido.
// Sin --aplicar corre en seco: no llama a notebooklm ni escribe archivos.
const repo = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const CUPO = /quota|daily limit|RESOURCE_EXHAUSTED|\b429\b|rate limit/i;
const SESION = /AUTH_REQUIRED|AUTH_ERROR|authentication (error|expired)|notebooklm login/i;
const VENV = path.join(homedir(), '.notebooklm-venv/bin/notebooklm');
const NOTEBOOKLM = process.env.NOTEBOOKLM_BIN || (existsSync(VENV) ? VENV : 'notebooklm');
// Solo pruebas: el CLI simulado descarga texto y el CI no tiene ffprobe.
const SIN_VALIDAR = process.env.FABRICA_PRUEBA_SIN_VALIDAR === '1';

const TIPOS = {
  video: {
    cli: 'video', ext: 'mp4', stream: 'video', flags: ['--format', 'explainer', '--style', 'auto'],
    linea: 'Video: explicación horizontal.',
    tramo: 'completo',
  },
  video1: {
    cli: 'video', ext: 'mp4', stream: 'video', flags: ['--format', 'short'],
    linea: 'Video vertical (Parte 1 de 2): explicación dinámica, clara y directa en formato vertical 9:16 para estudiantes. Cubre únicamente esta primera mitad del contenido.',
    tramo: 'v1',
  },
  video2: {
    cli: 'video', ext: 'mp4', stream: 'video', flags: ['--format', 'short'],
    linea: 'Video vertical (Parte 2 de 2): explicación dinámica, clara y directa en formato vertical 9:16 para estudiantes. Cubre únicamente esta segunda mitad del contenido y cierra con una síntesis breve.',
    tramo: 'v2',
  },
  podcast: {
    cli: 'audio', ext: 'm4a', stream: 'audio', flags: ['--format', 'deep-dive', '--length', 'default'],
    linea: 'Podcast: conversación clara en español latinoamericano que se entiende sin imágenes y recorre todo el contenido.',
    tramo: 'completo',
  },
  infografia: {
    cli: 'infographic', ext: 'png', flags: ['--orientation', 'landscape', '--detail', 'concise', '--style', 'instructional'],
    linea: 'Infografía: síntesis horizontal legible en teléfono y con pocos bloques de texto.',
    tramo: 'completo',
  },
  infografia1: {
    cli: 'infographic', ext: 'png', flags: ['--orientation', 'landscape', '--detail', 'concise', '--style', 'instructional'],
    linea: 'Infografía 1 de 3 (Fundamentos y conceptos base): síntesis visual horizontal clara, legible en teléfono, centrada solo en este primer bloque de páginas.',
    tramo: 'i1',
  },
  infografia2: {
    cli: 'infographic', ext: 'png', flags: ['--orientation', 'landscape', '--detail', 'concise', '--style', 'instructional'],
    linea: 'Infografía 2 de 3 (Estructuras, procesos y relaciones clave): síntesis visual horizontal clara, legible en teléfono, centrada solo en este segundo bloque de páginas.',
    tramo: 'i2',
  },
  infografia3: {
    cli: 'infographic', ext: 'png', flags: ['--orientation', 'landscape', '--detail', 'concise', '--style', 'instructional'],
    linea: 'Infografía 3 de 3 (Aplicaciones, ejemplos y síntesis final): síntesis visual horizontal clara, legible en teléfono, centrada solo en este tercer bloque de páginas.',
    tramo: 'i3',
  },
};

const PAQUETES = {
  clasico: ['video', 'podcast', 'infografia'],
  completo: ['video1', 'video2', 'podcast', 'infografia1', 'infografia2', 'infografia3'],
  [PAQUETE_CONTENIDO]: PIEZAS_CONTENIDO,
};

const TIPOS_CONTENIDO = {
  ...TIPOS,
  video1: { ...TIPOS.video1, flags: TIPOS.video.flags,
    linea: 'Video horizontal 16:9 (parte 1 de 2). Explica solamente la primera parte del contenido.' },
  video2: { ...TIPOS.video2, flags: TIPOS.video.flags,
    linea: 'Video horizontal 16:9 (parte 2 de 2). Explica solamente la segunda parte del contenido.' },
  infografia1: { ...TIPOS.infografia1, tramo: 'v1',
    linea: 'Infografía horizontal (parte 1 de 2). Sintetiza esta primera parte y usa texto legible en celular.' },
  infografia2: { ...TIPOS.infografia2, tramo: 'v2',
    linea: 'Infografía horizontal (parte 2 de 2). Sintetiza esta segunda parte y usa texto legible en celular.' },
};

class Salida extends Error { constructor(mensaje, codigo = 1) { super(mensaje); this.codigo = codigo; } }
const leer = file => JSON.parse(readFileSync(file, 'utf8'));
const escribir = (file, texto) => { writeFileSync(`${file}.tmp`, texto); renameSync(`${file}.tmp`, file); };
const json = valor => `${JSON.stringify(valor, null, 2)}\n`;

// Divide un rango inclusivo [desde, hasta] en N subrangos contiguos equilibrados.
export function dividirRango(desde, hasta, partes) {
  const total = Math.max(1, hasta - desde + 1);
  if (partes <= 1) return [[desde, hasta]];
  const res = [];
  for (let i = 0; i < partes; i++) {
    const ini = desde + Math.floor((i * total) / partes);
    const fin = i === partes - 1 ? hasta : Math.max(ini, desde + Math.floor(((i + 1) * total) / partes) - 1);
    res.push([Math.min(ini, hasta), Math.min(fin, hasta)]);
  }
  return res;
}

// Aplana todo el contenido de una página sin depender de los tipos de bloque.
function plano(valor, clave = '') {
  if (valor === null || valor === undefined) return [];
  const rotulo = clave && clave !== 'texto' ? `${clave}: ` : '';
  if (typeof valor !== 'object') return [`${rotulo}${valor}`];
  if (Array.isArray(valor)) {
    const simple = valor.every(v => typeof v !== 'object');
    if (simple && (clave === 'columnas' || clave === 'fila')) return [valor.join(' | ')];
    return [...(clave ? [`${clave}:`] : []), ...valor.flatMap(v => plano(v, Array.isArray(v) ? 'fila' : '').map(l => `- ${l}`))];
  }
  return Object.entries(valor).filter(([k]) => k !== 'tipo').flatMap(([k, v]) => plano(v, k));
}

function guia(libro) {
  return [`# ${libro.capituloEtiqueta}`, `${libro.curso} · ${libro.asignatura}`, libro.fuenteMineduc ?? '',
    ...libro.paginas.flatMap(({ numero, tituloCorto, subtituloIndice, ...resto }) =>
      [`## ${numero}. ${tituloCorto}`, subtituloIndice ?? '', ...plano(resto)]),
  ].filter(Boolean).join('\n\n') + '\n';
}

function cargarIndiceMineduc() {
  const localDir = path.resolve('client/src/data/libros-mineduc');
  const dir = existsSync(localDir) ? localDir : path.join(repo, 'client/src/data/libros-mineduc');
  const indice = new Map();
  if (!existsSync(dir)) return indice;
  for (const archivo of readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    const cat = leer(path.join(dir, archivo));
    for (const libro of cat.asignaturas ?? []) {
      for (const [oaId, rango] of Object.entries(libro.oas ?? {})) {
        indice.set(oaId.toLowerCase(), { libro, rango });
      }
    }
  }
  return indice;
}

function asegurarPdfEnCache(libro) {
  const url = libro.pdfUrl;
  if (!url) throw new Salida(`El libro ${libro.codigoMineduc} no tiene pdfUrl configurada.`);
  if (!/^https?:\/\//i.test(url)) {
    const rutaLocal = url.startsWith('file://') ? fileURLToPath(url) : path.resolve(url);
    if (!existsSync(rutaLocal)) throw new Salida(`No existe el PDF local: ${rutaLocal}`);
    return rutaLocal;
  }
  const cacheDir = path.resolve('media-vortice/cache-libros');
  mkdirSync(cacheDir, { recursive: true });
  const destino = path.join(cacheDir, `${libro.codigoMineduc}.pdf`);
  if (existsSync(destino) && statSync(destino).size > 1024) return destino;
  const temp = `${destino}.tmp`;
  rmSync(temp, { force: true });
  const r = spawnSync('curl', [
    '-fsSL',
    '-A', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0 Safari/537.36',
    '-o', temp,
    url,
  ], { encoding: 'utf8' });
  if (r.status !== 0 || !existsSync(temp) || statSync(temp).size < 1024) {
    rmSync(temp, { force: true });
    throw new Salida(`No se pudo descargar ${url}: ${(r.stderr || '').trim()}`);
  }
  renameSync(temp, destino);
  return destino;
}

function recortarTramoPdf(oaId, claveTramo, libro, impDesde, impHasta, dirDestino) {
  const pdfDesde = impDesde + libro.desfase;
  const pdfHasta = impHasta + libro.desfase;
  const sufijo = claveTramo === 'completo' ? '' : `-${claveTramo}`;
  const destino = path.join(dirDestino, `mineduc-${oaId}${sufijo}.pdf`);
  const origen = asegurarPdfEnCache(libro);
  if (SIN_VALIDAR) {
    copyFileSync(origen, destino);
    return { archivo: destino, sha: createHash('sha256').update(readFileSync(destino)).digest('hex'), impDesde, impHasta, pdfDesde, pdfHasta };
  }
  const temp = `${destino}.tmp`;
  rmSync(temp, { force: true });
  const r = spawnSync('qpdf', ['--empty', '--pages', origen, `${pdfDesde}-${pdfHasta}`, '--', temp], { encoding: 'utf8' });
  if ((r.status !== 0 && r.status !== 3) || !existsSync(temp) || statSync(temp).size < 256) {
    rmSync(temp, { force: true });
    throw new Salida(`Error recortando ${libro.codigoMineduc} (págs. PDF ${pdfDesde}-${pdfHasta}) con qpdf: ${(r.stderr || '').trim()}`);
  }
  renameSync(temp, destino);
  return { archivo: destino, sha: createHash('sha256').update(readFileSync(destino)).digest('hex'), impDesde, impHasta, pdfDesde, pdfHasta };
}

function calcularTramosMineduc(oa, rango) {
  const mitades = oa.cortesVideo?.length === 2 ? oa.cortesVideo : dividirRango(rango.desde, rango.hasta, 2);
  const tercios = oa.cortesInfografia?.length === 3 ? oa.cortesInfografia : dividirRango(rango.desde, rango.hasta, 3);
  return {
    completo: [rango.desde, rango.hasta],
    v1: mitades[0],
    v2: mitades[1],
    i1: tercios[0],
    i2: tercios[1],
    i3: tercios[2],
  };
}

function validar(tipo, file) {
  const bytes = existsSync(file) ? statSync(file).size : 0;
  if (!bytes) throw new Salida(`Descarga vacía o ausente: ${file}`);
  if (SIN_VALIDAR) return;
  const { stream } = TIPOS[tipo];
  if (stream) {
    const info = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type', '-of', 'json', file], { encoding: 'utf8' });
    if (!JSON.parse(info).streams?.some(s => s.codec_type === stream)) throw new Salida(`Descarga sin pista de ${stream}: ${file}`);
  } else {
    execFileSync(process.execPath, ['--input-type=module', '-e', 'import s from "sharp"; await s(process.argv[1]).stats();', file], { cwd: repo });
  }
}

function main() {
  const { values: op, positionals } = parseArgs({ allowPositionals: true, options: {
    oa: { type: 'string' }, salida: { type: 'string' }, aplicar: { type: 'boolean' }, reintentar: { type: 'string', multiple: true }, 'sin-preparar': { type: 'boolean' },
    'permitir-guia-corta': { type: 'boolean' }, fuente: { type: 'string' }, paquete: { type: 'string' }, tipos: { type: 'string' },
  } });
  const [rutaLote] = positionals;
  if (!rutaLote || positionals.length > 1) {
    throw new Salida('Uso: node script/fabrica.mjs <lote.json> [--fuente mineduc|guia] [--paquete contenido|completo|clasico] [--tipos ...] [--oa <id>] [--aplicar] [--reintentar <id>:<pieza>] [--sin-preparar]');
  }
  if (op.aplicar && !SIN_VALIDAR && spawnSync('ffprobe', ['-version']).status !== 0) throw new Salida('Falta ffprobe: instala ffmpeg antes de usar --aplicar.');
  let lote = leer(rutaLote);
  const fuente = (op.fuente ?? lote.fuente ?? 'guia').toLowerCase();
  if (fuente !== 'guia' && fuente !== 'mineduc') throw new Salida(`--fuente inválida: "${fuente}". Usa "mineduc" o "guia".`);
  const paquete = (op.paquete ?? lote.paquete ?? 'clasico').toLowerCase();
  if (!Object.hasOwn(PAQUETES, paquete)) throw new Salida(`Paquete inválido: "${paquete}". Usa contenido, completo o clasico.`);
  const esContenido = paquete === PAQUETE_CONTENIDO;
  if ((esContenido || lote.paquete === PAQUETE_CONTENIDO) && (lote.paquete !== paquete || fuente !== 'mineduc')) {
    throw new Salida('El paquete contenido requiere un lote propio con fuente MINEDUC. Usa generar-lote-mineduc.mjs.');
  }
  const definiciones = esContenido ? TIPOS_CONTENIDO : TIPOS;
  if (fuente === 'mineduc' && op.aplicar && !SIN_VALIDAR && spawnSync('qpdf', ['--version']).status !== 0) {
    throw new Salida('Falta qpdf: instala qpdf para recortar páginas del libro MINEDUC.');
  }
  const tiposActivos = op.tipos
    ? op.tipos.split(',').map(t => t.trim()).filter(Boolean)
    : PAQUETES[paquete];
  const permitidos = esContenido ? PIEZAS_CONTENIDO : Object.keys(TIPOS);
  if (!tiposActivos.length || new Set(tiposActivos).size !== tiposActivos.length || tiposActivos.some(t => !permitidos.includes(t))) {
    throw new Salida(`--tipos inválidos: usa combinaciones de ${permitidos.join(', ')}.`);
  }
  if (!lote.curso || !lote.asignatura || !Array.isArray(lote.objetivos) ||
      lote.objetivos.some(oa => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(oa.id) || !oa.recursos)) throw new Salida('Datos del lote incompletos.');
  const objetivos = lote.objetivos.filter(oa => !op.oa || oa.id === op.oa);
  if (!objetivos.length) throw new Salida(`El lote no tiene el OA ${op.oa}.`);
  const indiceMineduc = fuente === 'mineduc' ? cargarIndiceMineduc() : null;

  const nombreLote = path.basename(rutaLote, '.json');
  const salida = op.salida ? path.resolve(op.salida) : esContenido
    ? path.join(path.dirname(path.resolve(rutaLote)), nombreLote)
    : path.resolve('media-vortice', `lote-${nombreLote.replace(/^lote-/, '')}`);
  const huellaSalida = createHash('sha256').update(salida).digest('hex').slice(0, 12);
  const carpetaNotebookLM = oaId => esContenido
    ? path.join(salida, 'notebooklm', oaId)
    : path.resolve('media-vortice/notebooklm', oaId);
  const rutaEstado = path.join(salida, 'fabrica-estado.json');
  if (esContenido && op.aplicar) reservarGeneracion(salida);
  const estado = existsSync(rutaEstado) ? leer(rutaEstado) : { pausaCupo: null, oas: {}, ...(esContenido && { paquete }) };
  if ((esContenido || estado.paquete === PAQUETE_CONTENIDO) && estado.paquete !== paquete) {
    throw new Salida('El directorio de salida pertenece a otro paquete. Usa otra ruta con --salida.');
  }
  const guardar = () => { mkdirSync(salida, { recursive: true }); escribir(rutaEstado, json(estado)); };
  const hoy = new Date().toLocaleDateString('sv');
  const pausa = !esContenido && estado.pausaCupo === hoy;
  let proximoReintento = null;
  const anotarReintento = fecha => { proximoReintento = Math.min(proximoReintento ?? fecha, fecha); };
  const bloqueosCupo = new Map();

  const reintentosConfirmados = new Set();
  for (const par of op.reintentar ?? []) {
    const [id, tipo] = par.split(':');
    const pieza = estado.oas[id]?.piezas[tipo];
    if (esContenido && pieza?.estado === 'solicitando') {
      reintentosConfirmados.add(par);
      continue;
    }
    if (pieza?.estado !== 'fallida') throw new Salida(`--reintentar ${par}: no hay una pieza fallida con ese nombre.`);
    delete estado.oas[id].piezas[tipo];
  }

  const usarOutroHorizontal = (paquete === 'clasico' || esContenido) && !op['sin-preparar'];
  const outro = (lote.outro ?? path.join(homedir(), 'Downloads/outro_vortice_16x9.mp4')).replace(/^~(?=\/)/, homedir());
  if (op.aplicar && usarOutroHorizontal && !esContenido && !existsSync(outro)) throw new Salida(`Falta el outro: ${outro}. Indica lote.outro o usa --sin-preparar.`);

  let respaldado = false;
  const cambiarLote = cambio => {
    const actual = leer(rutaLote);
    if (!cambio(actual)) return;
    if (!respaldado) { copyFileSync(rutaLote, `${rutaLote}.bak`); respaldado = true; }
    escribir(rutaLote, json(actual));
    lote = actual;
  };
  const anotar = (id, tipo, archivo) => cambiarLote(actual => {
    const recursos = actual.objetivos.find(oa => oa.id === id)?.recursos;
    if (!recursos || (recursos[tipo]?.archivo && (!esContenido || existsSync(recursos[tipo].archivo)))) return false;
    recursos[tipo] = { ...recursos[tipo], archivo };
    return true;
  });

  function nb(args, sirve) {
    const r = spawnSync(NOTEBOOKLM, args, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
    if (r.error) throw new Salida(`No se pudo ejecutar notebooklm: ${r.error.message}`);
    let dato = null;
    try { dato = JSON.parse(r.stdout); } catch { /* se clasifica abajo */ }
    if (dato && sirve(dato)) return dato;
    const detalle = dato ? [dato.code, dato.message, dato.error].filter(v => typeof v === 'string').join(' ') : `${r.stdout}\n${r.stderr}`.trim();
    if (SESION.test(detalle)) throw new Salida('Sesión de NotebookLM vencida: corre notebooklm login.');
    if (CUPO.test(detalle)) {
      if (!esContenido) {
        estado.pausaCupo = hoy;
        guardar();
      }
      const error = new Salida(`Cuota de NotebookLM: ${detalle}.`, 75);
      error.dato = dato;
      throw error;
    }
    throw new Salida(`Respuesta inesperada de notebooklm ${args.slice(0, 2).join(' ')} (código ${r.status}): ${(detalle || r.stdout).slice(0, 500)}`);
  }

  let uso;
  function consultarCuota() {
    try {
      uso = nb(['usage', '--categories', '--json'], d => typeof d.available === 'boolean');
      if (uso.available) {
        estado.pausaCupo = null;
        const ventanas = (uso.windows ?? []).map(w => `${w.kind}: ${w.used_percent}% usado`);
        if (ventanas.length) console.log(`Cuota de NotebookLM · ${ventanas.join(' · ')}`);
      }
    } catch (error) {
      if (error.codigo !== 75 && /Sesión de NotebookLM/.test(error.message)) throw error;
      uso = null;
      console.warn('No se pudo consultar la cuota de NotebookLM; se respetarán las respuestas del servicio.');
    }
  }

  const artefactos = (e, cli) => nb(['artifact', 'list', '-n', e.cuaderno, '--type', cli, '--json'],
    d => Array.isArray(d.artifacts)).artifacts;
  function guardarPedido(e, tipo, id) {
    e.piezas[tipo] = { estado: 'pedida', tareaId: id, artefactoId: null, archivo: null, pedidaEn: new Date().toISOString() };
    guardar();
  }
  function recuperar(oaId, e, tipo, recientes) {
    const p = e.piezas[tipo];
    const candidatos = candidatosAceptados(recientes, p.idsPrevios, e.piezas);
    if (candidatos.length > 1) {
      throw new Salida(`${oaId}: hay varios artefactos candidatos para ${tipo}. Verifica el cuaderno antes de volver a pedirlo.`);
    }
    if (candidatos.length === 0) return false;
    guardarPedido(e, tipo, candidatos[0].id);
    console.log(`${oaId}: ${tipo} recuperada con su identificador de NotebookLM.`);
    return true;
  }

  function pedirContenido(oa, e, tipo, fuenteId, prompt) {
    const { cli, flags } = definiciones[tipo];
    const categoria = categoriaDe(cli, flags);
    if (uso === undefined) consultarCuota();
    const bloqueadaHasta = bloqueosCupo.get(categoria) ?? proximaCuota(uso, categoria);
    if (bloqueadaHasta) {
      anotarReintento(bloqueadaHasta);
      return false;
    }
    let previos;
    try { previos = artefactos(e, cli); }
    catch (error) {
      if (error.codigo !== 75) throw error;
      anotarReintento(Date.now() + ESPERA_REINTENTO);
      return false;
    }
    e.piezas[tipo] = { estado: 'solicitando', idsPrevios: previos.map(a => a.id), solicitadaEn: new Date().toISOString(),
      reintentarDesde: null };
    guardar();
    try {
      const r = nb(['generate', cli, '-n', e.cuaderno, '-s', fuenteId, ...flags, '--language', 'es_419',
        '--prompt-file', prompt, '--no-wait', '--retry', '0', '--json'],
        d => typeof d.task_id === 'string' && d.task_id && !d.error && d.status !== 'failed');
      guardarPedido(e, tipo, r.task_id);
      return true;
    } catch (error) {
      if (error.codigo !== 75) throw error;
      // Una respuesta de cuota puede venir después de que el servicio aceptó la solicitud.
      const reintento = Date.now() + ESPERA_REINTENTO;
      e.piezas[tipo].reintentarDesde = reintento;
      guardar();
      if (typeof error.dato?.task_id === 'string' && error.dato.task_id && error.dato.status !== 'failed') {
        guardarPedido(e, tipo, error.dato.task_id);
      } else {
        try { recuperar(oa.id, e, tipo, artefactos(e, cli)); }
        catch (lectura) { if (lectura.codigo !== 75) throw lectura; }
      }
      consultarCuota();
      const siguiente = proximaCuota(uso, categoria) ?? reintento;
      bloqueosCupo.set(categoria, siguiente);
      anotarReintento(siguiente);
      console.log(`${oa.id}: cuota temporal para ${categoria}; se conservan las piezas aceptadas.`);
      return false;
    }
  }

  const comun = readFileSync(path.join(repo, 'docs/vortice/piloto/flujo-multimedia.txt'), 'utf8')
    .match(/Instrucción común para NotebookLM:\s*«([^»]+)»/)?.[1].replace(/\s+/g, ' ');
  if (fuente === 'guia' && !comun) throw new Salida('No se encontró la instrucción común en flujo-multimedia.txt.');

  let cuadernos = null;
  let espera = false;
  let porPedir = false;

  // Resuelve solicitudes interrumpidas antes de pedir otra pieza del mismo tipo.
  if (esContenido && op.aplicar) {
    for (const oa of objetivos) {
      const e = estado.oas[oa.id];
      for (const [tipo, p] of Object.entries(e?.piezas ?? {})) {
        if (!Object.hasOwn(definiciones, tipo) || p.estado !== 'solicitando') continue;
        const { cli } = definiciones[tipo];
        try {
          if (recuperar(oa.id, e, tipo, artefactos(e, cli))) continue;
        } catch (error) {
          if (error.codigo !== 75) throw error;
          anotarReintento(Date.now() + ESPERA_REINTENTO);
          continue;
        }
        const par = `${oa.id}:${tipo}`;
        if (!Number.isFinite(p.reintentarDesde) && !reintentosConfirmados.has(par)) {
          throw new Salida(`${par}: aceptación incierta. Verifica el cuaderno; si no existe la pieza, usa --reintentar ${par}.`);
        }
        const despues = p.reintentarDesde ?? Date.parse(p.solicitadaEn) + ESPERA_REINTENTO;
        if (Date.now() < despues) {
          anotarReintento(despues);
          continue;
        }
        delete e.piezas[tipo];
        guardar();
      }
    }
  }

  // Fase 1: preparar fuentes (guía o recortes PDF MINEDUC) y pedir todas las piezas faltantes.
  for (const oa of objetivos) {
    const previo = estado.oas[oa.id];
    const faltan = tiposActivos.filter(t => {
      const archivo = oa.recursos[t]?.archivo;
      return !previo?.piezas[t] && !(archivo && (!esContenido || existsSync(archivo))) && !oa.recursos[t]?.url;
    });

    if (fuente === 'mineduc') {
      const entrada = indiceMineduc.get(oa.id.toLowerCase());
      if (!entrada) {
        if (faltan.length) console.warn(`AVISO ${oa.id}: no tiene libro MINEDUC registrado. Se omite.`);
        continue;
      }
      const { libro, rango } = entrada;
      const tramos = esContenido ? paginasContenido(oa) : calcularTramosMineduc(oa, rango);
      let identidadFuente;
      if (esContenido) {
        if (oa.fuenteMineduc.codigo !== libro.codigoMineduc || tramos.completo[0] !== rango.desde || tramos.completo[1] !== rango.hasta) {
          throw new Salida(`${oa.id}: el tramo del lote difiere del catálogo MINEDUC. Vuelve a generar el lote.`);
        }
        identidadFuente = JSON.stringify([libro.codigoMineduc, libro.pdfUrl, libro.desfase, tramos]);
        if (previo && previo.identidadFuente !== identidadFuente) {
          throw new Salida(`${oa.id}: cambiaron las páginas del estado anterior. Usa otra ruta de salida para generar de nuevo.`);
        }
      }
      if (!faltan.length) continue;
      if (!op.aplicar) {
        const detalle = faltan.map(t => {
          const [d, h] = tramos[definiciones[t].tramo];
          return `${t}(pp.${d}-${h}→PDF ${d + libro.desfase}-${h + libro.desfase})`;
        }).join(', ');
        console.log(`${oa.id}: en seco (libro MINEDUC ${libro.codigoMineduc} pp. ${rango.desde}-${rango.hasta} -> PDF ${rango.desde + libro.desfase}-${rango.hasta + libro.desfase}), se pedirían: ${detalle}.`);
        continue;
      }
      if (pausa) { porPedir = true; continue; }
      if (esContenido) {
        if (uso === undefined) consultarCuota();
        const posibles = faltan.filter(tipo => {
          const { cli, flags } = definiciones[tipo];
          const categoria = categoriaDe(cli, flags);
          const bloqueo = Object.entries(previo?.piezas ?? {}).some(([otra, p]) =>
            p.estado === 'solicitando' && definiciones[otra]?.cli === cli);
          const siguiente = bloqueosCupo.get(categoria) ?? proximaCuota(uso, categoria);
          if (siguiente) anotarReintento(siguiente);
          return !bloqueo && !siguiente;
        });
        faltan.splice(0, faltan.length, ...posibles);
        if (!faltan.length) continue;
      }

      const dir = carpetaNotebookLM(oa.id);
      mkdirSync(dir, { recursive: true });
      const e = estado.oas[oa.id] ??= { cuaderno: null, fuentes: {}, piezas: {}, identidadFuente };
      e.fuentes ??= {};
      const tituloCuaderno = esContenido ? `Vórtice ${nombreLote} ${oa.id} · ${huellaSalida}` : `Vórtice MINEDUC ${oa.id}`;
      let fuenteBloqueada = false;
      try {
        if (!e.cuaderno) {
          cuadernos ??= nb(['list', '--json'], d => Array.isArray(d.notebooks)).notebooks;
          e.cuaderno = cuadernos.find(c => c.title === tituloCuaderno)?.id ?? nb(['create', tituloCuaderno, '--json'], d => typeof d.notebook?.id === 'string').notebook.id;
          guardar();
        }

        // Sube solo los tramos PDF necesarios para las piezas faltantes.
        const tramosNecesarios = [...new Set(faltan.map(t => definiciones[t].tramo))];
        for (const claveTramo of tramosNecesarios) {
          const [impDesde, impHasta] = tramos[claveTramo];
          let f = e.fuentes[claveTramo];
          if (!f?.fuenteId) {
            const recorte = recortarTramoPdf(oa.id, claveTramo, libro, impDesde, impHasta, dir);
            const rotulo = claveTramo === 'completo' ? 'completo' : claveTramo;
            const { source } = nb(
              ['source', 'add', recorte.archivo, '-n', e.cuaderno, '--type', 'file', '--title', `Libro MINEDUC ${oa.id} ${rotulo} (pp. ${impDesde}-${impHasta})`, '--timeout', '120', '--json'],
              d => typeof d.source?.id === 'string',
            );
            f = { sha: recorte.sha, fuenteId: source.id, lista: false, desde: impDesde, hasta: impHasta };
            e.fuentes[claveTramo] = f;
            guardar();
          }
          if (!f.lista) {
            const r = nb(['source', 'wait', f.fuenteId, '-n', e.cuaderno, '--timeout', '600', '--json'], d => ['ready', 'timeout', 'error', 'not_found'].includes(d.status));
            if (['error', 'not_found'].includes(r.status)) {
              delete e.fuentes[claveTramo];
              guardar();
              console.warn(`AVISO ${oa.id}: la fuente ${claveTramo} quedó en estado ${r.status} (${r.error ?? 'sin detalle'}). Repite el comando para volver a subirla.`);
              fuenteBloqueada = true;
              continue;
            }
            if (r.status === 'timeout') {
              console.log(`${oa.id}: la fuente ${claveTramo} sigue en proceso.`);
              espera = true;
              fuenteBloqueada = true;
              continue;
            }
            f.lista = true;
            guardar();
          }
        }
      } catch (error) {
        if (!esContenido || error.codigo !== 75) throw error;
        anotarReintento(Date.now() + ESPERA_REINTENTO);
        continue;
      }
      if (fuenteBloqueada) continue;

      for (const tipo of faltan) {
        const { cli, flags, linea, tramo } = definiciones[tipo];
        const f = e.fuentes[tramo];
        const [impDesde, impHasta] = tramos[tramo];
        const contexto = esContenido
          ? `Módulo ${lote.modulo} · Contenido: ${oa.tituloContenido}`
          : `${rango.unidad}, ${rango.leccion}, ${oa.id}: ${oa.titulo.join(' ')}`;
        const instruccion = `Usa solamente las páginas ${impDesde} a ${impHasta} del Texto del Estudiante oficial del MINEDUC de ${lote.curso}, ${lote.asignatura} (${contexto}). Explica en español latinoamericano, claro y cercano para el nivel del curso. Sigue la secuencia del libro, conserva sus definiciones, ejemplos, datos y resultados, e incluye una comprobación breve cuando el formato lo permita.`;
        const prompt = path.join(dir, `prompt-${tipo}.txt`);
        escribir(prompt, `${instruccion}\n${linea}\n`);
        if (esContenido) {
          if (!pedirContenido(oa, e, tipo, f.fuenteId, prompt)) continue;
        } else {
          const r = nb(['generate', cli, '-n', e.cuaderno, '-s', f.fuenteId, ...flags, '--language', 'es_419', '--prompt-file', prompt, '--no-wait', '--retry', '0', '--json'],
            d => typeof d.task_id === 'string' && d.task_id && !d.error && d.status !== 'failed');
          guardarPedido(e, tipo, r.task_id);
        }
        console.log(`${oa.id}: ${tipo} pedida (pp. ${impDesde}-${impHasta}).`);
      }
      continue;
    }

    // Modo guía propia (compatibilidad con piloto y pruebas existentes).
    const rutaLibro = path.resolve('client/src/data/libros', `${oa.id}.json`);
    if (!existsSync(rutaLibro)) {
      if (faltan.length) console.warn(`AVISO ${oa.id}: falta la guía ${rutaLibro}. Se omite.`);
      continue;
    }
    const libro = leer(rutaLibro);
    const texto = guia(libro);
    const sha = createHash('sha256').update(texto).digest('hex');
    if (previo?.guia?.fuenteId && previo.guia.sha !== sha) console.warn(`AVISO ${oa.id}: la guía cambió después de subirla. No se vuelve a subir.`);
    if (!faltan.length) continue;
    const paginas = libro.paginas.length;
    if (paginas < 8 && !op['permitir-guia-corta']) { console.warn(`AVISO ${oa.id}: guía de ${paginas} páginas: mínimo 8. No se pide nada.`); continue; }
    if (paginas > 10 && !oa.id.startsWith('len-')) console.warn(`AVISO ${oa.id}: guía de ${paginas} páginas: máximo recomendado 10.`);
    if (!op.aplicar) { console.log(`${oa.id}: en seco, se pedirían ${faltan.join(', ')}.`); continue; }
    if (pausa) { porPedir = true; continue; }

    const dir = path.resolve('media-vortice/notebooklm', oa.id);
    mkdirSync(dir, { recursive: true });
    const md = path.join(dir, `guia-${oa.id}.md`);
    escribir(md, texto);
    const e = estado.oas[oa.id] ??= { cuaderno: null, guia: null, piezas: {} };
    if (!e.cuaderno) {
      const titulo = `Vórtice ${oa.id}`;
      cuadernos ??= nb(['list', '--json'], d => Array.isArray(d.notebooks)).notebooks;
      e.cuaderno = cuadernos.find(c => c.title === titulo)?.id ?? nb(['create', titulo, '--json'], d => typeof d.notebook?.id === 'string').notebook.id;
      guardar();
    }
    if (!e.guia?.fuenteId) {
      const { source } = nb(['source', 'add', md, '-n', e.cuaderno, '--type', 'file', '--title', `Guía ${oa.id}`, '--timeout', '120', '--json'],
        d => typeof d.source?.id === 'string');
      e.guia = { sha, fuenteId: source.id, lista: false };
      guardar();
    }
    if (!e.guia.lista) {
      const r = nb(['source', 'wait', e.guia.fuenteId, '-n', e.cuaderno, '--timeout', '600', '--json'], d => ['ready', 'timeout', 'error', 'not_found'].includes(d.status));
      if (['error', 'not_found'].includes(r.status)) {
        e.guia = null;
        guardar();
        console.warn(`AVISO ${oa.id}: la guía quedó en estado ${r.status} (${r.error ?? 'sin detalle'}). Repite el comando para volver a subirla.`);
        continue;
      }
      if (r.status === 'timeout') { console.log(`${oa.id}: la guía sigue en proceso.`); espera = true; continue; }
      e.guia.lista = true;
      guardar();
    }
    const instruccion = comun.replace('[curso, asignatura, módulo y OA]', `${lote.curso}, ${lote.asignatura}, módulo ${lote.modulo} y ${oa.id} (${oa.titulo.join(' ')})`);
    for (const tipo of faltan) {
      const { cli, flags, linea } = TIPOS[tipo];
      const prompt = path.join(dir, `prompt-${tipo}.txt`);
      escribir(prompt, `${instruccion}\n${linea}\n`);
      const r = nb(['generate', cli, '-n', e.cuaderno, '-s', e.guia.fuenteId, ...flags, '--language', 'es_419', '--prompt-file', prompt, '--no-wait', '--retry', '0', '--json'],
        d => typeof d.task_id === 'string' && d.task_id && !d.error && d.status !== 'failed');
      e.piezas[tipo] = { estado: 'pedida', tareaId: r.task_id, artefactoId: null, archivo: null, pedidaEn: new Date().toISOString() };
      guardar();
      console.log(`${oa.id}: ${tipo} pedida.`);
    }
  }

  // Fase 2: esperar y descargar todas las piezas pedidas.
  for (const oa of objetivos) {
    const e = estado.oas[oa.id];
    for (const [tipo, p] of Object.entries(e?.piezas ?? {})) {
      if (!Object.hasOwn(TIPOS, tipo) || (esContenido && !tiposActivos.includes(tipo))) continue;
      if (p.estado === 'descargada' && existsSync(p.archivo)) { if (op.aplicar) anotar(oa.id, tipo, p.archivo); continue; }
      if (p.estado === 'solicitando') continue;
      if (p.estado === 'fallida') { console.warn(`AVISO ${oa.id}: ${tipo} fallida. Usa --reintentar ${oa.id}:${tipo}.`); continue; }
      if (!op.aplicar) { console.log(`${oa.id}: en seco, ${tipo} pendiente de descarga.`); continue; }
      let r;
      try {
        r = nb(['artifact', 'poll', p.tareaId, '-n', e.cuaderno, '--json'], d => typeof d.task_id === 'string' && typeof d.status === 'string');
        if (!pausa && ['pending', 'in_progress'].includes(r.status)) {
          r = nb(['artifact', 'wait', p.tareaId, '-n', e.cuaderno, '--timeout', '1800', '--interval', '30', '--json'],
            d => typeof d.artifact_id === 'string' && ['completed', 'failed', 'timeout'].includes(d.status));
        }
      } catch (error) {
        if (!esContenido || error.codigo !== 75) throw error;
        anotarReintento(Date.now() + ESPERA_REINTENTO);
        continue;
      }
      if (r.status === 'failed') {
        if (esContenido && CUPO.test(r.error ?? '')) {
          if (!uso) consultarCuota();
          const { cli, flags } = definiciones[tipo];
          const categoria = categoriaDe(cli, flags);
          anotarReintento(proximaCuota(uso, categoria) ?? Date.now() + ESPERA_REINTENTO);
          delete e.piezas[tipo];
          guardar();
          continue;
        }
        p.estado = 'fallida';
        if (CUPO.test(r.error ?? '')) estado.pausaCupo = hoy;
        guardar();
        console.warn(`AVISO ${oa.id}: ${tipo} fallida (${r.error ?? 'sin detalle'}).`);
        continue;
      }
      if (r.status !== 'completed') { console.log(`${oa.id}: ${tipo} en espera (${r.status}).`); espera = true; continue; }
      const { cli, ext } = definiciones[tipo];
      const dir = carpetaNotebookLM(oa.id);
      mkdirSync(dir, { recursive: true });
      const final = path.join(dir, `${oa.id}_${tipo}.${ext}`);
      const temp = path.join(dir, `${oa.id}_${tipo}.tmp.${ext}`);
      p.artefactoId = r.artifact_id ?? r.task_id;
      rmSync(temp, { force: true });
      try {
        nb(['download', cli, temp, '-n', e.cuaderno, '-a', p.artefactoId, '--no-clobber', '--json'], d => d.status === 'downloaded' && !d.error);
        validar(tipo, temp);
        if (esContenido && !SIN_VALIDAR && cli === 'video') validarVideoHorizontal(temp);
        renameSync(temp, final);
      } catch (error) {
        if (esContenido && error.codigo === 75) {
          anotarReintento(Date.now() + ESPERA_REINTENTO);
          continue;
        }
        if (!error.videoVertical) throw error;
        p.estado = 'fallida';
        guardar();
        console.warn(`AVISO ${oa.id}: ${tipo} fue generado en orientación incorrecta. Usa --reintentar ${oa.id}:${tipo}.`);
        continue;
      } finally { rmSync(temp, { force: true }); }
      Object.assign(p, { estado: 'descargada', archivo: final });
      guardar();
      anotar(oa.id, tipo, final);
      console.log(`${oa.id}: ${tipo} descargada en ${final}`);
    }
  }

  if (!op.aplicar) { console.log('En seco: no se llamó a notebooklm ni se escribieron archivos. Agrega --aplicar para ejecutar.'); return 0; }
  if (op.reintentar) guardar();
  if (!esContenido && estado.pausaCupo === hoy && (porPedir || espera || !pausa)) {
    console.log('Pausa por cupo diario: repite mañana el mismo comando.');
    return 75;
  }
  if (espera) console.log('Quedan piezas en espera: repite el mismo comando más tarde.');
  let pendientesContenido = false;
  if (esContenido) {
    const faltan = lote.objetivos.filter(oa => !op.oa || oa.id === op.oa).flatMap(oa =>
      tiposActivos.filter(tipo => !oa.recursos[tipo]?.url && !existsSync(oa.recursos[tipo]?.archivo ?? ''))
        .map(tipo => [oa.id, tipo, estado.oas[oa.id]?.piezas[tipo]?.estado]));
    pendientesContenido = faltan.length > 0;
    if (espera || faltan.some(([, , estadoPieza]) => estadoPieza === 'pedida')) {
      anotarReintento(Date.now() + ESPERA_REINTENTO);
    }
    estado.proximoReintento = pendientesContenido && proximoReintento ? new Date(proximoReintento).toISOString() : null;
    if (pendientesContenido || existsSync(rutaEstado)) guardar();
    if (pendientesContenido) console.log(`Piezas pendientes: ${faltan.map(([id, tipo]) => `${id}:${tipo}`).join(', ')}.`);
    if (faltan.some(([, , estadoPieza]) => estadoPieza === 'fallida')) {
      throw new Salida('Hay piezas fallidas. Corrígelas o usa --reintentar antes de publicar.');
    }
    if (pendientesContenido && !proximoReintento) throw new Salida('Hay piezas sin fuente apta para generar.');
  }
  if (op['sin-preparar']) return pendientesContenido ? 75 : 0;

  if (usarOutroHorizontal && existsSync(outro)) {
    cambiarLote(actual => !actual.outro && (actual.outro = outro));
  }
  const prepararArgs = [path.join(repo, 'script/preparar-lote-vortice.mjs'), path.resolve(rutaLote), salida];
  if (op.oa) prepararArgs.push('--oa', op.oa);
  const preparar = spawnSync(process.execPath, prepararArgs, { stdio: 'inherit' });
  if (preparar.status !== 0) throw new Salida('Falló la preparación del lote.');
  const registro = path.join(salida, 'registro.json');
  const subir = Object.entries(leer(registro)).filter(([id]) => !op.oa || id === op.oa).flatMap(([id, fila]) => Object.entries(fila.recursos)
    .filter(([, r]) => r.destino === 'youtube_no_listado' && r.estado === 'listo_para_subir')
    .map(([tipo, r]) => [
      `${id} · ${tipo}`,
      'Canal YouTube: @barkleyonline1',
      'Visibilidad: Oculto',
      `Archivo: ${r.archivo}`,
      `Miniatura: ${r.miniatura}`,
      `Título: ${tituloYouTube(tipo, fila.titulo, lote.paquete)}`,
      `Registrar: node script/preparar-lote-vortice.mjs ${rutaLote} --enlace ${id} ${tipo} https://youtu.be/<id>`,
    ].join('\n')));
  const lista = path.join(salida, 'subir-youtube.txt');
  const cabeceraYt = '=== SUBIR COMO OCULTO AL CANAL OFICIAL DE YOUTUBE DE BARKLEY (@barkleyonline1) ===\n\n';
  escribir(lista, subir.length ? `${cabeceraYt}${subir.join('\n\n')}\n` : 'No hay piezas pendientes de subir a YouTube.\n');
  if (pendientesContenido) {
    console.log(`Reanudación prevista: ${estado.proximoReintento}. Repite el mismo comando para completar el lote.`);
    return 75;
  }
  console.log(`Paso siguiente: sube como OCULTO al canal de YouTube de Barkley (@barkleyonline1) lo indicado en ${lista}, registra cada enlace y publica con:\nnode --import tsx script/publicar-media.ts --lote ${registro}`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = error.codigo === 75 ? 75 : 1;
  }
}
