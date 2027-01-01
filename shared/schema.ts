import { relations, sql } from "drizzle-orm";
import { sqliteTable, text, integer, uniqueIndex, index, check, primaryKey } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { randomUUID } from "crypto";
import {
  PEDAGOGICAL_STEPS, REFLECTION_MAX_PROMPTS, REFLECTION_PROMPT_MAX, REFLECTION_ANSWER_MAX,
} from "./vortice";

// Re-export auth models (users and sessions tables)
export * from "./models/auth";
// Re-export chat models (conversations and messages tables)
export * from "./models/chat";

// Waitlist — captación de correos en etapa pre-lanzamiento (sin venta de planes)
export const waitlistSignups = sqliteTable("waitlist_signups", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  email: text("email").notNull().unique(),
  name: text("name"),
  levelInterest: text("level_interest"),
  // Declaración de interés en el programa Adaptativo (TDAH/dislexia/ambos).
  // NO activa nada automático: barkley-platform (el LMS) es un sistema
  // separado con su propia base de datos — esto solo le avisa al equipo
  // humano para conversarlo en la matrícula real.
  learningProfileInterest: text("learning_profile_interest"),
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

/**
 * Embudo de inscripción: dónde se pierde la gente entre que llega y se inscribe.
 * Sin esto, un formulario que no convierte se ve igual que no tener visitas.
 *
 * Deliberadamente anónimo: un id de sesión aleatorio que vive solo en la pestaña,
 * sin cookies, sin IP, sin datos personales. Así no requiere banner de consentimiento
 * ni queda sujeto a la normativa de datos personales.
 */
export const funnelEvents = sqliteTable("funnel_events", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  // llega_pagina → ve_formulario → empieza_formulario → envia_formulario
  step: text("step").notNull(),
  path: text("path"),
  // Origen: buscador, redes, directo. Solo el dominio, nunca la URL completa.
  source: text("source"),
  // Aleatorio por pestaña: permite contar personas distintas sin identificar a nadie.
  sessionId: text("session_id"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertFunnelEventSchema = z.object({
  step: z.enum(["llega_pagina", "ve_formulario", "empieza_formulario", "envia_formulario", "reaccion_like", "reaccion_dislike", "explora_clase", "consulta_arancel", "abre_test", "ver_plataforma", "ve_demo", "ve_admision", "demo_clase", "demo_practica", "demo_termina", "demo_postula", "demo_test"]),
  path: z.string().trim().max(200).optional(),
  source: z.string().trim().max(120).optional(),
  sessionId: z.string().trim().max(40).optional(),
});

export const insertWaitlistSchema = z.object({
  email: z.string().trim().toLowerCase().email("Email inválido"),
  name: z.string().trim().min(2).max(120).optional(),
  levelInterest: z.string().trim().max(40).optional(),
  learningProfileInterest: z.enum(["tdah", "dislexia", "tea", "motor", "ambos", "ninguno"]).optional(),
  notes: z.string().trim().max(1000).optional(),
  codigo: z.string().trim().max(40).optional(),
});

export type WaitlistSignup = typeof waitlistSignups.$inferSelect;
export type InsertWaitlistSignup = z.infer<typeof insertWaitlistSchema>;

// Enums - SQLite doesn't have native enums, so we use text with check constraints
// For simplicity, we'll just use text fields and validate in the application layer

// User roles - extends the auth users table
export const userProfiles = sqliteTable("user_profiles", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull(),
  role: text("role", { enum: ["admin", "student", "tutor", "guardian"] }).default("student").notNull(),
  levelId: text("level_id"),
  // Tutor asignado al estudiante (puede ver sus reflexiones). Opcional.
  tutorUserId: text("tutor_user_id"),
  // Perfil de evaluación declarado por administración (sin guardar diagnóstico médico).
  evaluationProfile: text("evaluation_profile", { enum: ["regular", "neurodivergente"] }).default("regular").notNull(),
  evaluationProfileSetBy: text("evaluation_profile_set_by"),
  evaluationProfileSetAt: integer("evaluation_profile_set_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Import users from auth for foreign key references
import { users } from "./models/auth";

// Levels (7° Básico, 8° Básico, etc.)
export const levels = sqliteTable("levels", {
  id: text("id").primaryKey(), // e.g., "7b", "8b", "1m", etc.
  name: text("name").notNull(), // "7° Básico"
  programType: text("program_type", { enum: ["menores", "adultos"] }).notNull(),
  totalWeeks: integer("total_weeks").default(30).notNull(),
  cadencePerOA: text("cadence_per_oa"), // "2.18 sem/OA"
  sortOrder: integer("sort_order").default(0).notNull(),
});

// Subjects (Matemáticas, Lenguaje, etc.)
export const subjects = sqliteTable("subjects", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Level-Subject association (which subjects are in which levels)
export const levelSubjects = sqliteTable("level_subjects", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  levelId: text("level_id").notNull().references(() => levels.id),
  subjectId: text("subject_id").notNull().references(() => subjects.id),
  totalOAs: integer("total_oas").default(0),
  textbookPdfUrl: text("textbook_pdf_url"),
  textbookTitle: text("textbook_title"),
  // M-R06 (D3): bandera de entrega gradual por asignatura (`aula_universal` | `legacy`).
  deliveryMode: text("delivery_mode", { enum: ["legacy", "aula_universal"] }).default("legacy").notNull(),
});

// Learning Objectives (OAs - Objetivos de Aprendizaje) / Módulos
export const learningObjectives = sqliteTable("learning_objectives", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  levelSubjectId: text("level_subject_id").notNull().references(() => levelSubjects.id),
  code: text("code").notNull(), // "OA 3"
  title: text("title").notNull(),
  description: text("description"),
  weekNumber: integer("week_number").notNull(), // Actually module number (1-15)
  sortOrder: integer("sort_order").default(0).notNull(),
  textbookStartPage: integer("textbook_start_page"),
  textbookEndPage: integer("textbook_end_page"),
  moduleOAs: text("module_oas"), // OAs del módulo extraídos del Word
  moduleContents: text("module_contents"), // Contenidos del módulo extraídos del Word
  moduleDateRange: text("module_date_range"), // Rango de fechas del módulo
  wordDocUrl: text("word_doc_url"), // URL del documento Word original
});

// Calendario por año académico y nivel (opcional). Sin fila aplicable rige el plan 2027
// (server/calendarConfig.ts). Prioridad: nivel + año > año (level_id NULL) > plan 2027.
export const programCalendar = sqliteTable("program_calendar", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  academicYear: integer("academic_year").notNull(),
  levelId: text("level_id").references(() => levels.id), // NULL = todo el año, cualquier nivel
  startDate: integer("start_date", { mode: "timestamp" }).notNull(), // lunes, 00:00 hora de Chile
  moduleDurationWeeks: integer("module_duration_weeks").default(2).notNull(),
  totalModules: integer("total_modules").default(15).notNull(),
  generalEvaluationWeeks: text("general_evaluation_weeks", { mode: "json" })
    .$type<{ afterModule: number; name: string }[]>().default(sql`'[]'`).notNull(),
  breaks: text("breaks", { mode: "json" }).$type<{ start: string; end: string; name?: string }[]>().default(sql`'[]'`).notNull(),
  holidays: text("holidays", { mode: "json" }).$type<string[]>().default(sql`'[]'`).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }),
}, (table) => [
  // Una config por (año, nivel). En SQLite dos NULL no chocan en un índice único: la de todo el año
  // (level_id NULL) necesita su propio índice parcial.
  uniqueIndex("program_calendar_year_level_unique").on(table.academicYear, table.levelId),
  uniqueIndex("program_calendar_year_all_levels_unique").on(table.academicYear).where(sql`${table.levelId} IS NULL`),
]);

const ymdDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Formato YYYY-MM-DD")
  .refine((v) => !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && new Date(`${v}T00:00:00Z`).toISOString().startsWith(v), "Fecha inválida");

// Entrada de los endpoints admin de calendario. Fechas como día calendario de Chile.
export const calendarConfigInputSchema = z.object({
  academicYear: z.number().int().min(2020).max(2100),
  levelId: z.string().trim().min(1).max(20).nullable().default(null),
  startDate: ymdDate.refine((v) => new Date(`${v}T12:00:00Z`).getUTCDay() === 1, "La fecha de inicio debe ser lunes"),
  moduleDurationWeeks: z.number().int().min(1).max(8).default(2),
  totalModules: z.number().int().min(1).max(40).default(15),
  generalEvaluationWeeks: z.array(z.object({
    afterModule: z.number().int().min(1),
    name: z.string().trim().min(1).max(120),
  })).max(10).default([
    { afterModule: 7, name: "Semana de Evaluaciones Generales (Primer Semestre)" },
    { afterModule: 15, name: "Semana de Evaluaciones Finales" },
  ]),
  breaks: z.array(z.object({
    start: ymdDate,
    end: ymdDate,
    name: z.string().trim().max(120).optional(),
  }).refine((b) => b.start <= b.end, "El receso termina antes de empezar")).max(20).default([]),
  holidays: z.array(ymdDate).max(60).default([]),
}).strict()
  .refine((c) => c.startDate.startsWith(`${c.academicYear}-`), { message: "La fecha de inicio debe caer en el año académico", path: ["startDate"] })
  .refine((c) => c.generalEvaluationWeeks.every((w) => w.afterModule <= c.totalModules), {
    message: "Semana de evaluación general después de un módulo inexistente", path: ["generalEvaluationWeeks"],
  });
export type CalendarConfigInput = z.infer<typeof calendarConfigInputSchema>;

// Module Evaluations (0 = diagnóstico, 1-3 = proceso, 4 = evaluación del módulo)
export const moduleEvaluations = sqliteTable("module_evaluations", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  learningObjectiveId: text("learning_objective_id").notNull().references(() => learningObjectives.id),
  evaluationNumber: integer("evaluation_number").notNull(), // 0 = diagnóstico, 1-3 = proceso, 4 = evaluación del módulo
  evaluationFunction: text("evaluation_function", { enum: ["diagnostico", "proceso", "modulo"] }),
  title: text("title").notNull(),
  description: text("description"),
  releaseDay: integer("release_day").default(5).notNull(), // Day of week (3 = Wed, 5 = Fri)
  releaseWeek: integer("release_week").notNull(), // 1 or 2 (which week of the module)
  formUrl: text("form_url"), // Google Form URL (legacy)
  htmlContent: text("html_content"), // Gemini-generated HTML content
  questionsJson: text("questions_json"), // JSON array of AI-generated questions
  totalQuestions: integer("total_questions"), // Number of questions (15 or 20)
  passingScore: integer("passing_score").default(60), // Passing percentage (60%)
  generatedAt: integer("generated_at", { mode: "timestamp" }), // When questions were generated by AI
  isRequired: integer("is_required", { mode: "boolean" }).default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Student Evaluation Progress
export const evaluationProgress = sqliteTable("evaluation_progress", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  evaluationId: text("evaluation_id").notNull().references(() => moduleEvaluations.id),
  completedAt: integer("completed_at", { mode: "timestamp" }),
  score: integer("score"),
  totalCorrect: integer("total_correct"), // Number of correct answers
  totalQuestions: integer("total_questions"), // Total questions answered
  answersJson: text("answers_json"), // JSON array of user's answers
  passed: integer("passed", { mode: "boolean" }).default(false),
});

// Vórtice familia: vínculo apoderado ↔ estudiante, creado por admin. Solo "activo" da acceso (lectura).
export const guardianLinks = sqliteTable("guardian_links", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  guardianUserId: text("guardian_user_id").notNull().references(() => users.id),
  studentUserId: text("student_user_id").notNull().references(() => users.id),
  status: text("status", { enum: ["pendiente", "activo"] }).default("pendiente").notNull(),
  createdBy: text("created_by"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (t) => [uniqueIndex("guardian_links_pair_idx").on(t.guardianUserId, t.studentUserId)]);

export type GuardianLink = typeof guardianLinks.$inferSelect;

// Weekly Resources (7 tipos por semana)
export const weeklyResources = sqliteTable("weekly_resources", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  learningObjectiveId: text("learning_objective_id").notNull().references(() => learningObjectives.id),
  resourceType: text("resource_type", { enum: ["video", "infografia", "audio", "presentacion", "reflexion"] }).notNull(),
  title: text("title").notNull(),
  notebookLmUrl: text("notebook_lm_url"),
  barkleyFoundation: text("barkley_foundation"), // "Activación Atencional (Barkley)"
  studentHelp: text("student_help"), // "Voz al alumno" text
  pedagogicalObjective: text("pedagogical_objective"),
  // Paso de la secuencia pedagógica del objetivo; null = sin asignar (orden por sortOrder).
  pedagogicalStep: text("pedagogical_step", { enum: PEDAGOGICAL_STEPS }),
  // Solo recursos "reflexion": JSON con las preguntas breves (string[]).
  reflectionPrompts: text("reflection_prompts"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active", { mode: "boolean" }).default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Student Enrollments
export const enrollments = sqliteTable("enrollments", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  levelSubjectId: text("level_subject_id").notNull().references(() => levelSubjects.id),
  enrolledAt: integer("enrolled_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  isActive: integer("is_active", { mode: "boolean" }).default(true),
});

// Student Progress (tracks which resources have been completed)
export const studentProgress = sqliteTable("student_progress", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  resourceId: text("resource_id").notNull().references(() => weeklyResources.id),
  completedAt: integer("completed_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  score: integer("score"), // For cuestionario
});

// Vórtice: repaso espaciado. Una fila por pregunta de evaluación ya respondida por el estudiante.
// box = caja Leitner (0..3, ver shared/repaso.ts); dueDay = próximo repaso, "YYYY-MM-DD" hora de Chile.
export const reviewItems = sqliteTable("review_items", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  evaluationId: text("evaluation_id").notNull().references(() => moduleEvaluations.id),
  questionId: integer("question_id").notNull(),
  box: integer("box").default(0).notNull(),
  dueDay: text("due_day").notNull(),
  reviews: integer("reviews").default(0).notNull(),
  lastReviewedAt: integer("last_reviewed_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (t) => [
  uniqueIndex("review_items_user_question_idx").on(t.userId, t.evaluationId, t.questionId),
]);

/**
 * Analítica de aprendizaje, capa mínima: qué pasó, con qué recurso o evaluación y cuándo.
 * Sin texto libre, sin IP, sin user agent ni duración: solo lo necesario para ver si un
 * objetivo se está logrando. Se registra desde el servidor (server/analitica.ts) y se
 * borra pasados RETENCION_MESES.
 */
export const LEARNING_EVENT_TYPES = [
  "recurso_abierto", "recurso_completado", "evaluacion_enviada",
  "evaluacion_aprobada", "ayuda_solicitada", "repaso_respondido",
] as const;
export type LearningEventType = (typeof LEARNING_EVENT_TYPES)[number];

export const learningEvents = sqliteTable("learning_events", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  tipo: text("tipo", { enum: LEARNING_EVENT_TYPES }).notNull(),
  // Id del recurso o la evaluación; nunca contenido.
  referencia: text("referencia").notNull(),
  levelSubjectId: text("level_subject_id").notNull().references(() => levelSubjects.id),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
}, (t) => [
  index("idx_learning_events_ls_fecha").on(t.levelSubjectId, t.createdAt),
  index("idx_learning_events_user_fecha").on(t.userId, t.createdAt),
]);

// Vórtice · Portafolio: evidencias que el estudiante elige de su trabajo, vinculadas a un objetivo.
// Nunca públicas: privada (solo el estudiante) < tutor < familia (tutor y familia).
// ponytail: sin almacenamiento binario; un archivo futuro se guardaría fuera (p. ej. Vercel Blob/S3) y aquí solo su URL https.
export const portfolioEvidences = sqliteTable("portfolio_evidences", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  learningObjectiveId: text("learning_objective_id").notNull().references(() => learningObjectives.id),
  kind: text("kind", { enum: ["texto", "enlace", "evaluacion"] }).notNull(),
  title: text("title").notNull(),
  reflection: text("reflection").notNull().default(""),
  content: text("content"), // kind = texto
  url: text("url"), // kind = enlace (solo https)
  evaluationProgressId: text("evaluation_progress_id").references(() => evaluationProgress.id), // kind = evaluacion, propia
  visibility: text("visibility", { enum: ["privada", "tutor", "familia"] }).default("privada").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (t) => [index("portfolio_evidences_user_idx").on(t.userId)]);

// Historial de mejora: una fila por cada versión del contenido (la 1 es la creación).
export const portfolioEvidenceVersions = sqliteTable("portfolio_evidence_versions", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  evidenceId: text("evidence_id").notNull().references(() => portfolioEvidences.id, { onDelete: "cascade" }),
  version: integer("version").notNull(),
  kind: text("kind", { enum: ["texto", "enlace", "evaluacion"] }).notNull(),
  title: text("title").notNull(),
  reflection: text("reflection").notNull().default(""),
  content: text("content"),
  url: text("url"),
  evaluationProgressId: text("evaluation_progress_id"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (t) => [uniqueIndex("portfolio_evidence_versions_uq").on(t.evidenceId, t.version)]);

// Respuestas de reflexión: una fila por estudiante y recurso (se sobrescribe al reenviar).
// Visibles solo para el estudiante, su tutor asignado o un admin (canViewReflection).
export const reflectionResponses = sqliteTable("reflection_responses", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  resourceId: text("resource_id").notNull().references(() => weeklyResources.id),
  answersJson: text("answers_json").notNull(), // JSON string[]
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (t) => [
  uniqueIndex("reflection_responses_user_resource_idx").on(t.userId, t.resourceId),
  // Tope duro en la base además de zod: 5 × 500 caracteres aun con escapes JSON (peor caso \uXXXX = 6×).
  check("reflection_answers_len", sql`length(${t.answersJson}) <= 16000`),
]);

// Weekly completion status
export const weeklyCompletion = sqliteTable("weekly_completion", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  learningObjectiveId: text("learning_objective_id").notNull().references(() => learningObjectives.id),
  isComplete: integer("is_complete", { mode: "boolean" }).default(false),
  completedAt: integer("completed_at", { mode: "timestamp" }),
  examScore: integer("exam_score"),
});

// Umbral™: rúbrica por objetivo de aprendizaje, visible antes de evaluar.
// Cada edición publicada es una versión nueva; las anteriores se conservan (trazabilidad).
export const rubrics = sqliteTable("rubrics", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  learningObjectiveId: text("learning_objective_id").notNull().references(() => learningObjectives.id),
  title: text("title").notNull(),
  version: integer("version").notNull(),
  isPublished: integer("is_published", { mode: "boolean" }).default(false).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (t) => [uniqueIndex("rubrics_objective_version_uq").on(t.learningObjectiveId, t.version)]);

// Criterio de una rúbrica. performanceLevels: JSON [{ label: "Inicial", description: "..." }, ...]
export const rubricCriteria = sqliteTable("rubric_criteria", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  rubricId: text("rubric_id").notNull().references(() => rubrics.id),
  description: text("description").notNull(),
  performanceLevels: text("performance_levels", { mode: "json" }).$type<{ label: string; description: string }[]>().notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

// Relations
export const levelsRelations = relations(levels, ({ many }) => ({
  levelSubjects: many(levelSubjects),
}));

export const subjectsRelations = relations(subjects, ({ many }) => ({
  levelSubjects: many(levelSubjects),
}));

export const levelSubjectsRelations = relations(levelSubjects, ({ one, many }) => ({
  level: one(levels, {
    fields: [levelSubjects.levelId],
    references: [levels.id],
  }),
  subject: one(subjects, {
    fields: [levelSubjects.subjectId],
    references: [subjects.id],
  }),
  learningObjectives: many(learningObjectives),
}));

export const learningObjectivesRelations = relations(learningObjectives, ({ one, many }) => ({
  levelSubject: one(levelSubjects, {
    fields: [learningObjectives.levelSubjectId],
    references: [levelSubjects.id],
  }),
  resources: many(weeklyResources),
  evaluations: many(moduleEvaluations),
}));

export const programCalendarRelations = relations(programCalendar, ({ one }) => ({
  level: one(levels, {
    fields: [programCalendar.levelId],
    references: [levels.id],
  }),
}));

export const moduleEvaluationsRelations = relations(moduleEvaluations, ({ one, many }) => ({
  learningObjective: one(learningObjectives, {
    fields: [moduleEvaluations.learningObjectiveId],
    references: [learningObjectives.id],
  }),
  progress: many(evaluationProgress),
}));

export const evaluationProgressRelations = relations(evaluationProgress, ({ one }) => ({
  user: one(users, {
    fields: [evaluationProgress.userId],
    references: [users.id],
  }),
  evaluation: one(moduleEvaluations, {
    fields: [evaluationProgress.evaluationId],
    references: [moduleEvaluations.id],
  }),
}));

export const weeklyResourcesRelations = relations(weeklyResources, ({ one }) => ({
  learningObjective: one(learningObjectives, {
    fields: [weeklyResources.learningObjectiveId],
    references: [learningObjectives.id],
  }),
}));

// Insert schemas
export const insertLevelSchema = createInsertSchema(levels);
export const insertSubjectSchema = createInsertSchema(subjects).omit({ id: true, createdAt: true });
export const insertLevelSubjectSchema = createInsertSchema(levelSubjects).omit({ id: true });
export const insertLearningObjectiveSchema = createInsertSchema(learningObjectives).omit({ id: true });
export const insertWeeklyResourceSchema = createInsertSchema(weeklyResources).omit({ id: true, createdAt: true, updatedAt: true });
// R1: PATCH general de un recurso. Lista blanca estricta de metadatos: cualquier otra propiedad (id,
// learningObjectiveId, createdAt, updatedAt, pedagogicalStep, reflectionPrompts o desconocida) rechaza el
// cuerpo completo. El módulo no se mueve por aquí; el paso pedagógico y las preguntas de reflexión tienen su
// ruta propia (updatePedagogicalStepSchema). `title` conserva la exigencia del esquema de creación; no se
// agrega validación de formato a `notebookLmUrl`.
export const updateWeeklyResourceSchema = z.object({
  title: z.string(),
  notebookLmUrl: z.string().nullable(),
  barkleyFoundation: z.string().nullable(),
  studentHelp: z.string().nullable(),
  pedagogicalObjective: z.string().nullable(),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
  resourceType: z.enum(weeklyResources.resourceType.enumValues),
}).partial().strict().refine((v) => Object.keys(v).length > 0, { message: "Sin campos para actualizar" });
export const insertEnrollmentSchema = createInsertSchema(enrollments).omit({ id: true, enrolledAt: true });
export const insertStudentProgressSchema = createInsertSchema(studentProgress).omit({ id: true, completedAt: true });
export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({ id: true, createdAt: true });
export const insertProgramCalendarSchema = createInsertSchema(programCalendar).omit({ id: true, createdAt: true });
export const insertModuleEvaluationSchema = createInsertSchema(moduleEvaluations).omit({ id: true, createdAt: true });
export const insertEvaluationProgressSchema = createInsertSchema(evaluationProgress).omit({ id: true });

// Vórtice: secuencia pedagógica y reflexión.
export const pedagogicalStepSchema = z.enum(PEDAGOGICAL_STEPS);
export const reflectionPromptsSchema = z.array(z.string().trim().min(1).max(REFLECTION_PROMPT_MAX)).min(1).max(REFLECTION_MAX_PROMPTS);
export const updatePedagogicalStepSchema = z.object({
  pedagogicalStep: pedagogicalStepSchema.nullable(),
  reflectionPrompts: reflectionPromptsSchema.nullable().optional(),
}).strict();
export const reflectionAnswersSchema = z.object({
  answers: z.array(z.string().trim().min(1).max(REFLECTION_ANSWER_MAX)).min(1).max(REFLECTION_MAX_PROMPTS),
}).strict();

const baseLevelSubjectTextbookSchema = createInsertSchema(levelSubjects, {
  textbookPdfUrl: z.preprocess(
    (val) => (val === '' ? null : val),
    z.string().url({ message: 'Invalid URL format' }).nullable().optional()
  ),
  textbookTitle: z.preprocess(
    (val) => (val === '' ? null : val),
    z.string().nullable().optional()
  )
}).pick({
  textbookPdfUrl: true,
  textbookTitle: true
}).partial();

export const updateLevelSubjectTextbookSchema = baseLevelSubjectTextbookSchema;

const baseLearningObjectivePagesSchema = createInsertSchema(learningObjectives, {
  textbookStartPage: z.preprocess(
    (val) => {
      if (val === '' || val === null) return null;
      if (val === undefined) return undefined;
      if (typeof val === 'string') return parseInt(val, 10);
      return val;
    },
    z.number({ invalid_type_error: 'Must be a number' })
      .int({ message: 'Must be an integer' })
      .min(1, { message: 'Must be at least 1' })
      .nullable()
      .optional()
  ),
  textbookEndPage: z.preprocess(
    (val) => {
      if (val === '' || val === null) return null;
      if (val === undefined) return undefined;
      if (typeof val === 'string') return parseInt(val, 10);
      return val;
    },
    z.number({ invalid_type_error: 'Must be a number' })
      .int({ message: 'Must be an integer' })
      .min(1, { message: 'Must be at least 1' })
      .nullable()
      .optional()
  )
}).pick({
  textbookStartPage: true,
  textbookEndPage: true
}).partial();

export const updateLearningObjectivePagesSchema = baseLearningObjectivePagesSchema;

// Types
export type Level = typeof levels.$inferSelect;
export type InsertLevel = z.infer<typeof insertLevelSchema>;
export type Subject = typeof subjects.$inferSelect;
export type InsertSubject = z.infer<typeof insertSubjectSchema>;
export type LevelSubject = typeof levelSubjects.$inferSelect;
export type InsertLevelSubject = z.infer<typeof insertLevelSubjectSchema>;
export type LearningObjective = typeof learningObjectives.$inferSelect;
export type InsertLearningObjective = z.infer<typeof insertLearningObjectiveSchema>;
export type WeeklyResource = typeof weeklyResources.$inferSelect;
export type InsertWeeklyResource = z.infer<typeof insertWeeklyResourceSchema>;
export type UpdateWeeklyResource = z.infer<typeof updateWeeklyResourceSchema>;
export type Enrollment = typeof enrollments.$inferSelect;
export type InsertEnrollment = z.infer<typeof insertEnrollmentSchema>;
export type StudentProgress = typeof studentProgress.$inferSelect;
export type InsertStudentProgress = z.infer<typeof insertStudentProgressSchema>;
export type UserProfile = typeof userProfiles.$inferSelect;
export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;
export type ProgramCalendar = typeof programCalendar.$inferSelect;
export type InsertProgramCalendar = z.infer<typeof insertProgramCalendarSchema>;
export type ModuleEvaluation = typeof moduleEvaluations.$inferSelect;
export type InsertModuleEvaluation = z.infer<typeof insertModuleEvaluationSchema>;
export type EvaluationProgress = typeof evaluationProgress.$inferSelect;
export type InsertEvaluationProgress = z.infer<typeof insertEvaluationProgressSchema>;

// Textbook configurations - PDF page mappings per module
export const textbookConfigs = sqliteTable("textbook_configs", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  subjectId: text("subject_id").notNull().references(() => subjects.id),
  driveFolderId: text("drive_folder_id"), // Google Drive folder ID containing PDFs
  pdfUrl: text("pdf_url"), // Legacy: Single PDF URL (optional)
  pdfName: text("pdf_name").notNull(),
  totalPages: integer("total_pages"),
  // JSON object: { "module_1": { "start": 1, "end": 15, "pdfUrl": "..." }, "module_2": { "start": 16, "end": 30, "pdfUrl": "..." } }
  modulePagesConfig: text("module_pages_config").notNull().default("{}"),
  // JSON object: Stores the auto-matched PDFs { "module_1": { "pdfUrl": "...", "fileName": "..." } }
  modulePDFsMap: text("module_pdfs_map").default("{}"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const textbookConfigsRelations = relations(textbookConfigs, ({ one }) => ({
  subject: one(subjects, {
    fields: [textbookConfigs.subjectId],
    references: [subjects.id],
  }),
}));

export const insertTextbookConfigSchema = createInsertSchema(textbookConfigs, {
  driveFolderId: z.string().optional(),
  pdfUrl: z.string().optional(),
  pdfName: z.string().min(1),
  modulePagesConfig: z.string().default("{}"),
  modulePDFsMap: z.string().default("{}"),
});

export type TextbookConfig = typeof textbookConfigs.$inferSelect;
export type InsertTextbookConfig = z.infer<typeof insertTextbookConfigSchema>;

// Reservations - Formulario de Reserva de Cupo
export const reservations = sqliteTable("reservations", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  // Datos personales
  fullName: text("full_name").notNull(),
  rut: text("rut").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  dateOfBirth: text("date_of_birth").notNull(),
  
  // Datos del programa
  programType: text("program_type", { enum: ["focus", "impulso", "stratmore", "tutoria"] }).notNull(),
  levelInterest: text("level_interest"), // 7°B, 8°B, 1°M, etc.
  
  // Datos adicionales (eliminados del formulario pero mantenidos en DB por compatibilidad)
  howDidYouHear: text("how_did_you_hear"),
  comments: text("comments"),
  
  // Campos adicionales del nuevo formulario
  studentFullName: text("student_full_name"),
  studentRut: text("student_rut"),
  studentEmail: text("student_email"),
  guardianFullName: text("guardian_full_name"),
  guardianRut: text("guardian_rut"),
  guardianEmail: text("guardian_email"),
  age: text("age"),
  courseOfInterest: text("course_of_interest"),
  selectedPlan: text("selected_plan"),

  // Documento adjunto (certificado, cédula, etc.), guardado en base64
  attachmentName: text("attachment_name"),
  attachmentMimeType: text("attachment_mime_type"),
  attachmentData: text("attachment_data"),

  // Flow.cl Payment Integration
  paymentStatus: text("payment_status", { enum: ["pending", "completed", "failed", "cancelled"] }),
  flowOrder: text("flow_order"), // Flow order number
  flowToken: text("flow_token"), // Flow payment token
  paymentDate: text("payment_date"), // Date when payment was completed
  paymentAmount: integer("payment_amount"), // Amount paid in CLP
  
  // Metadata
  status: text("status", { enum: ["pending", "contacted", "enrolled", "rejected", "confirmed", "cancelled"] }).default("pending").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Schema base sin validación de Gmail personalizada
const baseReservationSchema = createInsertSchema(reservations).omit({ 
  id: true, 
  status: true, 
  createdAt: true, 
  updatedAt: true 
});

// Schema para el formulario con validación de Gmail
export const insertReservationSchema = z.object({
  // Campos antiguos (opcionales para compatibilidad)
  fullName: z.string().optional(),
  rut: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  programType: z.enum(["focus", "impulso", "stratmore", "tutoria"]).optional(),
  levelInterest: z.string().optional(),
  howDidYouHear: z.string().optional(),
  comments: z.string().optional(),
  
  // Campos nuevos del formulario actual
  studentFullName: z.string().min(2, "El nombre del alumno debe tener al menos 2 caracteres").optional(),
  studentRut: z.string().min(8, "RUT del alumno inválido").optional(),
  studentEmail: z.string().email("Email del alumno inválido").optional(),
  guardianFullName: z.string().min(2, "El nombre del apoderado debe tener al menos 2 caracteres").optional(),
  guardianRut: z.string().min(8, "RUT del apoderado inválido").optional(),
  guardianEmail: z.string().email("Email del apoderado inválido").optional(),
  age: z.string().optional(),
  courseOfInterest: z.string().optional(),
  selectedPlan: z.string().optional(),

  // Documento adjunto
  attachmentName: z.string().max(255).optional(),
  attachmentMimeType: z.string().max(100).optional(),
  attachmentData: z.string().optional(),

  // Campos de pago (Flow.cl)
  paymentStatus: z.enum(["pending", "completed", "failed", "cancelled"]).optional(),
  flowOrder: z.string().optional(),
  flowToken: z.string().optional(),
  paymentDate: z.string().optional(),
  paymentAmount: z.number().optional(),
});

export type Reservation = typeof reservations.$inferSelect;
export type InsertReservation = z.infer<typeof insertReservationSchema>;

// Suscripciones recurrentes Flow.cl (ej. plan escolar mensual $59.990 x 7 pagos marzo-septiembre)
export const flowSubscriptions = sqliteTable("flow_subscriptions", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  reservationId: text("reservation_id").notNull().references(() => reservations.id),
  flowPlanId: text("flow_plan_id").notNull(),
  flowCustomerId: text("flow_customer_id").notNull(),
  registerToken: text("register_token"),
  flowSubscriptionId: text("flow_subscription_id"),
  amount: integer("amount").notNull(),
  periodsTotal: integer("periods_total").notNull(),
  periodsPaid: integer("periods_paid").default(0).notNull(),
  status: text("status", {
    enum: ["pending_card", "card_registered", "active", "past_due", "completed", "cancelled", "failed"],
  }).default("pending_card").notNull(),
  lastInvoiceId: text("last_invoice_id"),
  lastPaidAt: text("last_paid_at"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (t) => [
  uniqueIndex("flow_subscriptions_reservation_uq").on(t.reservationId),
  uniqueIndex("flow_subscriptions_register_token_uq").on(t.registerToken),
  uniqueIndex("flow_subscriptions_flow_sub_uq").on(t.flowSubscriptionId),
]);

export type FlowSubscription = typeof flowSubscriptions.$inferSelect;

// ─── F5: Tabla de facturas procesadas (deduplicación por tabla, no por lastInvoiceId) ──
export const flowSubscriptionInvoices = sqliteTable("flow_subscription_invoices", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  invoiceId: text("invoice_id").notNull().unique(),
  subscriptionId: text("subscription_id").notNull(),
  processedAt: integer("processed_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type FlowSubscriptionInvoice = typeof flowSubscriptionInvoices.$inferSelect;

// Barkley Institute Plans Configuration - OLD (mantener por compatibilidad)
export const planConfigurations = sqliteTable("plan_configurations", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  planKey: text("plan_key").notNull().unique(),
  planName: text("plan_name").notNull(),
  planSubtitle: text("plan_subtitle"),
  monthlyPrice: integer("monthly_price").notNull(),
  enrollmentPrice: integer("enrollment_price").notNull(),
  annualTotal: integer("annual_total"),
  academicLoad: text("academic_load"),
  evaluationsDetail: text("evaluations_detail"),
  subjects: text("subjects").notNull().default('["Lenguaje","Matemática","Historia","Ciencias","Inglés"]'),
  description: text("description"),
  category: text("category"),
  linkText: text("link_text"),
  isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertPlanConfigurationSchema = createInsertSchema(planConfigurations, {
  planKey: z.string().min(1, "La clave del plan es requerida"),
  planName: z.string().min(2, "El nombre del plan es requerido"),
  monthlyPrice: z.number().int().min(0, "El precio mensual debe ser positivo"),
  enrollmentPrice: z.number().int().min(0, "El precio de matrícula debe ser positivo"),
  subjects: z.string().default('["Lenguaje","Matemática","Historia","Ciencias","Inglés"]'),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type PlanConfiguration = typeof planConfigurations.$inferSelect;
export type InsertPlanConfiguration = z.infer<typeof insertPlanConfigurationSchema>;

// ============================================
// Level-Based Plan Configurations - NEW SYSTEM
// Organizado por NIVEL, no por PLAN
// ============================================

export const levelPlanConfigurations = sqliteTable("level_plan_configurations", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  
  // Level Group Identification
  levelGroupKey: text("level_group_key").notNull().unique(), // "7b-2m_menores", "3m-4m_menores", "adultos"
  levelGroupName: text("level_group_name").notNull(), // "7° Básico a 2° Medio"
  programType: text("program_type", { enum: ["menores", "adultos"] }).notNull(), // "menores" o "adultos"
  levelsIncluded: text("levels_included").notNull(), // JSON array: ["7b", "8b", "1m", "2m"]
  
  // Pricing for this level group
  monthlyPriceFull: integer("monthly_price_full").notNull(), // Plan Full
  monthlyPriceStandard: integer("monthly_price_standard").notNull(), // Plan Estándar
  monthlyPriceTutor: integer("monthly_price_tutor").notNull(), // Solo Tutor
  enrollmentPrice: integer("enrollment_price").notNull(), // Matrícula común
  
  // Academic Details
  modules: integer("modules").default(15).notNull(), // 15 módulos
  evaluationsPerModule: integer("evaluations_per_module").default(4).notNull(), // 4 evaluaciones por módulo
  totalEvaluations: integer("total_evaluations").default(60).notNull(), // 60 evaluaciones anuales
  essays: integer("essays").default(2).notNull(), // 2 ensayos Mineduc
  sessionsPerMonth: integer("sessions_per_month").default(2), // 2 sesiones mensuales (Full/Tutor)
  
  // Subjects (JSON array) - Específico por nivel
  subjects: text("subjects").notNull().default('["Lenguaje","Matemática","Ciencias Naturales","Historia y Geografía","Inglés"]'),
  
  // Display Settings
  isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  
  // Metadata
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertLevelPlanConfigurationSchema = createInsertSchema(levelPlanConfigurations, {
  levelGroupKey: z.string().min(1, "La clave del grupo es requerida"),
  levelGroupName: z.string().min(2, "El nombre del grupo es requerido"),
  programType: z.enum(["menores", "adultos"]),
  levelsIncluded: z.string().min(1, "Debe incluir al menos un nivel"),
  monthlyPriceFull: z.number().int().min(0, "El precio debe ser positivo"),
  monthlyPriceStandard: z.number().int().min(0, "El precio debe ser positivo"),
  monthlyPriceTutor: z.number().int().min(0, "El precio debe ser positivo"),
  enrollmentPrice: z.number().int().min(0, "El precio de matrícula debe ser positivo"),
  subjects: z.string().min(1, "Debe incluir asignaturas"),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type LevelPlanConfiguration = typeof levelPlanConfigurations.$inferSelect;
export type InsertLevelPlanConfiguration = z.infer<typeof insertLevelPlanConfigurationSchema>;

// Site Configuration - General settings for the landing page
export const siteConfiguration = sqliteTable("site_configuration", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  configKey: text("config_key").notNull().unique(), // "header_description", "important_notice", etc.
  configValue: text("config_value").notNull(),
  configType: text("config_type").default("text").notNull(), // "text", "html", "json"
  description: text("description"),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Adult Education Cycles Configuration
export const adultCycleConfigurations = sqliteTable("adult_cycle_configurations", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  
  cycleKey: text("cycle_key").notNull().unique(), // "cycle_1_june", "cycle_2_october"
  cycleName: text("cycle_name").notNull(), // "Ciclo 1 (Junio)"
  
  // Pricing
  monthlyPrice: integer("monthly_price").notNull(), // 45000
  enrollmentPrice: integer("enrollment_price").notNull(), // 15000
  totalPrice: integer("total_price").notNull(), // 195000
  durationMonths: integer("duration_months").notNull(), // 4 or 8
  
  // Academic Details
  modulesCount: integer("modules_count").notNull(), // 6 or 15
  quizzesTotal: integer("quizzes_total").notNull(), // 24 or 60
  essaysCount: integer("essays_count").notNull(), // 1 or 2
  academicLoad: text("academic_load"), // "6 Módulos, 24 Quizzes Totales y 1 Ensayo General Final"
  
  // Subjects by decree
  basicaDS10: text("basica_ds10"), // JSON array for D.S. 10
  basicaDS257: text("basica_ds257"), // JSON array for D.S. 257
  mediaDS257: text("media_ds257"), // JSON array for D.S. 257
  
  // Display
  isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertSiteConfigurationSchema = createInsertSchema(siteConfiguration).omit({ 
  id: true, 
  updatedAt: true 
});

export const insertAdultCycleConfigurationSchema = createInsertSchema(adultCycleConfigurations, {
  cycleKey: z.string().min(1, "La clave del ciclo es requerida"),
  cycleName: z.string().min(2, "El nombre del ciclo es requerido"),
  monthlyPrice: z.number().int().min(0, "El precio mensual debe ser positivo"),
  enrollmentPrice: z.number().int().min(0, "El precio de matrícula debe ser positivo"),
  totalPrice: z.number().int().min(0, "El total debe ser positivo"),
  durationMonths: z.number().int().min(1, "La duración debe ser al menos 1 mes"),
  modulesCount: z.number().int().min(1, "Debe haber al menos 1 módulo"),
  quizzesTotal: z.number().int().min(1, "Debe haber al menos 1 quiz"),
  essaysCount: z.number().int().min(0, "Los ensayos no pueden ser negativos"),
}).omit({ id: true, updatedAt: true });

export type SiteConfiguration = typeof siteConfiguration.$inferSelect;
export type InsertSiteConfiguration = z.infer<typeof insertSiteConfigurationSchema>;
export type AdultCycleConfiguration = typeof adultCycleConfigurations.$inferSelect;
export type InsertAdultCycleConfiguration = z.infer<typeof insertAdultCycleConfigurationSchema>;

// ============================================
// Evaluation Links (Gemini) - SQLite version
// ============================================

export const evaluationLinks = sqliteTable("evaluation_links", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  courseId: text("course_id").notNull(), // Using text to match levelSubject IDs
  moduleNumber: integer("module_number").notNull(),
  evaluationNumber: integer("evaluation_number").notNull(), // 1, 2, 3, or 4
  geminiLink: text("gemini_link").notNull(),
  title: text("title"),
  releaseDate: integer("release_date", { mode: "timestamp" }), // Fecha calculada de liberación
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertEvaluationLinkSchema = createInsertSchema(evaluationLinks, {
  courseId: z.string().min(1, "El ID del curso es requerido"),
  moduleNumber: z.number().int().min(1, "El número de módulo debe ser al menos 1"),
  evaluationNumber: z.number().int().min(1).max(4, "El número de evaluación debe ser entre 1 y 4"),
  geminiLink: z.string().url("Debe ser una URL válida"),
  title: z.string().optional(),
  releaseDate: z.date().optional(),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type EvaluationLink = typeof evaluationLinks.$inferSelect;
export type InsertEvaluationLink = z.infer<typeof insertEvaluationLinkSchema>;

// ============================================
// Gemini Copilots - AI Assistants per course groups
// ============================================

export const geminiCopilots = sqliteTable("gemini_copilots", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  name: text("name").notNull(), // "Academic Copilot I"
  geminiLink: text("gemini_link").notNull(), // Link to Gemini copilot
  description: text("description"), // Optional description
  // JSON array of level IDs this copilot serves: ["3m", "4m"]
  levelIds: text("level_ids").notNull().default("[]"),
  isActive: integer("is_active", { mode: "boolean" }).default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertGeminiCopilotSchema = createInsertSchema(geminiCopilots, {
  name: z.string().min(1, "El nombre es requerido"),
  geminiLink: z.string().url("Debe ser una URL válida"),
  description: z.string().optional(),
  levelIds: z.string().default("[]"),
  isActive: z.boolean().optional().default(true),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type GeminiCopilot = typeof geminiCopilots.$inferSelect;
export type InsertGeminiCopilot = z.infer<typeof insertGeminiCopilotSchema>;

// ============================================
// FAQ - Frequently Asked Questions
// ============================================

export const faqs = sqliteTable("faqs", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: text("category"), // Optional: "planes", "academico", "certificacion", etc.
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertFaqSchema = createInsertSchema(faqs, {
  question: z.string().min(5, "La pregunta debe tener al menos 5 caracteres"),
  answer: z.string().min(10, "La respuesta debe tener al menos 10 caracteres"),
  category: z.string().optional(),
  sortOrder: z.number().int().min(0).optional().default(0),
  isActive: z.boolean().optional().default(true),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type Faq = typeof faqs.$inferSelect;
export type InsertFaq = z.infer<typeof insertFaqSchema>;

// ============================================
// PAES Plans - Preparación PAES System
// ============================================

// PAES Subjects (Materias disponibles)
export const paesSubjects = sqliteTable("paes_subjects", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  name: text("name").notNull(), // "Lenguaje", "Matemática", "Matemática 2", etc.
  description: text("description"),
  basePrice: integer("base_price").notNull(), // Precio base del servicio (IA + Ensayos)
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertPaesSubjectSchema = createInsertSchema(paesSubjects, {
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  description: z.string().optional(),
  basePrice: z.number().int().min(0, "El precio debe ser mayor o igual a 0"),
  sortOrder: z.number().int().min(0).optional().default(0),
  isActive: z.boolean().optional().default(true),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type PaesSubject = typeof paesSubjects.$inferSelect;
export type InsertPaesSubject = z.infer<typeof insertPaesSubjectSchema>;

// PAES Plans Configuration
export const paesPlans = sqliteTable("paes_plans", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  name: text("name").notNull(), // "Plan Individual", "Plan Duo", etc.
  description: text("description"),
  // Precios
  basePricePerSubject: integer("base_price_per_subject").notNull(), // Precio por materia (IA + Ensayos)
  tutorPricePerSubject: integer("tutor_price_per_subject"), // Precio adicional por tutor (opcional)
  // Configuración
  maxSubjects: integer("max_subjects"), // Límite de materias (null = sin límite)
  includesTutor: integer("includes_tutor", { mode: "boolean" }).default(false).notNull(),
  // Metadata
  features: text("features"), // JSON array de características
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertPaesPlanSchema = createInsertSchema(paesPlans, {
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  description: z.string().optional(),
  basePricePerSubject: z.number().int().min(0),
  tutorPricePerSubject: z.number().int().min(0).optional(),
  maxSubjects: z.number().int().min(1).optional(),
  includesTutor: z.boolean().optional().default(false),
  features: z.string().optional(),
  sortOrder: z.number().int().min(0).optional().default(0),
  isActive: z.boolean().optional().default(true),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type PaesPlan = typeof paesPlans.$inferSelect;
export type InsertPaesPlan = z.infer<typeof insertPaesPlanSchema>;

// Student PAES Subscriptions (Inscripciones de estudiantes)
export const paesSubscriptions = sqliteTable("paes_subscriptions", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  studentName: text("student_name").notNull(),
  studentEmail: text("student_email").notNull(),
  studentPhone: text("student_phone"),
  // Plan seleccionado
  planId: text("plan_id").references(() => paesPlans.id),
  // Materias seleccionadas (JSON array de subject IDs)
  selectedSubjects: text("selected_subjects").notNull(), // JSON: ["id1", "id2", ...]
  // Tutor
  includesTutor: integer("includes_tutor", { mode: "boolean" }).default(false).notNull(),
  // Precios
  totalPrice: integer("total_price").notNull(),
  // Estado
  status: text("status").default("pending").notNull(), // pending, active, completed, cancelled
  startDate: integer("start_date", { mode: "timestamp" }),
  endDate: integer("end_date", { mode: "timestamp" }),
  // Metadata
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const insertPaesSubscriptionSchema = createInsertSchema(paesSubscriptions, {
  studentName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  studentEmail: z.string().email("Email inválido"),
  studentPhone: z.string().optional(),
  planId: z.string().optional(),
  selectedSubjects: z.string().min(1, "Debe seleccionar al menos una materia"),
  includesTutor: z.boolean().optional().default(false),
  totalPrice: z.number().int().min(0),
  status: z.enum(["pending", "active", "completed", "cancelled"]).optional().default("pending"),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  notes: z.string().optional(),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type PaesSubscription = typeof paesSubscriptions.$inferSelect;
export type InsertPaesSubscription = z.infer<typeof insertPaesSubscriptionSchema>;

// ============================================
// Together — sala de estudio en silencio (body doubling).
// La sala registra solo un identificador aleatorio y un código de sala.
// Las columnas de nombre y materia se conservan por compatibilidad.
// Filas con lastSeen > 30s se tratan como
// desconectadas; las de más de 1 hora se borran (server/retencion.ts).
// ============================================
export const togetherPresence = sqliteTable("together_presence", {
  clientId: text("client_id").primaryKey(),
  displayName: text("display_name").notNull(),
  // Se conserva vacío por compatibilidad (en producción admite NULL); el servidor nunca guarda un correo.
  email: text("email").notNull().default(""),
  subject: text("subject"),
  lastSeen: integer("last_seen", { mode: "timestamp" }).notNull(),
  // Sala por enlace (/together/<sala>). null = sala general.
  room: text("room"),
});

export const togetherRoomSchema = z.string().regex(/^[a-z0-9-]{3,24}$/);

export const insertTogetherHeartbeatSchema = z.object({
  clientId: z.string().trim().min(6).max(60),
  room: togetherRoomSchema.optional(),
});

export type TogetherPresence = typeof togetherPresence.$inferSelect;

// ============================================
// Brújula™ (Vórtice): plan semanal del estudiante y autoevaluación de cierre.
// Una fila por estudiante y semana (lunes "YYYY-MM-DD"). Las metas se guardan como
// JSON (BrujulaGoal[] de shared/brujula.ts) porque siempre se leen y escriben juntas.
// ============================================
export const brujulaWeeks = sqliteTable("brujula_weeks", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  weekStart: text("week_start").notNull(),
  goalsJson: text("goals_json").notNull(),
  // Autoevaluación: null hasta que el estudiante cierra la semana.
  difficulty: text("difficulty"),
  note: text("note"),
  closedAt: integer("closed_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (t) => [uniqueIndex("brujula_weeks_user_week").on(t.userId, t.weekStart)]);

export type BrujulaWeek = typeof brujulaWeeks.$inferSelect;

// Brújula™ parte 2: preferencias de intensidad/días/franja y bloques semanales de estudio.
export const brujulaPreferences = sqliteTable("brujula_preferences", {
  userId: text("user_id").primaryKey().references(() => users.id),
  intensidad: text("intensidad", { enum: ["suave", "normal", "intensivo"] }).default("normal").notNull(),
  diasPreferidosJson: text("dias_preferidos_json").default("[1,2,3,4,5]").notNull(),
  franja: text("franja", { enum: ["manana", "tarde", "noche"] }).default("tarde").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const brujulaStudyBlocks = sqliteTable("brujula_study_blocks", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id),
  weekStart: text("week_start").notNull(),
  blocksJson: text("blocks_json").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (t) => [uniqueIndex("brujula_blocks_user_week").on(t.userId, t.weekStart)]);

export type BrujulaPreferenceRow = typeof brujulaPreferences.$inferSelect;
export type BrujulaStudyBlockRow = typeof brujulaStudyBlocks.$inferSelect;

// ============================================
// Tutoría humana como caso (Atlas #006): el estudiante pide ayuda asincrónica
// sobre un OA (y opcionalmente un recurso de ese OA), un admin asigna un tutor,
// el tutor responde y luego cierra documentando. Las fechas permiten medir el
// tiempo de respuesta real. Estados: abierto → asignado → respondido → cerrado.
// ============================================
export const tutoringCaseStatuses = ["abierto", "asignado", "respondido", "cerrado"] as const;

export const tutoringCases = sqliteTable("tutoring_cases", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  studentId: text("student_id").notNull().references(() => users.id),
  tutorId: text("tutor_id").references(() => users.id),
  learningObjectiveId: text("learning_objective_id").notNull().references(() => learningObjectives.id),
  resourceId: text("resource_id").references(() => weeklyResources.id),
  question: text("question").notNull(),
  response: text("response"),
  closingNote: text("closing_note"),
  status: text("status", { enum: tutoringCaseStatuses }).default("abierto").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
  assignedAt: integer("assigned_at", { mode: "timestamp" }),
  respondedAt: integer("responded_at", { mode: "timestamp" }),
  closedAt: integer("closed_at", { mode: "timestamp" }),
}, (t) => [
  index("idx_tutoring_cases_student").on(t.studentId),
  index("idx_tutoring_cases_tutor_status").on(t.tutorId, t.status),
]);

export type TutoringCase = typeof tutoringCases.$inferSelect;

// ============================================
// Vórtice: notificaciones de aprendizaje
// Sin fila = preferencias por defecto (PREFERENCIAS_POR_DEFECTO en shared/notificaciones.ts).
// ============================================
export const notificationPreferences = sqliteTable("notification_preferences", {
  userId: text("user_id").primaryKey().references(() => users.id),
  evaluacionLiberada: integer("evaluacion_liberada", { mode: "boolean" }).notNull(),
  moduloAbierto: integer("modulo_abierto", { mode: "boolean" }).notNull(),
  resumenSemanal: integer("resumen_semanal", { mode: "boolean" }).notNull(),
  resumenSemanalApoderado: integer("resumen_semanal_apoderado", { mode: "boolean" }).notNull(),
  // Nuevos campos de inactividad (tarea A1, 2026-11-23). La migración DB se hace en tarea separada.
  recordatorioInactividad: integer("recordatorio_inactividad", { mode: "boolean" }).default(true).notNull(),
  avisoInactividadApoderado: integer("aviso_inactividad_apoderado", { mode: "boolean" }).default(true).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Registro de envíos. La clave primaria compuesta es la idempotencia:
// un mismo tipo no se envía dos veces al mismo usuario en el mismo día/semana.
export const notificationLog = sqliteTable("notification_log", {
  userId: text("user_id").notNull().references(() => users.id),
  type: text("type").notNull(),
  periodKey: text("period_key").notNull(), // "2026-10-15" (diaria) o "2026-W42" (semanal)
  sentAt: integer("sent_at", { mode: "timestamp" }).notNull(),
}, (t) => [primaryKey({ columns: [t.userId, t.type, t.periodKey] })]);

// Progreso guardado por tramo en el Aula Universal (pausar y retomar real).
export const lessonStudyProgress = sqliteTable("lesson_study_progress", {
  id: text("id").primaryKey().$defaultFn(() => randomUUID()),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  oaId: text("oa_id").notNull(),
  pasoActual: text("paso_actual", { enum: ["me_ubico", "aprende", "intentalo", "comprueba"] }).default("me_ubico").notNull(),
  tramoActual: integer("tramo_actual").default(0).notNull(),
  puertaPreferida: text("puerta_preferida", { enum: ["video", "podcast", "presentacion", "explorar"] }).default("video").notNull(),
  pasoEjemploVisto: integer("paso_ejemplo_visto").default(0).notNull(),
  completadaPorYaLoSe: integer("completada_por_ya_lo_se", { mode: "boolean" }).default(false).notNull(),
  practicaLograda: integer("practica_lograda", { mode: "boolean" }).default(false).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
}, (t) => [uniqueIndex("lesson_study_progress_user_oa_uidx").on(t.userId, t.oaId)]);

export type LessonStudyProgressRow = typeof lessonStudyProgress.$inferSelect;

// M-R06 (D3): catálogo persistido en base de datos para lecciones de Aula Universal.
export const universalLessons = sqliteTable("universal_lessons", {
  id: text("id").primaryKey(),
  oaId: text("oa_id").notNull().unique(),
  levelSubjectId: text("level_subject_id").notNull(),
  learningObjectiveId: text("learning_objective_id"),
  knowledgeItemId: text("knowledge_item_id"),
  version: integer("version").default(1).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  payloadJson: text("payload_json").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type UniversalLessonRow = typeof universalLessons.$inferSelect;
