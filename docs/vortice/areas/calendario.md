# Área: calendario 2027 por nivel
**Archivos:** `shared/calendario2027.ts`, `server/calendario2027Db.ts`, `scripts/calendario2027-opciones.ts`, `scripts/aplicar-calendario-2027.ts`. Protegido: `server/calendarUtils.ts` (solo importar).
**Invariantes:** cierre 15-oct (general) y 15-sep (4.º medio); inicio 8-mar-2027; viernes de evaluación por días civiles; **sin recesos ni feriados por política (2026-11-23): Barkley es asincrónico y no los considera** (`holidays: []`, `breaks: []`); la resolución del Mineduc solo importa para las fechas de las pruebas de exámenes libres que sustentan el cierre.
**Pruebas:** `script/calendario2027.check.ts`, `calendario2027-db.check.ts`.
**Ajustes manuales:** solo se guardan filas en `program_calendar` cuando se necesita un calendario personalizado. El plan por defecto funciona con la tabla vacía. El ciclo ya está decidido desde el 2026-11-21 (sin recesos: 32 semanas caben justo para `1b` a `3m`; `4m` con 12 módulos cierra el 3-sep).

## Calendario por defecto (30-nov-2026)

- Sin fila aplicable en `program_calendar` rige el plan 2027 del nivel (`server/calendarConfig.ts`, a partir de `planCalendario2027PorNivel`): inicio lunes 8-mar-2027; `1b` a `3m` con 15 módulos, `4m` con 12.
- Adultos, nivel nulo o desconocido usan el plan general (8-mar, 15 módulos). Decisión de la dueña del 30-nov-2026, vigente mientras no defina otro calendario para adultos.
- Los alumnos entran desde febrero, pero los módulos siguen cerrados hasta el 8-mar. Antes de eso no salen avisos ni el resumen semanal.
- Prioridad: fila de nivel y año, luego fila del año sin nivel, luego el plan por defecto. El año es el año calendario de la fecha consultada, así que las filas 2027 se consultan desde el 1-ene-2027.
- Las fechas de liberación de `evaluation_links` se calculan en el servidor con este calendario (`GET /api/evaluation-links/fechas`, solo admin). Los enlaces ya guardados conservan su fecha hasta que se vuelvan a guardar.

El guardado de enlaces valida que cada lote corresponda a un solo curso y módulo. El reemplazo es atómico y conserva los enlaces previos si falla la inserción. La edición individual vuelve a calcular su fecha cuando se guarda.
