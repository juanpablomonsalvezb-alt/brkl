// Nota mensual del tutor a la familia: una por estudiante y mes. Se puede corregir solo durante el mes en curso.
// La tabla se crea al primer uso (mismo patrón que module_exam_unlocks): es aditiva y no toca datos existentes.
import { randomUUID } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import { z } from "zod";
import * as schema from "@shared/schema";
import { enrollments, guardianLinks, levelSubjects, levels, userProfiles, users } from "@shared/schema";
import { diasEstudioMotorVorticeEnMes, resumenAcompanamientoFamilia } from "./actividadUnificada";
import { upsertGuardianLink } from "./familia";

type Db = LibSQLDatabase<typeof schema>;
type Correo = { para: string; asunto: string; texto: string; html: string };

export const notaSchema = z.object({ texto: z.string().trim().min(20).max(2000) }).strict();
export const vincularSchema = z.object({ studentId: z.string().trim().min(1).max(200), correo: z.string().trim().toLowerCase().email().max(200) }).strict();

export type NotaFamilia = { mes: string; texto: string; actualizada: string };
export type EstudianteNota = {
  studentId: string; estudiante: string; cursos: string[]; apoderados: number;
  diasEstudio: number; leccionesLogradas: number; nota: string | null;
};

const fail = (status: 400 | 403 | 404, reason: string) => ({ ok: false as const, status, reason });
export const mesChile = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago", year: "numeric", month: "2-digit", day: "2-digit" }).format(d).slice(0, 7);

async function tabla(db: Db) {
  await db.run(sql`CREATE TABLE IF NOT EXISTS notas_familia (
    id TEXT PRIMARY KEY, student_id TEXT NOT NULL, mes TEXT NOT NULL, tutor_id TEXT NOT NULL,
    texto TEXT NOT NULL, actualizada_en INTEGER NOT NULL, UNIQUE (student_id, mes))`);
}

async function rolDe(db: Db, userId: string) {
  const [p] = await db.select({ role: userProfiles.role }).from(userProfiles).where(eq(userProfiles.userId, userId));
  return p?.role ?? null;
}
const esTutor = async (db: Db, userId: string) => ["tutor", "admin"].includes((await rolDe(db, userId)) ?? "");

// Sin control de acceso: quien llama ya verificó el vínculo apoderado-estudiante.
export async function notasDe(db: Db, studentId: string): Promise<NotaFamilia[]> {
  await tabla(db);
  const filas = await db.all<{ mes: string; texto: string; actualizada_en: number }>(
    sql`SELECT mes, texto, actualizada_en FROM notas_familia WHERE student_id = ${studentId} ORDER BY mes DESC LIMIT 12`);
  return filas.map((f) => ({ mes: f.mes, texto: f.texto, actualizada: new Date(f.actualizada_en * 1000).toISOString() }));
}

export async function estudiantesParaNota(db: Db, tutorId: string, ahora: Date) {
  if (!(await esTutor(db, tutorId))) return fail(403, "Requiere rol tutor");
  await tabla(db);
  const mes = mesChile(ahora);
  const filas = await db.selectDistinct({ studentId: users.id, nombre: users.name, primerNombre: users.firstName, curso: levels.name })
    .from(enrollments)
    .innerJoin(userProfiles, eq(enrollments.userId, userProfiles.userId))
    .innerJoin(users, eq(enrollments.userId, users.id))
    .innerJoin(levelSubjects, eq(enrollments.levelSubjectId, levelSubjects.id))
    .innerJoin(levels, eq(levelSubjects.levelId, levels.id))
    .where(and(eq(enrollments.isActive, true), eq(userProfiles.role, "student")));
  const porId = new Map<string, { estudiante: string; cursos: string[] }>();
  for (const f of filas) {
    const e = porId.get(f.studentId) ?? { estudiante: f.nombre || f.primerNombre || "Estudiante sin nombre", cursos: [] };
    e.cursos.push(f.curso);
    porId.set(f.studentId, e);
  }
  // ponytail: consultas por estudiante; precalcular si el colegio crece a miles.
  const value: EstudianteNota[] = await Promise.all([...porId].map(async ([studentId, datos]) => {
    const [dias, avance, vinculos, notas] = await Promise.all([
      diasEstudioMotorVorticeEnMes(db, studentId, mes),
      resumenAcompanamientoFamilia(db, studentId),
      db.select({ id: guardianLinks.id }).from(guardianLinks).where(and(eq(guardianLinks.studentUserId, studentId), eq(guardianLinks.status, "activo"))),
      notasDe(db, studentId),
    ]);
    return {
      studentId, ...datos, apoderados: vinculos.length, diasEstudio: dias.size, leccionesLogradas: avance.leccionesLogradas,
      nota: notas.find((n) => n.mes === mes)?.texto ?? null,
    };
  }));
  // Los que aún no tienen nota este mes, primero.
  value.sort((a, b) => Number(!!a.nota) - Number(!!b.nota) || a.estudiante.localeCompare(b.estudiante, "es"));
  return { ok: true as const, value };
}

