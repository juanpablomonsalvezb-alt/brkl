export interface ItemRosco {
  letra: string;
  tipo: "empieza" | "contiene";
  pista: string;
  respuesta: string;
  alternativas?: string[];
}

export interface ParejaConcepto {
  id: string;
  concepto: string;
  definicion: string;
}

export interface CategoriaClasificador {
  id: string;
  etiqueta: string;
}

export interface ItemClasificador {
  id: string;
  texto: string;
  categoriaId: string;
  explicacion: string;
}

export interface PistaSopa {
  palabra: string;
  pista: string;
}

export interface PaqueteActividadesModulo {
  id: string;
  curso: string;
  asignatura: string;
  modulo: number;
  tituloModulo: string;
  oaIdsRelacionados: string[];
  rosco: ItemRosco[];
  parejas: ParejaConcepto[];
  clasificador: {
    consigna: string;
    categorias: CategoriaClasificador[];
    items: ItemClasificador[];
  };
  sopa: {
    consigna: string;
    tamano: number;
    pistas: PistaSopa[];
  };
}

export function normalizarRespuesta(valor: string): string {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export interface CeldaCoord {
  fila: number;
  col: number;
}

export interface UbicacionPalabra {
  palabra: string;
  pista: string;
  celdas: CeldaCoord[];
}

export interface GrillaSopa {
  tamano: number;
  matriz: string[][];
  ubicaciones: UbicacionPalabra[];
}

const LETRAS_RELLENO = "ABCDEFGHILMNOPRSTUV";

export function generarGrillaSopa(pistas: PistaSopa[], tamano = 10): GrillaSopa {
  const matriz: (string | null)[][] = Array.from({ length: tamano }, () =>
    Array.from({ length: tamano }, () => null),
  );
  const ubicaciones: UbicacionPalabra[] = [];

  // Ordenar por longitud descendente para maximizar aciertos de colocación determinista.
  const ordenadas = [...pistas].sort((a, b) => b.palabra.length - a.palabra.length);

  for (let idx = 0; idx < ordenadas.length; idx++) {
    const item = ordenadas[idx];
    const limpia = normalizarRespuesta(item.palabra).replace(/\s+/g, "").toUpperCase();
    if (!limpia || limpia.length > tamano) {
      throw new Error(`Palabra inválida para sopa de ${tamano}x${tamano}: ${item.palabra}`);
    }

    const direcciones: Array<[number, number]> =
      idx % 2 === 0
        ? [
            [0, 1],
            [1, 0],
          ]
        : [
            [1, 0],
            [0, 1],
          ];

    let colocada = false;
    for (const [df, dc] of direcciones) {
      if (colocada) break;
      const maxF = df === 0 ? tamano : tamano - limpia.length + 1;
      const maxC = dc === 0 ? tamano : tamano - limpia.length + 1;
      // Desfase determinista para distribuir las palabras en la grilla.
      const offsetF = (idx * 3 + 1) % maxF;
      const offsetC = (idx * 2 + 1) % maxC;

      for (let sf = 0; sf < maxF && !colocada; sf++) {
        const f0 = (sf + offsetF) % maxF;
        for (let sc = 0; sc < maxC && !colocada; sc++) {
          const c0 = (sc + offsetC) % maxC;
          let cabe = true;
          for (let k = 0; k < limpia.length; k++) {
            const actual = matriz[f0 + df * k][c0 + dc * k];
            if (actual !== null && actual !== limpia[k]) {
              cabe = false;
              break;
            }
          }
          if (cabe) {
            const celdas: CeldaCoord[] = [];
            for (let k = 0; k < limpia.length; k++) {
              const fila = f0 + df * k;
              const col = c0 + dc * k;
              matriz[fila][col] = limpia[k];
              celdas.push({ fila, col });
            }
            ubicaciones.push({ palabra: limpia, pista: item.pista, celdas });
            colocada = true;
          }
        }
      }
    }

    if (!colocada) {
      throw new Error(`No se pudo ubicar la palabra "${limpia}" en la sopa de letras.`);
    }
  }

  // Relleno determinista sin palabras accidentales obvias
  const final: string[][] = matriz.map((fila, f) =>
    fila.map((celda, c) => celda ?? LETRAS_RELLENO[(f * 7 + c * 11 + 3) % LETRAS_RELLENO.length]),
  );

  // Devolver las ubicaciones en el orden original de pistas
  const mapaUbic = new Map(ubicaciones.map((u) => [u.palabra, u]));
  const ordenOriginal = pistas.map((p) => {
    const clave = normalizarRespuesta(p.palabra).replace(/\s+/g, "").toUpperCase();
    return mapaUbic.get(clave)!;
  });

  return { tamano, matriz: final, ubicaciones: ordenOriginal };
}
