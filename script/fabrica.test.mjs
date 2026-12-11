import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));

function escenario(ids) {
  const dir = mkdtempSync(path.join(tmpdir(), 'fabrica-'));
  mkdirSync(path.join(dir, 'client/src/data/libros'), { recursive: true });
  const libro = (id, texto, n = 8) => writeFileSync(path.join(dir, 'client/src/data/libros', `${id}.json`), JSON.stringify({
    curso: '5.º Básico', asignatura: 'Matemática', capituloEtiqueta: 'Capítulo 1',
    paginas: Array.from({ length: n }, (_, i) => ({ numero: i + 1, tituloCorto: 'Título', textoVoz: texto, bloques: [{ tipo: 'tabla', columnas: ['A', 'B'], filas: [['uno', 'dos']] }] })),
  }));
  ids.forEach(id => libro(id, 'Contenido'));
  const lote = path.join(dir, 'lote-x.json');
  writeFileSync(lote, JSON.stringify({ curso: '5.º básico', asignatura: 'Matemática', modulo: 1, objetivos: ids.map(id => ({ id, titulo: [id], recursos: {} })) }));
  const log = path.join(dir, 'llamadas.log');
  writeFileSync(log, '');
  const rutaEstado = path.join(dir, 'media-vortice/lote-x/fabrica-estado.json');
  return {
    dir, libro, rutaEstado,
    lote: () => JSON.parse(readFileSync(lote, 'utf8')),
    estado: () => JSON.parse(readFileSync(rutaEstado, 'utf8')),
    llamadas: () => readFileSync(log, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)),
    correr: (args = ['--aplicar', '--sin-preparar'], env = {}) => spawnSync(process.execPath, [path.join(aqui, 'fabrica.mjs'), lote, ...args], {
      cwd: dir, encoding: 'utf8', env: { ...process.env, NOTEBOOKLM_BIN: path.join(aqui, 'prueba/notebooklm-falso.mjs'), FALSO_LOG: log, FABRICA_PRUEBA_SIN_VALIDAR: '1', ...env },
    }),
  };
}
const contar = (llamadas, comando) => llamadas.filter(a => a[0] === comando).length;

test('en seco no llama a notebooklm ni escribe', () => {
  const e = escenario(['oa-a']);
  const r = e.correr([]);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(e.llamadas().length, 0);
  assert.ok(!existsSync(path.join(e.dir, 'media-vortice')));
});

test('cupo, reanudación, repetición y guía cambiada', () => {
  const e = escenario(['oa-a', 'oa-b']);
  const piezas = () => Object.values(e.estado().oas).flatMap(oa => Object.values(oa.piezas));

  assert.equal(e.correr(undefined, { FALSO_CUPO: 'generate:2' }).status, 75);
  assert.deepEqual(piezas().map(p => p.estado), ['pedida']);
  const primera = piezas()[0].tareaId;

  let antes = e.llamadas().length;
  assert.equal(e.correr().status, 75);
  assert.deepEqual([...new Set(e.llamadas().slice(antes).map(a => a.slice(0, 2).join(' ')))], ['artifact poll']);

  writeFileSync(e.rutaEstado, JSON.stringify({ ...e.estado(), pausaCupo: '2000-01-01' }));
  antes = e.llamadas().length;
  const r = e.correr();
  assert.equal(r.status, 0, r.stderr);
  assert.equal(contar(e.llamadas().slice(antes), 'generate'), 5);
  assert.equal(piezas().filter(p => p.estado === 'descargada').length, 6);
  assert.equal(piezas()[0].tareaId, primera);
  for (const oa of e.lote().objetivos) {
    for (const recurso of Object.values(oa.recursos)) assert.ok(path.isAbsolute(recurso.archivo) && existsSync(recurso.archivo));
    assert.equal(Object.keys(oa.recursos).length, 3);
  }
  assert.match(readFileSync(path.join(e.dir, 'media-vortice/notebooklm/oa-a/guia-oa-a.md'), 'utf8'), /A \| B[\s\S]*uno \| dos/);

  antes = e.llamadas().length;
  assert.equal(e.correr().status, 0);
  assert.equal(e.llamadas().length, antes);

  e.libro('oa-a', 'Otro contenido');
  const cambiada = e.correr();
  assert.equal(cambiada.status, 0);
  assert.match(cambiada.stderr, /la guía cambió/);
  assert.equal(e.llamadas().length, antes);
});