export async function guardarNota(db: Db, tutorId: string, studentId: string, body: unknown, ahora: Date, enviar?: (c: Correo) => Promise<void>) {
  if (!(await esTutor(db, tutorId))) return fail(403, "Requiere rol tutor");
  const parsed = notaSchema.safeParse(body);
  if (!parsed.success) return fail(400, "La nota debe tener entre 20 y 2000 caracteres");
  if ((await rolDe(db, studentId)) !== "student") return fail(404, "Estudiante no encontrado");
  await tabla(db);
  const mes = mesChile(ahora);
  const seg = Math.floor(ahora.getTime() / 1000);
  const id = randomUUID();
  const [fila] = await db.all<{ id: string }>(sql`
    INSERT INTO notas_familia (id, student_id, mes, tutor_id, texto, actualizada_en)
    VALUES (${id}, ${studentId}, ${mes}, ${tutorId}, ${parsed.data.texto}, ${seg})
    ON CONFLICT (student_id, mes) DO UPDATE SET texto = excluded.texto, tutor_id = excluded.tutor_id, actualizada_en = excluded.actualizada_en
    RETURNING id`);
  let avisados = 0;
  // Solo la primera nota del mes avisa; corregirla no vuelve a escribir a la familia.
  if (fila.id === id && enviar) {
    const apoderados = await db.select({ correo: users.email }).from(guardianLinks)
      .innerJoin(users, eq(guardianLinks.guardianUserId, users.id))
      .where(and(eq(guardianLinks.studentUserId, studentId), eq(guardianLinks.status, "activo")));
    const enlace = "https://www.barkleyinstituto.cl/api/portal/familia";
    for (const { correo } of apoderados) {
      if (!correo) continue;
      // Sin nombre ni texto del menor: la nota se lee dentro del portal.
      try {
        await enviar({
          para: correo, asunto: "La nota mensual del tutor ya está disponible",
          texto: `El tutor escribió la nota de este mes. Léela en el Portal Familia: ${enlace}`,
          html: `<p>El tutor escribió la nota de este mes.</p><p><a href="${enlace}">Leer en el Portal Familia</a></p>`,
        });
        avisados++;
      } catch (e) {
        console.error("Aviso de nota mensual no enviado:", (e as Error).message);
      }
    }
  }
  return { ok: true as const, value: { avisados } };
}

// Solo administración: vincular da acceso a los datos de un menor.
export async function vincularPorCorreo(db: Db, adminId: string, body: unknown) {
  if ((await rolDe(db, adminId)) !== "admin") return fail(403, "Requiere rol admin");
  const parsed = vincularSchema.safeParse(body);
  if (!parsed.success) return fail(400, "Correo no válido");
  const [apoderado] = await db.select({ id: users.id }).from(users).where(eq(users.email, parsed.data.correo));
  if (!apoderado) return fail(404, "Ese correo aún no ha iniciado sesión en el Portal Familia. Pídele que entre una vez y vuelve a intentar.");
  if (apoderado.id === parsed.data.studentId) return fail(400, "El apoderado no puede ser el mismo estudiante");
  const r = await upsertGuardianLink(db, { guardianUserId: apoderado.id, studentUserId: parsed.data.studentId, status: "activo" }, adminId);
  return r.ok ? { ok: true as const, value: { vinculado: true } } : fail(r.status, r.reason);
}
