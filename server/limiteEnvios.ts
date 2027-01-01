// Límite de envíos de los formularios públicos (tabla limite_envios, migración 0008).
// Falla abierto: sin secreto, sin tabla o sin base, se deja pasar y se avisa en el log. Nunca tumba el sitio.
import { createHmac } from "node:crypto";
import { isIPv6 } from "node:net";
import type { Client } from "@libsql/client";
import type { RequestHandler } from "express";

export interface Limite { ambito: string; max: number; ventanaSeg: number }

export const LIMITES = {
  formulario: { ambito: "formulario", max: 20, ventanaSeg: 3600 }, // por IP
  codigo: { ambito: "codigo", max: 30, ventanaSeg: 3600 }, // por IP: revisar un código de matrícula
  chat: { ambito: "chat", max: 40, ventanaSeg: 600 }, // por IP
  tutorIa: { ambito: "tutor_ia", max: 20, ventanaSeg: 600 }, // por usuario autenticado (serverless-safe)
  confirmacion: { ambito: "confirmacion", max: 1, ventanaSeg: 86_400 }, // por correo del interesado
  aviso: { ambito: "aviso", max: 3, ventanaSeg: 86_400 }, // por correo del interesado
  plan: { ambito: "plan", max: 3, ventanaSeg: 86_400 }, // por correo: plan 2027 y guía
  consulta: { ambito: "consulta", max: 5, ventanaSeg: 86_400 }, // por correo; no gasta el cupo de avisos
} satisfies Record<string, Limite>;

export const MENSAJE_LIMITE = "Recibimos demasiados envíos desde tu conexión. Espera un momento e intenta de nuevo.";

const avisados = new Set<string>();
function avisar(motivo: string, detalle: string) {
  if (avisados.has(motivo)) return;
  avisados.add(motivo);
  console.warn(`[limite] sin límite de envíos: ${detalle}`);
}

// Cuenta este envío y dice si cabe dentro del tope. La ventana parte con el primer envío.
export async function permitido(
  c: Pick<Client, "batch">, limite: Limite, sujeto: string,
  env: NodeJS.ProcessEnv = process.env, ahora = new Date(),
): Promise<boolean> {
  const secreto = env.LIMITE_SECRETO?.trim() || env.SESSION_SECRET?.trim();
  if (!secreto) {
    avisar("secreto", "faltan LIMITE_SECRETO y SESSION_SECRET");
    return true;
  }
  try {
    const seg = Math.floor(ahora.getTime() / 1000);
    const dia = Math.floor(seg / 86_400);
    const clave = (d: number) =>
      createHmac("sha256", secreto).update(`${d}|${limite.ambito}|${sujeto.trim().toLowerCase()}`).digest("hex");
    const r = await c.batch([
      { sql: "DELETE FROM limite_envios WHERE vence_en <= ?", args: [seg] },
      // La clave rota cada día: una ventana abierta ayer sigue contando.
      { sql: "INSERT OR IGNORE INTO limite_envios (clave, conteo, vence_en) SELECT ?, conteo, vence_en FROM limite_envios WHERE clave = ?", args: [clave(dia), clave(dia - 1)] },
      { sql: "INSERT INTO limite_envios (clave, conteo, vence_en) VALUES (?, 1, ?) ON CONFLICT(clave) DO UPDATE SET conteo = conteo + 1 RETURNING conteo", args: [clave(dia), seg + limite.ventanaSeg] },
    ], "write");
    return Number(r[2].rows[0].conteo) <= limite.max;
  } catch (error) {
    avisar("base", (error as Error).message);
    return true;
  }
}

// En IPv6 cada conexión tiene todo un /64: se cuenta el prefijo. IPv4 y ::ffff: mapeadas, la dirección IPv4.
export function sujetoIp(ip: string): string {
  const sinZona = ip.split("%")[0];
  if (!isIPv6(sinZona)) return sinZona;
  const [izq, der] = new URL(`http://[${sinZona}]`).hostname.slice(1, -1) // forma canónica, solo hexadecimal
    .split("::").map((parte) => (parte ? parte.split(":").map((g) => parseInt(g, 16)) : []));
  const g = der ? [...izq, ...Array(8 - izq.length - der.length).fill(0), ...der] : izq;
  if (g[5] === 0xffff && g.slice(0, 5).every((x) => x === 0)) return [g[6] >> 8, g[6] & 255, g[7] >> 8, g[7] & 255].join(".");
  return `${g.slice(0, 4).map((x) => x.toString(16)).join(":")}::/64`;
}

// 429 por IP. `response` repite el texto porque el chat muestra ese campo.
export function limitarPorIp(c: Pick<Client, "batch">, limite: Limite): RequestHandler {
  return async (req, res, next) => {
    if (await permitido(c, limite, sujetoIp(req.ip ?? ""))) return next();
    res.status(429).json({ message: MENSAJE_LIMITE, response: MENSAJE_LIMITE });
  };
}
