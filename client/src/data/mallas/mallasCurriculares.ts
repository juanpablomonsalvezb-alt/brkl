// Fuente de verdad estructurada de las 12 Mallas Curriculares Anuales Macro de Vórtice.
// Alineada a los 12 Temarios UCE MINEDUC 2026 y al Calendario Oficial de Exámenes Libres
// (inicio 1 de marzo; 1.ºB-3.ºM: 19 al 30 oct; 4.ºM y NEE: 21 sep al 2 oct).
import mallasJson from "./mallas-12-cursos.json";

export type NivelIdMalla =
  | "1b" | "2b" | "3b" | "4b" | "5b" | "6b" | "7b" | "8b"
  | "1m" | "2m" | "3m" | "4m";

export type SemestreMalla = "S1" | "S2";

export interface ItemOaMalla {
  oaCodigo: string;
  oaId?: string;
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
    fechas: "1 de marzo al 19 de junio",
    duracion: "15 semanas",
    foco: "Módulos 1 y 2 · Núcleo base de todas las asignaturas + cierre semestral",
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
    foco: "Módulos 3 y 4 · Cobertura del 100 % de los contenidos del Temario UCE",
  },
  {
    etiqueta: "Cierre y Simulacros",
    fechas: "28 de septiembre al 16 de octubre",
    duracion: "2,5 semanas",
    foco: "Sin materia nueva · Simulacros cronometrados + repaso de errores",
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
    fechas: "1 de marzo al 29 de mayo",
    duracion: "13 semanas",
    foco: "Módulos 1 y 2 · Núcleo base prioritario para 4.º Medio y NEE",
  },
  {
    etiqueta: "Semestre 2",
    fechas: "1 de junio al 28 de agosto",
    duracion: "12 semanas",
    foco: "Módulos 3 y 4 · Cobertura completa del Temario UCE",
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

const DATA_POR_NIVEL = mallasJson as Record<NivelIdMalla, AsignaturaMalla[]>;

function crearMallaNivel(
  nivelId: NivelIdMalla,
  nombre: string,
  ciclo: "Educación Básica" | "Educación Media",
  esCuartoMedio = false,
): MallaNivelAnual {
  const asignaturas = DATA_POR_NIVEL[nivelId] ?? [];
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
    estadoMalla: asignaturas.length > 0 ? "completa" : "en_construccion",
    asignaturas,
  };
}

export const MALLAS_CURRICULARES: readonly MallaNivelAnual[] = [
  crearMallaNivel("1b", "1.º Básico", "Educación Básica"),
  crearMallaNivel("2b", "2.º Básico", "Educación Básica"),
  crearMallaNivel("3b", "3.º Básico", "Educación Básica"),
  crearMallaNivel("4b", "4.º Básico", "Educación Básica"),
  crearMallaNivel("5b", "5.º Básico", "Educación Básica"),
  crearMallaNivel("6b", "6.º Básico", "Educación Básica"),
  crearMallaNivel("7b", "7.º Básico", "Educación Básica"),
  crearMallaNivel("8b", "8.º Básico", "Educación Básica"),
  crearMallaNivel("1m", "1.º Medio", "Educación Media"),
  crearMallaNivel("2m", "2.º Medio", "Educación Media"),
  crearMallaNivel("3m", "3.º Medio", "Educación Media"),
  crearMallaNivel("4m", "4.º Medio", "Educación Media", true),
];
