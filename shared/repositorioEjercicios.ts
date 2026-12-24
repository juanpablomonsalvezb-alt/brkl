// Esquema canónico del repositorio local de ejercicios y dominios multi-curso (1.º Básico a 4.º Medio).
// Permite autoría y validación 100 % en local (JSON versionado por curso/asignatura) antes de cargar
// idempotentemente a Turso (`knowledge_domains`, `knowledge_items`, `question_families`, `question_versions`,
// y opcionalmente `universal_lessons`).
import { z } from "zod";
import { PUERTAS_APRENDIZAJE } from "./aulaUniversal";

export const alternativaRepositorioSchema = z.object({
  id: z.enum(["A", "B", "C", "D", "a", "b", "c", "d"]), // en minúscula, las preguntas propias de cada lección
  texto: z.string().trim().min(1),
});

export const ejercicioRepositorioSchema = z.object({
  id: z.string().trim().min(3).max(96),
  oaId: z.string().trim().min(2).max(64),
  familia: z.string().trim().min(2).max(96),
  variante: z.number().int().min(1).default(1),
  banco: z.enum(["practica", "evaluacion"]).default("practica"),
  tipo: z.enum(["alternativas", "numerica", "respuesta_corta", "ordenar_pasos"]).default("alternativas"),
  dificultad: z.enum(["basico", "intermedio", "avanzado"]).default("intermedio"),
  enunciado: z.string().trim().min(5),
  alternativas: z.array(alternativaRepositorioSchema).min(3).max(4).optional(),
  respuestaCorrecta: z.string().trim().min(1).max(200),
  unidad: z.string().trim().max(32).optional(),
  placeholder: z.string().trim().max(80).optional(),
  tolerancia: z.number().min(0).max(10).optional(),
  respuestasAceptadas: z.array(z.string().trim().min(1).max(200)).optional(),
  pasos: z.array(z.object({ id: z.string().trim().min(1).max(32), texto: z.string().trim().min(1) })).min(2).max(8).optional(),
  ordenCorrecto: z.array(z.string().trim().min(1).max(32)).min(2).max(8).optional(),
  explicacion: z.string().trim().min(3),
  pistas: z.tuple([z.string().trim().min(1), z.string().trim().min(1), z.string().trim().min(1)]).optional(),
  errorFrecuente: z.string().trim().optional(),
  fuenteMineduc: z.string().trim().min(2),
}).superRefine((ej, ctx) => {
  if (ej.tipo === "alternativas") {
    if (!ej.alternativas || ej.alternativas.length < 3) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Ejercicio de alternativas '${ej.id}' requiere al menos 3 alternativas` });
      return;
    }
    const ids = new Set(ej.alternativas.map((a) => a.id));
    if (ids.size !== ej.alternativas.length) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Alternativas duplicadas en ${ej.id}` });
    }
    if (!ids.has(ej.respuestaCorrecta as z.infer<typeof alternativaRepositorioSchema>["id"])) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: `respuestaCorrecta '${ej.respuestaCorrecta}' no existe en ${ej.id}` });
    }
  } else if (ej.tipo === "ordenar_pasos") {
    if (!ej.pasos || !ej.ordenCorrecto || ej.pasos.length !== ej.ordenCorrecto.length) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Ejercicio ordenar_pasos '${ej.id}' requiere pasos y ordenCorrecto del mismo largo` });
    }
  }
});

export const itemConocimientoRepositorioSchema = z.object({
  oaId: z.string().trim().min(2).max(64),
  codigo: z.string().trim().min(2).max(64),
  titulo: z.string().trim().min(2).max(180),
  definicionOperacional: z.string().trim().min(5),
  prerrequisitos: z.array(z.object({
    prereqOaId: z.string().trim().min(2).max(64),
    relacion: z.enum(["necesaria", "contributiva", "alternativa"]).default("necesaria"),
    justificacion: z.string().trim().min(3),
  })).default([]),
});

export const leccionAulaRepositorioSchema = z.object({
  oaId: z.string().trim().min(2).max(64),
  codigo: z.string().trim().min(2).max(64),
  titulo: z.string().trim().min(2).max(180),
  modulo: z.string().trim().min(2).max(140),
  prioridad: z.enum(["nucleo_examen", "solo_nivel"]).default("nucleo_examen"),
  objetivo: z.string().trim().min(5),
  tiempoEstimadoMin: z.number().int().min(5).max(120).default(20),
  vocabulario: z.array(z.object({
    termino: z.string().trim().min(1),
    definicion: z.string().trim().min(1),
    ejemplo: z.string().trim().min(1),
  })).default([]),
  microTramos: z.array(z.object({
    titulo: z.string().trim().min(1),
    consigna: z.string().trim().min(1),
    contenido: z.string().trim().min(1),
  })).min(1),
  ejemploResuelto: z.object({
    titulo: z.string().trim().min(1),
    pasos: z.array(z.string().trim().min(1)).min(1),
    errorFrecuente: z.string().trim().min(1),
  }),
  puertaSugerida: z.enum(PUERTAS_APRENDIZAJE).default("explorar"),
  puertas: z.record(z.enum(PUERTAS_APRENDIZAJE), z.object({
    tipo: z.enum(PUERTAS_APRENDIZAJE),
    etiqueta: z.string().trim().min(1),
    duracion: z.string().trim().min(1),
    descripcion: z.string().trim().min(1),
    transcripcion: z.string().trim().min(1),
    mediaUrl: z.string().trim().nullable().optional(),
  })),
  apoyos: z.object({
    mapaMental: z.array(z.object({ nodo: z.string().min(1), detalle: z.string().min(1) })).default([]),
    infografiaResumen: z.array(z.string().min(1)).default([]),
    tarjetas: z.array(z.object({ frente: z.string().min(1), reverso: z.string().min(1) })).default([]),
  }),
  preguntaDiagnosticoId: z.string().trim().min(1).optional(),
  ejerciciosPracticaIds: z.array(z.string().trim().min(1)).optional(),
  ejerciciosComprobacionIds: z.array(z.string().trim().min(1)).optional(),
});

export const repositorioAsignaturaSchema = z.object({
  schemaVersion: z.literal(1).default(1),
  dominioId: z.string().trim().min(3).max(96),
  nombreDominio: z.string().trim().min(3).max(180),
  levelId: z.string().trim().min(2).max(16),
  cursoNombre: z.string().trim().min(2).max(64),
  asignaturaSlug: z.string().trim().min(2).max(64),
  asignaturaNombre: z.string().trim().min(2).max(100),
  levelSubjectId: z.string().trim().min(2).max(96).optional(),
  codigoCurricularOficial: z.string().trim().min(2).max(64),
  descripcionCurricular: z.string().trim().min(5),
  anioFuente: z.number().int().min(2020).max(2035).default(2026),
  items: z.array(itemConocimientoRepositorioSchema).min(1),
  ejercicios: z.array(ejercicioRepositorioSchema).min(1),
  leccionesAula: z.array(leccionAulaRepositorioSchema).default([]),
}).superRefine((repo, ctx) => {
  const oaIds = new Set(repo.items.map((i) => i.oaId));
  if (oaIds.size !== repo.items.length) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Existen oaId duplicados en items" });
  }
  const ejIds = new Set<string>();
  for (const ej of repo.ejercicios) {
    if (!oaIds.has(ej.oaId)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Ejercicio ${ej.id} referencia oaId desconocido '${ej.oaId}'` });
    }
    if (ejIds.has(ej.id)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: `ID de ejercicio duplicado: '${ej.id}'` });
    }
    ejIds.add(ej.id);
  }
  for (const item of repo.items) {
    for (const pre of item.prerrequisitos) {
      if (!oaIds.has(pre.prereqOaId)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Prerrequisito '${pre.prereqOaId}' en '${item.oaId}' no existe en items`,
        });
      }
      if (pre.prereqOaId === item.oaId) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `El ítem '${item.oaId}' no puede ser prerrequisito de sí mismo`,
        });
      }
    }
  }
});

export type AlternativaRepositorio = z.infer<typeof alternativaRepositorioSchema>;
export type EjercicioRepositorio = z.infer<typeof ejercicioRepositorioSchema>;
export type ItemConocimientoRepositorio = z.infer<typeof itemConocimientoRepositorioSchema>;
export type LeccionAulaRepositorio = z.infer<typeof leccionAulaRepositorioSchema>;
export type RepositorioAsignatura = z.infer<typeof repositorioAsignaturaSchema>;
