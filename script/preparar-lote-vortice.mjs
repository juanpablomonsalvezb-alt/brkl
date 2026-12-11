import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { PAQUETE_CONTENIDO, PIEZAS_CONTENIDO, paginasContenido, validarVideoHorizontal } from './fabrica-contenido.mjs';

// Uso: node script/preparar-lote-vortice.mjs <lote.json> [directorio de salida]
const [, , input, dirSalida, ...opciones] = process.argv;
if (!input) throw Error('Indica un JSON con curso, asignatura, módulo y objetivos.');
const lote = JSON.parse(readFileSync(input, 'utf8'));
const esContenido = lote.paquete === PAQUETE_CONTENIDO;
const output = dirSalida ?? (esContenido
  ? path.join(path.dirname(input), path.basename(input, '.json'))
  : 'media-vortice/lote-preparado');
if (esContenido && lote.fuente !== 'mineduc') throw Error('El paquete contenido requiere fuente MINEDUC.');
if (output === '--enlace') {
  const [, , , , id, tipo, urlCruda] = process.argv;
  const objetivo = lote.objetivos.find(oa => oa.id === id);
  const ytMatch = (urlCruda ?? '').match(/^https:\/\/(?:youtu\.be\/|(?:www\.)?youtube\.com\/(?:shorts\/|watch\?v=))([\w-]{11})(?:[?&].*)?$/);
  const url = ytMatch ? `https://youtu.be/${ytMatch[1]}` : null;
  const youtube = esContenido ? ['video1', 'video2', 'podcast'] : ['video', 'video1', 'video2', 'podcast'];
  if (!objetivo || !youtube.includes(tipo) || !url || (esContenido && /\/shorts\//i.test(urlCruda))) {
    throw Error('Usa --enlace <oa_id> <video|video1|video2|podcast> https://youtu.be/<id>.');
  }
  const recurso = objetivo.recursos[tipo] ?? {};
  if (recurso.url && recurso.url !== url) throw Error(`${id} ya tiene otro enlace de ${tipo}. Revisa el lote antes de reemplazarlo.`);
  objetivo.recursos[tipo] = { ...recurso, url };
  writeFileSync(`${input}.tmp`, `${JSON.stringify(lote, null, 2)}\n`);
  renameSync(`${input}.tmp`, input);
  console.log(`${id}: enlace de ${tipo} guardado (${url}).`);
  process.exit(0);
}
const { curso, asignatura, modulo, objetivos } = lote;
const paleta = JSON.parse(readFileSync(new URL('../docs/vortice/piloto/colores-portadas.json', import.meta.url), 'utf8'));
const clave = nombre => String(nombre).normalize('NFC').toLowerCase().replace(/[º°.]/g, '').replace(/\s+/g, ' ').trim();
const color = (grupo, nombre, campo) => {
  const valor = lote[campo] ?? Object.entries(paleta[grupo]).find(([n]) => clave(n) === clave(nombre))?.[1];
  if (nombre && !valor) throw Error(`Sin color para "${nombre}": indica ${campo} en el lote o agrégalo a colores-portadas.json.`);
  return valor;
};
const colorCurso = color('cursos', curso, 'colorCurso');
const colorAsignatura = color('asignaturas', asignatura, 'colorAsignatura');
const plantilla = 'barkley-v5';
const esPaqueteCompleto = !esContenido && ( lote.paquete === 'completo' || objetivos.some(oa => oa.recursos && ('video1' in oa.recursos || 'video2' in oa.recursos || 'infografia1' in oa.recursos)));
const tipos = esContenido ? PIEZAS_CONTENIDO : esPaqueteCompleto
  ? ['video1', 'video2', 'podcast', 'infografia1', 'infografia2', 'infografia3']
  : ['video', 'podcast', 'infografia'];
const ids = new Set();
if (!curso || !asignatura || !Number.isInteger(modulo) || modulo < 1 || !Array.isArray(objetivos) || !objetivos.length ||
    ![colorCurso, colorAsignatura].every(color => /^#[\da-f]{6}$/i.test(color))) throw Error('Datos del lote incompletos.');
for (const oa of objetivos) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(oa.id) || ids.has(oa.id) || !Array.isArray(oa.titulo) ||
      !oa.titulo.length || oa.titulo.length > 3 || oa.titulo.some(l => typeof l !== 'string' || !l.trim()) ||
      !oa.recursos || Object.keys(oa.recursos).some(k => !tipos.includes(k) && k !== 'presentacion')) throw Error(`Revisa el OA ${oa.id}.`);
  if (esContenido) {
    if (typeof oa.tituloContenido !== 'string' || !oa.tituloContenido.trim()) throw Error(`${oa.id}: falta tituloContenido.`);
    paginasContenido(oa);
  }
  ids.add(oa.id);
  for (const r of Object.values(oa.recursos)) {
    if (r?.url && (new URL(r.url).protocol !== 'https:' || (esContenido && /\/shorts\//i.test(r.url)))) {
      throw Error(`${oa.id}: indica un enlace HTTPS de una pieza con el formato del lote.`);
    }
  }
}

const [filtro, oaId] = opciones;
if (opciones.length && (opciones.length !== 2 || filtro !== '--oa' || !ids.has(oaId))) {
  throw Error('Usa <lote.json> <directorio de salida> [--oa <id presente en el lote>].');
}
const seleccion = objetivos.filter(oa => !oaId || oa.id === oaId);
const raiz = path.resolve(output);
const registro = path.join(raiz, 'registro.json');
const anterior = existsSync(registro) ? JSON.parse(readFileSync(registro, 'utf8')) : {};
if (Object.values(anterior).some(fila => (fila.paquete === PAQUETE_CONTENIDO) !== esContenido)) {
  throw Error('El registro de salida pertenece a otro paquete. Indica otro directorio.');
}
const logo = await sharp('client/public/logos/barkley_isotipo_B_navy.svg').trim().resize(60, 60, { fit: 'inside' }).png().toBuffer();
const xml = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const hash = data => createHash('sha256').update(data).digest('hex');
const huella = value => hash(JSON.stringify(value));
const ffprobe = file => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type:format=duration', '-of', 'json', file], { encoding: 'utf8' }));

async function portada(dest, titulo, podcast, etiqueta) {
  const icono = podcast ? `<g transform="translate(858 420) scale(2.59)" fill="none" stroke="#FFF4E9" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 36v-5a26 26 0 0 1 52 0v5"/><rect x="3" y="32" width="13" height="22" rx="5"/><rect x="44" y="32" width="13" height="22" rx="5"/></g><text x="873" y="613" font-size="28" letter-spacing="3">PODCAST</text>` : '';
  const size = Math.min(73, Math.floor(1490 / Math.max(...titulo.map(l => l.length))));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
    <rect width="1280" height="720" fill="${podcast ? '#5022B8' : '#0B1120'}"/>
    <path fill="${colorCurso}" d="M1170 0h110v335l-110 110z"/>
    <path fill="${colorAsignatura}" d="M1280 382v338h-338z"/>
    <path fill="none" stroke="${podcast ? '#754AD9' : '#25354F'}" stroke-width="2" d="M1040 0v265m0 50v105M0 638h990"/>
    <rect x="79" y="63" width="72" height="68" rx="12" fill="#F6F5EF"/>
    <g font-family="Helvetica, sans-serif" font-weight="700" fill="#FFF4E9">
      <text x="172" y="109" font-size="28" letter-spacing="3">BARKLEY INSTITUTO</text>
      <text x="80" y="216" font-size="32" fill="${colorCurso}">${xml(curso)}</text>
      <text x="322" y="216" font-size="${Math.min(32, Math.floor(1250 / asignatura.length))}" fill="${colorAsignatura}">${xml(asignatura)}</text>
      <text x="80" y="350" font-size="${size}">${titulo.map((l, i) => `<tspan x="80" dy="${i ? Math.min(88, size + 14) : 0}">${xml(l)}</tspan>`).join('')}</text>
      <text x="82" y="573" font-size="31" letter-spacing="2">${xml(etiqueta ?? `MÓDULO ${modulo}`)}</text>${icono}
    </g>
  </svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: logo, left: 85, top: 67 }]).jpeg({ quality: 92 }).toFile(dest);
}

