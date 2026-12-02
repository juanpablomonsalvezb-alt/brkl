// Fuente de verdad estructurada de las Mallas Curriculares Anuales Macro de Vórtice.
// Alineada a las Guías Digitales del Docente MINEDUC 2026 y al Calendario Oficial
// de Exámenes Libres MINEDUC 2026 (1.ºB-3.ºM: 19 al 30 de oct; 4.ºM y NEE: 21 sep al 2 oct).

export type NivelIdMalla =
  | "1b" | "2b" | "3b" | "4b" | "5b" | "6b" | "7b" | "8b"
  | "1m" | "2m" | "3m" | "4m";

export type SemestreMalla = "S1" | "S2";

export interface ItemOaMalla {
  oaCodigo: string;
  oaId?: string; // ID en registroLibros.ts cuando ya existe en Modo Libro Editorial
  semestre: SemestreMalla;
  unidad: string;
  semanas: string;
  titulo: string;
  nucleoExamen: boolean;
  estado: "listo" | "pendiente";
}

export interface AsignaturaMalla {
  slug: string;
  nombre: string;
  oas: readonly ItemOaMalla[];
}

export interface BloqueCalendarioMalla {
  etiqueta: string;
  fechas: string;
  duracion: string;
  foco: string;
}

export interface MallaNivelAnual {
  nivelId: NivelIdMalla;
  nombre: string;
  ciclo: "Educación Básica" | "Educación Media";
  periodoExamen: string;
  inscripcionExamen: string;
  resultadosExamen: string;
  reglasPrueba: string;
  calendario: readonly BloqueCalendarioMalla[];
  estadoMalla: "completa" | "en_construccion";
  asignaturas: readonly AsignaturaMalla[];
}

const CALENDARIO_REGULAR_1B_3M: readonly BloqueCalendarioMalla[] = [
  {
    etiqueta: "Semestre 1",
    fechas: "2 de marzo al 19 de junio",
    duracion: "15 semanas",
    foco: "Unidades 1 y 2 · Núcleo base de todas las asignaturas + cierre semestral",
  },
  {
    etiqueta: "Receso de invierno",
    fechas: "22 de junio al 3 de julio",
    duracion: "2 semanas",
    foco: "Descanso o nivelación opcional mediante Ruta de Rescate",
  },
  {
    etiqueta: "Semestre 2",
    fechas: "6 de julio al 25 de septiembre",
    duracion: "12 semanas",
    foco: "Unidades 3 y 4 · Cobertura del 100 % de los OAs del Temario UCE",
  },
  {
    etiqueta: "Cierre y Simulacros",
    fechas: "28 de septiembre al 16 de octubre",
    duracion: "2,5 semanas",
    foco: "Sin materia nueva · Simulacros cronometrados de 25 preguntas + repaso de errores",
  },
  {
    etiqueta: "Rendición Oficial",
    fechas: "19 al 30 de octubre de 2026",
    duracion: "2 semanas",
    foco: "Exámenes Libres MINEDUC presenciales (3.º Período regular)",
  },
];

const CALENDARIO_4M_NEE: readonly BloqueCalendarioMalla[] = [
  {
    etiqueta: "Semestre 1",
    fechas: "2 de marzo al 29 de mayo",
    duracion: "13 semanas",
    foco: "Unidades 1 y 2 · Núcleo base prioritario para 4.º Medio y NEE",
  },
  {
    etiqueta: "Semestre 2",
    fechas: "1 de junio al 28 de agosto",
    duracion: "12 semanas",
    foco: "Unidades 3 y 4 · Cobertura completa del Temario UCE",
  },
  {
    etiqueta: "Cierre y Simulacros",
    fechas: "31 de agosto al 18 de septiembre",
    duracion: "2,5 semanas",
    foco: "Repaso focalizado y simulacros cronometrados antes de rendir",
  },
  {
    etiqueta: "Rendición Oficial",
    fechas: "21 de septiembre al 2 de octubre de 2026",
    duracion: "2 semanas",
    foco: "Exámenes Libres MINEDUC presenciales (2.º Período · 4.º Medio y NEE)",
  },
];