test('cuaderno existente no se crea de nuevo', () => {
  const e = escenario(['oa-a']);
  const r = e.correr(undefined, { FALSO_CUADERNOS: 'Vórtice oa-a' });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(contar(e.llamadas(), 'create'), 0);
  assert.equal(e.estado().oas['oa-a'].cuaderno, 'existente-0');
});

for (const status of ['error', 'not_found']) {
  test(`fuente en estado ${status}: se descarta, los demás OA siguen y se vuelve a subir`, () => {
    const e = escenario(['oa-a', 'oa-b']);
    const r = e.correr(undefined, { FALSO_GUIA: status });
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stderr, new RegExp(`oa-a: la guía quedó en estado ${status}`));
    assert.equal(e.estado().oas['oa-a'].guia, null);
    assert.equal(contar(e.llamadas(), 'generate'), 3);
    assert.equal(e.correr().status, 0);
    assert.equal(e.llamadas().filter(a => a[0] === 'source' && a[1] === 'add').length, 3);
    assert.equal(contar(e.llamadas(), 'generate'), 6);
  });
}

test('sin la variable de prueba, una descarga inválida no se da por buena', () => {
  const e = escenario(['oa-a']);
  // Sin ffprobe falla al comprobarlo al inicio; con ffprobe, al validar la descarga.
  assert.equal(e.correr(undefined, { FABRICA_PRUEBA_SIN_VALIDAR: '' }).status, 1);
  assert.ok(!e.lote().objetivos[0].recursos.video?.archivo);
});

test('guía de menos de 8 páginas no pide nada y los demás OA siguen', () => {
  const e = escenario(['oa-a', 'oa-b']);
  e.libro('oa-a', 'Corta', 7);
  const seco = e.correr([]);
  assert.match(seco.stderr, /oa-a: guía de 7 páginas: mínimo 8/);
  assert.doesNotMatch(seco.stdout, /oa-a: en seco/);
  const r = e.correr();
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stderr, /mínimo 8/);
  assert.equal(contar(e.llamadas(), 'create'), 1);
  assert.equal(contar(e.llamadas(), 'generate'), 3);
  assert.deepEqual(Object.keys(e.estado().oas), ['oa-b']);
});

test('Lenguaje puede pasar de 10 páginas sin aviso', () => {
  const e = escenario(['len-a', 'oa-a']);
  e.libro('len-a', 'Larga', 12);
  e.libro('oa-a', 'Larga', 12);
  const r = e.correr([]);
  assert.match(r.stderr, /oa-a: guía de 12 páginas: máximo recomendado 10/);
  assert.doesNotMatch(r.stderr, /len-a/);
});

test('portadas: colores por tabla, respeta los del lote y avisa si faltan', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'colores-'));
  symlinkSync(path.join(aqui, '../client'), path.join(dir, 'client'));
  const preparar = (nombre, extra) => {
    writeFileSync(path.join(dir, `${nombre}.json`), JSON.stringify({ curso: '5° Básico', asignatura: 'MATEMÁTICA', modulo: 1,
      objetivos: [{ id: 'oa-a', titulo: ['Prueba'], recursos: {} }], ...extra }));
    const r = spawnSync(process.execPath, [path.join(aqui, 'preparar-lote-vortice.mjs'), `${nombre}.json`, nombre], { cwd: dir, encoding: 'utf8' });
    return { ...r, identidad: r.status === 0 && JSON.parse(readFileSync(path.join(dir, nombre, 'registro.json'), 'utf8'))['oa-a'].recursos.video.identidad };
  };
  const tabla = preparar('tabla', {});
  assert.equal(tabla.status, 0, tabla.stderr);
  const explicito = (colorCurso) => preparar('lote', { curso: '5° Básico', colorCurso, colorAsignatura: '#FFCD77' }).identidad;
  assert.equal(explicito('#70E0C1'), tabla.identidad);
  assert.notEqual(explicito('#000000'), tabla.identidad);
  assert.match(preparar('falta', { asignatura: 'Filosofía' }).stderr, /Sin color para "Filosofía"/);
});

