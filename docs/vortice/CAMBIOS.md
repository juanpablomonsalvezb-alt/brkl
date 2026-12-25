# Registro de cambios por área (último commit revisado)

Sirve para no releer lo que no cambió: `git diff --stat <commit> -- <rutas del área>`. Si no hay salida, no ha cambiado desde la última revisión. **Actualizar la columna «revisado» al verificar un área.**

| Área | Rutas clave | Último commit que la tocó (2026-11-22) | Revisado por el arquitecto |
|---|---|---|---|
| evaluacion | `server/evaluacion*.ts`, `VorticeEvaluacion.tsx`, `migrations/vortice/0005*` | `ac51d91` | `923826e` (seguridad) y `a292d75`; cambios posteriores de Antigravity sin verificar |
| brujula | `shared/brujula*.ts`, `server/brujula.ts`, `BrujulaPanel.tsx`, `script/brujula-orientacion-apoderado.check.ts` | `7cde32f` (rediseño visual y `FamiliaVista.tsx` usando `orientacionSinProximaEvaluacion`; antes `94ef248`: campo en `shared/brujulaPanel.ts` y su check) | parte 1: `9939051`; parte 2 sin verificar; check `a0c8373` endurecido con 3 mutaciones el 2026-11-23 |
| calendario | `shared/calendario2027.ts`, `server/calendario2027Db.ts` | `aac8752` | `5660554` (T35); carga a BD sin verificar |
| flow | `server/flow*.ts`, `shared/flowSandbox.ts` | `ae7cf3a` | F1 a F7 verificadas 2026-11-22; corregido 1 error del informe de Junie (script de test) |
| precios | `shared/precios.ts`, `shared/planPrices.ts` | `3580a91` | publicado en producción (PR 4, 5 y 6) |
| aula-mapa | `shared/{aulaUniversal,mapaConocimiento,retencionMapa,cruceEvaluacionMapa}.ts` | `4f16b84` | sin verificar a fondo |
| banco | `docs/vortice/piloto/` | `ad8c264` | `ad8c264` |
| perfil | `server/perfilEvaluacion.ts`, `shared/clasificacionEvaluacion.ts` | `835f124` | sin verificar a fondo |
| tutoria-atencion | `server/tutoria.ts`, `server/atencion.ts`, `shared/atencion.ts`, `shared/notificaciones.ts`, `AyudaTutor.tsx`, `TutorBandeja.tsx` | `02a77ef` (2026-11-24) | revisado por diff, mutaciones y pantalla simulada; sin base real ni `/security-review` |
| diseno-inicio | `client/src/pages/vortice/{VorticeInicio.tsx,vortice.css,vortice-editorial.css}`, `client/public/images/vortice/` | `d8ccd25` (2026-11-23) | visto en pantalla (3 tramos, 375/1024/1440 px); Familia y Evaluación sin el tema nuevo |
| interfaz | `client/src/pages/vortice/`, `client/src/components/vortice/`, `CoursePlayer.tsx`, `AcademicCopilot.tsx` | `819764b` (2026-11-26) | visto en pantalla con datos simulados; ver límites en `areas/interfaz.md` |