const MALLA_5B_ASIGNATURAS: readonly AsignaturaMalla[] = [
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 1", oaId: "mat-5b-oa1", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 1–4", titulo: "Números naturales hasta la centena de millón y valor posicional", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "mat-5b-oa3", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 5–6", titulo: "Multiplicación de números naturales (2 dígitos por 2 dígitos)", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "mat-5b-oa4", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 7–8", titulo: "División con dividendos de 3 dígitos y divisores de 1 dígito", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "mat-5b-oa6", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 9–10", titulo: "Resolución de problemas con las cuatro operaciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "oa7", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 11–15", titulo: "Fracciones propias, equivalentes y comparación", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "oa8", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 11–15", titulo: "Fracciones impropias y números mixtos", nucleoExamen: false, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "oa10", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 11–15", titulo: "De fracciones (denom. 2, 4, 5 y 10) a números decimales", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "oa11", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 11–15", titulo: "Comparar y ordenar decimales hasta la milésima", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "oa13", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 11–15", titulo: "Problemas con sumas y restas de fracciones y decimales", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 16–17", titulo: "Patrones y reglas en sucesiones numéricas", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 15", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 18–19", titulo: "Ecuaciones e inecuaciones de un paso", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 17", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 20–21", titulo: "Figuras 2D y 3D: aristas, caras, paralelas y perpendiculares", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 18", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 22", titulo: "Congruencia y transformaciones isométricas", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 19", semestre: "S2", unidad: "Unidad 4", semanas: "Sem. 23", titulo: "Medición y conversión de longitudes (mm, cm, m, km)", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 22", semestre: "S2", unidad: "Unidad 4", semanas: "Sem. 24–25", titulo: "Áreas de triángulos, paralelogramos y trapecios", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 23", semestre: "S2", unidad: "Unidad 4", semanas: "Sem. 26", titulo: "Promedio aritmético de datos e interpretación", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 24 y 26", semestre: "S2", unidad: "Unidad 4", semanas: "Sem. 27", titulo: "Probabilidad de eventos, tablas y gráficos de barras/líneas", nucleoExamen: true, estado: "pendiente" },
    ],
  },
  {
    slug: "lenguaje-y-comunicacion",
    nombre: "Lenguaje y Comunicación",
    oas: [
      { oaCodigo: "OA 3", oaId: "len-5b-oa3", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 1–4", titulo: "Comprensión de narraciones: personajes, ambiente y conflicto", nucleoExamen: false, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "len-5b-oa4", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 5–7", titulo: "Análisis profundo de narraciones y lenguaje figurado", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "len-5b-oa6", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 8–10", titulo: "Lectura de textos informativos: idea principal, hechos y opiniones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "len-5b-oa5", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 11–15", titulo: "Comprensión de poemas: verso, estrofa, rima y figuras literarias", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 16–20", titulo: "Evaluación crítica de información en diversos textos y fuentes", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 14", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 21–23", titulo: "Escritura creativa de narraciones con estructura y conectores", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 15", semestre: "S2", unidad: "Unidad 4", semanas: "Sem. 24–27", titulo: "Escritura de artículos informativos organizados por subtemas", nucleoExamen: true, estado: "pendiente" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 12", oaId: "cie-5b-oa12", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 1–4", titulo: "La hidrósfera: distribución del agua dulce y salada en la Tierra", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "cie-5b-oa14", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 5–8", titulo: "Actividad humana y cuidado de las reservas de agua", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 1", oaId: "cie-5b-oa1", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 9–12", titulo: "Organización de los seres vivos: célula, tejidos, órganos y sistemas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "cie-5b-oa5", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 13–15", titulo: "Alimentación saludable, nutrientes y pirámide alimentaria", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 16–19", titulo: "Efectos nocivos del cigarrillo en el sistema respiratorio y circulatorio", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 7", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 20–23", titulo: "Microorganismos beneficiosos y dañinos (bacterias, hongos y virus)", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 10", semestre: "S2", unidad: "Unidad 4", semanas: "Sem. 24–27", titulo: "Electricidad, circuitos eléctricos simples, conductores y aislantes", nucleoExamen: true, estado: "pendiente" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 9", oaId: "his-5b-oa9", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 1–4", titulo: "Las cinco grandes zonas naturales de Chile y su relieve", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "his-5b-oa10", semestre: "S1", unidad: "Unidad 1", semanas: "Sem. 5–8", titulo: "Recursos naturales de Chile y desarrollo sustentable", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 2", oaId: "his-5b-oa2", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 9–12", titulo: "Proceso de conquista de América y Chile", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "his-5b-oa3", semestre: "S1", unidad: "Unidad 2", semanas: "Sem. 13–15", titulo: "Impacto y consecuencias de la conquista para indígenas y europeos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 16–19", titulo: "La Colonia en América y Chile: economía, sociedad y mestizaje", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 7", semestre: "S2", unidad: "Unidad 3", semanas: "Sem. 20–22", titulo: "Relaciones fronterizas, Parlamento y vida cotidiana colonial", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 13", semestre: "S2", unidad: "Unidad 4", semanas: "Sem. 23–25", titulo: "Derechos de las personas e instituciones que los resguardan", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 14", semestre: "S2", unidad: "Unidad 4", semanas: "Sem. 26–27", titulo: "Derechos, deberes ciudadanos y participación en comunidad", nucleoExamen: true, estado: "pendiente" },
    ],
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    oas: [
      { oaCodigo: "OA 1", oaId: "ing-5b-oa1", semestre: "S1", unidad: "Unit 1", semanas: "Sem. 1–4", titulo: "Traveling: medios de transporte, lugares y by / on foot", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "ing-5b-oa12", semestre: "S1", unidad: "Unit 1", semanas: "Sem. 5–7", titulo: "Describing places: There is / There are (singular y plural)", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "ing-5b-oa5", semestre: "S1", unidad: "Unit 2", semanas: "Sem. 8–11", titulo: "The Place Where I Live: partes de la casa y preposiciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "ing-5b-oa13", semestre: "S1", unidad: "Unit 2", semanas: "Sem. 12–15", titulo: "Daily routines and neighborhood: presente simple y rutinas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", semestre: "S2", unidad: "Unit 3", semanas: "Sem. 16–19", titulo: "What We Eat: vocabulario de alimentos, likes / dislikes", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 14", semestre: "S2", unidad: "Unit 3", semanas: "Sem. 20–22", titulo: "Healthy habits: countable / uncountable y some / any", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 7", semestre: "S2", unidad: "Unit 4", semanas: "Sem. 23–25", titulo: "What's the Weather Like?: clima, estaciones y vestimenta", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 15", semestre: "S2", unidad: "Unit 4", semanas: "Sem. 26–27", titulo: "Reading & Writing Review: comprensión lectora Examen Libre", nucleoExamen: true, estado: "pendiente" },
    ],
  },
];

function mallaBaseEnConstruccion(
  nivelId: NivelIdMalla,
  nombre: string,
  ciclo: "Educación Básica" | "Educación Media",
  esCuartoMedio = false,
): MallaNivelAnual {
  return {
    nivelId,
    nombre,
    ciclo,
    periodoExamen: esCuartoMedio
      ? "21 de septiembre al 2 de octubre de 2026 (2.º Período)"
      : "19 al 30 de octubre de 2026 (3.º Período regular)",
    inscripcionExamen: "12 de mayo al 17 de julio de 2026 (Ayuda Mineduc con ClaveÚnica)",
    resultadosExamen: esCuartoMedio ? "27 de octubre de 2026" : "20 de noviembre de 2026",
    reglasPrueba:
      ciclo === "Educación Básica"
        ? "Pruebas presenciales por asignatura (25 preguntas, 90 min). Se permite calculadora en Matemática y diccionario en Inglés desde 5.º Básico."
        : "Pruebas presenciales por asignatura según Temario UCE MINEDUC 2026. Planificación alineada a Bases Curriculares vigentes y PAES.",
    calendario: esCuartoMedio ? CALENDARIO_4M_NEE : CALENDARIO_REGULAR_1B_3M,
    estadoMalla: "en_construccion",
    asignaturas: [],
  };
}

export const MALLAS_CURRICULARES: readonly MallaNivelAnual[] = [
  mallaBaseEnConstruccion("1b", "1.º Básico", "Educación Básica"),
  mallaBaseEnConstruccion("2b", "2.º Básico", "Educación Básica"),
  mallaBaseEnConstruccion("3b", "3.º Básico", "Educación Básica"),
  mallaBaseEnConstruccion("4b", "4.º Básico", "Educación Básica"),
  {
    nivelId: "5b",
    nombre: "5.º Básico",
    ciclo: "Educación Básica",
    periodoExamen: "19 al 30 de octubre de 2026 (3.º Período regular)",
    inscripcionExamen: "12 de mayo al 17 de julio de 2026 (Ayuda Mineduc con ClaveÚnica)",
    resultadosExamen: "20 de noviembre de 2026 (certificado 27 de noviembre)",
    reglasPrueba: "5 pruebas presenciales de 25 preguntas y 90 minutos cada una. Se permite calculadora en Matemática y diccionario en Inglés.",
    calendario: CALENDARIO_REGULAR_1B_3M,
    estadoMalla: "completa",
    asignaturas: MALLA_5B_ASIGNATURAS,
  },
  mallaBaseEnConstruccion("6b", "6.º Básico", "Educación Básica"),
  mallaBaseEnConstruccion("7b", "7.º Básico", "Educación Básica"),
  mallaBaseEnConstruccion("8b", "8.º Básico", "Educación Básica"),
  mallaBaseEnConstruccion("1m", "1.º Medio", "Educación Media"),
  mallaBaseEnConstruccion("2m", "2.º Medio", "Educación Media"),
  mallaBaseEnConstruccion("3m", "3.º Medio", "Educación Media"),
  mallaBaseEnConstruccion("4m", "4.º Medio", "Educación Media", true),
];