test('modo fuente mineduc: recorta PDF oficial del OA, arma prompt del libro y respeta --tipos', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'fabrica-mineduc-'));
  mkdirSync(path.join(dir, 'client/src/data/libros-mineduc'), { recursive: true });
  const pdfFalso = path.join(dir, 'MATSM26E7B.pdf');
  writeFileSync(pdfFalso, '%PDF-1.4\ncontenido simulado libro mineduc\n');
  writeFileSync(path.join(dir, 'client/src/data/libros-mineduc/7b.json'), JSON.stringify({
    curso: '7b',
    asignaturas: [{
      libroId: 'mat-7b-mineduc-2026',
      asignaturaSlug: 'matematica',
      titulo: 'Texto del Estudiante · Matemática 7.º Básico',
      codigoMineduc: 'MATSM26E7B',
      editorial: 'SM',
      pdfUrl: pdfFalso,
      enlaceOficial: 'https://www.curriculumnacional.cl/',
      paginasTotales: 148,
      paginasImpresas: 144,
      desfase: 2,
      unidades: [{ titulo: 'Unidad 1 · Números', desde: 6, hasta: 49 }],
      oas: {
        'mat-7b-oa1': { desde: 8, hasta: 24, unidad: 'Unidad 1 · Números', leccion: 'Lección 1 · Números enteros' },
      },
    }],
  }));
  const lote = path.join(dir, 'lote-mineduc-7b-mat.json');
  writeFileSync(lote, JSON.stringify({
    fuente: 'mineduc',
    curso: '7.º Básico',
    asignatura: 'Matemática',
    modulo: 1,
    objetivos: [{ id: 'mat-7b-oa1', titulo: ['Números enteros'], recursos: {} }],
  }));
  const log = path.join(dir, 'llamadas.log');
  writeFileSync(log, '');
  const correr = (args) => spawnSync(process.execPath, [path.join(aqui, 'fabrica.mjs'), lote, ...args], {
    cwd: dir,
    encoding: 'utf8',
    env: { ...process.env, NOTEBOOKLM_BIN: path.join(aqui, 'prueba/notebooklm-falso.mjs'), FALSO_LOG: log, FABRICA_PRUEBA_SIN_VALIDAR: '1' },
  });

  const seco = correr([]);
  assert.equal(seco.status, 0, seco.stderr);
  assert.match(seco.stdout, /MATSM26E7B pp\. 8-24 -> PDF 10-26/);

  const real = correr(['--tipos', 'video', '--aplicar', '--sin-preparar']);
  assert.equal(real.status, 0, real.stderr);
  const llamadas = readFileSync(log, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  assert.equal(contar(llamadas, 'create'), 1);
  assert.equal(llamadas.find(a => a[0] === 'create')[1], 'Vórtice MINEDUC mat-7b-oa1');
  const addCall = llamadas.find(a => a[0] === 'source' && a[1] === 'add');
  assert.match(addCall[2], /mineduc-mat-7b-oa1\.pdf$/);
  assert.equal(contar(llamadas, 'generate'), 1);
  assert.equal(llamadas.find(a => a[0] === 'generate')[1], 'video');
  const promptTxt = readFileSync(path.join(dir, 'media-vortice/notebooklm/mat-7b-oa1/prompt-video.txt'), 'utf8');
  assert.match(promptTxt, /Texto del Estudiante oficial del MINEDUC/);
  assert.match(promptTxt, /páginas 8 a 24/);
});