async function producir(tipo, archivo, dest, miniatura, outro, recurso) {
  if (tipo.startsWith('infografia')) {
    await sharp(archivo).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 91 }).toFile(dest);
  } else if (tipo === 'podcast') {
    const original = ffprobe(archivo);
    const duracion = Number(original.format.duration);
    if (!Number.isFinite(duracion) || duracion <= 0) throw Error(`Audio sin duración válida: ${archivo}`);
    execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-loop', '1', '-framerate', '2', '-i', miniatura, '-i', archivo,
      '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-threads', '2', '-preset', 'ultrafast', '-tune', 'stillimage', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', '-t', String(duracion), dest], { stdio: 'inherit' });
    const mp4 = ffprobe(dest);
    if (!['audio', 'video'].every(t => mp4.streams.some(s => s.codec_type === t)) ||
        Math.abs(Number(mp4.format.duration) - duracion) > 2) throw Error(`Duración incorrecta: ${archivo}`);
  } else if (outro) {
    const duracion = Number(ffprobe(archivo).format.duration);
    const corte = recurso.corteFin ?? duracion;
    if (!Number.isFinite(corte) || corte < 1 || corte > duracion) throw Error(`Corte inválido: ${archivo}`);
    const recorte = recurso.recorte;
    if (recorte && (!Array.isArray(recorte) || recorte.length !== 4 || !recorte.every(n => Number.isInteger(n) && n >= 0))) throw Error(`Recorte inválido: ${archivo}`);
    const margen = recorte ? `crop=${recorte.join(':')},` : '';
    const video = 'scale=1920:1080:force_original_aspect_ratio=decrease:flags=lanczos,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x0B1120,setsar=1,fps=24,format=yuv420p,setpts=PTS-STARTPTS';
    const audio = 'aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS';
    const filtros = `[0:v]trim=end=${corte},${margen}${video},fade=t=out:st=${corte - 0.18}:d=0.18:color=white[v0];[1:v]${video}[v1];[0:a]atrim=end=${corte},${audio},afade=t=out:st=${corte - 0.12}:d=0.12[a0];[1:a]${audio}[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]`;
    execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-i', archivo, '-i', outro, '-filter_complex_threads', '2', '-filter_complex', filtros,
      '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-threads', '4', '-preset', 'ultrafast', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', dest], { stdio: 'inherit' });
    const esperado = corte + Number(ffprobe(outro).format.duration);
    if (Math.abs(Number(ffprobe(dest).format.duration) - esperado) > 1) throw Error(`Duración incorrecta al añadir el outro: ${archivo}`);
  } else {
    if (!ffprobe(archivo).streams.some(s => s.codec_type === 'video')) throw Error(`Video no válido: ${archivo}`);
    copyFileSync(archivo, dest);
  }
}

