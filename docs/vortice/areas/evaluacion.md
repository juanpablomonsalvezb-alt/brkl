# Área: evaluación de cierre E2 (P21 v2)

## Primeras evaluaciones del portal

El 29 de noviembre de 2026 la propietaria confirmó que estas evaluaciones siguen vigentes y aprobó **un intento por estudiante, evaluación y día**. El día se calcula con `America/Santiago`, incluidos los cambios de horario. Se aplica al cuestionario corregido por las rutas `GET /api/evaluations/:id` y `POST /api/evaluations/:id/submit`. La consulta avisa antes de abrir el cuestionario si el cupo ya se usó y el envío aplica el límite con una escritura condicional atómica. El rechazo devuelve HTTP 429 y `Retry-After`. La regla utiliza los intentos fechados en el registro existente.

La decisión se limita al cuestionario del portal. Las reglas P0-E, los intentos de E2 y la autonomía del Aula se rigen por sus propias especificaciones. Las pruebas pertinentes son `script/acceso.check.ts` y `script/vortice-recorrido-estudiante.integration.ts`.

**Archivos:** `server/evaluacion.ts`, `server/evaluacionRoutes.ts`, `server/perfilEvaluacion.ts`, `migrations/vortice/0005_evaluacion.sql`, `client/src/pages/vortice/VorticeEvaluacion.tsx` + `evaluacion.css`. Protegidos relacionados: `shared/p0e.ts`, `shared/ventanas.ts` (no `ventanas.check.ts`).
**Invariantes:** 15 preguntas; normal + extra (72 h, obligatorio); 70 % (50 % neurodivergente), sin redondeo; respuestas solo inserción; el tiempo lo aplica el servidor; `cerrarProceso` solo con aprobado, extra enviado o plazo vencido; acceso por `checkEvaluationAccess`; rutas apagadas salvo `VORTICE_EVALUACION_RUTAS=1`. Subtema = `item_id`.
**Pruebas:** `script/evaluacion-{servicio,db,extra,rutas}.check.ts`, `script/perfil-y-clasificacion.check.ts`. Demo: `npx tsx script/evaluacion-demo.ts` (puerto 3002).
**Estado:** terminada y probada en Preview (23/23). Migración 0005 solo en `brkl-preview`.
