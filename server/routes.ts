import { juegoTerminadoSchema } from "@shared/juegos";
import { guardarJuego, leerJuegos } from "./juegosModulo";
import { estudiantesParaNota, guardarNota, vincularPorCorreo } from "./notasFamilia";
import express, { type Express, type RequestHandler, type Response } from "express";
import { enviarResumenSemanal } from "./resumenEmbudo";
import { createServer, type Server } from "http";
import { z } from "zod";
import { and, count, eq, gte, isNull } from "drizzle-orm";
import { storage } from "./storage";
import { previewTestLogin, registerPreviewLoginPages } from "./previewLogin";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { setupGoogleAuth, correosAdmin } from "./googleAuth";
import { authStorage } from "./replit_integrations/auth/storage";
import {
  insertLevelSchema, insertSubjectSchema, insertLevelSubjectSchema,
  insertLearningObjectiveSchema, insertWeeklyResourceSchema, updateWeeklyResourceSchema, insertStudentProgressSchema,
  insertEvaluationProgressSchema, updateLevelSubjectTextbookSchema, updateLearningObjectivePagesSchema,
  insertReservationSchema, insertWaitlistSchema, waitlistSignups,
  insertFunnelEventSchema, funnelEvents,
  insertTogetherHeartbeatSchema, togetherPresence, togetherRoomSchema,
  calendarConfigInputSchema, programCalendar, levels,
  evaluationProgress, userProfiles,
} from "@shared/schema";
import {
  cargarContinuacionesPendientes,
  loadVorticeOverview,
  checkResourceAccess,
  checkEvaluationAccess,
  markResourceCompleteOnce,
  saveReflection,
  getReflection,
  setPedagogicalStep,
  hasActiveEnrollment,
  openEvaluationsForStudent,
} from "./vortice";
import { loadDueReview, answerReviewItem } from "./repaso";
import { getStudentRubric, createRubricVersion, updateDraftRubric, rubricInputSchema } from "./rubricas";
import {
  getBrujulaWeek, getBrujulaPanel, saveBrujulaWeek, closeBrujulaWeek,
  getBrujulaPreferences, saveBrujulaPreferences, getBrujulaBlocks, saveBrujulaBlocks, toggleBrujulaBlock,
} from "./brujula";
import {
  saveWeekSchema, closeWeekSchema, preferenciasBrujulaSchema, guardarBloquesSchema, toggleBloqueSchema,
} from "@shared/brujula";
import {
  crearCaso,
  casosDelEstudiante,
  casosDelTutor,
  casosParaAdmin,
  asignarCaso,
  responderCaso,
  cerrarCaso,
  bandejaTutor,
  estudiantesQueNecesitanAtencion,
  tomarCaso,
  type TutoriaResult,
} from "./tutoria";
import {
  listLinkedStudents,
  loadFamiliaResumen,
  getFamiliaBrujula,
  guardianLinkInput,
  upsertGuardianLink,
  listAllGuardianLinks,
  revokeGuardianLink,
} from "./familia";
import { recordEvent, recordResourceOpened, loadAnaliticaResumen } from "./analitica";
import { enrollStudentInLevel, listEnrollments, findUserIdByEmail, sincronizarMatriculasDelNivel, MatriculaError } from "./matricula";
import { db, client as dbClient } from "./db";
import { registrarRutasEvaluacion, rutasEvaluacionHabilitadas } from "./evaluacionRoutes";
import { seedBase, BASE_LEVELS, BASE_SUBJECTS } from "./seedBase";
import { purgarPresenciaVieja } from "./retencion";
import {
  listMyEvidences,
  entregarEvidencia,
  createEvidence,
  updateEvidence,
  deleteEvidence,
  listEvidenceVersions,
  listStudentEvidences,
} from "./portafolio";
import { notifyByEmail, sendConfirmationEmail, sendLearningEmail, sendPlanEmail } from "./notify";
import { PREOCUPACIONES, planSchema } from "@shared/planFamilia";
import { LIMITES, limitarPorIp, permitido } from "./limiteEnvios";
import { APLICADO, MENSAJE_CODIGO, conMarca, estadoCodigo, marca, normalizarCodigo, resumenCodigo, sinMarca, textoVigente, usosDe } from "./codigoMatricula";
import { activarMapa, cargarPreguntas, estadoContenido } from "./contenido";
import { TIPO_ARCHIVO_PREGUNTAS } from "@shared/contenido";
import { cronAutorizado, despacharNotificaciones, guardarPreferencias, leerPreferencias } from "./notificaciones";
import { construirMiAno } from "./miAno";
import { HORARIO, actualizarPreferenciasSchema } from "@shared/notificaciones";
import { listRootFolders, listModuleFolders, getModuleResources, searchFolderByName } from "./googleDrive";
import {
  getAllModulesSchedule, getModuleSchedule, getCalendarSummary,
  isEvaluationAvailable, isModuleAvailable, formatModuleDates
} from "./calendarUtils";
import { ventanaIntentoDiario } from "./intentoDiarioEvaluacion";
import {
  anioAcademico, resolveCalendarConfig, resolveCalendarConfigForLevelSubject, rowToCalendarInput, calendarInputToRow,
} from "./calendarConfig";
import mammoth from "mammoth";
import multer from "multer";
import { generateEvaluationQuestions } from "./aiEvaluationGenerator";
import { htmlToQuestions } from "@shared/evaluationHtml";
import { registerEvaluationLinksRoutes } from "./evaluationLinksRoutes";
import { gradableQuestions, toStudentQuestions, toPublicEvaluation } from "@shared/evaluations";
import { registerFaqRoutes } from "./faqRoutes";
import { registerPaesRoutes } from "./paesRoutes";
import { registerSalesChatRoutes } from "./salesChatRoutes";
import { registerFlowRoutes } from "./flowRoutes";
import { planCopilotTurn, evaluationQuestionTexts, takeRateToken } from "@shared/iaPolicy";
import { trackForLevel } from "@shared/vortice";
import {
  getPerfilEvaluacion,
  listarClasificacionEvaluaciones,
  listarPerfilesEvaluacion,
  setFuncionEvaluacion,
  setPerfilEvaluacion,
} from "./perfilEvaluacion";
import { etiquetaEvaluacion, obtenerEvaluacionesDeCierre } from "@shared/clasificacionEvaluacion";
import {
  evaluarEjercicioPracticaMultiCurso,
  getProgresoLeccion,
  getProgresoLecciones,
  getUltimaLeccionEstudiada,
  registrarComprobacionProceso,
  saveProgresoLeccion,
} from "./aulaUniversal";
import {
  evaluarPruebaModuloSchema,
  evaluarYGuardarPruebaModulo,
  leccionesCerradas,
  obtenerEstadoModulos,
  obtenerPruebaModulo,
  pedirPruebaModuloSchema,
} from "./modulosDesbloqueo";
import { ocultarContenido } from "@shared/pruebaModulo";
import { cargarAutonomia, registrarAutonomia } from "./aulaAutonomia";
import {
  diagnosticoRespuestasSchema,
  practicaAulaRespuestaSchema,
} from "@shared/aulaUniversal";
import {
  evaluarDiagnosticoCero,
  obtenerLeccionPublicaPorOa,
  obtenerLeccionesPilotoPublicas,
} from "./aulaUniversalCatalogo";
import {
  listarAsignaturasAulaParaUsuario,
  listarDominiosConocimientoParaUsuario,
  obtenerLeccionAulaDesdeDb,
  obtenerLeccionesAulaDesdeDb,
  obtenerMetaLeccionAulaDesdeDb,
} from "./aulaUniversalDb";
import {
  cargarPlanificadorAdaptativo,
  simularPlanificadorAdaptativo,
} from "./planificadorAdaptativo";
import { simularPlanificadorInputSchema } from "@shared/planificadorAdaptativo";
import { verificarAccesoEstudiantePiloto } from "./accesoAulaMapa";
import { verificarSaludEsquemaVortice } from "./saludEsquema";
import {
  cargarMapaConocimiento,
  DOMINIO_PILOTO_PRACTICA_ID,
  dominioDeLeccion,
  registrarComprobacionEnMotorSombra,
  registrarPracticaEnMotor,
} from "./mapaConocimiento";
import { cargarAgendaRetencion, registrarComprobacionRetencion } from "./retencionMapa";
import { diagnosticoBaseSchema, explicacionModuloSchema, repasoHoyRespuestaSchema } from "@shared/aprendizaje";
import { notasDeError } from "./apoyosContenido";
import { diagnosticarBase, leccionesConBases } from "./diagnosticoBase";
import { enviarExplicacion, leerExplicacion } from "./explicacionModulo";
import { cargarRepasoHoy, responderRepasoHoy, ubicarPregunta } from "./repasoHoy";
import { PracticaError } from "./practica";
import { registrarPracticaInputSchema } from "@shared/mapaConocimiento";
import { registrarRetencionInputSchema } from "@shared/retencionMapa";
import {
  cargarContenidoObjetivoInstitucional,
  cargarResumenInstitucionalVortice,
  listarAsignaturasInstitucionales,
  listarObjetivosInstitucionales,
} from "./vorticeAdmin";

// Helper to ensure string params (not arrays)
function getStringParam(param: string | string[]): string {
  return Array.isArray(param) ? param[0] : param;
}

// Multer configuration for Word document uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.mimetype === 'application/msword') {
      cb(null, true);
    } else {
      cb(new Error('Only Word documents are allowed'));
    }
  }
});

// Helper function to parse Word document and extract info for ALL modules
interface ModuleInfo {
  moduleNumber: number;
  dateRange: string;
  oas: string;
  contents: string;
}

function parseAllModulesFromText(text: string): ModuleInfo[] {
  const modules: ModuleInfo[] = [];

  // Split by "Módulo X:" pattern to get each module's content
  const modulePattern = /Módulo\s+(\d+)\s*:\s*([^\n]+)/gi;
  const parts = text.split(/(?=Módulo\s+\d+\s*:)/i);

  for (const part of parts) {
    if (!part.trim()) continue;

    // Extract module number and date range
    const headerMatch = part.match(/Módulo\s+(\d+)\s*:\s*([^\n]+)/i);
    if (!headerMatch) continue;

    const moduleNumber = parseInt(headerMatch[1]);
    const dateRange = headerMatch[2].trim();

    // Extract OAs
    let oas = "";
    const oaMatches = Array.from(part.matchAll(/OA\s*\d+\s*:\s*([^\n]+)/gi));
    for (const match of oaMatches) {
      oas += match[0] + "\n";
    }

    // Extract contents (everything after "Contenidos:")
    let contents = "";
    const contentsMatch = part.match(/Contenidos?\s*:\s*([\s\S]*?)(?=Módulo\s+\d+|HITO|$)/i);
    if (contentsMatch) {
      const contentLines = contentsMatch[1].split('\n')
        .map(l => l.trim())
        .filter(l => l && !l.match(/^Objetivos?|^OA\s*\d/i));
      contents = contentLines.join('\n');
    }

    modules.push({
      moduleNumber,
      dateRange: `Módulo ${moduleNumber}: ${dateRange}`,
      oas: oas.trim(),
      contents: contents.trim()
    });
  }

  return modules;
}

// Id del usuario en sesión: Google OAuth guarda req.user.id; Replit Auth, req.user.claims.sub.
function currentUserId(req: any): string | undefined {
  return req.user?.id || req.user?.claims?.sub || undefined;
}

// Admin authorization middleware - must be used after isAuthenticated
// Autorización administrativa real: sesión válida + perfil con role "admin" leído del servidor.
// Sin login configurado no hay sesión, así que se deniega (falla cerrado), nunca se deja pasar.
const isAdmin: RequestHandler = async (req: any, res, next) => {
  try {
    const userId = currentUserId(req);
    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    const profile = await storage.getUserProfile(userId);
    if (!profile || profile.role !== "admin") {
      return res.status(403).json({ message: "Forbidden: Admin access required" });
    }
    next();
  } catch (error) {
    console.error("Error checking admin status");
    res.status(500).json({ message: "Failed to verify admin status" });
  }
};

// Lectura de metadatos de una asignatura: admin real o estudiante con matrícula activa.
async function levelSubjectReader(userId: string, levelSubjectId: string): Promise<"admin" | "estudiante" | null> {
  const profile = await storage.getUserProfile(userId);
  if (profile?.role === "admin") return "admin";
  return (await hasActiveEnrollment(db, userId, levelSubjectId)) ? "estudiante" : null;
}