for (const oa of seleccion) {
  const dir = path.join(raiz, oa.id);
  mkdirSync(dir, { recursive: true });
  const titulo = esContenido
    ? `Módulo ${modulo} · Contenido: ${oa.tituloContenido.trim()}`
    : `${oa.titulo.join(' ')} | ${asignatura} ${curso} · Módulo ${modulo}`;
  const identidadBase = [plantilla, logo.toString('base64'), curso, asignatura, colorCurso, colorAsignatura, modulo, oa.titulo];
  const tramos = esContenido ? paginasContenido(oa) : null;
  const fila = { titulo, ...(tramos && { paquete: PAQUETE_CONTENIDO, fuenteMineduc: oa.fuenteMineduc, cortesVideo: [tramos.v1, tramos.v2] }), recursos: {} };
  for (const tipo of tipos) {
    const recurso = oa.recursos[tipo] ?? {};
    const esVideoDoble = tipo === 'video1' || tipo === 'video2';
    const esVideoHorizontal = tipo === 'video' || (esContenido && esVideoDoble);
    const parte = tipo.endsWith('1') ? 1 : 2;
    const paginas = tramos?.[tipo === 'podcast' ? 'completo' : `v${parte}`];
    const destino = ['video', 'video1', 'video2', 'podcast'].includes(tipo) ? 'youtube_no_listado' : 'almacenamiento_https';
    const miniatura = destino === 'youtube_no_listado' ? path.join(dir, `portada-${tipo}.jpg`) : null;
    const tituloPortada = esContenido
      ? [`Contenido: ${oa.titulo[0]}`, ...oa.titulo.slice(1)]
      : esVideoDoble ? [...oa.titulo.slice(0, 2), `Parte ${parte} de 2`] : oa.titulo;
    const etiqueta = esContenido ? `Módulo ${modulo}${esVideoDoble ? ` · Video ${parte} de 2` : ''}` : undefined;
    const identidad = huella(esContenido ? [...identidadBase, titulo, etiqueta, oa.fuenteMineduc, paginas] : identidadBase);
    const datos = { destino, miniatura, identidad, ...(paginas && { paginas }), url: recurso.url ?? null };
    if (miniatura && (anterior[oa.id]?.recursos[tipo]?.identidad !== identidad || !existsSync(miniatura))) {
      const temp = `${miniatura}.tmp.jpg`;
      await portada(temp, tituloPortada, tipo === 'podcast', etiqueta);
      renameSync(temp, miniatura);
    }
    if (!recurso.archivo || !existsSync(recurso.archivo)) {
      if (esContenido && esVideoDoble && recurso.url) throw Error(`${oa.id}: falta el archivo horizontal de ${tipo} para comprobar su orientación.`);
      fila.recursos[tipo] = { ...datos, estado: recurso.url ? 'enlace_registrado' : 'falta_fuente' };
      continue;
    }
    const fuente = path.resolve(recurso.archivo);
    if (esContenido && esVideoDoble) validarVideoHorizontal(fuente, recurso.recorte);
    if (esContenido && tipo.startsWith('infografia')) {
      const { width, height } = await sharp(fuente).metadata();
      if (!(width > height)) throw Error(`${oa.id}: se requiere una infografía horizontal en ${tipo}.`);
    }
    const necesitaOutro = esVideoHorizontal && recurso.outroConfirmado !== true && (esContenido || !recurso.url);
    const outro = necesitaOutro ? lote.outro : null;
    if (necesitaOutro && !outro) throw Error(`Indica el outro del lote o confirma que ${oa.id} (${tipo}) ya lo tiene.`);
    const firma = huella([identidad, tipo, hash(readFileSync(fuente)), outro ? [hash(readFileSync(outro)), recurso.corteFin, recurso.recorte] : null]);
    const ext = tipo.startsWith('infografia') ? 'webp' : 'mp4';
    const final = path.join(dir, `${tipo}.${ext}`);
    if (anterior[oa.id]?.recursos[tipo]?.firma !== firma || !existsSync(final)) {
      const temp = path.join(dir, `${tipo}.tmp.${ext}`);
      try { await producir(tipo, fuente, temp, miniatura, outro, recurso); renameSync(temp, final); }
      finally { rmSync(temp, { force: true }); }
    }
    fila.recursos[tipo] = { ...datos, estado: recurso.url ? 'enlace_registrado' : 'listo_para_subir', archivo: final,
      bytes: statSync(final).size, firma, ...(esContenido && esVideoDoble && { orientacion: 'horizontal' }) };
  }
  anterior[oa.id] = fila;
  writeFileSync(`${registro}.tmp`, `${JSON.stringify(anterior, null, 2)}\n`);
  renameSync(`${registro}.tmp`, registro);
  console.log(`${oa.id}: ${Object.entries(fila.recursos).map(([tipo, r]) => `${tipo}=${r.estado}`).join(', ')}`);
}