test('paquete completo MINEDUC: genera 2 videos verticales + 1 podcast + 3 infografías con recortes separados', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'fabrica-completo-'));
  mkdirSync(path.join(dir, 'client/src/data/libros-mineduc'), { recursive: true });
  const pdfFalso = path.join(dir, 'CNASM26E8B.pdf');
  writeFileSync(pdfFalso, '%PDF-1.4\nciencias 8b simulado\n');
  writeFileSync(path.join(dir, 'client/src/data/libros-mineduc/8b.json'), JSON.stringify({
    curso: '8b',
    asignaturas: [{
      libroId: 'cie-8b-mineduc-2026',
      asignaturaSlug: 'ciencias',
      titulo: 'Texto del Estudiante · Ciencias Naturales 8.º Básico',
      codigoMineduc: 'CNASM26E8B',
      editorial: 'SM',
      pdfUrl: pdfFalso,
      enlaceOficial: 'https://www.curriculumnacional.cl/',
      paginasTotales: 196,
      paginasImpresas: 192,
      desfase: 2,
      unidades: [{ titulo: 'Unidad 2 · Célula', desde: 46, hasta: 89 }],
      oas: {
        'cie-8b-oa2': { desde: 52, hasta: 69, unidad: 'Unidad 2 · Célula', leccion: 'Lección 3: La célula' },
      },
    }],
  }));
  const lote = path.join(dir, 'lote-8b-cie.json');
  writeFileSync(lote, JSON.stringify({
    fuente: 'mineduc',
    paquete: 'completo',
    curso: '8.º Básico',
    asignatura: 'Ciencias Naturales',
    modulo: 1,
    objetivos: [{ id: 'cie-8b-oa2', titulo: ['La célula, sus organelos y especialización'], recursos: {} }],
  }));
  const log = path.join(dir, 'llamadas.log');
  writeFileSync(log, '');
  const correr = (args) => spawnSync(process.execPath, [path.join(aqui, 'fabrica.mjs'), lote, ...args], {
    cwd: dir,
    encoding: 'utf8',
    env: { ...process.env, NOTEBOOKLM_BIN: path.join(aqui, 'prueba/notebooklm-falso.mjs'), FALSO_LOG: log, FABRICA_PRUEBA_SIN_VALIDAR: '1' },
  });

  const seco = correr([]);
  assert.equal(seco.status, 0, seco.stderr);
  assert.match(seco.stdout, /video1\(pp\.52-60→PDF 54-62\)/);
  assert.match(seco.stdout, /video2\(pp\.61-69→PDF 63-71\)/);
  assert.match(seco.stdout, /podcast\(pp\.52-69→PDF 54-71\)/);
  assert.match(seco.stdout, /infografia1\(pp\.52-57→PDF 54-59\)/);
  assert.match(seco.stdout, /infografia2\(pp\.58-63→PDF 60-65\)/);
  assert.match(seco.stdout, /infografia3\(pp\.64-69→PDF 66-71\)/);

  const real = correr(['--aplicar', '--sin-preparar']);
  assert.equal(real.status, 0, real.stderr);
  const llamadas = readFileSync(log, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  assert.equal(contar(llamadas, 'create'), 1);
  // 6 fuentes recortadas distintas (v1, v2, completo, i1, i2, i3)
  assert.equal(llamadas.filter(a => a[0] === 'source' && a[1] === 'add').length, 6);
  // 6 artefactos: 2 videos short (sin --style), 1 audio, 3 infographics
  const gens = llamadas.filter(a => a[0] === 'generate');
  assert.equal(gens.length, 6);
  const videos = gens.filter(a => a[1] === 'video');
  assert.equal(videos.length, 2);
  for (const v of videos) {
    assert.ok(v.includes('--format') && v.includes('short'));
    assert.ok(!v.includes('--style'));
  }
  assert.equal(gens.filter(a => a[1] === 'audio').length, 1);
  assert.equal(gens.filter(a => a[1] === 'infographic').length, 3);
  const loteFinal = JSON.parse(readFileSync(lote, 'utf8'));
  assert.deepEqual(Object.keys(loteFinal.objetivos[0].recursos).sort(), ['infografia1', 'infografia2', 'infografia3', 'podcast', 'video1', 'video2']);
});

function escenarioContenido() {
  const e = escenario(['cie-8b-oa2']);
  const pdf = path.join(e.dir, 'CNASM26E8B.pdf');
  writeFileSync(pdf, '%PDF-1.4\ntexto simulado\n');
  const libros = path.join(e.dir, 'client/src/data/libros-mineduc');
  mkdirSync(libros, { recursive: true });
  const fuenteMineduc = { libro: 'Ciencias Naturales 8.º Básico', codigo: 'CNASM26E8B', desde: 52, hasta: 69 };
  writeFileSync(path.join(libros, '8b.json'), JSON.stringify({ asignaturas: [{
    codigoMineduc: fuenteMineduc.codigo, pdfUrl: pdf, desfase: 2, oas: {
      'cie-8b-oa2': { desde: 52, hasta: 69 },
    },
  }] }));
  const objetivo = {
    id: 'cie-8b-oa2', titulo: ['La célula'], tituloContenido: 'La célula',
    fuenteMineduc, cortesVideo: [[52, 58], [59, 69]], recursos: {},
  };
  const lotePath = path.join(e.dir, 'lote-x.json');
  writeFileSync(lotePath, JSON.stringify({ ...e.lote(), fuente: 'mineduc', paquete: 'contenido', objetivos: [objetivo] }));
  const estado = path.join(e.dir, 'lote-x/fabrica-estado.json');
  return { ...e, estado: () => JSON.parse(readFileSync(estado, 'utf8')), rutaEstado: estado };
}

