import { randomUUID } from "node:crypto";
import { users, type User, type UpsertUser } from "@shared/models/auth";
import { client, db } from "../../db";
import { eq } from "drizzle-orm";

export class GoogleAccountConflictError extends Error {
  constructor(message = "El correo ya está asociado a otra identidad de Google") {
    super(message);
    this.name = "GoogleAccountConflictError";
  }
}

export interface GoogleProfileInput {
  sub: string;
  email: string;
  name?: string;
  givenName?: string;
  familyName?: string;
  picture?: string;
}

// Interface for auth storage operations
// (IMPORTANT) These user operations are mandatory for Replit Auth.
export interface IAuthStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  upsertGoogleUser(profile: GoogleProfileInput): Promise<User>;
  ensureAdminRole(userId: string): Promise<void>;
  revocarAdminsFueraDeLista(permitidos: string[]): Promise<number>;
}

class AuthStorage implements IAuthStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  /**
   * Asocia o crea un usuario autenticado con Google (email ya verificado).
   * Si existe previamente por `id = sub` o por `email`, preserva su `id` actual para no romper
   * matrículas, perfiles, vínculos familiares ni evaluaciones asociadas.
   */
  async upsertGoogleUser(profile: GoogleProfileInput): Promise<User> {
    const emailNorm = profile.email.trim().toLowerCase();
    const fullName =
      profile.name?.trim() ||
      [profile.givenName?.trim(), profile.familyName?.trim()].filter(Boolean).join(" ") ||
      undefined;

    return await db.transaction(async (tx) => {
      const [porId] = await tx.select().from(users).where(eq(users.id, profile.sub));
      if (porId) {
        const [otroConEmail] = await tx.select().from(users).where(eq(users.email, emailNorm));
        if (otroConEmail && otroConEmail.id !== porId.id) {
          throw new GoogleAccountConflictError("El nuevo correo ya pertenece a otra cuenta");
        }
        const [actualizado] = await tx
          .update(users)
          .set({
            email: emailNorm,
            name: fullName ?? porId.name,
            firstName: profile.givenName ?? porId.firstName,
            lastName: profile.familyName ?? porId.lastName,
            profileImageUrl: profile.picture ?? porId.profileImageUrl,
            provider: "google",
            updatedAt: new Date(),
          })
          .where(eq(users.id, porId.id))
          .returning();
        return actualizado;
      }

      const [porEmail] = await tx.select().from(users).where(eq(users.email, emailNorm));
      if (porEmail) {
        // Una cuenta previa conserva su id; la identidad Google vinculada queda en provider
        // ("google:<sub>"). Conflicto solo si el correo ya está ligado a otra identidad Google.
        const subVinculado =
          porEmail.provider === "google" ? porEmail.id
          : porEmail.provider?.startsWith("google:") ? porEmail.provider.slice("google:".length)
          : null;
        if (subVinculado !== null && subVinculado !== profile.sub) {
          throw new GoogleAccountConflictError();
        }
        const [actualizado] = await tx
          .update(users)
          .set({
            email: emailNorm,
            name: fullName ?? porEmail.name,
            firstName: profile.givenName ?? porEmail.firstName,
            lastName: profile.familyName ?? porEmail.lastName,
            profileImageUrl: profile.picture ?? porEmail.profileImageUrl,
            provider: `google:${profile.sub}`,
            updatedAt: new Date(),
          })
          .where(eq(users.id, porEmail.id))
          .returning();
        return actualizado;
      }

      const [creado] = await tx
        .insert(users)
        .values({
          id: profile.sub,
          email: emailNorm,
          name: fullName,
          firstName: profile.givenName,
          lastName: profile.familyName,
          profileImageUrl: profile.picture,
          provider: "google",
        })
        .returning();
      return creado;
    });
  }

  /**
   * Quita el rol admin a las cuentas Google cuyo correo ya no está en ADMIN_EMAILS. Con la lista
   * vacía no hace nada, para que una variable ausente por error no deje el sitio sin administración.
   * Las demás comprobaciones leen el rol de la base, así que el efecto es inmediato en sesiones abiertas.
   */
  async revocarAdminsFueraDeLista(permitidos: string[]): Promise<number> {
    if (permitidos.length === 0) return 0;
    const res = await client.execute({
      sql: `UPDATE user_profiles SET role = 'student'
            WHERE role = 'admin' AND user_id IN (
              SELECT id FROM users
              WHERE (provider = 'google' OR provider LIKE 'google:%')
                AND lower(coalesce(email, '')) NOT IN (${permitidos.map(() => "?").join(", ")}))`,
      args: permitidos,
    });
    return res.rowsAffected;
  }

  /**
   * Persiste role="admin" en user_profiles para una cuenta cuya identidad Google verificada
   * coincide con ADMIN_EMAILS en el backend. Usa solo columnas base (id, user_id, role) para
   * ser compatible con esquemas de user_profiles sin columnas posteriores.
   */
  async ensureAdminRole(userId: string): Promise<void> {
    const res = await client.execute({
      sql: "SELECT id, role FROM user_profiles WHERE user_id = ? LIMIT 1",
      args: [userId],
    });
    const existente = res.rows[0];

    if (existente) {
      if (String(existente.role) !== "admin") {
        await client.execute({
          sql: "UPDATE user_profiles SET role = 'admin' WHERE id = ?",
          args: [String(existente.id)],
        });
      }
      return;
    }

    await client.execute({
      sql: "INSERT INTO user_profiles (id, user_id, role, created_at) VALUES (?, ?, 'admin', unixepoch())",
      args: [randomUUID(), userId],
    });
  }
}

export const authStorage = new AuthStorage();
