import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { tsImport } from 'tsx/esm/api';
import { PAQUETE_CONTENIDO, cortePorTema, paginasContenido } from './fabrica-contenido.mjs';

// Genera un lote JSON listo para `node script/fabrica.mjs <lote.json> --aplicar` usando solo
// los textos escolares oficiales MINEDUC registrados en `client/src/data/libros-mineduc/<curso>.json`.
// Uso: node script/generar-lote-mineduc.mjs <curso> <asignatura> [--modulo <n>] [--salida <ruta.json>]
// Ejemplo: node script/generar-lote-mineduc.mjs 7b matematica

const repo = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const NOMBRES_CURSO = {
  '1b': '1.º Básico',
  '2b': '2.º Básico',
  '3b': '3.º Básico',
  '4b': '4.º Básico',
  '5b': '5.º Básico',
  '6b': '6.º Básico',
  '7b': '7.º Básico',
  '8b': '8.º Básico',
  '1m': '1.º Medio',
  '2m': '2.º Medio',
  '3m': '3.º Medio',
  '4m': '4.º Medio',
};

const NOMBRES_ASIGNATURA = {
  matematica: 'Matemática',
  ciencias: 'Ciencias Naturales',
  'ciencias-naturales': 'Ciencias Naturales',
  'ciencias-para-la-ciudadania': 'Ciencias para la Ciudadanía',
  historia: 'Historia, Geografía y Ciencias Sociales',
  lenguaje: 'Lenguaje y Comunicación',
  'lengua-y-literatura': 'Lengua y Literatura',
  ingles: 'Inglés',
  filosofia: 'Filosofía',
  ciudadana: 'Educación Ciudadana',
  'educacion-ciudadana': 'Educación Ciudadana',
};

const ALIAS_ASIGNATURA = {
  ciencias: ['ciencias', 'ciencias-naturales', 'ciencias-para-la-ciudadania'],
  lenguaje: ['lenguaje', 'lengua-y-literatura'],
  ciudadana: ['ciudadana', 'educacion-ciudadana'],
};

function partirTitulo(texto) {
  const limpio = String(texto || '').replace(/\s+/g, ' ').trim();
  if (!limpio) return ['Lección MINEDUC'];
  const palabras = limpio.split(' ');
  const lineas = [];
  let actual = '';
  for (const p of palabras) {
    if ((actual ? `${actual} ${p}` : p).length > 32 && actual) {
      lineas.push(actual);
      actual = p;
    } else {
      actual = actual ? `${actual} ${p}` : p;
    }
  }
  if (actual) lineas.push(actual);
  return lineas.length > 3 ? [...lineas.slice(0, 2), lineas.slice(2).join(' ')] : lineas;
}

const { values: op, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    modulo: { type: 'string' },
    salida: { type: 'string' },
  },
});

const [cursoArg, asigArg] = positionals;
if (!cursoArg || !asigArg) {
  console.error('Uso: node script/generar-lote-mineduc.mjs <curso: 1b..4m> <asignatura: matematica|ciencias|historia|lenguaje|ingles|filosofia|ciudadana> [--modulo <n>] [--salida <ruta.json>]');
  process.exit(1);
}

const curso = cursoArg.toLowerCase();
const asigSlug = asigArg.toLowerCase();
const rutaCat = path.join(repo, 'client/src/data/libros-mineduc', `${curso}.json`);
if (!existsSync(rutaCat)) {
  console.error(`No existe catálogo MINEDUC para el curso "${curso}": ${rutaCat}`);
  process.exit(1);
}

const catalogo = JSON.parse(readFileSync(rutaCat, 'utf8'));
const slugsAceptados = ALIAS_ASIGNATURA[asigSlug] ?? [asigSlug];
const librosAsig = (catalogo.asignaturas ?? []).filter(a => slugsAceptados.includes(a.asignaturaSlug));
if (!librosAsig.length) {
  const disponibles = [...new Set((catalogo.asignaturas ?? []).map(a => a.asignaturaSlug))].join(', ');
  console.error(`El curso "${curso}" no tiene libro MINEDUC para "${asigSlug}". Disponibles: ${disponibles}`);
  process.exit(1);
}

const modulo = Number(op.modulo ?? 1);
if (!Number.isSafeInteger(modulo) || modulo < 1) throw Error('--modulo debe ser un entero positivo.');
const rutaSalida = path.resolve(op.salida ?? path.join('media-vortice', `lote-mineduc-${curso}-${asigSlug}-m${modulo}.json`));
const previo = existsSync(rutaSalida) ? JSON.parse(readFileSync(rutaSalida, 'utf8')) : null;
if (previo && (previo.paquete !== PAQUETE_CONTENIDO || previo.modulo !== modulo)) {
  throw Error(`Ya existe un lote de otro paquete o módulo en ${rutaSalida}. Indica otra ruta con --salida.`);
}
const objetivosPrevios = new Map((previo?.objetivos ?? []).map(oa => [oa.id, oa]));
const mallas = JSON.parse(readFileSync(path.join(repo, 'client/src/data/mallas/mallas-12-cursos.json'), 'utf8'));
const idsModulo = new Set((mallas[curso] ?? []).flatMap(asig => asig.oas)
  .filter(oa => Number(oa.unidad?.match(/^Módulo\s+(\d+)/i)?.[1]) === modulo)
  .map(oa => oa.oaId));

