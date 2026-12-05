// Esquema declarativo oficial del Modo Libro Editorial de Vórtice.
// Permite producir capítulos completos de cualquier asignatura y curso como JSON validado
// (con fracciones inline [[n/d]], negritas **texto** y figuras parametrizadas)
// y cargarlos bajo demanda (lazy-load) sin inflar el bundle del cliente.
import { z } from "zod";

export const figuraJarroFraccionSchema = z.object({
  tipo: z.literal("jarro_fraccion"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  numeradorFijo: z.number().int().min(1).max(11).default(1),
  denominadorFijo: z.number().int().min(2).max(12).default(2),
  graduaciones: z.array(z.object({
    den: z.number().int().min(2).max(16),
    nombre: z.string().trim().min(2),
  })).min(2).max(8),
  unidadTexto: z.string().trim().default("L"),
  liquidoTexto: z.string().trim().default("jugo"),
});

export const figuraRectasParalelasSchema = z.object({
  tipo: z.literal("rectas_paralelas"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  familias: z.array(z.object({
    etiqueta: z.string().trim().min(2),
    numerador: z.number().int().min(1),
    denominador: z.number().int().min(2),
    rectas: z.array(z.number().int().min(2).max(20)).min(2).max(6),
  })).min(1).max(3),
});

export const figuraArcosFraccionSchema = z.object({
  tipo: z.literal("arcos_fraccion"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  paneles: z.array(z.object({
    titulo: z.string().trim().min(3),
    operacion: z.string().trim().min(2), // ej. "× 3" o "÷ 4"
    color: z.enum(["primario", "naranja"]).default("primario"),
    origenN: z.number().int(),
    origenD: z.number().int().positive(),
    destinoN: z.number().int(),
    destinoD: z.number().int().positive(),
  })).min(1).max(2),
});

export const figuraBarrasComparacionSchema = z.object({
  tipo: z.literal("barras_comparacion"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  totalPartes: z.number().int().min(2).max(24),
  barras: z.array(z.object({
    etiqueta: z.string().trim().min(2),
    pintadas: z.number().int().min(0),
    color: z.enum(["primario", "naranja"]).default("primario"),
  })).min(2).max(4),
});

export const figuraRectaNumericaSchema = z.object({
  tipo: z.literal("recta_numerica"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  min: z.number(),
  max: z.number(),
  paso: z.number().positive(),
  puntos: z.array(z.object({
    valor: z.number(),
    etiqueta: z.string().trim().min(1),
    color: z.enum(["primario", "naranja"]).default("primario"),
    arriba: z.boolean().optional(), // sube el rótulo cuando el punto vecino queda muy cerca
  })).min(1).max(6),
  salto: z.object({
    desde: z.number(),
    hasta: z.number(),
    etiqueta: z.string().trim().min(1),
  }).optional(),
});

export const figuraPlanoCartesianoSchema = z.object({
  tipo: z.literal("plano_cartesiano"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  rango: z.number().int().min(3).max(10).default(5),
  recta: z.object({
    pendiente: z.number(),
    intercepto: z.number(),
    etiqueta: z.string().trim().min(2),
  }).optional(),
  puntos: z.array(z.object({
    x: z.number(),
    y: z.number(),
    etiqueta: z.string().trim().min(1),
  })).max(8).default([]),
});

export const figuraLineaTiempoSchema = z.object({
  tipo: z.literal("linea_tiempo"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  hitos: z.array(z.object({
    fecha: z.string().trim().min(1),
    titulo: z.string().trim().min(2),
    detalle: z.string().trim().min(2),
  })).min(2).max(6),
});

export const figuraEsquemaConceptosSchema = z.object({
  tipo: z.literal("esquema_conceptos"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  nodos: z.array(z.object({
    titulo: z.string().trim().min(2),
    detalle: z.string().trim().min(2),
    destacado: z.boolean().optional(),
  })).min(2).max(4),
});

export const figuraIlustracionAnotadaSchema = z.object({
  tipo: z.literal("ilustracion_anotada"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  imagenSrc: z.string().trim().min(5),
  imagenAlt: z.string().trim().min(5),
  etiquetas: z.array(z.object({
    numero: z.number().int().min(1).max(8),
    titulo: z.string().trim().min(2),
    detalle: z.string().trim().min(4),
    xPct: z.number().min(2).max(98),
    yPct: z.number().min(2).max(98),
  })).min(2).max(8),
});

// Multiplicación como área: los productos parciales y el total los calcula el componente.
export const figuraModeloAreaSchema = z.object({
  tipo: z.literal("modelo_area"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  columnas: z.array(z.number().int().positive()).min(1).max(2), // partes de un factor, ej. [20, 3]
  filas: z.array(z.number().int().positive()).min(1).max(3), // partes del otro, ej. [10, 4]
});

export const figuraFlujoPasosSchema = z.object({
  tipo: z.literal("flujo_pasos"),
  rotulo: z.string().trim().min(3),
  pie: z.string().trim().min(5),
  pasos: z.array(z.object({
    etiqueta: z.string().trim().min(2),
    expresion: z.string().trim().min(1),
    foco: z.string().trim().min(1).optional(), // trozo de la expresión que se resuelve en este paso
    detalle: z.string().trim().min(2).optional(),
  })).min(2).max(6),
});

export const figuraLibroSchema = z.discriminatedUnion("tipo", [
  figuraJarroFraccionSchema,
  figuraRectasParalelasSchema,
  figuraArcosFraccionSchema,
  figuraBarrasComparacionSchema,
  figuraRectaNumericaSchema,
  figuraPlanoCartesianoSchema,
  figuraLineaTiempoSchema,
  figuraEsquemaConceptosSchema,
  figuraIlustracionAnotadaSchema,
  figuraModeloAreaSchema,
  figuraFlujoPasosSchema,
]);
export type FiguraLibroSpec = z.infer<typeof figuraLibroSchema>;

export const bloqueLibroSchema = z.discriminatedUnion("tipo", [
  z.object({
    tipo: z.literal("apertura"),
    numeroCapitulo: z.string().trim().min(1).max(4),
    etiquetaUnidad: z.string().trim().min(3),
    titulo: z.string().trim().min(3),
  }),
  z.object({
    tipo: z.literal("bajada"),
    texto: z.string().trim().min(10),
  }),
  z.object({
    tipo: z.literal("puente_doble"),
    izquierdaTitulo: z.string().trim().min(3),
    izquierdaItems: z.array(z.string().trim().min(5)).min(2).max(4),
    derechaTitulo: z.string().trim().min(3),
    derechaItems: z.array(z.string().trim().min(5)).min(2).max(4),
  }),
  z.object({
    tipo: z.literal("subtitulo"),
    texto: z.string().trim().min(3),
  }),
  z.object({
    tipo: z.literal("subtitulo_h3"),
    texto: z.string().trim().min(3),
  }),
  z.object({
    tipo: z.literal("parrafo"),
    texto: z.string().trim().min(8),
  }),
  z.object({
    tipo: z.literal("ecuacion"),
    ariaLabel: z.string().trim().min(3),
    elementos: z.array(z.string().trim().min(1)).min(1),
  }),
  z.object({
    tipo: z.literal("figura"),
    figura: figuraLibroSchema,
  }),
  z.object({
    tipo: z.literal("recuadro"),
    titulo: z.string().trim().min(2),
    parrafos: z.array(z.string().trim().min(5)).min(1).max(4),
  }),
  z.object({
    tipo: z.literal("alerta"),
    titulo: z.string().trim().min(2),
    parrafos: z.array(z.string().trim().min(5)).min(1).max(4),
  }),
  z.object({
    tipo: z.literal("ejemplo"),
    kicker: z.string().trim().min(3),
    enunciado: z.string().trim().min(5),
    pasos: z.array(z.string().trim().min(5)).min(2).max(6),
  }),
  z.object({
    tipo: z.literal("pausa_reflexiva"),
    pregunta: z.string().trim().min(5),
    respuesta: z.string().trim().min(5),
  }),
  z.object({
    tipo: z.literal("lista_numerada"),
    items: z.array(z.string().trim().min(5)).min(2).max(6),
  }),
  z.object({
    tipo: z.literal("tabla"),
    columnas: z.array(z.string().trim().min(1)).min(2).max(5),
    filas: z.array(z.array(z.string().trim().min(1)).min(2).max(5)).min(1).max(10),
  }),
  z.object({
    tipo: z.literal("fuente"),
    texto: z.string().trim().min(5),
  }),
]);
export type BloqueLibroJson = z.infer<typeof bloqueLibroSchema>;

export const paginaLibroSchema = z.object({
  numero: z.number().int().min(1).max(12),
  tituloCorto: z.string().trim().min(3),
  subtituloIndice: z.string().trim().min(5),
  textoVoz: z.string().trim().min(20),
  bloques: z.array(bloqueLibroSchema).min(1),
});
export type PaginaLibroJson = z.infer<typeof paginaLibroSchema>;

export const capituloLibroSchema = z.object({
  id: z.string().trim().min(3),
  oaId: z.string().trim().min(2),
  curso: z.string().trim().min(2),
  asignatura: z.string().trim().min(2),
  capituloEtiqueta: z.string().trim().min(3),
  fuenteMineduc: z.string().trim().min(5),
  paginas: z.array(paginaLibroSchema).min(2).max(10),
});
export type CapituloLibroJson = z.infer<typeof capituloLibroSchema>;

export function validarCapituloLibro(raw: unknown): CapituloLibroJson {
  const parsed = capituloLibroSchema.parse(raw);
  const textoPlano = JSON.stringify(parsed);
  if (textoPlano.includes("—")) {
    throw new Error(`El capítulo '${parsed.id}' contiene rayas largas (—), prohibidas por el estándar editorial Barkley.`);
  }
  parsed.paginas.forEach((p, idx) => {
    if (p.numero !== idx + 1) {
      throw new Error(`El capítulo '${parsed.id}' tiene numeración discontinua en página ${idx + 1} (encontró ${p.numero}).`);
    }
  });
  return parsed;
}
