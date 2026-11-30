import { Express, Request, Response } from "express";
import { db } from "./db";
import { evaluationLinks, insertEvaluationLinkSchema, userProfiles } from "@shared/schema";
import { eq, and } from "drizzle-orm";
import { z } from "zod";
import { checkModuleAccess, hasActiveEnrollment } from "./vortice";
import { resolveCalendarConfigForLevelSubject } from "./calendarConfig";
import {
  CHILE_TZ, getEvaluation1ReleaseDate, getEvaluation2ReleaseDate, getEvaluation3ReleaseDate,
  getEvaluation4ReleaseDate, isEvaluationAvailable, ymdIn, type CalendarConfig,
} from "./calendarUtils";

type EvaluationLink = typeof evaluationLinks.$inferSelect;

// Liberación de las 4 evaluaciones según el calendario de la asignatura (medianoche de Chile).
const LIBERACION = [getEvaluation1ReleaseDate, getEvaluation2ReleaseDate, getEvaluation3ReleaseDate, getEvaluation4ReleaseDate];
const fechasDeModulo = (moduleNumber: number, config: CalendarConfig) => LIBERACION.map((fecha) => fecha(moduleNumber, config));

// Los enlaces de evaluación (Gemini) son privados: se exige sesión; el admin real ve todos;
// el estudiante solo los de su asignatura matriculada, de módulos abiertos y ya liberados.
async function visibleLinks(
  req: Request, res: Response, courseId: string, links: EvaluationLink[], moduleNumber?: number,
): Promise<EvaluationLink[] | null> {
  const user = (req as any).user;
  const userId: string | undefined = user?.id || user?.claims?.sub;
  if (!userId) { res.status(401).json({ error: "No autorizado" }); return null; }
  const [profile] = await db.select({ role: userProfiles.role }).from(userProfiles).where(eq(userProfiles.userId, userId));
  if (profile?.role === "admin") return links;
  if (!(await hasActiveEnrollment(db, userId, courseId))) {
    res.status(403).json({ error: "No tienes matrícula activa en esta asignatura" });
    return null;
  }
  const now = new Date();
  const config = await resolveCalendarConfigForLevelSubject(db, courseId, now);
  const openModules = new Map<number, boolean>();
  const isOpen = async (m: number) => {
    if (!openModules.has(m)) openModules.set(m, (await checkModuleAccess(db, userId, courseId, m, now, config)).ok);
    return openModules.get(m)!;
  };
  if (moduleNumber !== undefined && !(await isOpen(moduleNumber))) {
    res.status(403).json({ error: "El módulo aún no está disponible" });
    return null;
  }
  const visible: EvaluationLink[] = [];
  for (const l of links) {
    if (!(await isOpen(l.moduleNumber))) continue;
    const n = l.evaluationNumber;
    const released = l.releaseDate
      ? l.releaseDate.getTime() <= now.getTime()
      : n >= 1 && n <= 4 && isEvaluationAvailable(l.moduleNumber, n as 1 | 2 | 3 | 4, now, config);
    if (released) visible.push(l);
  }
  return visible;
}