// Escrituras administrativas que no viven bajo /api/admin.
const ADMIN_WRITE_PREFIXES = ["/api/evaluation-links", "/api/textbooks/auto-match"];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Helper function to resolve level-subject ID (supports both UUID and slug like "7b-matematica")
  const resolveLevelSubjectId = async (idOrSlug: string): Promise<string | null> => {
    // If it looks like a UUID, return it directly
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug)) {
      return idOrSlug;
    }

    // Otherwise, try to parse as slug "levelCode-subjectSlug" (e.g., "7b-matematica")
    const parts = idOrSlug.split("-");
    if (parts.length < 2) return null;

    const levelCode = parts[0];
    const subjectSlug = parts.slice(1).join("-").toLowerCase();

    // El código de nivel es el id de la tabla levels (1b–8b, 1m–4m, niveles de adultos). Sin mapa
    // fijo: antes faltaban 1b–6b. Si el nivel no existe, no habrá asignatura que coincida.
    const levelId = levelCode;
    if (!/^[a-z0-9]{2,6}$/.test(levelId)) return null;

    // Get all level-subjects for this level and find matching subject
    try {
      const levelSubjects = await storage.getAllLevelSubjects();
      const match = levelSubjects.find(ls => {
        if (ls.levelId !== levelId) return false;

        // Normalize subject name for comparison
        const normalizedSubject = ls.subject.name
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^a-z0-9-]/g, '');

        return normalizedSubject.includes(subjectSlug) || subjectSlug.includes(normalizedSubject.split('-')[0]);
      });

      return match?.id || null;
    } catch (e) {
      console.error("Error resolving level-subject ID:", e);
      return null;
    }
  };
  // Lectura académica: sesión + (admin o matrícula activa) en la asignatura del recurso pedido.
  // Responde el error y devuelve null si no corresponde.
  const readerFor = async (req: any, res: any, levelSubjectId: string | null | undefined) => {
    const userId = currentUserId(req);
    if (!userId) { res.status(401).json({ message: "Unauthorized" }); return null; }
    if (!levelSubjectId) { res.status(404).json({ message: "Not found" }); return null; }
    const reader = await levelSubjectReader(userId, levelSubjectId);
    if (!reader) { res.status(403).json({ message: "No tienes matrícula activa en esta asignatura" }); return null; }
    return { userId, reader, levelSubjectId };
  };
  const readerForObjective = async (req: any, res: any, objectiveId: string) => {
    if (!currentUserId(req)) { res.status(401).json({ message: "Unauthorized" }); return null; }
    const objective = await storage.getLearningObjectiveById(objectiveId);
    if (!objective) { res.status(404).json({ message: "Learning objective not found" }); return null; }
    const r = await readerFor(req, res, objective.levelSubjectId);
    return r && { ...r, objective };
  };
  const requireSession: RequestHandler = (req: any, res, next) =>
    currentUserId(req) ? next() : void res.status(401).json({ message: "Unauthorized" });


  // Redirección permanente desde la ruta obsoleta 2026 a las tarjetas de precios 2027.
  app.get("/planes-2026", (_req, res) => res.redirect(301, "/#precio"));

  // Health check endpoint for keep-alive service
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      service: "Instituto Barkley LMS"
    });
  });

  // Waitlist — captación de correos en etapa pre-lanzamiento
  /* Embudo de inscripción. Anónimo por diseño: sin cookies, sin IP, sin datos
     personales — solo un id aleatorio de pestaña. Nunca falla hacia el cliente:
     si la medición se cae, la página sigue funcionando igual. */
  app.post("/api/track", async (req, res) => {
    try {
      const parsed = insertFunnelEventSchema.safeParse(req.body);
      // Los robots y las pruebas automáticas no son familias.
      const robot = /headless|bot|crawl|spider|lighthouse/i.test(req.get("user-agent") ?? "");
      if (!parsed.success || robot) return res.status(204).end();
      await db.insert(funnelEvents).values({ ...parsed.data, createdAt: new Date() });
      void enviarResumenSemanal(dbClient).catch((e) => console.error("Resumen semanal:", e));
      res.status(204).end();
    } catch {
      res.status(204).end();
    }
  });

  // Un solo cupo por IP para los tres formularios (inscripción, consulta y reserva).
  const limiteFormulario = limitarPorIp(dbClient, LIMITES.formulario);

  // Revisa un código de matrícula sin gastarlo.
  app.post("/api/codigo", limitarPorIp(dbClient, LIMITES.codigo), async (req, res) => {
    const codigo = normalizarCodigo(req.body?.codigo);
    let usados = 0;
    try { usados = await usosDe(codigo); } catch (e: any) { console.error("codigo: no se pudo contar:", e?.message || e); }
    const estado = estadoCodigo(codigo, usados);
    res.json({ estado, message: estado === "vigente" ? textoVigente(codigo) : MENSAJE_CODIGO[estado] });
  });

  app.post("/api/waitlist", limiteFormulario, async (req, res) => {
    try {
      const parsed = insertWaitlistSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Datos inválidos", errors: parsed.error.flatten() });
      }
      // Si la base de datos no responde (cuota excedida, caída, etc.) la inscripción
      // NO se pierde: se avisa por correo igual, con el asunto marcado para que el
      // equipo la anote a mano, y la familia ve la pantalla de éxito. Antes esto
      // devolvía 500 y el formulario de inscripción dejaba de funcionar por completo.
      let bdDisponible = true;
      const { codigo: escrito, ...datos } = parsed.data;
      datos.notes = sinMarca(datos.notes) || undefined;
      const codigo = normalizarCodigo(escrito);
      let existing: { id: string; notes: string | null }[] = [];
      let usados = 0;
      try {
        existing = await db
          .select({ id: waitlistSignups.id, notes: waitlistSignups.notes })
          .from(waitlistSignups)
          .where(eq(waitlistSignups.email, parsed.data.email))
          .limit(1);
        if (codigo) usados = await usosDe(codigo);
      } catch (e: any) {
        bdDisponible = false;
        console.error("waitlist: base no disponible al consultar; se continúa solo con correo:", e?.message || e);
      }
      // Reinscripción con el mismo correo: no se duplica la fila, pero sí se
      // avisa igual. Antes esta rama cortaba antes de los envíos, así que quien
      // volvía a postular (o probaba el formulario) no recibía nada y el equipo
      // tampoco se enteraba — con la pantalla de éxito igual mostrándose.
      const yaInscrito = existing.length > 0;
      // Un código malo se avisa antes de guardar: la familia no debe creer que quedó con el beneficio.
      // Quien ya lo usó puede reenviar aunque el código haya vencido.
      const yaConCodigo = !!codigo && !!existing[0]?.notes?.includes(marca(codigo));
      if (codigo && !yaConCodigo) {
        const estado = estadoCodigo(codigo, usados);
        if (estado !== "vigente") return res.status(409).json({ message: MENSAJE_CODIGO[estado], codigo: estado });
      }
      if (codigo) datos.notes = conMarca(datos.notes, codigo);
      if (bdDisponible && (!yaInscrito || (codigo && !yaConCodigo))) {
        try {
          if (yaInscrito) await db.update(waitlistSignups).set({ notes: conMarca(existing[0].notes, codigo) }).where(eq(waitlistSignups.id, existing[0].id));
          else await db.insert(waitlistSignups).values(datos);
        } catch (e: any) {
          if (String(e?.message || "").includes("UNIQUE")) throw e;
          bdDisponible = false;
          console.error("waitlist: base no disponible al guardar; se continúa solo con correo:", e?.message || e);
        }
      }
      // Hay que esperar los envíos: en Vercel la función se congela al responder.
      // Sin base, el aviso es el único registro: nunca se omite.
      const [puedeAvisar, puedeConfirmar] = await Promise.all([
        !bdDisponible || permitido(dbClient, LIMITES.aviso, parsed.data.email),
        permitido(dbClient, LIMITES.confirmacion, parsed.data.email),
      ]);
      const aviso = puedeAvisar && notifyByEmail(!bdDisponible ? "Nueva inscripción en Barkley (SIN GUARDAR EN LA BASE: anotar a mano)" : yaInscrito ? "Reinscripción en Barkley (correo ya registrado)" : "Nueva inscripción en Barkley", {
        Nombre: parsed.data.name,
        Correo: parsed.data.email,
        Nivel: parsed.data.levelInterest,
        "Código": codigo ? resumenCodigo(codigo) : undefined,
        "Selección de la familia": sinMarca(datos.notes),
        "Perfil Adaptativo": parsed.data.learningProfileInterest,
      });
      await Promise.all([aviso, puedeConfirmar && sendConfirmationEmail(parsed.data.email, parsed.data.name || "", codigo && `${APLICADO} Código ${codigo}.`)]);
      const aplicado = codigo ? APLICADO : undefined;
      if (yaInscrito) {
        return res.status(200).json({ message: "Ya estabas en la lista", alreadySubscribed: true, aplicado });
      }
      res.status(201).json({ message: "Listo, te avisamos apenas abramos inscripciones", aplicado });
    } catch (error: any) {
      if (String(error?.message || "").includes("UNIQUE")) {
        return res.status(200).json({ message: "Ya estabas en la lista", alreadySubscribed: true });
      }
      console.error("Error en waitlist signup:", error);
      res.status(500).json({ message: "No se pudo registrar, intenta de nuevo" });
    }
  });

  // Consultas: preguntas de familias que NO son una inscripción. Separadas de
  // /api/waitlist para que el equipo sepa a simple vista quién postula y quién solo pregunta.
  const consultaSchema = z.object({
    name: z.string().trim().min(1).max(120),
    email: z.string().trim().email().max(200),
    level: z.string().trim().max(60).optional(),
    message: z.string().trim().min(5).max(2000),
  });
  app.post("/api/consultas", limiteFormulario, async (req, res) => {
    const parsed = consultaSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Revisa los datos de tu consulta" });
    // La consulta solo llega por correo: si se supera el tope se dice, no se descarta en silencio.
    if (!(await permitido(dbClient, LIMITES.consulta, parsed.data.email))) {
      return res.status(429).json({ message: "Ya recibimos varias consultas tuyas hoy. Escríbenos a admisiones@barkleyinstituto.cl" });
    }
    const enviada = await notifyByEmail("Nueva CONSULTA en Barkley (no es una inscripción)", {
      Nombre: parsed.data.name,
      Correo: parsed.data.email,
      Curso: parsed.data.level,
      Consulta: parsed.data.message,
    });
    if (!enviada) return res.status(502).json({ message: "No pudimos enviar tu consulta. Escríbenos a admisiones@barkleyinstituto.cl" });
    res.status(201).json({ message: "Consulta recibida" });
  });

  // «Arma el 2027 de tu hijo»: manda a la familia su plan y la guía. No se guarda nada en la base.
  app.post("/api/plan", limiteFormulario, async (req, res) => {
    const parsed = planSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Revisa tu correo y marca la casilla para poder escribirte." });
    if (!(await permitido(dbClient, LIMITES.plan, parsed.data.email))) {
      return res.status(429).json({ message: "Ya te enviamos varios planes hoy. Revisa también tu correo no deseado." });
    }
    if (!(await sendPlanEmail(parsed.data))) return res.status(502).json({ message: "No pudimos enviarlo. Intenta de nuevo en unos minutos." });
    // El apodo del niño no se comparte con el equipo: no hace falta para nada.
    await notifyByEmail("Una familia armó su plan 2027 (no es una inscripción)", {
      Correo: parsed.data.email, Curso: parsed.data.curso, "Lo que le preocupa": PREOCUPACIONES[parsed.data.preocupacion].texto,
    });
    res.status(201).json({ message: "Plan enviado" });
  });

  // Together — presencia anónima para la sala de estudio en silencio (body
  // doubling). Heartbeat cada ~15s desde el cliente; se considera "conectado"
  // a quien haya latido en los últimos 30s. Sin login: clientId vive solo en
  // localStorage del navegador.
  app.post("/api/together/heartbeat", async (req, res) => {
    const parsed = insertTogetherHeartbeatSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Presencia inválida" });
    }
    try {
      const now = new Date();
      await db
        .insert(togetherPresence)
        .values({ clientId: parsed.data.clientId, displayName: "Anónimo", room: parsed.data.room ?? null, lastSeen: now })
        .onConflictDoUpdate({
          target: togetherPresence.clientId,
          set: { displayName: "Anónimo", subject: null, room: parsed.data.room ?? null, lastSeen: now },
        });
      // ponytail: limpieza en el propio latido (un DELETE sobre tabla chica); cron si la tabla crece.
      await purgarPresenciaVieja(db, now);
      res.status(204).end();
    } catch {
      res.status(204).end();
    }
  });

  app.get("/api/together/presence", async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const soloConteo = req.query.conteo === "1";
    const sala = togetherRoomSchema.safeParse(req.query.sala);
    if (req.query.sala !== undefined && !sala.success) return res.status(400).json({ message: "Sala inválida" });
    try {
      const cutoff = new Date(Date.now() - 30_000);
      const [presencia] = await db
        .select({ activos: count() })
        .from(togetherPresence)
        .where(and(
          gte(togetherPresence.lastSeen, cutoff),
          sala.success ? eq(togetherPresence.room, sala.data) : isNull(togetherPresence.room),
        ));
      // Mantiene la forma de respuesta para pestañas abiertas con el frontend anterior.
      res.json(soloConteo ? presencia : Array.from({ length: presencia.activos }, () => ({ displayName: "Anónimo", subject: null })));
    } catch {
      if (soloConteo) return res.status(503).json({ message: "Presencia no disponible" });
      res.json([]);
    }
  });

  // Setup authentication (BEFORE registering other routes).
  app.set("trust proxy", 1);
  if (process.env.GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_SECRET) {
    try {
      await setupGoogleAuth(app);
    } catch (error) {
      // Falla cerrada para la sesión, no para el sitio: sin login nadie obtiene sesión y las rutas
      // protegidas responden 401, pero la portada, inscripción y páginas públicas siguen arriba.
      console.error("[auth] Login deshabilitado: configuración de Google OAuth inválida:", (error as Error).message);
    }
  } else if (process.env.REPLIT_DEPLOYMENT) {
    await setupAuth(app);
    app.set("googleOAuthDisponible", true); // /api/login existe: los portales redirigen ahí
  } else {
    console.log("⚠️  Running in development mode without authentication");
  }
  // Al arrancar (cada despliegue), quien salió de ADMIN_EMAILS deja de ser admin aunque no vuelva a entrar.
  try {
    const revocados = await authStorage.revocarAdminsFueraDeLista(correosAdmin(process.env));
    if (revocados > 0) console.warn(`[auth] Rol admin retirado a ${revocados} cuenta(s) fuera de ADMIN_EMAILS`);
  } catch (error) {
    console.error("[auth] No se pudo revisar ADMIN_EMAILS:", (error as Error).message);
  }
  // Solo Vercel Preview con secreto propio y cuentas ficticias (ver previewLogin.ts).
  const previewLogin = previewTestLogin(process.env);
  if (previewLogin) app.use(previewLogin);
  registerPreviewLoginPages(app, process.env);
  registerAuthRoutes(app);

  app.get(["/api/portal/alumno", "/api/portal/familia"], (req, res) => {
    res.set("Cache-Control", "private, no-store");
    const familia = /^\/api\/portal\/familia\/?$/i.test(req.path);
    const destino = familia ? "/familia" : "/vortice";
    if (currentUserId(req)) return res.redirect(302, destino);

    const retorno = new URLSearchParams({ returnTo: destino });
    if (previewLogin) return res.redirect(302, `/api/preview/entrar?${retorno}`);
    if (app.enabled("googleOAuthDisponible")) return res.redirect(302, `/api/login?${retorno}`);

    const titulo = familia ? "Portal Familia" : "Portal Alumno";
    return res.type("html").send(`<!doctype html>
<html lang="es-CL">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${titulo} · Barkley, Colegio Online</title>
<style>
body{margin:0;background:#f5f4ef;color:#14283e;font:1rem/1.6 system-ui,sans-serif}
main{max-width:34rem;margin:12vh auto;padding:2rem}
h1{font-size:2rem;line-height:1.2}a{color:#173a83}
</style>
<main>
<h1>${titulo} aún no está disponible</h1>
<p>El acceso con cuenta todavía no está habilitado. Puedes volver al sitio o consultar el formulario de inscripción.</p>
<p><a href="/">Volver al inicio</a> · <a href="/#inscripcion">Ir a inscripción</a></p>
</main>
</html>`);
  });

  // Protección por prefijo: cubre toda ruta /api/admin/* (también las de faqRoutes, paesRoutes
  // y las que no declaran middleware propio) y las escrituras administrativas sueltas.
  // Se registra antes que cualquier ruta para que ninguna quede fuera.
  app.use("/api/admin", isAdmin);
  app.use(ADMIN_WRITE_PREFIXES, (req, res, next) =>
    req.method === "GET" || req.method === "HEAD" ? next() : isAdmin(req, res, next),
  );
  app.use("/api/textbooks/auto-match", isAdmin); // también las lecturas, como en main
  app.use("/api/evaluation-links/fechas", isAdmin); // lectura solo admin: el prefijo anterior deja pasar los GET

  // === PUBLIC ROUTES ===

  // Get all levels
  app.get("/api/levels", async (req, res) => {
    try {
      const allLevels = await storage.getLevels();
      res.json(allLevels);
    } catch (error) {
      console.error("Error fetching levels:", error);
      res.status(500).json({ message: "Failed to fetch levels" });
    }
  });

  // Get single level
  app.get("/api/levels/:id", async (req, res) => {
    try {
      const level = await storage.getLevelById(req.params.id);
      if (!level) {
        return res.status(404).json({ message: "Level not found" });
      }
      res.json(level);
    } catch (error) {
      console.error("Error fetching level:", error);
      res.status(500).json({ message: "Failed to fetch level" });
    }
  });

  // Get subjects for a level
  app.get("/api/levels/:levelId/subjects", async (req, res) => {
    try {
      const levelSubjects = await storage.getLevelSubjects(req.params.levelId);
      res.json(levelSubjects);
    } catch (error) {
      console.error("Error fetching level subjects:", error);
      res.status(500).json({ message: "Failed to fetch subjects" });
    }
  });

  // Get all subjects
  app.get("/api/subjects", async (req, res) => {
    try {
      const allSubjects = await storage.getSubjects();
      res.json(allSubjects);
    } catch (error) {
      console.error("Error fetching subjects:", error);
      res.status(500).json({ message: "Failed to fetch subjects" });
    }
  });

  // Get all level-subjects with level and subject info
  app.get("/api/level-subjects", async (req, res) => {
    try {
      const levelSubjects = await storage.getAllLevelSubjects();
      res.json(levelSubjects);
    } catch (error) {
      console.error("Error fetching level-subjects:", error);
      res.status(500).json({ message: "Failed to fetch level-subjects" });
    }
  });

  // Get learning objectives for a level-subject combination
  app.get("/api/level-subjects/:id/objectives", async (req, res) => {
    try {
      const r = await readerFor(req, res, (await resolveLevelSubjectId(req.params.id)) ?? req.params.id);
      if (!r) return;
      const objectives = await storage.getLearningObjectives(r.levelSubjectId);
      res.json(objectives);
    } catch (error) {
      console.error("Error fetching objectives:", error);
      res.status(500).json({ message: "Failed to fetch objectives" });
    }
  });

  // Get resources for a learning objective
  app.get("/api/objectives/:id/resources", async (req, res) => {
    try {
      if (!(await readerForObjective(req, res, req.params.id))) return;
      const resources = await storage.getResourcesByObjective(req.params.id);
      res.json(resources);
    } catch (error) {
      console.error("Error fetching resources:", error);
      res.status(500).json({ message: "Failed to fetch resources" });
    }
  });

  // === PROTECTED ROUTES (require authentication) ===

  // Get user profile
  app.get("/api/profile", async (req: any, res) => {
    try {
      // Check if user is authenticated
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      
      const profile = await storage.getUserProfile(userId);
      res.json(profile || { role: "student" });
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  // Get user's enrollments
  app.get("/api/enrollments", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const userEnrollments = await storage.getEnrollmentsByUser(userId);
      res.json(userEnrollments);
    } catch (error) {
      console.error("Error fetching enrollments:", error);
      res.status(500).json({ message: "Failed to fetch enrollments" });
    }
  });

  // Get user's progress
  app.get("/api/progress", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const progress = await storage.getProgressByUser(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching progress:", error);
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  // Vórtice: evaluación de cierre E2 (P21 v2). Apagada salvo VORTICE_EVALUACION_RUTAS=1: depende de la
  // migración 0005, que aún no se aplica a una base real.
  if (rutasEvaluacionHabilitadas()) {
    registrarRutasEvaluacion(app, {
      client: dbClient,
      userId: currentUserId,
      esAdmin: async (userId) => (await storage.getUserProfile(userId))?.role === "admin",
      acceso: (userId, evaluacionId) => checkEvaluationAccess(db, userId, evaluacionId, new Date()),
    });
  }

  // Vórtice: resumen del estudiante (tramo de dashboard, avance por asignatura, siguiente paso).
  app.get("/api/vortice/overview", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });

      // evaluacionE2: la pantalla de evaluación solo se enlaza si sus rutas están encendidas.
      res.json({ ...(await loadVorticeOverview(db, userId, new Date())), evaluacionE2: rutasEvaluacionHabilitadas() });
    } catch (error) {
      console.error("Error building Vórtice overview:", error);
      res.status(500).json({ message: "Failed to build overview" });
    }
  });

  app.get("/api/vortice/mi-ano", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      res.json(await construirMiAno(db, userId, new Date()));
    } catch (error) {
      console.error("Error building Mi año:", error);
      res.status(500).json({ message: "Failed to build Mi año" });
    }
  });

  // Vórtice: repaso espaciado. Ítems vencidos hoy (máx. 8), sin respuestas correctas en el payload.
  // ?asignatura=<levelSubjectId> limita el repaso a un dominio.
  app.get("/api/vortice/repaso", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const asignatura = typeof req.query?.asignatura === "string" ? req.query.asignatura : undefined;
      res.json(await loadDueReview(db, userId, new Date(), asignatura));
    } catch (error) {
      console.error("Error loading Vórtice review:", error);
      res.status(500).json({ message: "Failed to load review" });
    }
  });

  app.post("/api/vortice/repaso/:itemId/responder", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const answer = req.body?.answer;
      if (!Number.isInteger(answer)) return res.status(400).json({ message: "answer must be an integer" });
      const result = await answerReviewItem(db, userId, req.params.itemId, answer, new Date());
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      const { ok, ...body } = result;
      res.json(body);
    } catch (error) {
      console.error("Error answering Vórtice review item:", error);
      res.status(500).json({ message: "Failed to answer review item" });
    }
  });

  // Brújula™: panel de métricas y mensajes de orientación (solo lectura).
  app.get("/api/vortice/brujula/panel", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      res.json(await getBrujulaPanel(db, userId, new Date()));
    } catch (error) {
      console.error("Error building Brújula panel:", error);
      res.status(500).json({ message: "Failed to load panel" });
    }
  });

  // Brújula™: plan semanal (si no hay uno guardado, propuesta sin guardar).
  app.get("/api/vortice/brujula/semana", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      res.json(await getBrujulaWeek(db, userId, new Date()));
    } catch (error) {
      console.error("Error loading Brújula week:", error);
      res.status(500).json({ message: "Failed to load weekly plan" });
    }
  });

  // Brújula™: aceptar o ajustar el plan de la semana actual.
  app.post("/api/vortice/brujula/semana", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const parsed = saveWeekSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      const result = await saveBrujulaWeek(db, userId, new Date(), parsed.data.objectiveIds);
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result.data);
    } catch (error) {
      console.error("Error saving Brújula week:", error);
      res.status(500).json({ message: "Failed to save weekly plan" });
    }
  });

  // Brújula™: autoevaluación de cierre de semana.
  app.post("/api/vortice/brujula/semana/cierre", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const parsed = closeWeekSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      const result = await closeBrujulaWeek(db, userId, new Date(), parsed.data);
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result.data);
    } catch (error) {
      console.error("Error closing Brújula week:", error);
      res.status(500).json({ message: "Failed to close week" });
    }
  });

  // Brújula™ parte 2: preferencias de intensidad, días preferidos y franja horaria.
  app.get("/api/vortice/brujula/preferencias", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      res.json(await getBrujulaPreferences(db, userId));
    } catch (error) {
      console.error("Error loading Brújula preferences:", error);
      res.status(500).json({ message: "Failed to load preferences" });
    }
  });

  app.put("/api/vortice/brujula/preferencias", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const parsed = preferenciasBrujulaSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      res.json(await saveBrujulaPreferences(db, userId, parsed.data));
    } catch (error) {
      console.error("Error saving Brújula preferences:", error);
      res.status(500).json({ message: "Failed to save preferences" });
    }
  });

  // Brújula™ parte 2: bloques semanales de estudio (propuestos o guardados).
  app.get("/api/vortice/brujula/bloques", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      res.json(await getBrujulaBlocks(db, userId, new Date()));
    } catch (error) {
      console.error("Error loading Brújula blocks:", error);
      res.status(500).json({ message: "Failed to load study blocks" });
    }
  });

  app.post("/api/vortice/brujula/bloques", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const parsed = guardarBloquesSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      const result = await saveBrujulaBlocks(db, userId, new Date(), parsed.data.bloques);
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result.data);
    } catch (error) {
      console.error("Error saving Brújula blocks:", error);
      res.status(500).json({ message: "Failed to save study blocks" });
    }
  });

  app.patch("/api/vortice/brujula/bloques/:blockId", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const parsed = toggleBloqueSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      const result = await toggleBrujulaBlock(db, userId, new Date(), getStringParam(req.params.blockId), parsed.data.completado);
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result.data);
    } catch (error) {
      console.error("Error updating Brújula block:", error);
      res.status(500).json({ message: "Failed to update study block" });
    }
  });

  // Vórtice familia (solo lectura): estudiantes con vínculo activo al apoderado en sesión.
  app.get("/api/familia/estudiantes", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      res.json(await listLinkedStudents(db, userId));
    } catch (error) {
      console.error("Error listing familia students:", error);
      res.status(500).json({ message: "Failed to list students" });
    }
  });

  // Sin vínculo activo responde 404, igual que si el estudiante no existiera.
  app.get("/api/familia/estudiantes/:studentId/resumen", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const resumen = await loadFamiliaResumen(db, userId, String(req.params.studentId), new Date());
      if (!resumen) return res.status(404).json({ message: "Estudiante no encontrado" });
      res.json(resumen);
    } catch (error) {
      console.error("Error building familia resumen:", error);
      res.status(500).json({ message: "Failed to build resumen" });
    }
  });

  app.get("/api/familia/estudiantes/:studentId/brujula", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const brujula = await getFamiliaBrujula(db, userId, String(req.params.studentId), new Date());
      if (!brujula) return res.status(404).json({ message: "Estudiante no encontrado" });
      res.json(brujula);
    } catch (error) {
      console.error("Error building familia brujula:", error);
      res.status(500).json({ message: "Failed to build brujula" });
    }
  });

  // Aviso a la casilla de inscripciones (NOTIFY_EMAIL). Sin nombre ni texto del menor: eso se lee dentro de la bandeja.
  const avisarTutor = (asunto: string, tipo: string) =>
    void notifyByEmail(asunto, { Tipo: tipo, Responder: "https://www.barkleyinstituto.cl/tutor" });

  // Vórtice · Portafolio: evidencias del estudiante (permisos y validación en server/portafolio.ts).
  const portafolio = (fn: (userId: string, req: any) => Promise<any>) => async (req: any, res: any) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const r = await fn(userId, req);
      if (r && r.ok === false) return res.status(r.status).json({ message: r.reason });
      res.json(r && r.ok === true ? r.value : r);
    } catch (error) {
      console.error("Error en portafolio:", error);
      res.status(500).json({ message: "Error en portafolio" });
    }
  };
  app.get("/api/vortice/portafolio", portafolio((u) => listMyEvidences(db, u)));
  app.post("/api/vortice/portafolio", portafolio((u, req) => createEvidence(db, u, req.body)));
  app.put("/api/vortice/portafolio/:id", portafolio((u, req) => updateEvidence(db, u, req.params.id, req.body)));
  app.post("/api/vortice/portafolio/:id/entregar", portafolio(async (u, req) => {
    const r = await entregarEvidencia(db, u, req.params.id, new Date());
    if (r.ok) avisarTutor("Un estudiante envió un trabajo para corregir", `Entrega escrita, versión ${r.value.version}`);
    return r;
  }));
  app.delete("/api/vortice/portafolio/:id", portafolio((u, req) => deleteEvidence(db, u, req.params.id)));
  app.get("/api/vortice/portafolio/estudiante/:studentId", portafolio((u, req) => listStudentEvidences(db, u, req.params.studentId)));
  app.get("/api/vortice/portafolio/:id/versiones", portafolio((u, req) => listEvidenceVersions(db, u, req.params.id)));

  // Vórtice: el estudiante guarda su reflexión breve del objetivo (completa el recurso).
  app.post("/api/vortice/reflexion/:resourceId", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const result = await saveReflection(db, userId, getStringParam(req.params.resourceId), req.body, new Date());
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result);
    } catch (error) {
      console.error("Error saving reflection:", error);
      res.status(500).json({ message: "Failed to save reflection" });
    }
  });

  // Vórtice: leer una reflexión (propia por defecto; ?userId= para tutor asignado o admin).
  app.get("/api/vortice/reflexion/:resourceId", async (req: any, res) => {
    try {
      const viewerId = currentUserId(req);
      if (!viewerId) return res.status(401).json({ message: "Unauthorized" });
      const studentId = typeof req.query.userId === "string" && req.query.userId ? req.query.userId : viewerId;
      const result = await getReflection(db, viewerId, studentId, getStringParam(req.params.resourceId));
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result);
    } catch (error) {
      console.error("Error fetching reflection:", error);
      res.status(500).json({ message: "Failed to fetch reflection" });
    }
  });

  // Vórtice: preferencias de notificaciones del usuario en sesión.
  app.get("/api/notificaciones/preferencias", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      res.json({ preferencias: await leerPreferencias(db, userId), horario: HORARIO });
    } catch (error) {
      console.error("Error reading notification preferences:", error);
      res.status(500).json({ message: "Failed to read preferences" });
    }
  });

  app.put("/api/notificaciones/preferencias", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const parsed = actualizarPreferenciasSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Preferencias inválidas" });
      res.json({ preferencias: await guardarPreferencias(db, userId, parsed.data), horario: HORARIO });
    } catch (error) {
      console.error("Error saving notification preferences:", error);
      res.status(500).json({ message: "Failed to save preferences" });
    }
  });

  // Contenido: tablero por curso y carga de preguntas. isAdmin explícito además del guardia de /api/admin.
  app.get("/api/admin/contenido", isAdmin, async (_req, res) => {
    try {
      res.set("Cache-Control", "private, no-store").json(await estadoContenido(dbClient));
    } catch (error) {
      console.error("Error leyendo el estado del contenido:", error);
      res.status(500).json({ message: "No pudimos leer el contenido." });
    }
  });
  app.post("/api/admin/contenido/preguntas", isAdmin, express.text({ type: TIPO_ARCHIVO_PREGUNTAS, limit: "2mb" }), async (req, res) => {
    try {
      const r = await cargarPreguntas(dbClient, req.body, req.query.aplicar === "1", currentUserId(req)!);
      res.status(r.ok ? 200 : 400).json(r);
    } catch (error) {
      console.error("Error cargando preguntas:", error);
      res.status(500).json({ message: "No pudimos cargar las preguntas." });
    }
  });

  app.post("/api/admin/contenido/mapa", isAdmin, async (req, res) => {
    const { curso, asignatura } = req.body ?? {};
    if (typeof curso !== "string" || typeof asignatura !== "string") return res.status(400).json({ ok: false, errores: ["Falta el curso o la asignatura."] });
    try {
      const r = await activarMapa(dbClient, curso, asignatura, currentUserId(req)!);
      res.status(r.ok ? 200 : 400).json(r);
    } catch (error) {
      console.error("Error activando el mapa:", error);
      res.status(500).json({ ok: false, errores: ["No pudimos activar el mapa."] });
    }
  });

  // Vórtice: despacho de notificaciones para un cron externo. Header `Authorization: Bearer <CRON_SECRET>`.
  // Idempotente: se puede invocar cada hora; fuera del horario (hora Chile) no envía nada.
  app.post("/api/cron/notificaciones", async (req, res) => {
    const secreto = process.env.CRON_SECRET?.trim();
    if (!secreto) return res.status(503).json({ message: "Notificaciones no configuradas" });
    if (!cronAutorizado(req.headers.authorization, secreto)) return res.status(401).json({ message: "Unauthorized" });
    try {
      res.json(await despacharNotificaciones(db, sendLearningEmail, new Date()));
    } catch (error) {
      console.error("Error dispatching notifications:", error);
      res.status(500).json({ message: "Failed to dispatch notifications" });
    }
  });

  // Mark resource as complete
  app.post("/api/progress", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const resourceId = typeof req.body?.resourceId === "string" ? req.body.resourceId : "";
      if (!resourceId) return res.status(400).json({ message: "resourceId is required" });
      const access = await checkResourceAccess(db, userId, resourceId, new Date());
      if (!access.ok) return res.status(access.status).json({ message: access.reason });
      const { progress, created } = await markResourceCompleteOnce(db, userId, resourceId);
      if (created) await recordEvent(db, { userId, tipo: "recurso_completado", referencia: resourceId, levelSubjectId: access.levelSubjectId });
      res.json(progress);
    } catch (error) {
      console.error("Error saving progress:", error);
      res.status(500).json({ message: "Failed to save progress" });
    }
  });

  // Umbral™: rúbrica publicada del objetivo (criterios de logro antes de evaluar).
  app.get("/api/objectives/:id/rubrica", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const r = await getStudentRubric(db, userId, req.params.id);
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      res.json(r.value);
    } catch (error) {
      console.error("Error loading rubric:", error);
      res.status(500).json({ message: "Failed to load rubric" });
    }
  });
  // Tutoría humana como caso. Los permisos por rol (user_profiles) se validan en server/tutoria.ts.
  const tutoriaRoute = (run: (userId: string, req: any) => Promise<TutoriaResult<unknown>>, created = false) =>
    async (req: any, res: any) => {
      try {
        const userId = currentUserId(req);
        if (!userId) return res.status(401).json({ message: "Unauthorized" });
        const r = await run(userId, req);
        if (!r.ok) return res.status(r.status).json({ message: r.reason });
        res.status(created ? 201 : 200).json(r.value);
      } catch (error) {
        console.error("Error en tutoría:", error);
        res.status(500).json({ message: "Error en tutoría" });
      }
    };
  app.post("/api/vortice/ayuda", tutoriaRoute(async (u, req) => {
    const r = await crearCaso(db, u, req.body, new Date());
    if (r.ok) avisarTutor("Un estudiante pidió ayuda a su tutor", "Consulta");
    return r;
  }, true));
  app.get("/api/vortice/ayuda", tutoriaRoute((u) => casosDelEstudiante(db, u)));
  app.get("/api/tutoria/casos", tutoriaRoute((u) => casosDelTutor(db, u)));
  app.get("/api/tutoria/bandeja", tutoriaRoute((u) => bandejaTutor(db, u)));
  app.get("/api/tutoria/atencion", tutoriaRoute((u) => estudiantesQueNecesitanAtencion(db, u, new Date())));
  app.post("/api/tutoria/casos/:id/tomar", tutoriaRoute((u, req) => tomarCaso(db, u, getStringParam(req.params.id), new Date())));
  app.post("/api/tutoria/casos/:id/responder", tutoriaRoute((u, req) => responderCaso(db, u, getStringParam(req.params.id), req.body, new Date())));
  app.post("/api/tutoria/casos/:id/cerrar", tutoriaRoute((u, req) => cerrarCaso(db, u, getStringParam(req.params.id), req.body, new Date())));
  app.get("/api/tutoria/notas", tutoriaRoute((u) => estudiantesParaNota(db, u, new Date())));
  app.put("/api/tutoria/notas/:studentId", tutoriaRoute((u, req) => guardarNota(db, u, getStringParam(req.params.studentId), req.body, new Date(), sendLearningEmail)));
  app.post("/api/tutoria/apoderados", tutoriaRoute((u, req) => vincularPorCorreo(db, u, req.body)));
  app.get("/api/admin/tutoria/casos", isAdmin, tutoriaRoute((u, req) => casosParaAdmin(db, u, req.query.estado)));
  app.post("/api/admin/tutoria/casos/:id/asignar", isAdmin, tutoriaRoute((u, req) => asignarCaso(db, u, getStringParam(req.params.id), req.body, new Date())));

  // Vórtice: el cliente avisa que abrió un recurso. Solo este tipo entra por aquí; el resto
  // se registra en el servidor donde ocurre. Mismo acceso que marcar el recurso como visto.
  app.post("/api/vortice/eventos", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const parsed = z.object({ tipo: z.literal("recurso_abierto"), referencia: z.string().min(1).max(64) }).safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Evento no válido" });
      const access = await checkResourceAccess(db, userId, parsed.data.referencia, new Date());
      if (!access.ok) return res.status(access.status).json({ message: access.reason });
      const resultado = await recordResourceOpened(db, userId, parsed.data.referencia, access.levelSubjectId);
      if (resultado === "limite") return res.status(429).json({ message: "Demasiados eventos, intenta más tarde" });
      res.json({ registrado: resultado === "registrado" });
    } catch (error) {
      console.error("Error registrando evento de aprendizaje:", error);
      res.status(500).json({ message: "Failed to record event" });
    }
  });

  // Analítica agregada por asignatura de un nivel: conteos por semana y tasas por objetivo.
  // Nunca lista estudiantes. Exige sesión válida y rol admin verificado en servidor.
  app.get("/api/admin/analitica/resumen", isAdmin, async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const profile = await storage.getUserProfile(userId);
      if (profile?.role !== "admin") return res.status(403).json({ message: "Forbidden: Admin access required" });
      const levelSubjectId = typeof req.query.levelSubjectId === "string" ? req.query.levelSubjectId : "";
      if (!levelSubjectId) return res.status(400).json({ message: "levelSubjectId is required" });
      res.json(await loadAnaliticaResumen(db, levelSubjectId));
    } catch (error) {
      console.error("Error building learning analytics summary:", error);
      res.status(500).json({ message: "Failed to build summary" });
    }
  });

  // Vista institucional de Vórtice: solo agregados y catálogo académico. Estas
  // rutas no consultan matrículas del administrador ni devuelven identidad de
  // estudiantes; la protección se verifica otra vez por ruta además del prefijo.
  app.get("/api/admin/vortice/institucional/resumen", isAdmin, async (_req, res) => {
    try {
      res.json(await cargarResumenInstitucionalVortice(db));
    } catch (error) {
      console.error("Error loading institutional Vortice summary:", error);
      res.status(500).json({ message: "Failed to load institutional Vortice summary" });
    }
  });

  app.get("/api/admin/vortice/institucional/niveles/:levelId/asignaturas", isAdmin, async (req, res) => {
    try {
      const asignaturas = await listarAsignaturasInstitucionales(db, getStringParam(req.params.levelId));
      if (asignaturas === null) return res.status(404).json({ message: "Level not found" });
      res.json(asignaturas);
    } catch (error) {
      console.error("Error loading institutional Vortice subjects:", error);
      res.status(500).json({ message: "Failed to load institutional Vortice subjects" });
    }
  });

  app.get("/api/admin/vortice/institucional/asignaturas/:levelSubjectId/objetivos", isAdmin, async (req, res) => {
    const pagina = z.coerce.number().int().min(1).default(1).safeParse(req.query.pagina);
    const tamanoPagina = z.coerce.number().int().min(1).max(50).default(12).safeParse(req.query.tamanoPagina);
    if (!pagina.success || !tamanoPagina.success) {
      return res.status(400).json({ message: "Invalid pagination" });
    }
    try {
      const objetivos = await listarObjetivosInstitucionales(db, getStringParam(req.params.levelSubjectId), pagina.data, tamanoPagina.data);
      if (objetivos === null) return res.status(404).json({ message: "Level subject not found" });
      res.json(objetivos);
    } catch (error) {
      console.error("Error loading institutional Vortice objectives:", error);
      res.status(500).json({ message: "Failed to load institutional Vortice objectives" });
    }
  });

  app.get("/api/admin/vortice/institucional/objetivos/:objectiveId/contenido", isAdmin, async (req, res) => {
    try {
      const contenido = await cargarContenidoObjetivoInstitucional(db, getStringParam(req.params.objectiveId));
      if (contenido === null) return res.status(404).json({ message: "Learning objective not found" });
      res.json(contenido);
    } catch (error) {
      console.error("Error loading institutional Vortice objective content:", error);
      res.status(500).json({ message: "Failed to load institutional Vortice objective content" });
    }
  });

  // Verificación obligatoria de sesión + rol student + matrícula activa para Aula Universal y Mapa (M-R01).
  const exigirAccesoPiloto = async (
    req: any,
    res: any,
    dominioId?: string,
    levelSubjectId?: string,
    opts?: { cualquierAsignatura?: boolean },
  ): Promise<string | null> => {
    const userId = currentUserId(req);
    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return null;
    }
    const acceso = await verificarAccesoEstudiantePiloto(db, dbClient, userId, dominioId, levelSubjectId, opts);
    if (!acceso.ok) {
      res.status(acceso.status).json({ message: acceso.reason });
      return null;
    }
    return userId;
  };

  // Acceso a una lección: matrícula en su asignatura y módulo abierto. Sin esto, el candado sería solo visual.
  const exigirLeccionAbierta = async (req: any, res: any, oaId: string, levelSubjectId?: string): Promise<string | null> => {
    const userId = await exigirAccesoPiloto(req, res, undefined, levelSubjectId);
    if (!userId || !levelSubjectId) return userId;
    if ((await leccionesCerradas(db, dbClient, userId, levelSubjectId)).has(oaId.trim().toLowerCase())) {
      res.status(403).json({ message: "Este módulo está cerrado. Aprueba la prueba final del módulo anterior para abrirlo." });
      return null;
    }
    return userId;
  };

  // Mapa y retención: la asignatura pedida o, si no se indica, la primera del estudiante que ya tiene mapa.
  const exigirAccesoMapa = async (req: any, res: any): Promise<{ userId: string; dominioId: string } | null> => {
    const pedido = typeof req.query.dominio === "string" ? req.query.dominio.trim() : "";
    const userId = await exigirAccesoPiloto(req, res, pedido || undefined, undefined, { cualquierAsignatura: true });
    if (!userId) return null;
    if (pedido) return { userId, dominioId: pedido };
    const [primero] = await listarDominiosConocimientoParaUsuario(db, dbClient, userId);
    // Sin mapa todavía: un id inexistente da el mapa vacío, y un fallo de la base sigue siendo un error.
    return { userId, dominioId: primero?.dominioId ?? "sin-mapa" };
  };

  if (process.env.NODE_ENV === "development" && !process.env.VERCEL) {
    app.route("/api/vortice/aula/revision/oa26")
      .get(async (req, res, next) => {
        try {
          if (!await exigirAccesoPiloto(req, res)) return;
          const { ejercicioOa26 } = await import("./aulaRevisionOa26");
          res.set("Cache-Control", "no-store").json(ejercicioOa26);
        } catch (error) {
          next(error);
        }
      })
      .post(async (req, res, next) => {
        try {
          if (!await exigirAccesoPiloto(req, res)) return;
          const { corregirEjercicioOa26 } = await import("./aulaRevisionOa26");
          const resultado = corregirEjercicioOa26(req.body);
          if (!resultado) return res.status(400).json({ message: "Selecciona una alternativa del ejercicio." });
          res.set("Cache-Control", "no-store").json(resultado);
        } catch (error) {
          next(error);
        }
      });
  }

  // Listado multi-curso de asignaturas con Aula Universal disponibles para el usuario autenticado.
  app.get("/api/vortice/aula/asignaturas", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const asignaturas = await listarAsignaturasAulaParaUsuario(db, dbClient, userId);
      res.json({ asignaturas });
    } catch (error) {
      console.error("Error listing Aula Universal subjects:", error);
      res.status(500).json({ message: "Failed to list Aula Universal subjects" });
    }
  });

  // Aula Universal UDL (multi-curso + compatibilidad piloto): lee catálogo desde BD (`universal_lessons`) sin pauta en cliente.
  const responderCatalogoAula = async (req: any, res: any) => {
    try {
      let requestedLs = typeof req.query.levelSubjectId === "string" && req.query.levelSubjectId.trim()
        ? req.query.levelSubjectId.trim()
        : undefined;
      const requestedOa = typeof req.query.oaId === "string" && req.query.oaId.trim()
        ? req.query.oaId.trim()
        : undefined;
      if (!requestedLs && requestedOa) {
        const metaOa = await obtenerMetaLeccionAulaDesdeDb(db, requestedOa);
        if (metaOa?.levelSubjectId) requestedLs = metaOa.levelSubjectId;
      }
      const userId = await exigirAccesoPiloto(req, res, undefined, requestedLs, { cualquierAsignatura: true });
      if (!userId) return;
      const asignaturasDisponibles = await listarAsignaturasAulaParaUsuario(db, dbClient, userId);
      const asignaturaActiva = requestedLs
        ? asignaturasDisponibles.find((a) => a.levelSubjectId === requestedLs) ?? null
        : asignaturasDisponibles[0] ?? null;
      const lsFiltro = requestedLs ?? asignaturaActiva?.levelSubjectId;
      const [lecciones, progreso, cerradas] = await Promise.all([
        // Sin asignatura propia no hay catálogo: nunca se entregan las lecciones de otros cursos.
        lsFiltro ? obtenerLeccionesAulaDesdeDb(db, { levelSubjectId: lsFiltro }) : [],
        getProgresoLecciones(db, userId),
        lsFiltro ? leccionesCerradas(db, dbClient, userId, lsFiltro) : new Set<string>(),
      ]);
      res.json({
        lecciones: lecciones.map((l) => (cerradas.has(l.oaId) ? ocultarContenido(l) : l)),
        progreso,
        asignatura: asignaturaActiva,
        asignaturasDisponibles,
      });
    } catch (error) {
      console.error("Error loading Aula Universal catalog:", error);
      res.status(500).json({ message: "Failed to load Aula Universal pilot" });
    }
  };
  app.get("/api/vortice/aula/piloto", responderCatalogoAula);
  app.get("/api/vortice/aula/catalogo", responderCatalogoAula);

  app.get("/api/vortice/aula/modulos-estado", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = await exigirAccesoPiloto(req, res, undefined, undefined, { cualquierAsignatura: true });
      if (!userId) return;
      res.json(await obtenerEstadoModulos(db, dbClient, userId, new Date()));
    } catch (error) {
      console.error("Error loading module unlocks:", error);
      res.status(500).json({ message: "No se pudo cargar el estado de los módulos." });
    }
  });

  app.get("/api/vortice/aula/juegos/:levelSubjectId", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = await exigirAccesoPiloto(req, res, undefined, req.params.levelSubjectId);
      if (!userId) return;
      res.json(await leerJuegos(dbClient, userId, req.params.levelSubjectId));
    } catch (error) {
      console.error("Error loading module games:", error);
      res.status(500).json({ message: "No pudimos cargar tus juegos." });
    }
  });

  app.post("/api/vortice/aula/juegos", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const parsed = juegoTerminadoSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Datos del juego inválidos." });
      const userId = await exigirAccesoPiloto(req, res, undefined, parsed.data.levelSubjectId);
      if (!userId) return;
      await guardarJuego(dbClient, userId, parsed.data);
      res.status(204).end();
    } catch (error) {
      console.error("Error saving module game:", error);
      res.status(500).json({ message: "No pudimos guardar tu juego." });
    }
  });

  app.get("/api/vortice/aula/modulos/prueba", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const parsed = pedirPruebaModuloSchema.safeParse(req.query);
      if (!parsed.success) return res.status(400).json({ message: "Módulo inválido." });
      const userId = await exigirAccesoPiloto(req, res, undefined, parsed.data.levelSubjectId);
      if (!userId) return;
      const prueba = await obtenerPruebaModulo(db, dbClient, { userId, ...parsed.data });
      if (!prueba.ok) return res.status(prueba.status).json({ message: prueba.reason });
      res.json({ preguntas: prueba.preguntas });
    } catch (error) {
      console.error("Error loading module final exam:", error);
      res.status(500).json({ message: "No pudimos cargar la prueba final del módulo." });
    }
  });

  app.post("/api/vortice/aula/modulos/evaluar", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const parsed = evaluarPruebaModuloSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Respuestas de prueba de módulo inválidas." });
      }
      const userId = await exigirAccesoPiloto(req, res, undefined, parsed.data.levelSubjectId);
      if (!userId) return;
      const result = await evaluarYGuardarPruebaModulo(db, dbClient, {
        userId,
        levelSubjectId: parsed.data.levelSubjectId,
        moduleIndex: parsed.data.moduleIndex,
        respuestas: parsed.data.respuestas,
        ahora: new Date(),
      });
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result);
    } catch (error) {
      console.error("Error evaluating module final exam:", error);
      res.status(500).json({ message: "No pudimos evaluar la prueba final del módulo." });
    }
  });

  app.get("/api/vortice/aula/retomar", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = await exigirAccesoPiloto(req, res, undefined, undefined, { cualquierAsignatura: true });
      if (!userId) return;
      res.json({ oaId: await getUltimaLeccionEstudiada(db, userId) });
    } catch (error) {
      console.error("Error loading last Aula Universal lesson:", error);
      res.status(500).json({ message: "No se pudo recuperar la última lección" });
    }
  });

  app.get("/api/vortice/aula/lecciones/:oaId", async (req: any, res) => {
    try {
      const oaId = getStringParam(req.params.oaId);
      const meta = await obtenerMetaLeccionAulaDesdeDb(db, oaId);
      const userId = await exigirLeccionAbierta(req, res, oaId, meta?.levelSubjectId);
      if (!userId) return;
      if (!meta) return res.status(404).json({ message: "Lección no encontrada" });
      const progreso = await getProgresoLeccion(db, userId, oaId);
      res.json({ leccion: meta.leccion, progreso });
    } catch (error) {
      console.error("Error loading Aula Universal lesson:", error);
      res.status(500).json({ message: "Failed to load lesson" });
    }
  });

  app.put("/api/vortice/aula/lecciones/:oaId/progreso", async (req: any, res) => {
    try {
      const oaId = getStringParam(req.params.oaId);
      const meta = await obtenerMetaLeccionAulaDesdeDb(db, oaId);
      const userId = await exigirLeccionAbierta(req, res, oaId, meta?.levelSubjectId);
      if (!userId) return;
      const r = await saveProgresoLeccion(db, {
        userId,
        oaId,
        body: req.body,
        now: new Date(),
      });
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      res.json(r.value);
    } catch (error) {
      console.error("Error saving Aula Universal progress:", error);
      res.status(500).json({ message: "Failed to save lesson progress" });
    }
  });

  app.post("/api/vortice/aula/diagnostico", async (req: any, res) => {
    try {
      const userId = await exigirAccesoPiloto(req, res);
      if (!userId) return;
      const parsed = diagnosticoRespuestasSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Respuestas de diagnóstico inválidas" });
      res.json(evaluarDiagnosticoCero(parsed.data.respuestas));
    } catch (error) {
      console.error("Error evaluating Aula Universal diagnostic:", error);
      res.status(500).json({ message: "Failed to evaluate diagnostic" });
    }
  });

  app.post("/api/vortice/aula/lecciones/:oaId/practica", async (req: any, res) => {
    try {
      const oaId = getStringParam(req.params.oaId);
      const meta = await obtenerMetaLeccionAulaDesdeDb(db, oaId);
      const userId = await exigirLeccionAbierta(req, res, oaId, meta?.levelSubjectId);
      if (!userId) return;
      const parsed = practicaAulaRespuestaSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Práctica inválida" });
      // Solo la práctica de esta lección: las claves de otras preguntas, como las de la prueba final, no se consultan aquí.
      if (!meta?.leccion.ejerciciosPractica.some((e) => e.id === parsed.data.preguntaId)) {
        return res.status(404).json({ message: "Ejercicio no encontrado" });
      }
      const evalRes = await evaluarEjercicioPracticaMultiCurso(
        dbClient,
        oaId,
        parsed.data.preguntaId,
        parsed.data.opcionId,
      );
      if (!evalRes.ok) return res.status(evalRes.status).json({ message: evalRes.reason });
      if (parsed.data.clientSubmissionId) {
        try {
          await registrarPracticaEnMotor(dbClient, {
            estudianteId: userId,
            oaId,
            preguntaId: parsed.data.preguntaId,
            opcionId: parsed.data.opcionId,
            usoPista: parsed.data.usoPista,
            clientSubmissionId: parsed.data.clientSubmissionId,
          });
        } catch (err) {
          if (err instanceof PracticaError && err.codigo === "conflicto_idempotencia") {
            return res.status(409).json({ message: err.message });
          }
          // La corrección se entrega igual; el fallo del mapa queda registrado.
          console.error("Error registrando la práctica en el mapa:", err);
        }
      }
      const nota = evalRes.correcta ? null : (await notasDeError(dbClient, { [parsed.data.preguntaId]: parsed.data.opcionId }))[parsed.data.preguntaId] ?? null;
      res.json({ correcta: evalRes.correcta, explicacion: evalRes.explicacion, nota });
    } catch (error) {
      console.error("Error evaluating Aula Universal practice:", error);
      res.status(500).json({ message: "Failed to evaluate practice" });
    }
  });

  app.post("/api/vortice/aula/lecciones/:oaId/comprobar", async (req: any, res) => {
    try {
      const oaId = getStringParam(req.params.oaId);
      const meta = await obtenerMetaLeccionAulaDesdeDb(db, oaId);
      const userId = await exigirLeccionAbierta(req, res, oaId, meta?.levelSubjectId);
      if (!userId) return;
      const r = await registrarComprobacionProceso(db, {
        userId,
        oaId,
        body: req.body,
        now: new Date(),
        client: dbClient,
      });
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      await registrarComprobacionEnMotorSombra(dbClient, {
        estudianteId: userId,
        oaId,
        respuestas: req.body?.respuestas ?? {},
        preguntaIds: meta?.leccion.ejerciciosComprobacion.map((e) => e.id),
      });
      const falladas = Object.entries(r.value.detalle).filter(([, ok]) => !ok).map(([id]) => [id, req.body?.respuestas?.[id]]);
      res.json({ ...r.value, notas: await notasDeError(dbClient, Object.fromEntries(falladas)) });
    } catch (error) {
      console.error("Error checking Aula Universal comprehension:", error);
      res.status(500).json({ message: "Failed to check comprehension" });
    }
  });

  const responderAutonomia = async (req: any, res: any, guardar: boolean) => {
    res.set("Cache-Control", "no-store");
    try {
      const oaId = getStringParam(req.params.oaId);
      const meta = await obtenerMetaLeccionAulaDesdeDb(db, oaId);
      const userId = await exigirLeccionAbierta(req, res, oaId, meta?.levelSubjectId);
      if (!userId) return;
      const [perfil] = await db.select({ rol: userProfiles.role, evaluacion: userProfiles.evaluationProfile })
        .from(userProfiles).where(eq(userProfiles.userId, userId)).limit(1);
      if (perfil?.rol !== "student") {
        return res.status(403).json({ message: "La comprobación está disponible para estudiantes matriculados." });
      }
      const contexto = { userId, oaId, perfil: perfil.evaluacion };
      const resultado = guardar
        ? await registrarAutonomia(dbClient, contexto, req.body, new Date())
        : await cargarAutonomia(dbClient, contexto);
      if (!resultado.ok) return res.status(resultado.status).json({ message: resultado.reason });
      res.json(resultado.value);
    } catch (error) {
      console.error("Error en la comprobación de autonomía:", error);
      res.status(500).json({ message: "No pudimos cargar o guardar la comprobación de autonomía." });
    }
  };
  app.route("/api/vortice/aula/lecciones/:oaId/autonomia")
    .get((req, res) => responderAutonomia(req, res, false))
    .post((req, res) => responderAutonomia(req, res, true));

  // Planificador Adaptativo («Mi calendario», solo lectura, nunca modifica calendario oficial).
  const exigirEstudianteCalendario = async (req: any, res: any): Promise<string | null> => {
    const userId = currentUserId(req);
    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return null;
    }
    const perfil = await storage.getUserProfile(userId);
    if (perfil && perfil.role !== "student") {
      res.status(403).json({ message: "Solo los estudiantes pueden acceder a Mi calendario" });
      return null;
    }
    return userId;
  };

  app.get("/api/vortice/calendario", async (req: any, res) => {
    res.set("Cache-Control", "no-store");
    try {
      const userId = await exigirEstudianteCalendario(req, res);
      if (!userId) return;
      res.json(await cargarPlanificadorAdaptativo(db, dbClient, userId, new Date()));
    } catch (error) {
      console.error("Error loading adaptive planner:", error);
      res.status(500).json({ message: "Failed to load adaptive calendar" });
    }
  });

  app.post("/api/vortice/calendario/simular", async (req: any, res) => {
    res.set("Cache-Control", "no-store");
    try {
      const userId = await exigirEstudianteCalendario(req, res);
      if (!userId) return;
      const parsed = simularPlanificadorInputSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Parámetros de simulación inválidos" });
      res.json(await simularPlanificadorAdaptativo(db, dbClient, userId, parsed.data, new Date()));
    } catch (error) {
      console.error("Error simulating adaptive planner:", error);
      res.status(500).json({ message: "Failed to simulate adaptive calendar" });
    }
  });

  // M-R05: continuaciones pendientes (`progression_continuations`) para el módulo siguiente.
  app.get("/api/vortice/continuaciones", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      res.set("Cache-Control", "no-store");
      res.json(await cargarContinuacionesPendientes(db, userId));
    } catch (error) {
      console.error("Error loading progression continuations:", error);
      res.status(500).json({ message: "Failed to load progression continuations" });
    }
  });

  // Salud del esquema Vórtice (M-R02): 200 solo si existen tablas núcleo y no hay deriva en migraciones.
  app.get("/api/health/vortice", async (_req, res) => {
    res.set("Cache-Control", "no-store");
    try {
      const salud = await verificarSaludEsquemaVortice(dbClient);
      res.status(salud.ok ? 200 : 503).json(salud);
    } catch (error) {
      console.error("Error checking Vortice schema health:", error);
      res.status(503).json({ ok: false, message: "Schema health check failed" });
    }
  });

  // Listado multi-curso de dominios de conocimiento publicados disponibles para el usuario.
  app.get("/api/vortice/conocimiento/dominios", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const dominios = await listarDominiosConocimientoParaUsuario(db, dbClient, userId);
      res.json({ dominios });
    } catch (error) {
      console.error("Error listing knowledge domains:", error);
      res.status(500).json({ message: "Failed to list knowledge domains" });
    }
  });

  // Punto 2: Modo "Repasar mis errores" (Wrong Answer Mode).
  app.get("/api/vortice/errores-pendientes", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const dominioId = typeof req.query.dominio === "string" && req.query.dominio.trim()
        ? req.query.dominio.trim()
        : undefined;
      const { cargarErroresPendientes } = await import("./erroresRepaso");
      res.json(await cargarErroresPendientes(dbClient, userId, { dominioId }));
    } catch (error) {
      console.error("Error loading wrong answer review queue:", error);
      res.status(500).json({ message: "No pudimos cargar tus errores pendientes." });
    }
  });

  app.post("/api/vortice/errores-pendientes/responder", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      if (!currentUserId(req)) return res.status(401).json({ message: "Unauthorized" });
      const { respuestaInteractivaSchema } = await import("@shared/ejerciciosInteractivos");
      const schemaBody = z.object({
        dominioId: z.string().trim().min(2).max(96),
        oaId: z.string().trim().min(2).max(64),
        preguntaId: z.string().trim().min(2).max(96),
        respuesta: respuestaInteractivaSchema,
        clientSubmissionId: z.string().trim().min(4).max(128),
      }).strict();
      const parsed = schemaBody.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Respuesta de repaso inválida." });
      const userId = await exigirAccesoPiloto(req, res, parsed.data.dominioId);
      if (!userId) return;
      const { responderRepasoError } = await import("./erroresRepaso");
      const r = await responderRepasoError(dbClient, { userId, ...parsed.data });
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      const nota = r.correcta ? null : (await notasDeError(dbClient, { [parsed.data.preguntaId]: parsed.data.respuesta }))[parsed.data.preguntaId] ?? null;
      res.json({ ...r, nota });
    } catch (error) {
      console.error("Error answering wrong answer review:", error);
      res.status(500).json({ message: "No pudimos corregir tu repaso." });
    }
  });

  app.get("/api/vortice/repaso-hoy", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      res.json(await cargarRepasoHoy(dbClient, userId, await listarDominiosConocimientoParaUsuario(db, dbClient, userId)));
    } catch (error) {
      console.error("Error loading daily review:", error);
      res.status(500).json({ message: "No pudimos cargar tu repaso de hoy." });
    }
  });

  app.post("/api/vortice/repaso-hoy/responder", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      if (!currentUserId(req)) return res.status(401).json({ message: "Unauthorized" });
      const parsed = repasoHoyRespuestaSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Respuesta de repaso inválida." });
      const lugar = await ubicarPregunta(dbClient, parsed.data.preguntaId);
      if (!lugar) return res.status(404).json({ message: "Ejercicio no encontrado" });
      const userId = await exigirAccesoPiloto(req, res, lugar.dominioId);
      if (!userId) return;
      const r = await responderRepasoHoy(dbClient, { userId, ...parsed.data, lugar });
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      res.json({ correcta: r.correcta, explicacion: r.explicacion, nota: r.nota });
    } catch (error) {
      console.error("Error answering daily review:", error);
      res.status(500).json({ message: "No pudimos corregir tu repaso." });
    }
  });

  app.get("/api/vortice/aula/bases/:levelSubjectId", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      if (!(await exigirAccesoPiloto(req, res, undefined, req.params.levelSubjectId))) return;
      res.json({ lecciones: await leccionesConBases(dbClient, req.params.levelSubjectId) });
    } catch (error) {
      console.error("Error loading lesson bases:", error);
      res.status(500).json({ message: "No pudimos cargar las bases." });
    }
  });

  app.post("/api/vortice/aula/diagnostico-base", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      if (!currentUserId(req)) return res.status(401).json({ message: "Unauthorized" });
      const parsed = diagnosticoBaseSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Respuestas inválidas." });
      const meta = await obtenerMetaLeccionAulaDesdeDb(db, parsed.data.oaId);
      if (!meta) return res.status(404).json({ message: "Lección no encontrada" });
      if (!(await exigirAccesoPiloto(req, res, undefined, meta.levelSubjectId))) return;
      res.json(await diagnosticarBase(dbClient, parsed.data.oaId, parsed.data.respuestas));
    } catch (error) {
      console.error("Error running base diagnostic:", error);
      res.status(500).json({ message: "No pudimos buscar tu base." });
    }
  });

  app.get("/api/vortice/aula/explicacion/:levelSubjectId/:modulo", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const modulo = Number(req.params.modulo);
      if (!Number.isInteger(modulo) || modulo < 1 || modulo > 31) return res.status(400).json({ message: "Módulo inválido." });
      const userId = await exigirAccesoPiloto(req, res, undefined, req.params.levelSubjectId);
      if (!userId) return;
      res.json(await leerExplicacion(db, dbClient, userId, req.params.levelSubjectId, modulo));
    } catch (error) {
      console.error("Error loading module explanation:", error);
      res.status(500).json({ message: "No pudimos cargar tu explicación." });
    }
  });

  app.post("/api/vortice/aula/explicacion", async (req: any, res) => {
    try {
      if (!currentUserId(req)) return res.status(401).json({ message: "Unauthorized" });
      const parsed = explicacionModuloSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Escribe entre 40 y 5.000 caracteres." });
      const userId = await exigirAccesoPiloto(req, res, undefined, parsed.data.levelSubjectId);
      if (!userId) return;
      const r = await enviarExplicacion(db, dbClient, userId, parsed.data, new Date());
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      avisarTutor("Un estudiante envió un trabajo para corregir", `Explicación del módulo, versión ${r.value.version}`);
      res.json(r.value);
    } catch (error) {
      console.error("Error sending module explanation:", error);
      res.status(500).json({ message: "No pudimos enviar tu explicación." });
    }
  });

  // Punto 1: Simulador de Examen Libre MINEDUC + Ruta de rescate automática (Fix-It Playlist).
  app.get("/api/vortice/simulador/disponibles", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const { listarEnsayosDisponibles } = await import("./simuladorExamen");
      res.json({ ensayos: await listarEnsayosDisponibles(db, dbClient, userId) });
    } catch (error) {
      console.error("Error listing exam simulator domains:", error);
      res.status(500).json({ message: "No pudimos cargar los ensayos disponibles." });
    }
  });

  app.post("/api/vortice/simulador/iniciar", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const { iniciarSimuladorSchema } = await import("@shared/simuladorExamen");
      const parsed = iniciarSimuladorSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Parámetros de ensayo inválidos." });
      const userId = await exigirAccesoPiloto(req, res, parsed.data.dominioId);
      if (!userId) return;
      const { iniciarSimuladorExamen } = await import("./simuladorExamen");
      const r = await iniciarSimuladorExamen(db, dbClient, userId, parsed.data.dominioId, parsed.data.cantidad);
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      res.json(r.value);
    } catch (error) {
      console.error("Error starting exam simulator:", error);
      res.status(500).json({ message: "No pudimos iniciar el ensayo." });
    }
  });

  app.post("/api/vortice/simulador/corregir", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const { corregirSimuladorSchema } = await import("@shared/simuladorExamen");
      const parsed = corregirSimuladorSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Respuestas de ensayo inválidas." });
      const userId = await exigirAccesoPiloto(req, res, parsed.data.dominioId);
      if (!userId) return;
      const { corregirSimuladorExamen } = await import("./simuladorExamen");
      const r = await corregirSimuladorExamen(db, dbClient, userId, parsed.data);
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      res.json(r.value);
    } catch (error) {
      console.error("Error grading exam simulator:", error);
      res.status(500).json({ message: "No pudimos corregir tu ensayo." });
    }
  });

  // Punto 5: Diagnóstico puente entre cursos (Diagnostic Placement + cápsulas de nivelación).
  app.get("/api/vortice/diagnostico-puente", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const profile = await storage.getUserProfile(userId);
      const levelId = typeof req.query.levelId === "string" && req.query.levelId.trim()
        ? req.query.levelId.trim()
        : (profile?.levelId ?? "1m");
      const asignatura = typeof req.query.asignatura === "string" && req.query.asignatura.trim()
        ? req.query.asignatura.trim()
        : "matematica";
      const { cargarDiagnosticoPuente } = await import("./diagnosticoPuente");
      res.json(cargarDiagnosticoPuente(levelId, asignatura));
    } catch (error) {
      console.error("Error loading bridge diagnostic:", error);
      res.status(500).json({ message: "No pudimos cargar el diagnóstico puente." });
    }
  });

  app.post("/api/vortice/diagnostico-puente/evaluar", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const { evaluarPuenteSchema } = await import("@shared/diagnosticoPuente");
      const parsed = evaluarPuenteSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Respuestas del diagnóstico puente inválidas." });
      const { evaluarDiagnosticoPuente } = await import("./diagnosticoPuente");
      res.json(evaluarDiagnosticoPuente(parsed.data.levelId, parsed.data.asignaturaSlug, parsed.data.respuestas));
    } catch (error) {
      console.error("Error evaluating bridge diagnostic:", error);
      res.status(500).json({ message: "No pudimos evaluar el diagnóstico puente." });
    }
  });

  // Punto 4: Resumen semanal accionable para el apoderado + opt-in/out de correo semanal.
  app.get("/api/familia/estudiantes/:studentId/digest-semanal", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const guardianId = currentUserId(req);
      if (!guardianId) return res.status(401).json({ message: "Unauthorized" });
      const { cargarDigestSemanalApoderado } = await import("./familiaDigest");
      const digest = await cargarDigestSemanalApoderado(
        db,
        dbClient,
        guardianId,
        getStringParam(req.params.studentId),
        new Date(),
      );
      if (!digest) return res.status(404).json({ message: "Estudiante no vinculado" });
      res.json(digest);
    } catch (error) {
      console.error("Error loading guardian weekly digest:", error);
      res.status(500).json({ message: "No pudimos preparar el resumen semanal." });
    }
  });

  app.put("/api/familia/estudiantes/:studentId/resumen-semanal", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    try {
      const guardianId = currentUserId(req);
      if (!guardianId) return res.status(401).json({ message: "Unauthorized" });
      const parsed = z.object({ activo: z.boolean() }).strict().safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Preferencia inválida" });
      const { actualizarOptInResumenSemanalApoderado } = await import("./familiaDigest");
      const r = await actualizarOptInResumenSemanalApoderado(
        db,
        dbClient,
        guardianId,
        getStringParam(req.params.studentId),
        parsed.data.activo,
        new Date(),
      );
      if (!r.ok) return res.status(r.status).json({ message: "Estudiante no vinculado" });
      res.json(r);
    } catch (error) {
      console.error("Error toggling guardian weekly digest:", error);
      res.status(500).json({ message: "No pudimos actualizar la preferencia." });
    }
  });

  // Motor en sombra M2 + Mapa «Mis conocimientos» M3 + Retención M4 + Cruce M5 (nunca altera checkModuleAccess ni checkEvaluationAccess).
  app.get("/api/vortice/conocimiento/mapa", async (req: any, res) => {
    res.set("Cache-Control", "no-store");
    try {
      const acceso = await exigirAccesoMapa(req, res);
      if (!acceso) return;
      const { userId, dominioId } = acceso;
      res.json(await cargarMapaConocimiento(dbClient, { estudianteId: userId, dominioId }));
    } catch (error) {
      console.error("Error loading knowledge map:", error);
      res.status(500).json({ message: "Failed to load knowledge map" });
    }
  });

  app.get("/api/vortice/conocimiento/retencion", async (req: any, res) => {
    res.set("Cache-Control", "no-store");
    try {
      const acceso = await exigirAccesoMapa(req, res);
      if (!acceso) return;
      const { userId, dominioId } = acceso;
      res.json(await cargarAgendaRetencion(dbClient, { estudianteId: userId, dominioId }));
    } catch (error) {
      console.error("Error loading retention agenda:", error);
      res.status(500).json({ message: "Failed to load retention agenda" });
    }
  });

  app.post("/api/vortice/conocimiento/retencion", async (req: any, res) => {
    res.set("Cache-Control", "no-store");
    const domReq = typeof req.body?.dominioId === "string" && req.body.dominioId.trim()
      ? req.body.dominioId.trim()
      : DOMINIO_PILOTO_PRACTICA_ID;
    try {
      const userId = await exigirAccesoPiloto(req, res, domReq);
      if (!userId) return;
      const parsed = registrarRetencionInputSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Comprobación de retención inválida" });
      res.json(await registrarComprobacionRetencion(dbClient, { estudianteId: userId, ...parsed.data }));
    } catch (error) {
      if (error instanceof PracticaError) {
        const status = error.codigo === "conflicto_idempotencia" ? 409 : 400;
        return res.status(status).json({ message: error.message });
      }
      console.error("Error recording retention check:", error);
      res.status(500).json({ message: "Failed to record retention check" });
    }
  });

  app.post("/api/vortice/conocimiento/practica", async (req: any, res) => {
    try {
      // El acceso se exige sobre la misma asignatura en la que se registrará la respuesta.
      const dominioId = (typeof req.body?.oaId === "string" && (await dominioDeLeccion(dbClient, req.body.oaId)))
        || DOMINIO_PILOTO_PRACTICA_ID;
      const userId = await exigirAccesoPiloto(req, res, dominioId);
      if (!userId) return;
      const parsed = registrarPracticaInputSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Práctica inválida" });
      const result = await registrarPracticaEnMotor(dbClient, {
        estudianteId: userId,
        dominioId,
        ...parsed.data,
      });
      res.json(result);
    } catch (error) {
      if (error instanceof PracticaError) {
        const status = error.codigo === "conflicto_idempotencia" ? 409 : 400;
        return res.status(status).json({ message: error.message });
      }
      console.error("Error recording practice in knowledge engine:", error);
      res.status(500).json({ message: "Failed to record practice" });
    }
  });

  // === ADMIN ROUTES (require admin role) ===

  // Listados e interfaz de perfil de evaluación del estudiante (regular / neurodivergente) y clasificación 0..4 (T39 / Bloque B).
  app.get("/api/admin/evaluation-profiles", isAdmin, async (req: any, res) => {
    try {
      const adminId = currentUserId(req);
      if (!adminId) return res.status(401).json({ message: "Unauthorized" });
      const r = await listarPerfilesEvaluacion(db, adminId);
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      res.json(r.value);
    } catch (error) {
      console.error("Error listing evaluation profiles:", error);
      res.status(500).json({ message: "Failed to list evaluation profiles" });
    }
  });

  app.get("/api/admin/evaluations/classification", isAdmin, async (req: any, res) => {
    try {
      const adminId = currentUserId(req);
      if (!adminId) return res.status(401).json({ message: "Unauthorized" });
      const r = await listarClasificacionEvaluaciones(db, adminId);
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      res.json(r.value);
    } catch (error) {
      console.error("Error listing evaluation classifications:", error);
      res.status(500).json({ message: "Failed to list evaluation classifications" });
    }
  });

  // Perfil de evaluación del estudiante (regular / neurodivergente) y clasificación funcional por evaluación (T39).
  app.get("/api/admin/students/:userId/evaluation-profile", isAdmin, async (req: any, res) => {
    try {
      const adminId = currentUserId(req);
      if (!adminId) return res.status(401).json({ message: "Unauthorized" });
      const perfilAdmin = await storage.getUserProfile(adminId);
      if (perfilAdmin?.role !== "admin") return res.status(403).json({ message: "Forbidden: Admin access required" });
      res.json(await getPerfilEvaluacion(db, getStringParam(req.params.userId)));
    } catch (error) {
      console.error("Error loading evaluation profile:", error);
      res.status(500).json({ message: "Failed to load evaluation profile" });
    }
  });

  app.put("/api/admin/students/:userId/evaluation-profile", isAdmin, async (req: any, res) => {
    try {
      const adminId = currentUserId(req);
      if (!adminId) return res.status(401).json({ message: "Unauthorized" });
      const r = await setPerfilEvaluacion(db, {
        adminUserId: adminId,
        studentUserId: getStringParam(req.params.userId),
        body: req.body,
        now: new Date(),
      });
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      res.json(r.value);
    } catch (error) {
      console.error("Error updating evaluation profile:", error);
      res.status(500).json({ message: "Failed to update evaluation profile" });
    }
  });

  app.patch("/api/admin/evaluations/:id/function", isAdmin, async (req: any, res) => {
    try {
      const adminId = currentUserId(req);
      if (!adminId) return res.status(401).json({ message: "Unauthorized" });
      const r = await setFuncionEvaluacion(db, {
        adminUserId: adminId,
        evaluationId: getStringParam(req.params.id),
        body: req.body,
      });
      if (!r.ok) return res.status(r.status).json({ message: r.reason });
      res.json(r.value);
    } catch (error) {
      console.error("Error updating evaluation function:", error);
      res.status(500).json({ message: "Failed to update evaluation function" });
    }
  });

  // Umbral™: POST crea una versión nueva de la rúbrica; PUT edita la última si sigue en borrador.
  for (const [method, write] of [["post", createRubricVersion], ["put", updateDraftRubric]] as const) {
    app[method]("/api/admin/objectives/:id/rubrica", isAdmin, async (req: any, res) => {
      try {
        const parsed = rubricInputSchema.safeParse(req.body);
        if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
        const r = await write(db, req.params.id, parsed.data);
        if (!r.ok) return res.status(r.status).json({ message: r.reason });
        res.status(method === "post" ? 201 : 200).json(r.value);
      } catch (error) {
        console.error("Error saving rubric:", error);
        res.status(500).json({ message: "Failed to save rubric" });
      }
    });
  }

  // Vórtice familia: listar, crear/activar y revocar vínculos apoderado ↔ estudiante (solo admin verificado).
  app.get("/api/admin/familia/vinculos", isAdmin, async (_req: any, res) => {
    try {
      res.json(await listAllGuardianLinks(db));
    } catch (error) {
      console.error("Error listing guardian links:", error);
      res.status(500).json({ message: "Failed to list guardian links" });
    }
  });

  app.post("/api/admin/familia/vinculos", isAdmin, async (req: any, res) => {
    try {
      const adminId = currentUserId(req);
      if (!adminId) return res.status(401).json({ message: "Unauthorized" });
      if ((await storage.getUserProfile(adminId))?.role !== "admin") return res.status(403).json({ message: "Forbidden: Admin access required" });
      const parsed = guardianLinkInput.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Datos inválidos", errors: parsed.error.flatten() });
      const result = await upsertGuardianLink(db, parsed.data, adminId);
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result.link);
    } catch (error) {
      console.error("Error saving guardian link:", error);
      res.status(500).json({ message: "Failed to save link" });
    }
  });

  app.delete("/api/admin/familia/vinculos/:id", isAdmin, async (req: any, res) => {
    try {
      const result = await revokeGuardianLink(db, getStringParam(req.params.id));
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result);
    } catch (error) {
      console.error("Error revoking guardian link:", error);
      res.status(500).json({ message: "Failed to revoke link" });
    }
  });

  // Matrícula: deja al usuario con matrícula activa en todas las asignaturas del nivel (idempotente).
  const matriculaSchema = z.object({
    userId: z.string().min(1).optional(),
    email: z.string().email().optional(),
    levelId: z.string().min(1),
  }).refine((b) => !!b.userId !== !!b.email, { message: "Indica userId o email (solo uno)" });

  app.post("/api/admin/matriculas", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const parsed = matriculaSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Datos inválidos", errors: parsed.error.flatten() });
      }
      const userId = parsed.data.userId ?? await findUserIdByEmail(db, parsed.data.email!);
      if (!userId) return res.status(404).json({ message: "Usuario no encontrado" });
      res.json(await enrollStudentInLevel(db, userId, parsed.data.levelId));
    } catch (error) {
      if (error instanceof MatriculaError) return res.status(error.status).json({ message: error.message });
      console.error("Error enrolling student:", error);
      res.status(500).json({ message: "Failed to enroll student" });
    }
  });

  app.get("/api/admin/matriculas", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const levelId = z.string().min(1).optional().safeParse(req.query.levelId);
      if (!levelId.success) return res.status(400).json({ message: "levelId inválido" });
      res.json(await listEnrollments(db, levelId.data));
    } catch (error) {
      console.error("Error listing enrollments:", error);
      res.status(500).json({ message: "Failed to list enrollments" });
    }
  });

  // Create level (admin only)
  app.post("/api/admin/levels", isAdmin, async (req: any, res) => {
    try {
      const parsed = insertLevelSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const level = await storage.createLevel(parsed.data);
      res.json(level);
    } catch (error) {
      console.error("Error creating level:", error);
      res.status(500).json({ message: "Failed to create level" });
    }
  });

  // Create subject (admin only)
  app.post("/api/admin/subjects", isAdmin, async (req: any, res) => {
    try {
      const parsed = insertSubjectSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const subject = await storage.createSubject(parsed.data);
      res.json(subject);
    } catch (error) {
      console.error("Error creating subject:", error);
      res.status(500).json({ message: "Failed to create subject" });
    }
  });

  // Create level-subject association (admin only)
  app.post("/api/admin/level-subjects", isAdmin, async (req: any, res) => {
    try {
      const parsed = insertLevelSubjectSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const ls = await storage.createLevelSubject(parsed.data);
      await sincronizarMatriculasDelNivel(db, ls.levelId);
      res.json(ls);
    } catch (error) {
      console.error("Error creating level-subject:", error);
      res.status(500).json({ message: "Failed to create level-subject" });
    }
  });

  // Create learning objective (admin only)
  app.post("/api/admin/objectives", isAdmin, async (req: any, res) => {
    try {
      const parsed = insertLearningObjectiveSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const objective = await storage.createLearningObjective(parsed.data);
      res.json(objective);
    } catch (error) {
      console.error("Error creating objective:", error);
      res.status(500).json({ message: "Failed to create objective" });
    }
  });

  // Create all 15 modules for a level-subject (temporary public for development)
  app.post("/api/admin/level-subjects/:id/create-modules", async (req: any, res) => {
    try {
      const { id } = req.params;

      // Check if level-subject exists
      const levelSubject = await storage.getLevelSubjectById(id);
      if (!levelSubject) {
        return res.status(404).json({ message: "Level-subject not found" });
      }

      // Check if modules already exist
      const existingObjectives = await storage.getLearningObjectives(id);
      if (existingObjectives.length > 0) {
        return res.status(400).json({
          message: "Modules already exist",
          count: existingObjectives.length
        });
      }

      // Create 15 modules
      const createdModules = [];
      for (let moduleNum = 1; moduleNum <= 15; moduleNum++) {
        const objective = await storage.createLearningObjective({
          levelSubjectId: id,
          weekNumber: moduleNum,
          code: `M${moduleNum}`,
          title: `Módulo ${moduleNum}`,
          sortOrder: moduleNum
        });
        createdModules.push(objective);
      }

      res.json({
        message: "Modules created successfully",
        count: createdModules.length,
        modules: createdModules
      });
    } catch (error) {
      console.error("Error creating modules:", error);
      res.status(500).json({ message: "Failed to create modules" });
    }
  });

  // Create resource (admin only)
  app.post("/api/admin/resources", isAdmin, async (req: any, res) => {
    try {
      const parsed = insertWeeklyResourceSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const resource = await storage.createResource(parsed.data);
      res.json(resource);
    } catch (error) {
      console.error("Error creating resource:", error);
      res.status(500).json({ message: "Failed to create resource" });
    }
  });

  // Update resource (admin only)
  app.patch("/api/admin/resources/:id", isAdmin, async (req: any, res) => {
    try {
      // Todo el cuerpo se valida antes de escribir: una propiedad no permitida lo rechaza entero (400).
      const parsed = updateWeeklyResourceSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Datos inválidos", errors: parsed.error.flatten() });
      }
      const result = await storage.updateResource(getStringParam(req.params.id), parsed.data);
      if (!result.ok) {
        if (result.motivo === "reflexion") {
          return res.status(409).json({ message: "El recurso tiene preguntas o respuestas de reflexión: no se puede cambiar su tipo desde o hacia reflexión" });
        }
        return res.status(404).json({ message: "Resource not found" });
      }
      res.json(result.resource);
    } catch (error) {
      console.error("Error updating resource:", error);
      res.status(500).json({ message: "Failed to update resource" });
    }
  });

  // Asignar paso pedagógico (y preguntas de reflexión) a un recurso (admin only)
  app.patch("/api/admin/resources/:id/pedagogical-step", isAdmin, async (req: any, res) => {
    try {
      const result = await setPedagogicalStep(db, getStringParam(req.params.id), req.body);
      if (!result.ok) return res.status(result.status).json({ message: result.reason });
      res.json(result.resource);
    } catch (error) {
      console.error("Error setting pedagogical step:", error);
      res.status(500).json({ message: "Failed to set pedagogical step" });
    }
  });

  // Seed initial data endpoint (temporary public for development)
  app.post("/api/admin/seed", async (req: any, res) => {
    try {
      const r = await seedBase(db);
      res.json({ message: "Seed completed", levels: BASE_LEVELS.length, subjects: BASE_SUBJECTS.length, levelSubjects: r.levelSubjectsAdded.length });
    } catch (error) {
      console.error("Error seeding data:", error);
      res.status(500).json({ message: "Failed to seed data" });
    }
  });

  // === GOOGLE DRIVE INTEGRATION ROUTES ===

  // List all folders in Google Drive (admin only)
  app.get("/api/admin/drive/folders", async (req: any, res) => {
    try {
      const folders = await listRootFolders();
      res.json(folders);
    } catch (error) {
      console.error("Error listing Drive folders:", error);
      res.status(500).json({ message: "Failed to list Drive folders" });
    }
  });

  // Search folder by name (admin only)
  app.get("/api/admin/drive/search", async (req: any, res) => {
    try {
      const folderName = req.query.name as string;
      if (!folderName) {
        return res.status(400).json({ message: "Folder name is required" });
      }
      const folder = await searchFolderByName(folderName);
      res.json(folder);
    } catch (error) {
      console.error("Error searching Drive folder:", error);
      res.status(500).json({ message: "Failed to search folder" });
    }
  });

  // List modules in a subject folder (admin only)
  app.get("/api/admin/drive/folders/:folderId/modules", async (req: any, res) => {
    try {
      const modules = await listModuleFolders(req.params.folderId);
      res.json(modules);
    } catch (error) {
      console.error("Error listing modules:", error);
      res.status(500).json({ message: "Failed to list modules" });
    }
  });

  // Get resources from a specific folder (admin only)
  app.get("/api/admin/drive/folders/:folderId/resources", async (req: any, res) => {
    try {
      const resources = await getModuleResources(req.params.folderId);
      res.json(resources);
    } catch (error) {
      console.error("Error getting resources:", error);
      res.status(500).json({ message: "Failed to get resources" });
    }
  });

  // Sync resources from Drive folder to a learning objective (admin only)
  app.post("/api/admin/drive/sync", async (req: any, res) => {
    try {
      const { folderId, learningObjectiveId, moduleNumber } = req.body;

      if (!folderId || !learningObjectiveId) {
        return res.status(400).json({ message: "folderId and learningObjectiveId are required" });
      }

      // Delete existing resources for this learning objective before syncing
      await storage.deleteResourcesByObjective(learningObjectiveId);

      const resources = await getModuleResources(folderId);
      const createdResources: any[] = [];

      const resourceTypeOrder: Record<string, number> = {
        'video': 1,
        'infografia': 2,
        'audio': 3,
        'presentacion': 4
      };

      const sortedResources = [...resources].sort((a, b) => {
        return (resourceTypeOrder[a.type] || 99) - (resourceTypeOrder[b.type] || 99);
      });

      for (let i = 0; i < sortedResources.length; i++) {
        const resource = sortedResources[i];

        const created = await storage.createResource({
          learningObjectiveId: learningObjectiveId,
          resourceType: resource.type as any,
          title: resource.name,
          notebookLmUrl: resource.embedUrl,
          sortOrder: i + 1
        });
        createdResources.push(created);
      }

      res.json({
        message: "Sync completed",
        resourcesCreated: createdResources.length,
        resources: createdResources
      });
    } catch (error) {
      console.error("Error syncing resources:", error);
      res.status(500).json({ message: "Failed to sync resources" });
    }
  });

  // === CALENDARIO CONFIGURABLE (admin) ===
  // Config por año académico y nivel opcional. Fechas "YYYY-MM-DD" interpretadas como día calendario de Chile.
  app.get("/api/admin/calendar-configs", isAuthenticated, isAdmin, async (_req, res) => {
    try {
      const rows = await db.select().from(programCalendar);
      res.json(rows.map((r) => ({ id: r.id, ...rowToCalendarInput(r), updatedAt: r.updatedAt })));
    } catch (error) {
      console.error("Error listing calendar configs:", error);
      res.status(500).json({ message: "Failed to list calendar configs" });
    }
  });

  const saveCalendarConfig = async (res: any, input: unknown, id?: string) => {
    const parsed = calendarConfigInputSchema.safeParse(input);
    if (!parsed.success) return res.status(400).json({ message: "Configuración inválida", errors: parsed.error.flatten() });
    const data = parsed.data;
    if (data.levelId) {
      const [lvl] = await db.select({ id: levels.id }).from(levels).where(eq(levels.id, data.levelId));
      if (!lvl) return res.status(400).json({ message: "Nivel inexistente" });
    } else {
      // En SQLite UNIQUE(academic_year, level_id) no colisiona cuando level_id es NULL: impedir duplicado global.
      const existentes = await db
        .select({ id: programCalendar.id })
        .from(programCalendar)
        .where(and(eq(programCalendar.academicYear, data.academicYear), isNull(programCalendar.levelId)));
      if (existentes.some((r) => r.id !== id)) {
        return res.status(409).json({ message: "Ya existe una configuración global para ese año académico" });
      }
    }
    try {
      const values = { ...calendarInputToRow(data), updatedAt: new Date() };
      const [row] = id
        ? await db.update(programCalendar).set(values).where(eq(programCalendar.id, id)).returning()
        : await db.insert(programCalendar).values(values).returning();
      res.status(id ? 200 : 201).json({ id: row.id, ...rowToCalendarInput(row), updatedAt: row.updatedAt });
    } catch (error: any) {
      if (/UNIQUE/i.test(String(error?.message ?? error?.cause?.message))) {
        return res.status(409).json({ message: "Ya existe una configuración para ese año y nivel" });
      }
      throw error;
    }
  };

  app.post("/api/admin/calendar-configs", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await saveCalendarConfig(res, req.body);
    } catch (error) {
      console.error("Error creating calendar config:", error);
      res.status(500).json({ message: "Failed to create calendar config" });
    }
  });

  // Edición parcial: se mezcla con la config guardada y se valida completa.
  app.patch("/api/admin/calendar-configs/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const id = getStringParam(req.params.id);
      const [existing] = await db.select().from(programCalendar).where(eq(programCalendar.id, id));
      if (!existing) return res.status(404).json({ message: "Configuración no encontrada" });
      if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({ message: "Cuerpo inválido" });
      }
      await saveCalendarConfig(res, { ...rowToCalendarInput(existing), ...req.body }, id);
    } catch (error) {
      console.error("Error updating calendar config:", error);
      res.status(500).json({ message: "Failed to update calendar config" });
    }
  });

  // === CALENDAR AND MODULE ACCESS ROUTES ===

  // Get calendar summary
  app.get("/api/calendar/summary", async (req, res) => {
    try {
      const levelId = typeof req.query.levelId === "string" ? req.query.levelId : null;
      const summary = getCalendarSummary(await resolveCalendarConfig(db, levelId, new Date()));
      res.json(summary);
    } catch (error) {
      console.error("Error getting calendar summary:", error);
      res.status(500).json({ message: "Failed to get calendar summary" });
    }
  });

  // Get all modules schedule for a level-subject (public for development)
  app.get("/api/level-subjects/:id/calendar", async (req: any, res) => {
    try {
      const currentDate = new Date();
      const r = await readerFor(req, res, await resolveLevelSubjectId(req.params.id));
      if (!r) return;
      const { userId, levelSubjectId } = r;

      const completedModules = await storage.getUserCompletedModules(userId, levelSubjectId);
      const objectives = await storage.getLearningObjectives(levelSubjectId);

      // Solo un admin real ve todos los módulos desbloqueados; el estudiante, su calendario.
      const adminBypass = r.reader === "admin";
      const config = await resolveCalendarConfigForLevelSubject(db, levelSubjectId, currentDate);
      const modulesSchedule = getAllModulesSchedule(currentDate, completedModules, config, adminBypass);

      const modulesWithDetails = modulesSchedule.map(schedule => {
        const objective = objectives.find(o => o.weekNumber === schedule.moduleNumber);
        const dates = formatModuleDates(schedule);

        return {
          ...schedule,
          ...dates,
          objective: objective ? {
            id: objective.id,
            code: objective.code,
            title: objective.title,
            description: objective.description,
          } : null,
        };
      });

      res.json({
        levelSubjectId,
        academicYear: anioAcademico(config),
        modules: modulesWithDetails,
        summary: getCalendarSummary(config),
      });
    } catch (error) {
      console.error("Error getting calendar:", error);
      res.status(500).json({ message: "Failed to get calendar" });
    }
  });

  // Check if a specific module is accessible
  app.get("/api/modules/:moduleNumber/access", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const moduleNumber = parseInt(req.params.moduleNumber);
      const levelSubjectId = req.query.levelSubjectId as string;

      if (!levelSubjectId) {
        return res.status(400).json({ message: "levelSubjectId is required" });
      }
      if (!(await readerFor(req, res, levelSubjectId))) return;

      const currentDate = new Date();
      const completedModules = await storage.getUserCompletedModules(userId, levelSubjectId);

      const previousCompleted = moduleNumber === 1 || completedModules.includes(moduleNumber - 1);
      const config = await resolveCalendarConfigForLevelSubject(db, levelSubjectId, currentDate);

      const schedule = getModuleSchedule(moduleNumber, currentDate, previousCompleted, completedModules.includes(moduleNumber), config);
      const dates = formatModuleDates(schedule);

      res.json({
        ...schedule,
        ...dates,
        reason: !schedule.isAvailable
          ? (schedule.daysUntilStart > 0
            ? `Disponible en ${schedule.daysUntilStart} días`
            : "Completa el módulo anterior primero")
          : null,
      });
    } catch (error) {
      console.error("Error checking module access:", error);
      res.status(500).json({ message: "Failed to check module access" });
    }
  });

  // Check evaluation availability
  app.get("/api/modules/:moduleNumber/evaluations", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const moduleNumber = parseInt(req.params.moduleNumber);
      const levelSubjectId = req.query.levelSubjectId as string;
      const currentDate = new Date();

      if (!levelSubjectId) {
        return res.status(400).json({ message: "levelSubjectId is required" });
      }

      const reader = await levelSubjectReader(userId, levelSubjectId);
      if (!reader) return res.status(403).json({ message: "No tienes matrícula activa en esta asignatura" });

      const objectives = await storage.getLearningObjectives(levelSubjectId);
      const objective = objectives.find(o => o.weekNumber === moduleNumber);

      if (!objective) {
        return res.status(404).json({ message: "Module not found" });
      }

      // Saneadas: la fila completa traía questionsJson (con correctAnswer/explanation) y htmlContent.
      // formUrl solo cuando el estudiante ya puede rendirla (liberada y módulo abierto).
      const evaluations = await Promise.all((await storage.getModuleEvaluations(objective.id)).map(async (e) => {
        const pub = toPublicEvaluation(e);
        if (reader === "admin" || !pub.formUrl) return pub;
        const access = await checkEvaluationAccess(db, userId, e.id, currentDate);
        return access.ok ? pub : { ...pub, formUrl: null };
      }));
      const userProgress = await storage.getEvaluationProgressByUser(userId, evaluations.map(e => e.id));

      const config = await resolveCalendarConfigForLevelSubject(db, levelSubjectId, currentDate);
      const schedule = getModuleSchedule(moduleNumber, currentDate, true, false, config);

      const formatted = formatModuleDates(schedule);
      const cierreIds = new Set(obtenerEvaluacionesDeCierre(evaluations).map((c) => c.id));
      const tramos: Array<{
        number: 0 | 1 | 2 | 3 | 4;
        funcion: "diagnostico" | "proceso" | "modulo";
        releaseDate: Date;
        releaseDateFormatted: string;
        isAvailable: boolean;
      }> = [
        {
          number: 0,
          funcion: "diagnostico",
          releaseDate: schedule.startDate,
          releaseDateFormatted: formatted.startFormatted,
          isAvailable: isModuleAvailable(moduleNumber, currentDate, true, config),
        },
        {
          number: 1,
          funcion: "proceso",
          releaseDate: schedule.evaluation1ReleaseDate,
          releaseDateFormatted: formatted.eval1Formatted,
          isAvailable: isEvaluationAvailable(moduleNumber, 1, currentDate, config),
        },
        {
          number: 2,
          funcion: "proceso",
          releaseDate: schedule.evaluation2ReleaseDate,
          releaseDateFormatted: formatted.eval2Formatted,
          isAvailable: isEvaluationAvailable(moduleNumber, 2, currentDate, config),
        },
        {
          number: 3,
          funcion: "proceso",
          releaseDate: schedule.evaluation3ReleaseDate,
          releaseDateFormatted: formatted.eval3Formatted,
          isAvailable: isEvaluationAvailable(moduleNumber, 3, currentDate, config),
        },
        {
          number: 4,
          funcion: "modulo",
          releaseDate: schedule.evaluation4ReleaseDate,
          releaseDateFormatted: formatted.eval4Formatted,
          isAvailable: isEvaluationAvailable(moduleNumber, 4, currentDate, config),
        },
      ];

      const evaluationsWithStatus = tramos.map((t) => {
        const ev = evaluations.find((e) => e.evaluationNumber === t.number);
        const fn = (ev?.evaluationFunction ?? t.funcion) as "diagnostico" | "proceso" | "modulo";
        const esCierre = ev ? cierreIds.has(ev.id) : fn === "modulo";
        return {
          number: t.number,
          evaluationFunction: ev?.evaluationFunction ?? null,
          title: ev?.title ?? etiquetaEvaluacion(fn, t.number),
          releaseDate: t.releaseDate,
          releaseDateFormatted: t.releaseDateFormatted,
          isAvailable: t.isAvailable,
          evaluation: ev,
          completed: userProgress.some((p) => ev && ev.id === p.evaluationId && (!esCierre || p.passed)),
        };
      });

      res.json({
        moduleNumber,
        objectiveId: objective.id,
        evaluations: evaluationsWithStatus,
      });
    } catch (error) {
      console.error("Error getting evaluations:", error);
      res.status(500).json({ message: "Failed to get evaluations" });
    }
  });

  // Mark evaluation as complete
  app.post("/api/evaluations/:id/complete", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const evaluationId = req.params.id;
      // Las evaluaciones con preguntas se corrigen en el servidor (/submit): el resultado
      // nunca lo informa el cliente. Este endpoint queda solo para las de formulario externo.
      // ponytail: en formularios externos el resultado sigue siendo autodeclarado; verificarlo
      // requiere leer las respuestas del formulario.
      const evaluation = await storage.getModuleEvaluationById(evaluationId);
      if (!evaluation) return res.status(404).json({ message: "Evaluation not found" });
      // Solo formularios externos: con preguntas propias (válidas o no) o HTML corregible, nunca.
      if (evaluation.questionsJson || gradableQuestions(evaluation)) {
        return res.status(409).json({ message: "Esta evaluación se responde y corrige en la plataforma" });
      }
      if (!evaluation.formUrl) return res.status(409).json({ message: "Esta evaluación no tiene formulario externo" });
      const access = await checkEvaluationAccess(db, userId, evaluationId, new Date());
      if (!access.ok) return res.status(access.status).json({ message: access.reason });

      // Formulario externo: el cliente no puede declarar puntaje ni aprobación. La entrega queda
      // "pendiente_revision" (passed=false, score=null) hasta que un admin la valide. Sin cambio
      // de esquema, el estado se guarda en answersJson (las entregas de formulario no tienen
      // respuestas propias). Mientras passed=false no habilita el módulo siguiente.
      const progress = await storage.markEvaluationComplete({
        userId,
        evaluationId,
        completedAt: new Date(),
        score: null,
        passed: false,
        answersJson: JSON.stringify({ estado: "pendiente_revision" }),
      });

      res.status(202).json({ id: progress.id, estado: "pendiente_revision" });
    } catch (error) {
      console.error("Error completing evaluation:", error);
      res.status(500).json({ message: "Failed to complete evaluation" });
    }
  });

  // Validación humana de una entrega de formulario externo (solo admin real, vía /api/admin).
  // Registra quién, cuándo, decisión y motivo dentro de answersJson (sin cambio de esquema).
  app.post("/api/admin/evaluation-progress/:id/validar", async (req: any, res) => {
    try {
      const parsed = z.object({
        decision: z.enum(["aprobada_validada", "rechazada_requiere_correccion"]),
        motivo: z.string().trim().max(500).optional(),
      }).strict().safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Datos inválidos" });
      const [row] = await db.select().from(evaluationProgress).where(eq(evaluationProgress.id, req.params.id));
      if (!row) return res.status(404).json({ message: "Entrega no encontrada" });
      // isAdmin ya verificó sesión y rol en el servidor; además nadie valida su propia entrega.
      if (row.userId === currentUserId(req)) {
        return res.status(403).json({ message: "No puedes validar tu propia entrega" });
      }
      let estadoActual: unknown;
      try { estadoActual = JSON.parse(row.answersJson ?? "null")?.estado; } catch { estadoActual = undefined; }
      if (estadoActual !== "pendiente_revision") {
        return res.status(409).json({ message: "La entrega no está pendiente de revisión" });
      }
      const aprobada = parsed.data.decision === "aprobada_validada";
      const registro = {
        estado: parsed.data.decision,
        validadoPor: currentUserId(req),
        validadoEn: new Date().toISOString(),
        motivo: parsed.data.motivo ?? null,
      };
      // Condicionado a seguir pendiente: dos validaciones simultáneas no se pisan.
      const updated = await db.update(evaluationProgress)
        .set({ passed: aprobada, answersJson: JSON.stringify(registro) })
        .where(and(eq(evaluationProgress.id, row.id), eq(evaluationProgress.answersJson, row.answersJson!)))
        .returning({ id: evaluationProgress.id });
      if (updated.length === 0) return res.status(409).json({ message: "La entrega cambió; vuelve a cargarla" });
      res.json({ id: row.id, ...registro, passed: aprobada });
    } catch (error) {
      console.error("Error validating evaluation submission");
      res.status(500).json({ message: "Failed to validate submission" });
    }
  });

  // Save evaluation HTML content (admin only)
  app.put("/api/admin/evaluations/:objectiveId/:evaluationNumber/html", isAdmin, async (req: any, res) => {
    try {
      const { objectiveId, evaluationNumber } = req.params;
      const { htmlContent } = req.body;

      if (!htmlContent || typeof htmlContent !== 'string') {
        return res.status(400).json({ message: "htmlContent is required" });
      }

      const evalNum = parseInt(evaluationNumber);
      if (isNaN(evalNum) || evalNum < 0 || evalNum > 4) {
        return res.status(400).json({ message: "evaluationNumber must be 0, 1, 2, 3, or 4" });
      }

      const evaluation = await storage.upsertEvaluationHtml(objectiveId, evalNum, htmlContent);
      res.json(evaluation);
    } catch (error) {
      console.error("Error saving evaluation HTML:", error);
      res.status(500).json({ message: "Failed to save evaluation HTML" });
    }
  });

  // Previsualizar la conversión HTML → questionsJson (no escribe). Protegido por isAdmin (rol verificado en BD).
  app.get("/api/admin/evaluations/:id/html-preview", isAdmin, async (req: any, res) => {
    try {
      if (!currentUserId(req)) return res.status(401).json({ message: "Unauthorized" });
      const evaluation = await storage.getModuleEvaluationById(req.params.id);
      if (!evaluation) return res.status(404).json({ message: "Evaluation not found" });
      res.json({
        id: evaluation.id,
        title: evaluation.title,
        hasQuestionsJson: !!evaluation.questionsJson,
        ...htmlToQuestions(evaluation.htmlContent),
      });
    } catch (error) {
      console.error("Error previewing evaluation HTML conversion:", error);
      res.status(500).json({ message: "Failed to preview conversion" });
    }
  });

  // Get evaluation HTML content
  app.get("/api/evaluations/:objectiveId/:evaluationNumber/html", async (req: any, res) => {
    try {
      if (!currentUserId(req)) return res.status(401).json({ message: "Unauthorized" });
      const { objectiveId, evaluationNumber } = req.params;
      const evalNum = parseInt(evaluationNumber);

      // ponytail: el HTML lo pega un admin (generado por Gemini) y se renderiza tal cual;
      // si trae las respuestas incrustadas, el estudiante las ve igual en el DOM. Sanearlo
      // exige migrar esas evaluaciones a questionsJson (corregidas en /submit).
      const evaluation = await storage.getEvaluationHtml(objectiveId, evalNum);
      if (!evaluation) return res.json({ htmlContent: null });
      const access = await checkEvaluationAccess(db, currentUserId(req)!, evaluation.id, new Date());
      if (!access.ok) return res.status(access.status).json({ message: access.reason });
      // El HTML original NUNCA se entrega al estudiante: puede traer la clave en formatos que no se
      // pueden detectar (negrita, comentarios, estilos, JS ofuscado o externo). Si se convierte de
      // forma segura a preguntas corregidas en el servidor, el cliente las pide en
      // GET /api/evaluations/:id (sin clave). Si no, la evaluación queda bloqueada.
      if (!evaluation.htmlContent) return res.json({ htmlContent: null });
      if (gradableQuestions(evaluation)) {
        return res.json({ htmlContent: null, structured: true, evaluationId: evaluation.id });
      }
      return res.status(409).json({ message: "Esta evaluación está en revisión y no está disponible todavía" });
    } catch (error) {
      console.error("Error getting evaluation HTML:", error);
      res.status(500).json({ message: "Failed to get evaluation HTML" });
    }
  });

  // Upload Word document for ALL modules (admin only)
  app.post("/api/admin/level-subjects/:levelSubjectId/word-upload", isAdmin, upload.single('wordDoc'), async (req: any, res) => {
    try {
      const { levelSubjectId } = req.params;

      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // Get all learning objectives for this level-subject
      const objectives = await storage.getLearningObjectives(levelSubjectId);
      if (!objectives || objectives.length === 0) {
        return res.status(404).json({ message: "No learning objectives found for this course" });
      }

      // Parse Word document using mammoth
      const result = await mammoth.extractRawText({ buffer: req.file.buffer });
      const text = result.value;

      // Extract info for all modules from the text
      const parsedModules = parseAllModulesFromText(text);

      // Update each learning objective with its corresponding module info
      const updatedModules: any[] = [];
      for (const parsed of parsedModules) {
        const objective = objectives.find(o => o.weekNumber === parsed.moduleNumber);
        if (objective) {
          const updated = await storage.updateLearningObjectiveModuleInfo(objective.id, {
            moduleOAs: parsed.oas || null,
            moduleContents: parsed.contents || null,
            moduleDateRange: parsed.dateRange || null,
          });
          updatedModules.push({
            moduleNumber: parsed.moduleNumber,
            objectiveId: objective.id,
            updated: !!updated
          });
        }
      }

      res.json({
        success: true,
        modulesUpdated: updatedModules.length,
        modules: updatedModules,
        parsedModules: parsedModules.length
      });
    } catch (error) {
      console.error("Error processing Word document:", error);
      res.status(500).json({ message: "Failed to process Word document" });
    }
  });

  // Get module info for a learning objective
  app.get("/api/objectives/:objectiveId/module-info", async (req: any, res) => {
    try {
      const r = await readerForObjective(req, res, req.params.objectiveId);
      if (!r) return;
      const { objective } = r;
      res.json({
        moduleOAs: objective.moduleOAs,
        moduleContents: objective.moduleContents,
        moduleDateRange: objective.moduleDateRange,
      });
    } catch (error) {
      console.error("Error getting module info:", error);
      res.status(500).json({ message: "Failed to get module info" });
    }
  });

  // Update textbook PDF for a level-subject
  app.put("/api/admin/level-subjects/:id/textbook", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const parsed = updateLevelSubjectTextbookSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid request body", errors: parsed.error.flatten() });
      }

      const updated = await storage.updateLevelSubjectTextbook(id, {
        textbookPdfUrl: parsed.data.textbookPdfUrl ?? undefined,
        textbookTitle: parsed.data.textbookTitle ?? undefined
      });
      if (!updated) {
        return res.status(404).json({ message: "Level subject not found" });
      }
      res.json(updated);
    } catch (error) {
      console.error("Error updating textbook:", error);
      res.status(500).json({ message: "Failed to update textbook" });
    }
  });

  // Update page range for a learning objective (module)
  app.put("/api/admin/learning-objectives/:id/pages", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const parsed = updateLearningObjectivePagesSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid request body", errors: parsed.error.flatten() });
      }

      const updateData: { textbookStartPage?: number; textbookEndPage?: number } = {};

      if (typeof parsed.data.textbookStartPage === 'number') {
        updateData.textbookStartPage = parsed.data.textbookStartPage;
      }

      if (typeof parsed.data.textbookEndPage === 'number') {
        updateData.textbookEndPage = parsed.data.textbookEndPage;
      }

      const updated = await storage.updateLearningObjectivePages(id, updateData);
      if (!updated) {
        return res.status(404).json({ message: "Learning objective not found" });
      }
      res.json(updated);
    } catch (error) {
      console.error("Error updating page range:", error);
      res.status(500).json({ message: "Failed to update page range" });
    }
  });

  // Get textbook info for a module (public for development)
  app.get("/api/level-subjects/:id/textbook", async (req: any, res) => {
    try {
      const { moduleNumber } = req.query;
      const r = await readerFor(req, res, await resolveLevelSubjectId(req.params.id));
      if (!r) return;
      const resolvedId = r.levelSubjectId;

      const levelSubject = await storage.getLevelSubjectById(resolvedId);
      if (!levelSubject) {
        return res.status(404).json({ message: "Level subject not found" });
      }

      let modulePages = null;
      let specificModulePdfUrl = levelSubject.textbookPdfUrl;
      
      if (moduleNumber) {
        const objectives = await storage.getLearningObjectives(resolvedId);
        const objective = objectives.find(o => o.weekNumber === Number(moduleNumber));
        if (objective) {
          modulePages = {
            startPage: objective.textbookStartPage,
            endPage: objective.textbookEndPage
          };
        }
      }

      // Check if textbookPdfUrl is actually a Drive folder URL
      const isFolderUrl = levelSubject.textbookPdfUrl?.includes('/folders/');
      
      if (isFolderUrl && moduleNumber && modulePages) {
        try {
          // Extract folder ID
          const folderIdMatch = levelSubject.textbookPdfUrl?.match(/\/folders\/([a-zA-Z0-9_-]+)/);
          if (folderIdMatch) {
            const folderId = folderIdMatch[1];
            
            // List PDFs from folder and find matching one
            const { listPDFsFromFolder, extractPageRangeFromFilename } = await import("./googleDrive");
            const pdfs = await listPDFsFromFolder(folderId);
            
            // Find PDF that matches this module's page range
            for (const pdf of pdfs) {
              const pdfRange = extractPageRangeFromFilename(pdf.name);
              if (pdfRange && 
                  pdfRange.start === modulePages.startPage && 
                  pdfRange.end === modulePages.endPage) {
                specificModulePdfUrl = pdf.webViewLink;
                console.log(`✅ Found PDF for Module ${moduleNumber}: ${pdf.name}`);
                break;
              }
            }
          }
        } catch (error) {
          console.error("Error finding specific module PDF:", error);
          // Fall back to folder URL if matching fails
        }
      }

      res.json({
        textbookPdfUrl: specificModulePdfUrl,
        textbookTitle: levelSubject.textbookTitle,
        modulePages
      });
    } catch (error) {
      console.error("Error getting textbook info:", error);
      res.status(500).json({ message: "Failed to get textbook info" });
    }
  });

  // PDF Proxy - fetches PDF from Google Drive to bypass CORS with page range support
  // Note: Authentication relaxed for iframe embedding
  app.get("/api/pdf-proxy", isAdmin, async (req: any, res) => {
    try {
      const { url, startPage, endPage } = req.query;
      console.log(`[PDF-PROXY] Request: url=${url}, startPage=${startPage}, endPage=${endPage}`);
      
      if (!url || typeof url !== 'string') {
        return res.status(400).json({ message: "URL parameter required" });
      }

      // Extract file ID from Google Drive URL
      let fileId = null;
      if (url.includes("drive.google.com/file/d/")) {
        fileId = url.match(/\/d\/([a-zA-Z0-9_-]+)/)?.[1];
      } else if (url.includes("drive.google.com/open?id=")) {
        fileId = url.match(/id=([a-zA-Z0-9_-]+)/)?.[1];
      }

      if (!fileId) {
        console.log(`[PDF-PROXY] Invalid URL: ${url}`);
        return res.status(400).json({ message: "Invalid Google Drive URL" });
      }

      console.log(`[PDF-PROXY] Extracted file ID: ${fileId}`);

      // Use Google Drive API with authentication
      console.log(`[PDF-PROXY] Fetching PDF using Google Drive API...`);
      
      let arrayBuffer: ArrayBuffer;
      try {
        const { getGoogleDriveClient } = await import('./googleDrive');
        const drive = await getGoogleDriveClient();
        
        console.log(`[PDF-PROXY] Downloading file ${fileId} from Drive...`);
        const driveResponse = await drive.files.get(
          {
            fileId: fileId,
            alt: 'media'
          },
          { responseType: 'arraybuffer' }
        );

        arrayBuffer = driveResponse.data as ArrayBuffer;
        console.log(`[PDF-PROXY] PDF downloaded successfully from Drive API, size: ${arrayBuffer.byteLength} bytes`);
      } catch (driveError: any) {
        console.error(`[PDF-PROXY] Drive API error:`, driveError.message);
        
        // Fallback to public download URL
        console.log(`[PDF-PROXY] Falling back to public download URL...`);
        const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
        
        const response = await fetch(downloadUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          }
        });

        if (!response.ok) {
          console.log(`[PDF-PROXY] Fetch failed with status: ${response.status}`);
          return res.status(response.status).json({ message: "Failed to fetch PDF from Google Drive" });
        }

        arrayBuffer = await response.arrayBuffer();
        console.log(`[PDF-PROXY] PDF fetched via public URL, size: ${arrayBuffer.byteLength} bytes`);
      }
      console.log(`[PDF-PROXY] ArrayBuffer size: ${arrayBuffer.byteLength} bytes`);
      
      // If page range is specified, extract only those pages
      if (startPage && endPage) {
        console.log(`[PDF-PROXY] Extracting pages ${startPage}-${endPage}`);
        const { PDFDocument } = await import('pdf-lib');
        
        const start = parseInt(startPage as string, 10);
        const end = parseInt(endPage as string, 10);
        
        if (isNaN(start) || isNaN(end) || start < 1 || end < start) {
          console.log(`[PDF-PROXY] Invalid page range: start=${start}, end=${end}`);
          return res.status(400).json({ message: "Invalid page range" });
        }

        try {
          console.log(`[PDF-PROXY] Loading PDF with pdf-lib...`);
          const startTime = Date.now();
          
          // Load the full PDF with options
          const pdfDoc = await PDFDocument.load(arrayBuffer, { 
            ignoreEncryption: true,
            updateMetadata: false
          });
          
          const totalPages = pdfDoc.getPageCount();
          console.log(`[PDF-PROXY] PDF loaded in ${Date.now() - startTime}ms, total pages: ${totalPages}`);
          
          // Validate page range
          if (start > totalPages || end > totalPages) {
            console.log(`[PDF-PROXY] Page range ${start}-${end} exceeds PDF pages (${totalPages})`);
            return res.status(400).json({ 
              message: `Page range exceeds PDF length`,
              totalPages: totalPages,
              requestedRange: `${start}-${end}`
            });
          }
          
          // Create a new PDF with only the specified pages
          const newPdfDoc = await PDFDocument.create();
          
          // Copy pages (PDFLib uses 0-based indexing)
          console.log(`[PDF-PROXY] Copying pages ${start}-${end}...`);
          const copyStartTime = Date.now();
          
          const pageIndices = Array.from({ length: end - start + 1 }, (_, i) => start - 1 + i);
          const pages = await newPdfDoc.copyPages(pdfDoc, pageIndices);
          
          // Add copied pages to new document
          pages.forEach(page => newPdfDoc.addPage(page));
          console.log(`[PDF-PROXY] ${pages.length} pages copied in ${Date.now() - copyStartTime}ms`);
          
          // Save the new PDF
          console.log(`[PDF-PROXY] Saving new PDF...`);
          const saveStartTime = Date.now();
          
          const pdfBytes = await newPdfDoc.save({ 
            useObjectStreams: false,
            addDefaultPage: false
          });
          
          const sizeKB = Math.round(pdfBytes.length / 1024);
          console.log(`[PDF-PROXY] New PDF saved in ${Date.now() - saveStartTime}ms, size: ${sizeKB}KB`);
          console.log(`[PDF-PROXY] Total processing time: ${Date.now() - startTime}ms`);
          
          // Set appropriate headers for PDF
          res.setHeader('Content-Type', 'application/pdf');
          res.setHeader('Cache-Control', 'public, max-age=86400'); // 24 hours
          res.setHeader('Content-Disposition', 'inline; filename="modulo.pdf"');
          res.setHeader('X-Content-Type-Options', 'nosniff');
          res.setHeader('Content-Length', pdfBytes.length.toString());
          
          res.send(Buffer.from(pdfBytes));
        } catch (pdfError: any) {
          console.error("[PDF-PROXY] Error processing PDF pages:", pdfError.message);
          return res.status(500).json({ 
            message: "Failed to extract PDF pages", 
            error: pdfError.message 
          });
        }
      } else {
        // No page range, return full PDF
        console.log(`[PDF-PROXY] Returning full PDF`);
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.setHeader('Content-Disposition', 'inline; filename="textbook-full.pdf"');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.send(Buffer.from(arrayBuffer));
      }
    } catch (error) {
      console.error("Error proxying PDF:", error);
      res.status(500).json({ message: "Failed to proxy PDF" });
    }
  });

  // Generate AI evaluations for a single module
  app.post("/api/admin/learning-objectives/:id/generate-evaluations", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const objective = await storage.getLearningObjectiveById(id);
      if (!objective) {
        return res.status(404).json({ message: "Learning objective not found" });
      }

      const results: { evaluationNumber: number; success: boolean; questionCount?: number; error?: string }[] = [];
      const questionCounts = [15, 18, 15, 20];

      for (let evalNum = 1; evalNum <= 4; evalNum++) {
        try {
          const generated = await generateEvaluationQuestions(
            objective.weekNumber,
            evalNum,
            objective.moduleOAs || "",
            objective.moduleContents || "",
            null,
            questionCounts[evalNum - 1]
          );

          await storage.upsertEvaluationQuestions(
            id,
            evalNum,
            JSON.stringify(generated.questions),
            generated.totalQuestions
          );

          results.push({
            evaluationNumber: evalNum,
            success: true,
            questionCount: generated.totalQuestions
          });

          if (evalNum < 4) {
            await new Promise(resolve => setTimeout(resolve, 1500));
          }
        } catch (error: any) {
          console.error(`Error generating evaluation ${evalNum}:`, error);
          results.push({
            evaluationNumber: evalNum,
            success: false,
            error: error.message
          });
        }
      }

      res.json({
        message: "Evaluation generation completed",
        moduleNumber: objective.weekNumber,
        results
      });
    } catch (error) {
      console.error("Error generating evaluations:", error);
      res.status(500).json({ message: "Failed to generate evaluations" });
    }
  });

  // Generate AI evaluations for all modules in a level-subject (batch generation)
  app.post("/api/admin/level-subjects/:id/generate-all-evaluations", isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const startModule = Math.max(1, Math.min(15, Number(req.body.startModule) || 1));
      const endModule = Math.max(1, Math.min(15, Number(req.body.endModule) || 15));

      const objectives = await storage.getLearningObjectives(id);
      if (objectives.length === 0) {
        return res.status(404).json({ message: "No learning objectives found" });
      }

      const filteredObjectives = objectives.filter(
        o => o.weekNumber >= startModule && o.weekNumber <= endModule
      );

      const allResults: { moduleNumber: number; results: any[] }[] = [];
      const questionCounts = [15, 18, 15, 20];

      for (const objective of filteredObjectives) {
        const moduleResults: { evaluationNumber: number; success: boolean; questionCount?: number; error?: string }[] = [];

        for (let evalNum = 1; evalNum <= 4; evalNum++) {
          try {
            const generated = await generateEvaluationQuestions(
              objective.weekNumber,
              evalNum,
              objective.moduleOAs || "",
              objective.moduleContents || "",
              null,
              questionCounts[evalNum - 1]
            );

            await storage.upsertEvaluationQuestions(
              objective.id,
              evalNum,
              JSON.stringify(generated.questions),
              generated.totalQuestions
            );

            moduleResults.push({
              evaluationNumber: evalNum,
              success: true,
              questionCount: generated.totalQuestions
            });

            await new Promise(resolve => setTimeout(resolve, 2000));
          } catch (error: any) {
            console.error(`Error generating M${objective.weekNumber} E${evalNum}:`, error);
            moduleResults.push({
              evaluationNumber: evalNum,
              success: false,
              error: error.message
            });
          }
        }

        allResults.push({
          moduleNumber: objective.weekNumber,
          results: moduleResults
        });
      }

      res.json({
        message: "Evaluation generation completed",
        totalModules: filteredObjectives.length,
        results: allResults
      });
    } catch (error) {
      console.error("Error generating all evaluations:", error);
      res.status(500).json({ message: "Failed to generate evaluations" });
    }
  });

  const responderLimiteDiario = (res: Response, ahora: Date, fin: Date) => {
    res.set("Retry-After", String(Math.max(1, Math.ceil((fin.getTime() - ahora.getTime()) / 1000))));
    return res.status(429).json({
      message: "Ya rendiste esta evaluación hoy. Puedes volver a rendirla mañana, según la hora de Chile continental.",
    });
  };

  // Get evaluation with questions for a student
  app.get("/api/evaluations/:id", async (req: any, res) => {
    res.set("Cache-Control", "no-store");
    try {
      const { id } = req.params;
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const ahora = new Date();
      const access = await checkEvaluationAccess(db, userId, id, ahora);
      if (!access.ok) return res.status(access.status).json({ message: access.reason });
      const evaluation = await storage.getModuleEvaluationById(id);
      if (!evaluation) {
        return res.status(404).json({ message: "Evaluation not found" });
      }

      const gradable = gradableQuestions(evaluation);
      if (!gradable) {
        return res.status(404).json({ message: "No questions available for this evaluation" });
      }

      const ventana = ventanaIntentoDiario(ahora);
      if (await storage.hasEvaluationAttemptInWindow(userId, id, ventana)) {
        return responderLimiteDiario(res, ahora, ventana.fin);
      }
      const questionsWithoutAnswers = toStudentQuestions(JSON.stringify(gradable));

      res.json({
        id: evaluation.id,
        title: evaluation.title,
        totalQuestions: gradable.length,
        passingScore: evaluation.passingScore,
        questions: questionsWithoutAnswers
      });
    } catch (error) {
      console.error("Error getting evaluation:", error);
      res.status(500).json({ message: "Failed to get evaluation" });
    }
  });

  // Submit evaluation answers
  app.post("/api/evaluations/:id/submit", async (req: any, res) => {
    res.set("Cache-Control", "no-store");
    try {
      const { id } = req.params;
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const { answers } = req.body;

      if (!Array.isArray(answers)) {
        return res.status(400).json({ message: "Answers must be an array" });
      }

      const ahora = new Date();
      const access = await checkEvaluationAccess(db, userId, id, ahora);
      if (!access.ok) return res.status(access.status).json({ message: access.reason });

      const evaluation = await storage.getModuleEvaluationById(id);
      const questions = evaluation ? gradableQuestions(evaluation) : null;
      if (!evaluation || !questions) {
        return res.status(404).json({ message: "Evaluation not found" });
      }
      let correctCount = 0;
      for (const question of questions) {
        const userAnswer = answers.find((a: { questionId: number } | null) => a?.questionId === question.id);
        if (userAnswer && userAnswer.answer === question.correctAnswer) correctCount++;
      }

      const score = Math.floor((correctCount * 100) / questions.length); // sin redondeo: 59,5 % no es 60 %
      const passed = score >= (evaluation.passingScore ?? 60);

      const ventana = ventanaIntentoDiario(ahora);
      const intentoGuardado = await storage.saveEvaluationAttempt(
        {
          userId,
          evaluationId: id,
          score,
          totalCorrect: correctCount,
          totalQuestions: questions.length,
          answersJson: JSON.stringify(answers),
          passed,
        },
        ahora,
        ventana,
      );
      if (!intentoGuardado) return responderLimiteDiario(res, ahora, ventana.fin);
      const evento = { userId, referencia: id, levelSubjectId: access.levelSubjectId };
      await recordEvent(db, { ...evento, tipo: "evaluacion_enviada" });
      if (passed) await recordEvent(db, { ...evento, tipo: "evaluacion_aprobada" });

      // Resultado inmediato: solo aprobado / no aprobado. El puntaje, el número de correctas y la
      // pauta quedan en el servidor: con intentos repetidos, el puntaje exacto permite deducir la
      // clave. La revisión diferida (review_at) depende del núcleo P0-E, pendiente.
      res.json({ resultado: passed ? "aprobado" : "no_aprobado" });
    } catch (error) {
      console.error("Error submitting evaluation:", error);
      res.status(500).json({ message: "Failed to submit evaluation" });
    }
  });

  // Get module evaluations with generation status
  app.get("/api/learning-objectives/:id/evaluations", async (req: any, res) => {
    try {
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const { id } = req.params;
      const objective = await storage.getLearningObjectiveById(id);
      if (!objective) return res.status(404).json({ message: "Learning objective not found" });
      if (!(await levelSubjectReader(userId, objective.levelSubjectId))) {
        return res.status(403).json({ message: "No tienes matrícula activa en esta asignatura" });
      }
      const evaluations = await storage.getModuleEvaluations(id);
      // Estado del estudiante: solo si tiene un intento aprobado; nunca puntaje.
      const aprobadas = new Set((await storage.getEvaluationProgressByUser(userId, evaluations.map(e => e.id)))
        .filter(p => p.passed).map(p => p.evaluationId));

      const evaluationsWithStatus = evaluations.map(e => { const g = gradableQuestions(e); return {
        id: e.id,
        evaluationNumber: e.evaluationNumber,
        evaluationFunction: e.evaluationFunction ?? null,
        title: e.title,
        releaseDay: e.releaseDay,
        releaseWeek: e.releaseWeek,
        hasQuestions: g !== null,
        totalQuestions: g?.length ?? null,
        generatedAt: e.generatedAt,
        aprobada: aprobadas.has(e.id),
      }; });

      res.json(evaluationsWithStatus);
    } catch (error) {
      console.error("Error getting evaluations:", error);
      res.status(500).json({ message: "Failed to get evaluations" });
    }
  });

  // ===== TEXTBOOK CONFIGURATION ENDPOINTS =====
  
  // List PDF files from a Google Drive folder
  app.get("/api/drive/folder/:folderId/pdfs", isAdmin, async (req: any, res) => {
    try {
      const { folderId } = req.params;
      const { listPDFsFromFolder, extractPageRangeFromFilename } = await import("./googleDrive");
      
      const pdfs = await listPDFsFromFolder(folderId);
      
      // Add extracted page ranges to each PDF
      const pdfsWithRanges = pdfs.map(pdf => ({
        ...pdf,
        pageRange: extractPageRangeFromFilename(pdf.name)
      }));
      
      res.json(pdfsWithRanges);
    } catch (error) {
      console.error("Error listing PDFs from Drive folder:", error);
      res.status(500).json({ message: "Failed to list PDFs from folder" });
    }
  });

  // Auto-match PDFs from folder to modules
  app.post("/api/textbooks/auto-match", async (req, res) => {
    try {
      const { folderId, modulePagesConfig } = req.body;
      
      if (!folderId || !modulePagesConfig) {
        return res.status(400).json({ message: "Missing folderId or modulePagesConfig" });
      }

      const { listPDFsFromFolder, matchPDFsToModules } = await import("./googleDrive");
      
      const pdfs = await listPDFsFromFolder(folderId);
      const matches = matchPDFsToModules(pdfs, modulePagesConfig);
      
      res.json({ matches, totalPDFs: pdfs.length, matchedModules: Object.keys(matches).length });
    } catch (error) {
      console.error("Error auto-matching PDFs:", error);
      res.status(500).json({ message: "Failed to auto-match PDFs" });
    }
  });
  
  // Get all textbook configs
  app.get("/api/textbooks", requireSession, async (req: any, res) => {
    try {
      const textbooks = await storage.getAllTextbookConfigs();
      res.json(textbooks);
    } catch (error) {
      console.error("Error fetching textbook configs:", error);
      res.status(500).json({ message: "Failed to fetch textbook configs" });
    }
  });

  // Get textbook config for a specific subject
  app.get("/api/textbooks/subject/:subjectId", requireSession, async (req: any, res) => {
    try {
      const textbook = await storage.getTextbookConfigBySubject(req.params.subjectId);
      if (!textbook) {
        return res.status(404).json({ message: "Textbook config not found" });
      }
      res.json(textbook);
    } catch (error) {
      console.error("Error fetching textbook config:", error);
      res.status(500).json({ message: "Failed to fetch textbook config" });
    }
  });

  // Get pages for a specific module
  app.get("/api/textbooks/module/:levelSubjectId/:moduleNumber", async (req, res) => {
    try {
      const { levelSubjectId, moduleNumber } = req.params;
      if (!(await readerFor(req, res, levelSubjectId))) return;
      
      // Get the level-subject to find the subject
      const levelSubject = await storage.getLevelSubjectById(levelSubjectId);
      if (!levelSubject) {
        return res.status(404).json({ message: "Level-subject not found" });
      }

      const textbook = await storage.getTextbookConfigBySubject(levelSubject.subjectId);
      if (!textbook) {
        return res.status(404).json({ message: "No textbook configured for this subject" });
      }

      // Parse the module pages config
      const modulePagesConfig = JSON.parse(textbook.modulePagesConfig);
      const moduleKey = `module_${moduleNumber}`;
      const pages = modulePagesConfig[moduleKey];

      if (!pages) {
        return res.status(404).json({ message: "No pages configured for this module" });
      }

      res.json({
        pdfUrl: textbook.pdfUrl,
        pdfName: textbook.pdfName,
        startPage: pages.start,
        endPage: pages.end,
        totalPages: textbook.totalPages
      });
    } catch (error) {
      console.error("Error fetching module pages:", error);
      res.status(500).json({ message: "Failed to fetch module pages" });
    }
  });

  // Create or update textbook config (Admin only)
  app.post("/api/textbooks", isAdmin, async (req, res) => {
    try {
      const { subjectId, pdfUrl, pdfName, totalPages, modulePagesConfig } = req.body;

      // Validate required fields
      if (!subjectId || !pdfUrl || !pdfName) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      // Check if config already exists for this subject
      const existing = await storage.getTextbookConfigBySubject(subjectId);

      if (existing) {
        // Update existing
        const updated = await storage.updateTextbookConfig(existing.id, {
          pdfUrl,
          pdfName,
          totalPages,
          modulePagesConfig: typeof modulePagesConfig === 'string' 
            ? modulePagesConfig 
            : JSON.stringify(modulePagesConfig)
        });
        res.json(updated);
      } else {
        // Create new
        const created = await storage.createTextbookConfig({
          subjectId,
          pdfUrl,
          pdfName,
          totalPages,
          modulePagesConfig: typeof modulePagesConfig === 'string' 
            ? modulePagesConfig 
            : JSON.stringify(modulePagesConfig),
          modulePDFsMap: '{}'
        });
        res.json(created);
      }
    } catch (error) {
      console.error("Error saving textbook config:", error);
      res.status(500).json({ message: "Failed to save textbook config" });
    }
  });

  // Update module pages config (Admin only)
  app.patch("/api/textbooks/:id/modules", isAdmin, async (req, res) => {
    try {
      const { modulePagesConfig } = req.body;

      if (!modulePagesConfig) {
        return res.status(400).json({ message: "Missing modulePagesConfig" });
      }

      const updated = await storage.updateTextbookConfig(getStringParam(req.params.id), {
        modulePagesConfig: typeof modulePagesConfig === 'string' 
          ? modulePagesConfig 
          : JSON.stringify(modulePagesConfig),
        updatedAt: new Date()
      });

      res.json(updated);
    } catch (error) {
      console.error("Error updating module pages:", error);
      res.status(500).json({ message: "Failed to update module pages" });
    }
  });

  // Delete textbook config (Admin only)
  app.delete("/api/textbooks/:id", isAdmin, async (req, res) => {
    try {
      await storage.deleteTextbookConfig(getStringParam(req.params.id));
      res.json({ message: "Textbook config deleted" });
    } catch (error) {
      console.error("Error deleting textbook config:", error);
      res.status(500).json({ message: "Failed to delete textbook config" });
    }
  });

  // ========== RESERVATIONS API ==========

  // Multer para el documento adjunto del formulario de inscripción (memoria, no disco)
  const ALLOWED_ATTACHMENT_TYPES = [
    "application/pdf", "image/jpeg", "image/png", "image/webp",
    "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  const uploadAttachment = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 4 * 1024 * 1024 }, // 4MB (límite de body en funciones serverless)
    fileFilter: (req, file, cb) => {
      if (ALLOWED_ATTACHMENT_TYPES.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error("Formato de archivo no permitido. Usa PDF, Word o imagen (JPG/PNG/WEBP)."));
      }
    },
  });

  // Create a new reservation (Public endpoint - no auth required)
  app.post("/api/reservations", limiteFormulario, uploadAttachment.single("attachment"), async (req, res) => {
    try {
      const body: Record<string, unknown> = { ...req.body };
      // Los campos de pago solo los escribe el servidor (create-payment y el webhook de Flow).
      // Si el cliente pudiera fijarlos, marcaría una reserva como pagada o tomaría el flowOrder
      // de un pago ajeno y el webhook confirmaría (y matricularía) su reserva.
      for (const campo of ["paymentStatus", "flowOrder", "flowToken", "paymentDate", "paymentAmount", "status"]) delete body[campo];
      if (req.file) {
        body.attachmentName = req.file.originalname;
        body.attachmentMimeType = req.file.mimetype;
        body.attachmentData = req.file.buffer.toString("base64");
      }

      // Validate request body
      const result = insertReservationSchema.safeParse(body);

      if (!result.success) {
        return res.status(400).json({
          message: "Datos de reserva inválidos",
          errors: result.error.errors.map(e => ({
            field: e.path.join('.'),
            message: e.message
          }))
        });
      }

      // Sin nombre y un correo válido no hay a quién responder: no se guarda una reserva vacía.
      const d = result.data;
      const contacto = z.object({ nombre: z.string().trim().min(2), correo: z.string().trim().email() }).safeParse({
        nombre: d.fullName || d.guardianFullName || d.studentFullName, correo: d.email || d.guardianEmail || d.studentEmail,
      });
      if (!contacto.success) return res.status(400).json({ message: "Falta tu nombre o un correo válido" });

      // Create reservation
      const reservation = await storage.createReservation(result.data);

      const correo = result.data.email;
      if (!correo || (await permitido(dbClient, LIMITES.aviso, correo))) await notifyByEmail("Nueva reserva/llamada en Barkley", {
        Nombre: result.data.fullName,
        Correo: result.data.email,
        Teléfono: result.data.phone,
        Programa: result.data.programType,
        Nivel: result.data.levelInterest,
        Comentarios: result.data.comments,
      });

      res.status(201).json(reservation);
    } catch (error) {
      console.error("Error creating reservation:", error);
      res.status(400).json({ message: error instanceof Error ? error.message : "Failed to create reservation" });
    }
  });

  // Download reservation attachment (Admin only)
  app.get("/api/reservations/:id/attachment", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const reservation = await storage.getReservationById(getStringParam(req.params.id));
      if (!reservation || !reservation.attachmentData) {
        return res.status(404).json({ message: "Adjunto no encontrado" });
      }
      const safeName = (reservation.attachmentName || "documento").replace(/[\r\n"]/g, "_");
      res.setHeader("Content-Type", reservation.attachmentMimeType || "application/octet-stream");
      res.setHeader("Content-Disposition", `attachment; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(safeName)}`);
      res.send(Buffer.from(reservation.attachmentData, "base64"));
    } catch (error) {
      console.error("Error downloading attachment:", error);
      res.status(500).json({ message: "Failed to download attachment" });
    }
  });

  // Get all reservations (Admin only)
  app.get("/api/reservations", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const reservations = await storage.getAllReservations();
      res.json(reservations);
    } catch (error) {
      console.error("Error fetching reservations:", error);
      res.status(500).json({ message: "Failed to fetch reservations" });
    }
  });

  // Get reservation by ID (Admin only)
  app.get("/api/reservations/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const reservation = await storage.getReservationById(getStringParam(req.params.id));
      if (!reservation) {
        return res.status(404).json({ message: "Reservation not found" });
      }
      res.json(reservation);
    } catch (error) {
      console.error("Error fetching reservation:", error);
      res.status(500).json({ message: "Failed to fetch reservation" });
    }
  });

  // Update reservation status (Admin only)
  app.patch("/api/reservations/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const { status } = req.body;
      if (!status || !["pending", "contacted", "enrolled", "rejected"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      const updated = await storage.updateReservationStatus(getStringParam(req.params.id), status);
      res.json(updated);
    } catch (error) {
      console.error("Error updating reservation:", error);
      res.status(500).json({ message: "Failed to update reservation" });
    }
  });

  // Delete reservation (Admin only)
  app.delete("/api/reservations/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteReservation(getStringParam(req.params.id));
      res.json({ message: "Reservation deleted" });
    } catch (error) {
      console.error("Error deleting reservation:", error);
      res.status(500).json({ message: "Failed to delete reservation" });
    }
  });

  // ========== PLAN CONFIGURATIONS API ==========
  
  // Get all plan configurations (Public - for displaying on landing page)
  app.get("/api/plans", isAdmin, async (req, res) => {
    try {
      const plans = await storage.getAllPlanConfigurations();
      res.json(plans);
    } catch (error) {
      console.error("Error fetching plans:", error);
      res.status(500).json({ message: "Failed to fetch plans" });
    }
  });

  // Get plan by key (Public)
  app.get("/api/plans/key/:planKey", isAdmin, async (req: any, res) => {
    try {
      const plan = await storage.getPlanConfigurationByKey(req.params.planKey);
      if (!plan) {
        return res.status(404).json({ message: "Plan not found" });
      }
      res.json(plan);
    } catch (error) {
      console.error("Error fetching plan:", error);
      res.status(500).json({ message: "Failed to fetch plan" });
    }
  });

  // Create new plan (Admin only)
  app.post("/api/plans", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const plan = await storage.createPlanConfiguration(req.body);
      res.status(201).json(plan);
    } catch (error) {
      console.error("Error creating plan:", error);
      res.status(400).json({ message: error instanceof Error ? error.message : "Failed to create plan" });
    }
  });

  // Update plan (Admin only)
  app.patch("/api/plans/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const updated = await storage.updatePlanConfiguration(getStringParam(req.params.id), req.body);
      if (!updated) {
        return res.status(404).json({ message: "Plan not found" });
      }
      res.json(updated);
    } catch (error) {
      console.error("Error updating plan:", error);
      res.status(500).json({ message: "Failed to update plan" });
    }
  });

  // Delete plan (Admin only)
  app.delete("/api/plans/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deletePlanConfiguration(getStringParam(req.params.id));
      res.json({ message: "Plan deleted" });
    } catch (error) {
      console.error("Error deleting plan:", error);
      res.status(500).json({ message: "Failed to delete plan" });
    }
  });

  // Initialize default plans (Admin only - one-time setup)
  app.post("/api/plans/initialize", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.initializeDefaultPlans();
      res.json({ message: "Default plans initialized" });
    } catch (error) {
      console.error("Error initializing plans:", error);
      res.status(500).json({ message: "Failed to initialize plans" });
    }
  });

  // ========== SITE CONFIGURATION API ==========
  
  // Get all site configurations (Public)
  app.get("/api/site-config", isAdmin, async (req, res) => {
    try {
      const configs = await storage.getAllSiteConfigurations();
      res.json(configs);
    } catch (error) {
      console.error("Error fetching site config:", error);
      res.status(500).json({ message: "Failed to fetch site configuration" });
    }
  });

  // Get site configuration by key (Public)
  app.get("/api/site-config/:key", isAdmin, async (req: any, res) => {
    try {
      const config = await storage.getSiteConfigurationByKey(req.params.key);
      if (!config) {
        return res.status(404).json({ message: "Configuration not found" });
      }
      res.json(config);
    } catch (error) {
      console.error("Error fetching site config:", error);
      res.status(500).json({ message: "Failed to fetch site configuration" });
    }
  });

  // Upsert site configuration (Admin only)
  app.post("/api/site-config", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const config = await storage.upsertSiteConfiguration(req.body);
      res.json(config);
    } catch (error) {
      console.error("Error upserting site config:", error);
      res.status(400).json({ message: error instanceof Error ? error.message : "Failed to upsert site configuration" });
    }
  });

  // Initialize default site config (Admin only)
  app.post("/api/site-config/initialize", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.initializeDefaultSiteConfig();
      res.json({ message: "Default site configuration initialized" });
    } catch (error) {
      console.error("Error initializing site config:", error);
      res.status(500).json({ message: "Failed to initialize site configuration" });
    }
  });

  // ========== ADULT CYCLE CONFIGURATIONS API ==========
  
  // Get all adult cycles (Public)
  app.get("/api/adult-cycles", isAdmin, async (req, res) => {
    try {
      const cycles = await storage.getAllAdultCycleConfigurations();
      res.json(cycles);
    } catch (error) {
      console.error("Error fetching adult cycles:", error);
      res.status(500).json({ message: "Failed to fetch adult cycles" });
    }
  });

  // Get adult cycle by key (Public)
  app.get("/api/adult-cycles/key/:cycleKey", isAdmin, async (req: any, res) => {
    try {
      const cycle = await storage.getAdultCycleConfigurationByKey(req.params.cycleKey);
      if (!cycle) {
        return res.status(404).json({ message: "Cycle not found" });
      }
      res.json(cycle);
    } catch (error) {
      console.error("Error fetching adult cycle:", error);
      res.status(500).json({ message: "Failed to fetch adult cycle" });
    }
  });

  // Create new adult cycle (Admin only)
  app.post("/api/adult-cycles", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const cycle = await storage.createAdultCycleConfiguration(req.body);
      res.status(201).json(cycle);
    } catch (error) {
      console.error("Error creating adult cycle:", error);
      res.status(400).json({ message: error instanceof Error ? error.message : "Failed to create adult cycle" });
    }
  });

  // Update adult cycle (Admin only)
  app.patch("/api/adult-cycles/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      const updated = await storage.updateAdultCycleConfiguration(getStringParam(req.params.id), req.body);
      if (!updated) {
        return res.status(404).json({ message: "Cycle not found" });
      }
      res.json(updated);
    } catch (error) {
      console.error("Error updating adult cycle:", error);
      res.status(500).json({ message: "Failed to update adult cycle" });
    }
  });

  // Delete adult cycle (Admin only)
  app.delete("/api/adult-cycles/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteAdultCycleConfiguration(getStringParam(req.params.id));
      res.json({ message: "Cycle deleted" });
    } catch (error) {
      console.error("Error deleting adult cycle:", error);
      res.status(500).json({ message: "Failed to delete adult cycle" });
    }
  });

  // Initialize default adult cycles (Admin only)
  app.post("/api/adult-cycles/initialize", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.initializeDefaultAdultCycles();
      res.json({ message: "Default adult cycles initialized" });
    } catch (error) {
      console.error("Error initializing adult cycles:", error);
      res.status(500).json({ message: "Failed to initialize adult cycles" });
    }
  });

  // ============================================
  // Gemini Copilots Routes
  // ============================================

  // M-R08 (C19): Copiloto IA desactivado por defecto durante el piloto (`ENABLE_AI_COPILOT=false`).
  const aiCopilotHabilitado = () =>
    process.env.ENABLE_AI_COPILOT === "true" || process.env.ENABLE_AI_COPILOT === "1";

  // Estado y contexto pedagógico actual del Tutor IA dentro de Vórtice (sin exponer respuestas).
  app.get("/api/vortice/tutor-ia/estado", async (req: any, res) => {
    res.set("Cache-Control", "private, no-store");
    const userId = currentUserId(req);
    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    const habilitado = aiCopilotHabilitado();
    const oaIdParam = typeof req.query.oaId === "string" ? req.query.oaId : null;
    try {
      const { resolverContextoTutorIa } = await import("./tutorIaContexto");
      const resuelto = await resolverContextoTutorIa(db, userId, { oaId: oaIdParam });
      res.json({
        habilitado,
        contexto: resuelto
          ? {
              oaId: resuelto.oaId,
              curso: resuelto.tutorContext.curso ?? null,
              asignatura: resuelto.tutorContext.asignatura ?? null,
              oaCodigo: resuelto.tutorContext.oaCodigo ?? null,
              oaTitulo: resuelto.tutorContext.oaTitulo ?? null,
            }
          : null,
      });
    } catch {
      res.json({ habilitado, contexto: null });
    }
  });

  // POST: Tutor IA (IA Barkley). Política en shared/iaPolicy.ts + límite distribuido en DB (`limite_envios`).
  const copilotRate = new Map<string, number[]>();
  app.post("/api/academic-copilot/chat", async (req: any, res) => {
    try {
      if (!aiCopilotHabilitado()) {
        return res.status(403).json({ message: "El copiloto IA está desactivado en este entorno (C19)." });
      }
      const userId = currentUserId(req);
      if (!userId) return res.status(401).json({ message: "Debes iniciar sesión" });
      const [dbOk, memOk] = [
        await permitido(dbClient, LIMITES.tutorIa, userId),
        takeRateToken(copilotRate, userId, Date.now()),
      ];
      if (!dbOk || !memOk) {
        return res.status(429).json({ message: "Demasiados mensajes seguidos. Espera unos minutos." });
      }

      const { message, conversationHistory, evaluationId, oaId, pasoActual } = req.body ?? {};
      // Evaluaciones abiertas: sus preguntas no pueden salir hacia el proveedor. El servidor las
      // determina (openEvaluationsForStudent); evaluationId del cliente solo agrega, nunca quita.
      const bloqueadas = await openEvaluationsForStudent(db, userId, new Date());
      if (typeof evaluationId === "string" && evaluationId && !bloqueadas.some((e) => e.id === evaluationId)) {
        const evaluation = await storage.getModuleEvaluationById(evaluationId);
        if (evaluation) bloqueadas.push(evaluation);
      }
      // questionsJson tal cual (aunque esté bloqueada por clave inválida) o el HTML convertido.
      const textos = bloqueadas.flatMap((e) => evaluationQuestionTexts(e.questionsJson ?? JSON.stringify(gradableQuestions(e) ?? [])));
      const evaluationQuestions: string[] | null = textos.length ? textos : null;
      // Tramo desde el perfil en servidor (no desde el cliente); sin nivel, tono intermedio.
      const profile = await storage.getUserProfile(userId);
      const { resolverContextoTutorIa } = await import("./tutorIaContexto");
      const resuelto = await resolverContextoTutorIa(db, userId, {
        oaId: typeof oaId === "string" ? oaId : null,
        pasoActual: typeof pasoActual === "string" ? pasoActual : null,
      });

      const plan = planCopilotTurn({
        message, history: conversationHistory, track: trackForLevel(profile?.levelId), evaluationQuestions,
        // El bloqueo por texto cubre todas las abiertas; el modo estricto, solo el cuestionario en pantalla.
        evaluationInProgress: typeof evaluationId === "string" && evaluationId !== "",
        tutorContext: resuelto?.tutorContext ?? null,
      });
      if (plan.kind === "invalid") return res.status(400).json({ message: "Message is required" });
      if (plan.kind === "reply") return res.json({ response: plan.response, notice: plan.reason });

      const { sendChatMessage } = await import('./geminiChat');
      const response = await sendChatMessage(plan.systemPrompt, plan.message, plan.history);
      res.json({ response });
    } catch (error) {
      console.error("Error in chat:", error instanceof Error ? error.message : "desconocido");
      res.status(500).json({ message: "No se pudo procesar el mensaje. Intenta nuevamente." });
    }
  });

  // GET: Get all copilots
  app.get("/api/gemini-copilots", requireSession, async (req: any, res) => {
    try {
      if (!aiCopilotHabilitado()) {
        return res.status(403).json({ message: "El copiloto IA está desactivado en este entorno (C19)." });
      }
      const copilots = await storage.getAllGeminiCopilots();
      res.json(copilots);
    } catch (error) {
      console.error("Error fetching copilots:", error);
      res.status(500).json({ message: "Failed to fetch copilots" });
    }
  });

  // GET: Get copilot by level ID
  app.get("/api/gemini-copilots/by-level/:levelId", requireSession, async (req: any, res) => {
    try {
      if (!aiCopilotHabilitado()) {
        return res.status(403).json({ message: "El copiloto IA está desactivado en este entorno (C19)." });
      }
      const copilot = await storage.getGeminiCopilotByLevel(req.params.levelId);
      if (!copilot) {
        return res.status(404).json({ message: "No copilot found for this level" });
      }
      res.json(copilot);
    } catch (error) {
      console.error("Error fetching copilot:", error);
      res.status(500).json({ message: "Failed to fetch copilot" });
    }
  });

  // GET: Get copilot by ID
  app.get("/api/gemini-copilots/:id", requireSession, async (req: any, res) => {
    try {
      if (!aiCopilotHabilitado()) {
        return res.status(403).json({ message: "El copiloto IA está desactivado en este entorno (C19)." });
      }
      const copilot = await storage.getGeminiCopilotById(req.params.id);
      if (!copilot) {
        return res.status(404).json({ message: "Copilot not found" });
      }
      res.json(copilot);
    } catch (error) {
      console.error("Error fetching copilot:", error);
      res.status(500).json({ message: "Failed to fetch copilot" });
    }
  });

  // POST: Create new copilot (Admin only)
  app.post("/api/gemini-copilots", isAdmin, async (req, res) => {
    try {
      const copilot = await storage.createGeminiCopilot(req.body);
      res.status(201).json({ message: "Copilot created successfully", data: copilot });
    } catch (error: any) {
      console.error("Error creating copilot:", error);
      res.status(500).json({ message: "Failed to create copilot", error: error.message });
    }
  });

  // PUT: Update copilot (Admin only)
  app.put("/api/gemini-copilots/:id", isAdmin, async (req, res) => {
    try {
      const copilot = await storage.updateGeminiCopilot(getStringParam(req.params.id), req.body);
      if (!copilot) {
        return res.status(404).json({ message: "Copilot not found" });
      }
      res.json({ message: "Copilot updated successfully", data: copilot });
    } catch (error: any) {
      console.error("Error updating copilot:", error);
      res.status(500).json({ message: "Failed to update copilot", error: error.message });
    }
  });

  // DELETE: Delete copilot (Admin only)
  app.delete("/api/gemini-copilots/:id", isAdmin, async (req, res) => {
    try {
      await storage.deleteGeminiCopilot(getStringParam(req.params.id));
      res.json({ message: "Copilot deleted successfully" });
    } catch (error) {
      console.error("Error deleting copilot:", error);
      res.status(500).json({ message: "Failed to delete copilot" });
    }
  });

  // PATCH: Toggle active status (Admin only)
  app.patch("/api/gemini-copilots/:id/toggle", isAdmin, async (req, res) => {
    try {
      const copilot = await storage.toggleGeminiCopilotStatus(getStringParam(req.params.id));
      if (!copilot) {
        return res.status(404).json({ message: "Copilot not found" });
      }
      res.json({ message: "Copilot status toggled", data: copilot });
    } catch (error) {
      console.error("Error toggling copilot:", error);
      res.status(500).json({ message: "Failed to toggle copilot status" });
    }
  });

  // ============================================
  // Level-Based Plan Configurations Routes
  // ============================================

  // GET: Get all level-based plans
  app.get("/api/level-plans", isAdmin, async (req, res) => {
    try {
      const plans = await storage.getAllLevelPlanConfigurations();
      res.json(plans);
    } catch (error) {
      console.error("Error fetching level plans:", error);
      res.status(500).json({ message: "Failed to fetch level plans" });
    }
  });

  // GET: Get level plan by ID
  app.get("/api/level-plans/:id", isAdmin, async (req: any, res) => {
    try {
      const plan = await storage.getLevelPlanConfigurationById(req.params.id);
      if (!plan) {
        return res.status(404).json({ message: "Level plan not found" });
      }
      res.json(plan);
    } catch (error) {
      console.error("Error fetching level plan:", error);
      res.status(500).json({ message: "Failed to fetch level plan" });
    }
  });

  // GET: Get level plan by key
  app.get("/api/level-plans/key/:levelGroupKey", isAdmin, async (req: any, res) => {
    try {
      const plan = await storage.getLevelPlanConfigurationByKey(req.params.levelGroupKey);
      if (!plan) {
        return res.status(404).json({ message: "Level plan not found" });
      }
      res.json(plan);
    } catch (error) {
      console.error("Error fetching level plan:", error);
      res.status(500).json({ message: "Failed to fetch level plan" });
    }
  });

  // POST: Create new level plan (Admin only)
  app.post("/api/level-plans", isAdmin, async (req, res) => {
    try {
      const plan = await storage.createLevelPlanConfiguration(req.body);
      res.status(201).json({ message: "Level plan created successfully", data: plan });
    } catch (error: any) {
      console.error("Error creating level plan:", error);
      res.status(500).json({ message: "Failed to create level plan", error: error.message });
    }
  });

  // PATCH: Update level plan (Admin only)
  app.patch("/api/level-plans/:id", isAdmin, async (req, res) => {
    try {
      const plan = await storage.updateLevelPlanConfiguration(getStringParam(req.params.id), req.body);
      if (!plan) {
        return res.status(404).json({ message: "Level plan not found" });
      }
      res.json({ message: "Level plan updated successfully", data: plan });
    } catch (error: any) {
      console.error("Error updating level plan:", error);
      res.status(500).json({ message: "Failed to update level plan", error: error.message });
    }
  });

  // DELETE: Delete level plan (Admin only)
  app.delete("/api/level-plans/:id", isAdmin, async (req, res) => {
    try {
      await storage.deleteLevelPlanConfiguration(getStringParam(req.params.id));
      res.json({ message: "Level plan deleted successfully" });
    } catch (error) {
      console.error("Error deleting level plan:", error);
      res.status(500).json({ message: "Failed to delete level plan" });
    }
  });

  // POST: Initialize default level plans (Admin only)
  app.post("/api/level-plans/initialize", isAdmin, async (req, res) => {
    try {
      await storage.initializeDefaultLevelPlans();
      res.json({ message: "Default level plans initialized successfully" });
    } catch (error) {
      console.error("Error initializing level plans:", error);
      res.status(500).json({ message: "Failed to initialize level plans" });
    }
  });

  // Register evaluation links routes
  registerEvaluationLinksRoutes(app);

  // Register FAQ routes
  registerFaqRoutes(app);

  // Register PAES routes
  registerPaesRoutes(app);

  // Register Sales Chat routes
  registerSalesChatRoutes(app);

  // Register Flow.cl payment routes
  registerFlowRoutes(app, { isAdmin });

  return httpServer;
}