let leccionesAula;
if (curso === '5b') {
  const [piloto, otras] = await Promise.all([
    tsImport('../server/aulaUniversalCatalogo.ts', import.meta.url),
    tsImport('../server/catalogo5bOtrasAsignaturas.ts', import.meta.url),
  ]);
  leccionesAula = [...piloto.obtenerLeccionesPilotoPublicas(), ...otras.DEFINICIONES_5B_OTRAS_ASIGNATURAS];
} else {
  const sufijo = curso.endsWith('b') ? 'Basica' : 'Media';
  const moduloCatalogo = await tsImport(`../server/catalogo${curso}${sufijo}.ts`, import.meta.url);
  leccionesAula = moduloCatalogo[`ASIGNATURAS_${curso.toUpperCase()}`].flatMap(asig => asig.lecciones);
}
const titulosAula = new Map(leccionesAula.map(o => [o.oaId, o.titulo]));

const objetivos = [];
for (const libro of librosAsig) {
  for (const [oaId, rango] of Object.entries(libro.oas ?? {})) {
    if (!idsModulo.has(oaId)) continue;
    const rutaGuia = path.join(repo, 'client/src/data/libros', `${oaId}.json`);
    const apertura = existsSync(rutaGuia) && JSON.parse(readFileSync(rutaGuia, 'utf8')).paginas[0]?.bloques?.find(b => b.tipo === 'apertura');
    const anterior = objetivosPrevios.get(oaId);
    const tituloContenido = anterior?.tituloContenido ?? titulosAula.get(oaId) ?? (apertura?.titulo || rango.leccion.replace(/^(?:Lección|Lesson|Capítulo)\s+\d+\s*[·:–—-]\s*/i, ''));
    const fuenteMineduc = { libro: libro.titulo, codigo: libro.codigoMineduc, desde: rango.desde, hasta: rango.hasta };
    if (anterior && Object.keys(anterior.recursos ?? {}).length &&
        Object.keys(fuenteMineduc).some(k => anterior.fuenteMineduc?.[k] !== fuenteMineduc[k])) {
      throw Error(`${oaId}: cambió el tramo MINEDUC del lote previo. Usa otra ruta para preparar las piezas con las páginas vigentes.`);
    }
    const objetivo = {
      ...anterior,
      id: oaId,
      titulo: partirTitulo(tituloContenido),
      tituloContenido,
      fuenteMineduc,
      recursos: anterior?.recursos ?? {},
    };
    // Piezas ya generadas conservan su corte; los contenidos nuevos cortan en un cambio de tema.
    const corte = anterior?.cortesVideo ?? cortePorTema({ ...fuenteMineduc, subtemas: rango.subtemas });
    if (corte) objetivo.cortesVideo = corte;
    paginasContenido(objetivo);
    objetivos.push(objetivo);
  }
}
if (!objetivos.length) throw Error(`No hay contenidos con páginas MINEDUC para el Módulo ${modulo} en ${curso} · ${asigSlug}.`);

const nombreAsignatura =
  asigSlug === 'lenguaje' && ['7b', '8b', '1m', '2m', '3m', '4m'].includes(curso)
    ? 'Lengua y Literatura'
    : asigSlug === 'ciencias' && ['3m', '4m'].includes(curso)
      ? 'Ciencias para la Ciudadanía'
      : NOMBRES_ASIGNATURA[asigSlug] ?? asigSlug;

const lote = {
  ...previo,
  fuente: 'mineduc',
  paquete: PAQUETE_CONTENIDO,
  curso: NOMBRES_CURSO[curso] ?? curso,
  asignatura: nombreAsignatura,
  modulo,
  objetivos,
};

mkdirSync(path.dirname(rutaSalida), { recursive: true });
writeFileSync(rutaSalida, `${JSON.stringify(lote, null, 2)}\n`);
console.log(`Lote MINEDUC generado: ${rutaSalida} (${objetivos.length} contenidos de ${lote.asignatura} · ${lote.curso})`);
console.log(`Prueba en seco: node script/fabrica.mjs ${path.relative(process.cwd(), rutaSalida)}`);
console.log(`Ejecución real: node script/fabrica.mjs ${path.relative(process.cwd(), rutaSalida)} --aplicar`);
