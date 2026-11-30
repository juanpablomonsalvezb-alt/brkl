// Fila de calendario 2026 (inicio 9-mar) para las pruebas con fechas simuladas de 2026: sin filas rige el plan 2027.
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import { calendarConfigInputSchema, programCalendar } from "../../shared/schema";
import { midnightIn, CHILE_TZ } from "../../server/calendarUtils";

export async function insertarCalendario2026(db: LibSQLDatabase<any>): Promise<void> {
  const entrada = calendarConfigInputSchema.parse({ academicYear: 2026, startDate: "2026-03-09" });
  await db.insert(programCalendar).values({ ...entrada, startDate: midnightIn(CHILE_TZ, entrada.startDate) });
}
