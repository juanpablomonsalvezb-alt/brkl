import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import test from 'node:test';
import {
  CANAL_OFICIAL,
  construirPlanYouTube,
  descripcionYouTube,
  ejecutarSubidaYouTube,
  normalizarUrlYouTube,
  parsearArgs,
  tituloYouTube,
} from './subir-youtube.mjs';
import { ejecutarAutopublicacion, parsearArgsAuto } from './autopublicar-lote.mjs';

test('normalizarUrlYouTube acepta youtu.be, shorts, watch y embed y rechaza enlaces inválidos', () => {
  assert.equal(normalizarUrlYouTube('https://youtu.be/dQw4w9WgXcQ'), 'https://youtu.be/dQw4w9WgXcQ');
  assert.equal(normalizarUrlYouTube('https://www.youtube.com/shorts/AbCdEf12345?feature=share'), 'https://youtu.be/AbCdEf12345');
  assert.equal(normalizarUrlYouTube('https://youtube.com/watch?v=XyZ_987-654&t=10s'), 'https://youtu.be/XyZ_987-654');
  assert.equal(normalizarUrlYouTube('http://youtu.be/dQw4w9WgXcQ'), null);
  assert.equal(normalizarUrlYouTube('https://vimeo.com/123456'), null);
  assert.equal(normalizarUrlYouTube('https://youtu.be/corto'), null);
});

test('tituloYouTube y descripcionYouTube distinguen video1, video2, video clásico y podcast y respetan tope de 100 caracteres', () => {
  const base = 'La célula | Ciencias Naturales 8.º Básico · Módulo 1';
  assert.equal(tituloYouTube('video1', base), `Parte 1 | ${base}`);
  assert.equal(tituloYouTube('video2', base), `Parte 2 | ${base}`);
  assert.equal(tituloYouTube('podcast', base), `Podcast | ${base}`);
  assert.equal(tituloYouTube('video', base), base);

  const largo = 'Lección 3: La célula, unidad fundamental de la vida | Ciencias Naturales 8.º Básico · Módulo 1';
  const tLargo = tituloYouTube('video1', largo);
  assert.ok(tLargo.length <= 100, `Esperado <= 100 chars, obtuvo ${tLargo.length}: ${tLargo}`);
  assert.equal(tLargo, 'Parte 1 | Lección 3: La célula, unidad fundamental de la vida | Ciencias 8.º Básico · Módulo 1');

  const desc = descripcionYouTube({ curso: '8.º Básico', asignatura: 'Ciencias Naturales', modulo: 1 }, 'cie-8b-oa2', 'video1', base);
  assert.match(desc, /Video vertical · Parte 1 de 2/);
  assert.match(desc, /Barkley Instituto/);
  assert.match(desc, /cie-8b-oa2/);
});

