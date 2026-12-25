// Arma los juegos de un módulo con las palabras de sus lecciones y las que se cargan en /vortice/contenido.
import type { VocabularioItem } from "@shared/aulaUniversal";
import type { JuegoId } from "@shared/juegos";
import { generarGrillaSopa, normalizarRespuesta, type ItemRosco, type PaqueteActividadesModulo } from "./tipos";

export type Palabra = Pick<VocabularioItem, "termino" | "definicion"> & { ejemplo?: string };
export interface ModuloConPalabras { nombre: string; oaIds: string[]; palabras: Palabra[] }

const MINIMO: Record<JuegoId, number> = { rosco: 4, parejas: 3, clasificador: 3, sopa: 3 };
/** Con menos palabras que estas se suman las de módulos anteriores: sirve de repaso y evita juegos vacíos. */
const PALABRAS_COMODAS = 6;
const SOLO_LETRAS = new RegExp("^\\p{L}{3,12}$", "u");

/** «Número atómico (Z)»: la aclaración entre paréntesis no se le pide al estudiante. */
const sinAclaracion = (t: string) => t.replace(/\s*\([^)]*\)/g, "").trim() || t.trim();

/** La pista no puede contener la respuesta. Sin mirada hacia atrás: Safari anterior a 16.4 no la entiende. */
function sinRespuesta(texto: string, termino: string): string {
  const limpio = sinAclaracion(termino).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return texto.replace(new RegExp(`(^|[^\\p{L}])${limpio}(?:s|es)?(?!\\p{L})`, "giu"), "$1_____");
}

function armarRosco(palabras: Palabra[]): ItemRosco[] {
  const usadas = new Set<string>();
  const rosco: ItemRosco[] = [];
  for (const p of palabras) {
    const letras = normalizarRespuesta(sinAclaracion(p.termino)).replace(/^(el|la|los|las) /, "").replace(/[^a-z]/g, "").toUpperCase();
    // La ñ se pierde al normalizar: esas palabras solo usan su primera letra.
    const candidatas = /ñ/i.test(p.termino) ? (/^ñ/i.test(p.termino) ? "" : letras.slice(0, 1)) : letras;
    const i = [...candidatas].findIndex((l) => !usadas.has(l));
    if (i < 0) continue;
    usadas.add(candidatas[i]);
    rosco.push({ letra: candidatas[i], tipo: i === 0 ? "empieza" : "contiene", pista: sinRespuesta(p.definicion, p.termino), respuesta: p.termino, alternativas: [sinAclaracion(p.termino)] });
    if (rosco.length === 14) break;
  }
  return rosco.sort((a, b) => a.letra.localeCompare(b.letra));
}

export function generarActividades(
  modulos: ModuloConPalabras[], indice: number, curso: string, asignatura: string, falladas: string[] = [],
): PaqueteActividadesModulo | null {
  const vistas = new Set<string>();
  const propias: Palabra[] = [];
  const agregar = (lista: Palabra[], tope = Infinity) => {
    for (const p of lista) {
      const clave = normalizarRespuesta(p.termino);
      if (!clave || vistas.has(clave) || propias.length >= tope) continue;
      vistas.add(clave);
      propias.push(p);
    }
  };
  agregar(modulos[indice].palabras);
  for (let i = indice - 1; i >= 0 && propias.length < PALABRAS_COMODAS; i--) agregar(modulos[i].palabras, PALABRAS_COMODAS);

  // Lo que falló la última vez va primero, para que no quede fuera de ningún juego.
  const pendientes = new Set(falladas.map(normalizarRespuesta));
  const palabras = [...propias].sort((a, b) => Number(pendientes.has(normalizarRespuesta(b.termino))) - Number(pendientes.has(normalizarRespuesta(a.termino))));

  const conEjemplo = palabras.filter((p) => p.ejemplo?.trim()).slice(0, 4);
  const enSopa = palabras.map((p) => normalizarRespuesta(sinAclaracion(p.termino)));
  const sopa = palabras.filter((p, i) => SOLO_LETRAS.test(sinAclaracion(p.termino)) && !/ñ/i.test(p.termino) && enSopa.indexOf(enSopa[i]) === i).slice(0, 7)
    .map((p) => ({ palabra: sinAclaracion(p.termino), pista: sinRespuesta(p.definicion, p.termino) }));
  const nombre = modulos[indice].nombre;
  const paquete: PaqueteActividadesModulo = {
    id: `auto-${modulos[indice].oaIds[0]}`, curso, asignatura, modulo: indice + 1,
    tituloModulo: nombre.replace(/^Módulo \d+\s*[·:.]?\s*/i, "") || nombre,
    oaIdsRelacionados: modulos[indice].oaIds,
    rosco: armarRosco(palabras),
    parejas: palabras.slice(0, 6).map((p) => ({ id: normalizarRespuesta(p.termino), concepto: p.termino, definicion: sinRespuesta(p.definicion, p.termino) })),
    clasificador: {
      consigna: "Lee cada ejemplo y elige el concepto que le corresponde.",
      categorias: conEjemplo.map((p) => ({ id: normalizarRespuesta(p.termino), etiqueta: p.termino })),
      items: conEjemplo.map((p) => ({ id: normalizarRespuesta(p.termino), texto: sinRespuesta(p.ejemplo!, p.termino), categoriaId: normalizarRespuesta(p.termino), explicacion: `${p.termino}: ${p.definicion}` }))
        .sort((a, b) => a.texto.localeCompare(b.texto)),
    },
    sopa: {
      consigna: "Lee cada pista, encuentra el concepto escondido y toca su primera y última letra.",
      tamano: Math.max(10, ...sopa.map((s) => s.palabra.length)),
      pistas: sopa,
    },
  };
  if (sopa.length) {
    try {
      generarGrillaSopa(sopa, paquete.sopa.tamano);
    } catch {
      paquete.sopa.pistas = []; // no caben: se ofrece el módulo sin sopa
    }
  }
  return juegosDisponibles(paquete).length ? paquete : null;
}

export function juegosDisponibles(p: PaqueteActividadesModulo): JuegoId[] {
  const n: Record<JuegoId, number> = { rosco: p.rosco.length, parejas: p.parejas.length, clasificador: p.clasificador.items.length, sopa: p.sopa.pistas.length };
  return (Object.keys(MINIMO) as JuegoId[]).filter((j) => n[j] >= MINIMO[j]);
}
