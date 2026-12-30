/** Peso de cada luz (atardecer y noche) sobre la foto de día, según el minuto del día. */
export function luces(min: number) {
  const tramo = (a: number, b: number) => Math.min(1, Math.max(0, (min - a) / (b - a)));
  const noche = Math.max(1 - tramo(330, 420), tramo(1200, 1290));
  const tarde = Math.max(tramo(1050, 1170), 1 - tramo(420, 510));
  return { tarde, noche };
}

export const reloj = (min: number) =>
  `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(Math.round(min) % 60).padStart(2, "0")}`;

/** Lo que pasa en una casa a esa hora. De madrugada no se invita a estudiar. */
export function momento(min: number) {
  if (min < 330 || min >= 1380) return "Mejor dormir. Mañana seguirá aquí.";
  if (min < 510) return "Antes de que parta el día.";
  if (min < 750) return "En la mañana, sin apuro.";
  if (min < 960) return "Después de almuerzo.";
  if (min < 1140) return "Después del entrenamiento.";
  return "Cuando la casa queda en silencio.";
}