test('paquete contenido usa tres fuentes, dos videos explicativos horizontales y dos infografías', () => {
  const e = escenarioContenido();
  const seco = e.correr([]);
  assert.equal(seco.status, 0, seco.stderr);
  assert.match(seco.stdout, /video1\(pp\.52-58→PDF 54-60\)/);
  assert.match(seco.stdout, /video2\(pp\.59-69→PDF 61-71\)/);
  assert.match(seco.stdout, /podcast\(pp\.52-69→PDF 54-71\)/);
  assert.match(seco.stdout, /infografia1\(pp\.52-58→PDF 54-60\)/);
  assert.match(seco.stdout, /infografia2\(pp\.59-69→PDF 61-71\)/);
  assert.equal(e.correr(['--tipos', 'infografia3']).status, 1);

  const real = e.correr();
  assert.equal(real.status, 0, real.stderr);
  const llamadas = e.llamadas();
  assert.equal(llamadas.filter(a => a[0] === 'source' && a[1] === 'add').length, 3);
  const gens = llamadas.filter(a => a[0] === 'generate');
  assert.deepEqual(gens.map(a => a[1]), ['video', 'video', 'audio', 'infographic', 'infographic']);
  assert.equal(gens[0][gens[0].indexOf('-s') + 1], gens[3][gens[3].indexOf('-s') + 1]);
  assert.equal(gens[1][gens[1].indexOf('-s') + 1], gens[4][gens[4].indexOf('-s') + 1]);
  for (const g of gens.slice(0, 2)) {
    assert.equal(g[g.indexOf('--format') + 1], 'explainer');
    const prompt = readFileSync(g[g.indexOf('--prompt-file') + 1], 'utf8');
    assert.match(prompt, /Módulo 1 · Contenido: La célula/);
    assert.match(prompt, /horizontal 16:9/);
  }
  assert.deepEqual(Object.keys(e.lote().objetivos[0].recursos), ['video1', 'video2', 'podcast', 'infografia1', 'infografia2']);
  assert.equal(e.correr().status, 0);
  assert.deepEqual(e.llamadas(), llamadas);
});

test('cuota por categoría no bloquea las otras piezas y se reevalúa el mismo día', () => {
  const e = escenarioContenido();
  const r = e.correr(undefined, { FALSA_CATEGORIA_BLOQUEADA: 'video_overview' });
  assert.equal(r.status, 75, r.stderr);
  assert.ok(Date.parse(e.estado().proximoReintento) > Date.now());
  assert.ok(e.llamadas().some(a => a.join(' ') === 'usage --categories --json'));
  assert.deepEqual(e.llamadas().filter(a => a[0] === 'generate').map(a => a[1]), ['audio', 'infographic', 'infographic']);

  const reanudado = e.correr();
  assert.equal(reanudado.status, 0, reanudado.stderr);
  assert.deepEqual(e.llamadas().filter(a => a[0] === 'generate').map(a => a[1]),
    ['audio', 'infographic', 'infographic', 'video', 'video']);
  assert.equal(e.estado().proximoReintento, null);
});

test('recupera y descarga un video aceptado cuando la respuesta de generación indica cuota', () => {
  const e = escenarioContenido();
  const r = e.correr(undefined, { FALSO_CUPO_ACEPTADO: '1' });
  assert.equal(r.status, 75, r.stderr);
  const primero = e.estado().oas['cie-8b-oa2'].piezas.video1;
  assert.equal(primero.estado, 'descargada');
  assert.equal(primero.tareaId, 'tarea-video-1');
  assert.match(r.stdout, /video1 recuperada/);
  assert.ok(e.lote().objetivos[0].recursos.video1.archivo);
  assert.ok(!e.lote().objetivos[0].recursos.video2);

  const reanudado = e.correr();
  assert.equal(reanudado.status, 0, reanudado.stderr);
  assert.equal(e.estado().oas['cie-8b-oa2'].piezas.video1.tareaId, primero.tareaId);
  assert.equal(e.llamadas().filter(a => a[0] === 'generate' && a.some(x => x.endsWith('/prompt-video1.txt'))).length, 1);
});