## Registro reciente
- 2026-12-25: el candado de módulos lo aplica el servidor y la prueba final admite un intento por día, con historial y umbral por perfil (`server/modulosDesbloqueo.ts`, tabla aditiva `module_exam_attempts`, creada al primer uso; importa las aprobaciones de `module_exam_unlocks`, que queda intacta). Chequeo `candado-modulos`.
- 2026-12-24: repaso de hoy en el Inicio (`server/repasoHoy.ts`, sin tabla), por qué falla cada alternativa, «Explícalo con tus palabras» (portafolio y bandeja del tutor) y diagnóstico que retrocede a cursos anteriores. Tablas aditivas `question_error_notes`, `module_explanations` y `lesson_bases`, creadas al primer uso (`server/apoyosContenido.ts`). Chequeo `aprendizaje`.
- 2026-12-24: juegos de repaso en todos los cursos menos Matemática. Se arman con el vocabulario de las lecciones (`generar.ts`), se suman palabras por `/vortice/contenido` y se guarda lo que falla cada estudiante (`server/juegosModulo.ts`, tablas `lesson_game_words` y `module_games`, creadas al primer uso). Chequeo: `script/juegos-modulo.check.ts`.
- 2026-12-24: mapa «Lo que sé» en todos los cursos. Las respuestas del Aula se registran en la asignatura de su lección, el acceso usa la matrícula activa y no la de Matemática 5.º, y `/vortice/contenido` activa los mapas y recibe dependencias entre lecciones. Chequeo `mapa-todos-los-cursos`.
- 2026-12-23: nota mensual del tutor a cada familia (bandeja `/tutor`, lectura en `/familia`), vínculo de apoderado por correo solo para administración; tabla aditiva `notas_familia` creada al primer uso. Chequeo `notas-familia`.
- 2026-12-23: tablero y carga de contenido en `/vortice/contenido`, ensayos con nota estimada y avisos desde el 2027-03-01 (PR 184; ver `CARGA_CONTENIDOS.md`).
- 2026-12-23: entrega escrita con corrección del tutor y segunda versión (ver [tutoría](areas/tutoria-atencion.md)). Chat de ventas: datos oficiales corregidos, segundo modelo y respuestas de respaldo, registro solo con correo escrito por la persona. Chequeos `entrega-corregida` y `chat-ventas`.
- 2026-12-11: la Fábrica MINEDUC incorpora el paquete `contenido` y conserva los paquetes históricos. El pipeline propaga el filtro de contenido hasta la publicación.
- 2026-11-30, rama local de fechas: validación de lotes, guardado atómico y recálculo en la edición individual de enlaces. Regresión en `script/fecha-liberacion.check.ts`.
- 2026-11-30: Vórtice en producción (`main` `ec620c3`, PR 16). En `mejoras/dic`, local y sin revisión del arquitecto: límite de envíos (`0008`), matrícula gratis con vencimiento y año académico con fecha de liberación en `shared/`.
- 2026-11-29, rama integrada local: paridad de esquema idempotente (`server/migrarTodo.ts`, `script/migrar-todo.ts`), fechas por defecto en segundos, 429 sin JSON y portales en la rama Replit. Sin aplicar a ninguna base real. Pendiente de revisión del arquitecto.
- 2026-11-29, rama integrada local: se comprobó que el `main` activo y remoto (`81751b5`) es ancestro de la rama. Se verificaron 19 rutas públicas y precios en Preview protegido. Se agregó una regresión de inscripción con SQLite desechable y correo simulado. La prueba no valida entrega real desde Resend.
- 2026-11-29, rama integrada local: accesos de alumno y familia desde portada, con retorno al destino correcto y aviso si el login está deshabilitado.
- 2026-11-29, rama integrada local: avance de asignatura con datos del calendario y límite diario aprobado para el cuestionario del portal. Ver [evaluación](areas/evaluacion.md#primeras-evaluaciones-del-portal).
- 2026-11-29: producción restaurada a `main` (`ebde43c`) tras comprobar que la publicación de Vórtice sin `main` había revertido el sitio. Pendiente integrar `main` antes de volver a publicar.
- 2026-11-29: integrado lo publicado (`bcb7df2`) y commiteado por bloques el trabajo local: Aula y calendario (`9b69a45`), banco en borrador (`0f0380c`), revisión de OA 26 (`986b5ba`), recorrido de estudiante (`4d6274f`). Sin push ni publicación. Estado en `MEMORIA.md`.
- 2026-11-26: UI-01 pasos 1, 2, 4, 5, 6 (solo «Lo que sé»), 7 y 8 (`945dd30` a `819764b`). Antes: `98c5f43` (preferencias de lectura), SEO del blog (`b9c36ea`, `5060b47`) y blueprint (`ca83df7`). Reemplaza el diseño de la fila `diseno-inicio`.
- 2026-11-24: alertas de atraso cerradas (reglas puras `0367061`, cálculo y avisos `6686211`, lista del tutor `02a77ef`). Junie requirió `junie update` a 26.11.3 (la 26.11.2 ya no soportaba el modelo gratuito). Antes, entre el 2026-11-23 y hoy: rediseño del Inicio (`4724ac2` a `d8ccd25`), «Pedir ayuda» (`a50c4f9`) y bandeja del tutor (`fac7bb3`, `0d70807`). Ver `areas/tutoria-atencion.md`.
- 2026-11-23: arquitectura Sonnet 5.5 + Junie Lite decidida y `delegar.sh` probado (fuera del repo); primera tarea real delegada: `a0c8373` (check de «Próxima evaluación» en la orientación del apoderado, endurecido por el arquitecto). Revisados en lectura los 9 archivos sin commitear del 2026-11-22 (rediseño visual y reloj determinista de `retencion-cruce-m4m5m6.check.ts`); siguen sin commitear y sin verse en pantalla. **Actualización:** commiteados `3ed5d8d` y `7cde32f`, vistos en pantalla (Inicio, Aula, Brújula, Familia y Mapa, con datos ficticios); 4 hallazgos visuales pendientes en `MEMORIA.md`. Segunda tarea delegada: `94ef248`.
- 2026-11-22: auditoría de reconciliación (Antigravity), auditoría de seguridad de Flow, optimización de contexto, T40 fusionada (verificada, corregido 1 error del informe de Junie).
- 2026-11-21: precios y 3 PR a producción; Brújula 1; calendario 2027; evaluación E2 probada en Preview; HANDOFF.
