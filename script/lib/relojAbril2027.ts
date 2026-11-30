// Reloj simulado dentro del año escolar (miércoles 7-abr-2027) para pruebas que usan la hora actual.
// Debe ser el primer import: reemplaza Date antes de cargar el servidor. El tiempo sigue avanzando.
const FechaReal = Date;
const desfase = FechaReal.parse("2027-04-07T15:00:00Z") - FechaReal.now();
const ahora = () => FechaReal.now() + desfase;

globalThis.Date = class extends FechaReal {
  constructor(...args: any[]) {
    super(...((args.length ? args : [ahora()]) as [number]));
  }
  static now() { return ahora(); }
} as DateConstructor;
