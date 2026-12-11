import { execFileSync } from 'node:child_process';

export const PAQUETE_CONTENIDO = 'contenido';
export const PIEZAS_CONTENIDO = ['video1', 'video2', 'podcast', 'infografia1', 'infografia2'];

// Corte de los dos videos en un cambio de tema: usa el inicio de subtema más cercano a la mitad.
// Si no hay subtemas útiles o el corte deja una parte con menos de 25 % de las páginas, cae a la mitad.
export function cortePorTema({ desde, hasta, subtemas = [] }) {
  const total = hasta - desde + 1;
  const mitad = desde + total / 2;
  const inicios = subtemas
    .filter(t => !/s[ií]ntesis/i.test(t.titulo) && Number.isSafeInteger(t.pagina) && t.pagina > desde && t.pagina <= hasta)
    .map(t => t.pagina)
    .filter(b => Math.min(b - desde, hasta - b + 1) >= total * 0.25);
  if (!inicios.length) return null;
  const b = inicios.reduce((mejor, x) => (Math.abs(x - mitad) < Math.abs(mejor - mitad) ? x : mejor));
  return [[desde, b - 1], [b, hasta]];
}

export function paginasContenido(oa) {
  const fuente = oa.fuenteMineduc;
  const { libro, codigo, desde, hasta } = fuente ?? {};
  if (typeof libro !== 'string' || !libro.trim() || typeof codigo !== 'string' || !codigo.trim() ||
      !Number.isSafeInteger(desde) || !Number.isSafeInteger(hasta) || desde < 1 || desde >= hasta) {
    throw Error(`${oa.id}: indica el libro MINEDUC y un tramo de al menos dos páginas.`);
  }
  const corte = desde + Math.floor((hasta - desde + 1) / 2) - 1;
  const mitades = oa.cortesVideo ?? [[desde, corte], [corte + 1, hasta]];
  if (!Array.isArray(mitades) || mitades.length !== 2 || !mitades.every(r => Array.isArray(r) && r.length === 2 && r.every(Number.isSafeInteger)) ||
      mitades[0][0] !== desde || mitades[0][1] < desde || mitades[0][1] + 1 !== mitades[1][0] ||
      mitades[1][0] > hasta || mitades[1][1] !== hasta) {
    throw Error(`${oa.id}: cortesVideo debe cubrir el tramo MINEDUC completo en dos partes consecutivas.`);
  }
  return { completo: [desde, hasta], v1: mitades[0], v2: mitades[1] };
}

export function validarVideoHorizontal(archivo, recorte) {
  const datos = JSON.parse(execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0', '-show_entries',
    'stream=width,height,sample_aspect_ratio:stream_side_data=rotation:stream_tags=rotate',
    '-of', 'json', archivo,
  ], { encoding: 'utf8' }));
  const video = datos.streams?.[0];
  const rotacion = Number(video?.side_data_list?.find(d => d.rotation !== undefined)?.rotation ?? video?.tags?.rotate ?? 0);
  const [num, den] = (video?.sample_aspect_ratio ?? '').split(':').map(Number);
  const proporcionPixel = num > 0 && den > 0 ? num / den : 1;
  const proporcion = (video?.width * proporcionPixel) / video?.height;
  if (!(proporcion > 1) || Math.abs(rotacion) % 180 !== 0 ||
      (recorte && !(recorte[0] * proporcionPixel > recorte[1]))) {
    const error = Error(`Se requiere un video horizontal de origen: ${archivo}`);
    error.videoVertical = true;
    throw error;
  }
}
