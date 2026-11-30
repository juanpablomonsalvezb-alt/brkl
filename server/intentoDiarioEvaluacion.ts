import { CHILE_TZ, midnightIn } from "./calendarUtils";

const fechaChile = new Intl.DateTimeFormat("en-CA", {
  timeZone: CHILE_TZ, year: "numeric", month: "2-digit", day: "2-digit",
});

function inicioDia(fecha: string): Date {
  const medianoche = midnightIn(CHILE_TZ, fecha);
  if (fechaChile.format(medianoche) === fecha) return medianoche;

  // En el cambio al horario de verano, el día puede empezar a la 01:00.
  let anterior = medianoche.getTime() / 1000 - 86_400;
  let siguiente = anterior + 2 * 86_400;
  while (siguiente - anterior > 1) {
    const medio = Math.floor((anterior + siguiente) / 2);
    if (fechaChile.format(new Date(medio * 1000)) < fecha) anterior = medio;
    else siguiente = medio;
  }
  return new Date(siguiente * 1000);
}

export function ventanaIntentoDiario(ahora: Date) {
  const fecha = fechaChile.format(ahora);
  const manana = new Date(`${fecha}T00:00:00Z`);
  manana.setUTCDate(manana.getUTCDate() + 1);
  return { inicio: inicioDia(fecha), fin: inicioDia(manana.toISOString().slice(0, 10)) };
}