test('solicitud interrumpida requiere confirmar el reintento si NotebookLM no muestra un artefacto', () => {
  const e = escenarioContenido();
  const generado = e.correr(['--aplicar', '--sin-preparar', '--tipos', 'podcast']);
  assert.equal(generado.status, 0, generado.stderr);
  const estado = e.estado();
  estado.oas['cie-8b-oa2'].piezas.video1 = {
    estado: 'solicitando', idsPrevios: [], solicitadaEn: '2000-01-01T00:00:00Z', reintentarDesde: null,
  };
  writeFileSync(e.rutaEstado, JSON.stringify(estado));
  const args = ['--aplicar', '--sin-preparar', '--tipos', 'video1'];
  const pendiente = e.correr(args);
  assert.equal(pendiente.status, 1);
  assert.match(pendiente.stderr, /aceptación incierta/);
  assert.equal(e.llamadas().filter(a => a[0] === 'generate').length, 1);

  const reintentado = e.correr([...args, '--reintentar', 'cie-8b-oa2:video1']);
  assert.equal(reintentado.status, 0, reintentado.stderr);
  assert.equal(e.estado().oas['cie-8b-oa2'].piezas.video1.estado, 'descargada');
});

test('publicador conserva el corte de cinco piezas y exige ambas infografías para un contenido seleccionado', () => {
  const e = escenario(['cie-8b-oa2']);
  const archivo = path.join(e.dir, 'registro.json');
  const imagen1 = path.join(e.dir, 'parte1.webp');
  const imagen2 = path.join(e.dir, 'parte2.webp');
  writeFileSync(imagen1, 'WebP simulado 1');
  const fila = {
    paquete: 'contenido', titulo: 'Módulo 1 · Contenido: La célula',
    fuenteMineduc: { libro: 'Ciencias Naturales 8.º Básico', codigo: 'CNASM26E8B', desde: 52, hasta: 69 },
    cortesVideo: [[52, 58], [59, 69]],
    recursos: {
      video1: { url: 'https://youtu.be/AAAAAAAAAAA', paginas: [52, 58], orientacion: 'horizontal' },
      video2: { url: 'https://youtu.be/BBBBBBBBBBB', paginas: [59, 69], orientacion: 'horizontal' },
      podcast: { url: 'https://youtu.be/CCCCCCCCCCC', paginas: [52, 69] },
      infografia1: { archivo: imagen1, paginas: [52, 58] },
      infografia2: { archivo: imagen2, paginas: [59, 69] },
    },
  };
  const guardarRegistro = () => writeFileSync(archivo, JSON.stringify({ 'cie-8b-oa2': fila, 'otra-leccion': { recursos: {} } }));
  guardarRegistro();
  const publicar = (...args) => spawnSync(process.execPath, ['--import', 'tsx',
    path.join(aqui, 'publicar-media.ts'), '--lote', archivo, '--oa', 'cie-8b-oa2', ...args],
  { cwd: path.join(aqui, '..'), encoding: 'utf8' });

  const pendiente = publicar('--aplicar');
  assert.equal(pendiente.status, 1);
  assert.match(pendiente.stdout, /pendiente de infografía 2/);
  assert.doesNotMatch(pendiente.stdout, /otra-leccion/);
  writeFileSync(imagen2, 'WebP simulado 2');
  const listo = publicar();
  assert.equal(listo.status, 0, listo.stderr);
  assert.match(listo.stdout, /2 videos horizontales .*1 podcast .*2 infografías/);
  fila.recursos.infografia2.paginas = [59, 68];
  guardarRegistro();
  assert.match(publicar().stderr, /páginas MINEDUC incorrectas en infografia2/);
});

test('corte de videos: cae en un cambio de tema y cubre el tramo completo', async () => {
  const { cortePorTema, paginasContenido } = await import('./fabrica-contenido.mjs');
  const subtemas = [{ titulo: 'A', pagina: 10 }, { titulo: 'B', pagina: 14 }, { titulo: 'Síntesis de unidad', pagina: 18 }];
  assert.deepEqual(cortePorTema({ desde: 10, hasta: 19, subtemas }), [[10, 13], [14, 19]]);
  // sin subtemas útiles o corte muy desbalanceado: mitad de páginas
  assert.equal(cortePorTema({ desde: 10, hasta: 19, subtemas: [{ titulo: 'A', pagina: 10 }] }), null);
  assert.equal(cortePorTema({ desde: 10, hasta: 29, subtemas: [{ titulo: 'B', pagina: 11 }] }), null);
  const oa = { id: 'x-1', fuenteMineduc: { libro: 'L', codigo: 'C', desde: 10, hasta: 19 }, cortesVideo: cortePorTema({ desde: 10, hasta: 19, subtemas }) };
  assert.deepEqual(paginasContenido(oa).v2, [14, 19]);
});
