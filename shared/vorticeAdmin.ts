// Contratos de la vista institucional de Vórtice. No incluyen identidad ni
// actividad individual: el panel administrativo trabaja solo con agregados.

export type EstadoPreparacion = "configurado" | "parcial" | "pendiente";

export interface EstadoInstitucional {
  id: string;
  titulo: string;
  estado: EstadoPreparacion;
  detalle: string;
}

export interface NivelInstitucional {
  id: string;
  nombre: string;
  tipoPrograma: "menores" | "adultos";
  incluidoEnVortice: boolean;
  asociaciones: number;
  objetivos: number;
  recursos: number;
  evaluaciones: number;
  leccionesAula: number;
}

export interface ResumenInstitucionalVortice {
  coberturaEvaluaciones: {
    totalObjetivos: number;
    sinEvaluaciones: number;
    parciales: number;
    completos: number;
    conAdicionales: number;
    porcentaje: number | null;
    completosHeredados: number;
  };
  estructura: {
    niveles: number;
    asignaturas: number;
    asociacionesNivelAsignatura: number;
    objetivos: number;
    evaluaciones: number;
    recursos: number;
    leccionesAulaUniversal: number;
  };
  actividad: {
    matriculas: number;
    estudiantesActivos: number;
    eventosAprendizaje: number;
    progresoRegistrado: number;
    evaluacionesRealizadas: number;
    resultadosDisponibles: number;
    evaluacionesAprobadas: number;
    evaluacionesReprobadas: number;
  };
  preparacion: EstadoInstitucional[];
  niveles: NivelInstitucional[];
  alcance: {
    nivelesIncluidos: number;
    nivelesExcluidos: number;
    nota: string;
  };
}

export interface AsignaturaInstitucional {
  id: string;
  nombre: string;
  slug: string;
  modalidadEntrega: "legacy" | "aula_universal";
  objetivos: number;
  recursos: number;
  evaluaciones: number;
  leccionesAula: number;
}

export interface ObjetivoInstitucional {
  id: string;
  codigo: string;
  titulo: string;
  modulo: number;
  recursos: number;
  evaluaciones: number;
}

export interface PaginaObjetivosInstitucional {
  total: number;
  pagina: number;
  tamanoPagina: number;
  items: ObjetivoInstitucional[];
}

export interface ContenidoObjetivoInstitucional {
  objetivo: { id: string; codigo: string; titulo: string; modulo: number };
  recursos: Array<{
    id: string;
    titulo: string;
    tipo: string;
    activo: boolean;
  }>;
  evaluaciones: Array<{
    id: string;
    numero: number;
    funcion: string | null;
    titulo: string;
    requerida: boolean | null;
  }>;
}