test('construirPlanYouTube selecciona solo piezas pendientes de YouTube y respeta visibilidad UNLISTED y filtro --oa', () => {
  const tmp = mkdtempSync(path.join(tmpdir(), 'yt-plan-'));
  try {
    const v1 = path.join(tmp, 'video1.mp4');
    const v2 = path.join(tmp, 'video2.mp4');
    const pod = path.join(tmp, 'podcast.mp4');
    const cov1 = path.join(tmp, 'portada-video1.jpg');
    writeFileSync(v1, 'video1');
    writeFileSync(v2, 'video2');
    writeFileSync(pod, 'podcast');
    writeFileSync(cov1, 'jpg');

    const lote = {
      curso: '8.º Básico',
      asignatura: 'Ciencias Naturales',
      modulo: 1,
      paquete: 'completo',
      objetivos: [
        { id: 'cie-8b-oa2', titulo: ['La célula'], recursos: {} },
        { id: 'cie-8b-oa4', titulo: ['Las plantas'], recursos: {} },
      ],
    };
    const registro = {
      'cie-8b-oa2': {
        titulo: 'La célula | Ciencias Naturales 8.º Básico · Módulo 1',
        recursos: {
          video1: { estado: 'listo_para_subir', destino: 'youtube_no_listado', archivo: v1, bytes: 6, miniatura: cov1, url: null },
          video2: { estado: 'enlace_registrado', destino: 'youtube_no_listado', archivo: v2, bytes: 6, miniatura: null, url: 'https://youtu.be/AAAAAAAAAAA' },
          podcast: { estado: 'listo_para_subir', destino: 'youtube_no_listado', archivo: pod, bytes: 7, miniatura: null, url: null },
          infografia1: { estado: 'listo_para_subir', destino: 'almacenamiento_https', archivo: cov1, bytes: 3, miniatura: null, url: null },
        },
      },
      'cie-8b-oa4': {
        titulo: 'Las plantas | Ciencias Naturales 8.º Básico · Módulo 1',
        recursos: {
          video1: { estado: 'falta_fuente', destino: 'youtube_no_listado', url: null },
        },
      },
    };

    const plan = construirPlanYouTube({ lote, registro });
    assert.equal(plan.pendientes.length, 2);
    assert.equal(plan.yaRegistrados.length, 1);
    assert.equal(plan.faltantes.length, 1);
    assert.equal(plan.pendientes[0].oa, 'cie-8b-oa2');
    assert.equal(plan.pendientes[0].tipo, 'video1');
    assert.equal(plan.pendientes[0].visibilidad, 'UNLISTED');
    assert.equal(plan.pendientes[0].canalEsperado, CANAL_OFICIAL);
    assert.equal(plan.pendientes[0].madeForKids, false);
    assert.equal(plan.pendientes[0].miniatura, cov1);
    assert.equal(plan.pendientes[1].tipo, 'podcast');

    const filtrado = construirPlanYouTube({ lote, registro, oaFiltro: 'cie-8b-oa4' });
    assert.equal(filtrado.pendientes.length, 0);
    assert.equal(filtrado.faltantes.length, 1);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('ejecutarSubidaYouTube registra cada enlace devuelto por el worker Python y refresca el lote', async () => {
  const tmp = mkdtempSync(path.join(tmpdir(), 'yt-run-'));
  try {
    const outDir = path.join(tmp, 'lote-prueba');
    const oaDir = path.join(outDir, 'cie-8b-oa2');
    mkdirSync(oaDir, { recursive: true });
    const v1 = path.join(oaDir, 'video1.mp4');
    writeFileSync(v1, 'mp4-bytes');

    const lotePath = path.join(tmp, 'lote-prueba.json');
    writeFileSync(
      lotePath,
      JSON.stringify({
        curso: '8.º Básico',
        asignatura: 'Ciencias Naturales',
        modulo: 1,
        paquete: 'completo',
        objetivos: [{ id: 'cie-8b-oa2', titulo: ['La célula'], recursos: { video1: { archivo: v1 } } }],
      }),
    );
    writeFileSync(
      path.join(outDir, 'registro.json'),
      JSON.stringify({
        'cie-8b-oa2': {
          titulo: 'La célula | Ciencias Naturales 8.º Básico · Módulo 1',
          recursos: {
            video1: { estado: 'listo_para_subir', destino: 'youtube_no_listado', archivo: v1, bytes: 9, miniatura: null, url: null },
          },
        },
      }),
    );

    const execCalls = [];
    const mockExec = (bin, args) => {
      execCalls.push({ bin, args });
      return '';
    };

    const mockSpawn = (bin, args) => {
      assert.equal(bin, 'python-fake');
      assert.ok(args.includes('subir'));
      const planIdx = args.indexOf('--plan');
      const planJson = JSON.parse(readFileSync(args[planIdx + 1], 'utf8'));
      assert.equal(planJson.length, 1);
      assert.equal(planJson[0].visibilidad, 'UNLISTED');

      const child = new EventEmitter();
      child.stdout = new PassThrough();
      queueMicrotask(() => {
        child.stdout.write(
          `${JSON.stringify({
            ok: true,
            oa: 'cie-8b-oa2',
            tipo: 'video1',
            url: 'https://www.youtube.com/shorts/AbCdEf12345',
            visibilidad: 'Oculto',
          })}\n`,
        );
        child.stdout.end();
        child.emit('close', 0);
      });
      return child;
    };

    const res = await ejecutarSubidaYouTube({
      lotePath,
      aplicar: true,
      pythonBin: 'python-fake',
      spawnFn: mockSpawn,
      execFn: mockExec,
    });

    assert.equal(res.exitCode, 0);
    assert.equal(res.subidos.length, 1);
    assert.equal(res.subidos[0].url, 'https://youtu.be/AbCdEf12345');
    assert.equal(execCalls.length, 2);
    assert.ok(execCalls[0].args.includes('--enlace'));
    assert.ok(execCalls[0].args.includes('https://youtu.be/AbCdEf12345'));
    assert.ok(execCalls[1].args.includes(outDir));
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('parsearArgs y ejecutarAutopublicacion coordinan los 3 pasos en orden y respetan --solo-publicar', async () => {
  const parsed = parsearArgs(['lote.json', '--oa', 'cie-8b-oa2', '--aplicar', '--visible']);
  assert.equal(parsed.lotePath, 'lote.json');
  assert.equal(parsed.oa, 'cie-8b-oa2');
  assert.equal(parsed.aplicar, true);
  assert.equal(parsed.visible, true);

  const tmp = mkdtempSync(path.join(tmpdir(), 'yt-auto-'));
  try {
    const outDir = path.join(tmp, 'lote-auto');
    mkdirSync(outDir, { recursive: true });
    const lotePath = path.join(tmp, 'lote-auto.json');
    writeFileSync(lotePath, '{}');
    writeFileSync(path.join(outDir, 'registro.json'), '{}');

    const pasos = [];
    const autoArgs = parsearArgsAuto([lotePath, '--oa', 'cie-8b-oa2', '--solo-publicar']);
    await ejecutarAutopublicacion(autoArgs, {
      execFn: (_bin, cmdArgs) => {
        pasos.push(cmdArgs.join(' '));
        return '';
      },
      subirFn: async opts => {
        pasos.push(`subir:${opts.oa}:${opts.aplicar}`);
        return { exitCode: 0, subidos: [], fallos: [] };
      },
    });

    assert.equal(pasos.length, 2);
    assert.equal(pasos[0], 'subir:cie-8b-oa2:false');
    assert.match(pasos[1], /publicar-media\.ts --lote .*registro\.json --oa cie-8b-oa2$/);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('fabrica:auto publica la fila completa durante la espera y exige cinco piezas por fila', async () => {
  const tmp = mkdtempSync(path.join(tmpdir(), 'auto-cuota-'));
  try {
    const lotePath = path.join(tmp, 'lote.json');
    const salida = path.join(tmp, 'listos');
    mkdirSync(salida);
    const id = 'cie-8b-oa2';
    const otroId = 'cie-8b-oa4';
    writeFileSync(lotePath, JSON.stringify({ paquete: 'contenido', objetivos: [{ id }, { id: otroId }] }));
    const args = parsearArgsAuto([lotePath, '--salida', salida, '--aplicar', '--esperar-cuota']);
    const orden = [];
    let corridas = 0;
    const registro = {};
    const preparar = para => {
      const recursos = {};
      for (const tipo of ['video1', 'video2', 'podcast', 'infografia1', 'infografia2']) {
        const archivo = path.join(salida, `${para}-${tipo}`);
        writeFileSync(archivo, tipo);
        recursos[tipo] = { archivo };
      }
      registro[para] = { recursos };
      writeFileSync(path.join(salida, 'registro.json'), JSON.stringify(registro));
    };
    const deps = {
      execFn: (_bin, argv) => {
        if (argv[0].endsWith('fabrica.mjs')) {
          orden.push('fabrica');
          if (++corridas === 1) {
            preparar(id);
            throw Object.assign(new Error('cuota'), { status: 75 });
          }
          preparar(otroId);
        } else {
          orden.push(`publicar:${argv[argv.indexOf('--oa') + 1]}`);
          assert.ok(argv.includes('--estricto'));
        }
      },
      esperarFn: async ms => { orden.push('esperar'); assert.ok(ms > 0); },
      subirFn: async ({ oa }) => { orden.push(`youtube:${oa}`); return { exitCode: 0 }; },
    };
    await ejecutarAutopublicacion(args, deps);
    assert.deepEqual(orden, ['fabrica', `youtube:${id}`, `publicar:${id}`, 'esperar', 'fabrica', `youtube:${otroId}`, `publicar:${otroId}`]);

    rmSync(path.join(salida, `${otroId}-infografia2`));
    await assert.rejects(ejecutarAutopublicacion({ ...args, esperarCuota: false, soloPublicar: true }, {
      ...deps, execFn: () => {}, subirFn: () => assert.fail('No debe cargar un contenido incompleto'),
    }), /Piezas pendientes antes de publicar.*infografia2/);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});