export function registerEvaluationLinksRoutes(app: Express) {
  // GET (solo admin, ver routes.ts): días civiles de Chile en que se liberan las 4 evaluaciones.
  // Va antes de /:courseId para que esa ruta no la capture. Sin courseId usa el calendario general.
  app.get("/api/evaluation-links/fechas", async (req: Request, res: Response) => {
    res.set("Cache-Control", "no-store");
    try {
      const courseId = typeof req.query.courseId === "string" ? req.query.courseId : "";
      const moduleNumber = Number(req.query.module);
      const config = await resolveCalendarConfigForLevelSubject(db, courseId, new Date());
      if (!Number.isInteger(moduleNumber) || moduleNumber < 1 || moduleNumber > config.totalModules) {
        return res.status(400).json({ error: `El módulo debe estar entre 1 y ${config.totalModules}` });
      }
      return res.json({
        inicio: ymdIn(CHILE_TZ, config.programStartDate),
        totalModules: config.totalModules,
        fechas: fechasDeModulo(moduleNumber, config).map((d) => ymdIn(CHILE_TZ, d)),
      });
    } catch (error) {
      console.error("Error calculating release dates:", error);
      return res.status(500).json({ error: "Error al calcular las fechas" });
    }
  });
  
  // GET: Obtener links de evaluaciones por curso y módulo
  app.get("/api/evaluation-links/:courseId/:moduleNumber", async (req: Request, res: Response) => {
    try {
      const courseId = Array.isArray(req.params.courseId) ? req.params.courseId[0] : req.params.courseId;
      const moduleNumberParam = Array.isArray(req.params.moduleNumber) ? req.params.moduleNumber[0] : req.params.moduleNumber;
      const moduleNumber = parseInt(moduleNumberParam);

      if (!courseId || isNaN(moduleNumber)) {
        return res.status(400).json({ error: "IDs inválidos" });
      }

      const links = await db
        .select()
        .from(evaluationLinks)
        .where(
          and(
            eq(evaluationLinks.courseId, courseId.toString()),
            eq(evaluationLinks.moduleNumber, moduleNumber)
          )
        )
        .orderBy(evaluationLinks.evaluationNumber);

      const visible = await visibleLinks(req, res, courseId.toString(), links, moduleNumber);
      if (!visible) return;
      return res.json(visible);
    } catch (error: any) {
      console.error("Error fetching evaluation links:", error);
      return res.status(500).json({ error: "Error al obtener links" });
    }
  });

  // POST: Guardar múltiples links de evaluación
  app.post("/api/evaluation-links", async (req: Request, res: Response) => {
    try {
      const parsed = z.array(insertEvaluationLinkSchema).nonempty().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Envía al menos un enlace válido", details: parsed.error.flatten() });
      }

      const links = parsed.data;
      const [{ courseId, moduleNumber }] = links;
      const numeros = new Set(links.map(link => link.evaluationNumber));
      if (links.some(link => link.courseId !== courseId || link.moduleNumber !== moduleNumber) || numeros.size !== links.length) {
        return res.status(400).json({ error: "Los enlaces deben ser de un mismo curso y módulo, sin evaluaciones repetidas" });
      }

      const config = await resolveCalendarConfigForLevelSubject(db, courseId, new Date());
      if (moduleNumber > config.totalModules) {
        return res.status(400).json({ error: `El módulo debe estar entre 1 y ${config.totalModules}` });
      }
      const fechas = fechasDeModulo(moduleNumber, config);
      const paraGuardar = links.map(link => ({ ...link, releaseDate: fechas[link.evaluationNumber - 1] }));

      // Un solo batch transaccional conserva los enlaces anteriores si falla la inserción.
      const [, inserted] = await db.batch([
        db.delete(evaluationLinks).where(and(eq(evaluationLinks.courseId, courseId), eq(evaluationLinks.moduleNumber, moduleNumber))),
        db.insert(evaluationLinks).values(paraGuardar).returning(),
      ]);

      return res.status(201).json({
        message: "Links guardados exitosamente",
        data: inserted,
      });
    } catch (error) {
      console.error("Error saving evaluation links:", error);
      return res.status(500).json({ error: "Error al guardar links" });
    }
  });

  // GET: Obtener todos los links de un curso (todos los módulos)
  app.get("/api/evaluation-links/:courseId", async (req: Request, res: Response) => {
    try {
      const courseId = req.params.courseId;

      if (!courseId) {
        return res.status(400).json({ error: "ID de curso inválido" });
      }

      const links = await db
        .select()
        .from(evaluationLinks)
        .where(eq(evaluationLinks.courseId, courseId as string));

      const visible = await visibleLinks(req, res, courseId as string, links);
      if (!visible) return;
      return res.json(visible);
    } catch (error: any) {
      console.error("Error fetching course evaluation links:", error);
      return res.status(500).json({ error: "Error al obtener links del curso" });
    }
  });

  // DELETE: Eliminar un link específico
  app.delete("/api/evaluation-links/:id", async (req: Request, res: Response) => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

      await db
        .delete(evaluationLinks)
        .where(eq(evaluationLinks.id, id as string));

      return res.json({ message: "Link eliminado exitosamente" });
    } catch (error: any) {
      console.error("Error deleting evaluation link:", error);
      return res.status(500).json({ error: "Error al eliminar link" });
    }
  });

  // PUT: Actualizar un link específico
  app.put("/api/evaluation-links/:id", async (req: Request, res: Response) => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const updateData = req.body;

      const validated = insertEvaluationLinkSchema.safeParse(updateData);
      if (!validated.success) {
        return res.status(400).json({ 
          error: "Datos inválidos",
          details: validated.error.message 
        });
      }

      const { courseId, moduleNumber, evaluationNumber } = validated.data;
      const ahora = new Date();
      const config = await resolveCalendarConfigForLevelSubject(db, courseId, ahora);
      if (moduleNumber > config.totalModules) {
        return res.status(400).json({ error: `El módulo debe estar entre 1 y ${config.totalModules}` });
      }
      const releaseDate = fechasDeModulo(moduleNumber, config)[evaluationNumber - 1];

      const updated = await db
        .update(evaluationLinks)
        .set({
          ...validated.data,
          releaseDate,
          updatedAt: ahora,
        })
        .where(eq(evaluationLinks.id, id as string))
        .returning();

      if (updated.length === 0) {
        return res.status(404).json({ error: "Link no encontrado" });
      }

      return res.json({
        message: "Link actualizado exitosamente",
        data: updated[0],
      });
    } catch (error: any) {
      console.error("Error updating evaluation link:", error);
      return res.status(500).json({ error: "Error al actualizar link" });
    }
  });
}
