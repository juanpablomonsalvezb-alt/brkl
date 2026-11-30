// Un 429 puede venir de la app (JSON con message) o de la plataforma (HTML o texto).
export async function mensajeLimite(res: Response): Promise<string> {
  const cuerpo = await res.json().catch(() => null);
  return cuerpo?.message || "Ya usaste el intento de hoy.";
}
