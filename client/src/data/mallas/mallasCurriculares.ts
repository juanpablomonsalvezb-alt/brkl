// Planificación interna 2027. Los objetivos y módulos de Vórtice conservan su orden original.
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
  periodo: string;
  titulo: string;
  /** Título breve para las pantallas del alumno (el de la lección). */
  tituloCorto?: string;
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

// Las semanas de la extracción original no son un calendario anual. La cantidad
// de módulos de cada asignatura determina la duración de sus bloques de estudio.
const periodos: Record<number, readonly string[]> = {
  2: ["Marzo a junio", "Julio y agosto"],
  3: ["Marzo y abril", "Mayo y junio", "Julio y agosto"],
  4: ["Marzo y abril", "Mayo y junio", "Julio", "Agosto"],
};

function planificar(asig: (typeof mallasJson)[NivelIdMalla][number]): AsignaturaMalla {
  const unidades = [...new Set(asig.oas.map(oa => oa.unidad))];
  const bloques = periodos[unidades.length];
  if (!bloques) throw new Error("Revisar distribución de módulos de " + asig.nombre);
  return {
    ...asig,
    oas: asig.oas.map(({semanas: _semanas, ...oa}) => {
      const i = unidades.indexOf(oa.unidad);
      return {
        ...oa,
        periodo: bloques[i],
        semestre: i < Math.ceil(unidades.length / 2) ? "S1" : "S2",
        estado: oa.estado === "listo" ? "listo" : "pendiente",
      };
    }),
  };
}

function calendario(cuartoMedio: boolean): BloqueCalendarioMalla[] {
  return [
    { etiqueta: "Semestre 1", fechas: "Marzo a junio", duracion: "4 meses", foco: "Estudio de los primeros contenidos y práctica por asignatura." },
    { etiqueta: "Semestre 2", fechas: "Julio y agosto", duracion: "2 meses", foco: "Desarrollo de los últimos módulos. Los contenidos nuevos terminan el 31 de agosto." },
    { etiqueta: "Repaso y consolidación", fechas: cuartoMedio ? "1 al 15 de septiembre" : "1 de septiembre al 15 de octubre",
      duracion: cuartoMedio ? "Primera quincena" : "Mes y medio",
      foco: "Todas las asignaturas. Revisión de dificultades, práctica y simulacros, sin contenidos nuevos." },
  ];
}

function crearMallaNivel(
  nivelId: NivelIdMalla,
  nombre: string,
  ciclo: "Educación Básica" | "Educación Media",
  esCuartoMedio = false,
): MallaNivelAnual {
  const asignaturas = mallasJson[nivelId].map(planificar);
  return {
    nivelId,
    nombre,
    ciclo,
    periodoExamen: "Según calendario oficial del MINEDUC para 2027",
    inscripcionExamen: "Consultar el portal Ayuda Mineduc",
    resultadosExamen: "Según el período de rendición",
    reglasPrueba: "Las fechas de esta malla corresponden al programa de Barkley. El MINEDUC determina las fechas y condiciones del examen.",
    calendario: calendario(esCuartoMedio),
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
