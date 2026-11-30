# Relevo de Vórtice para Sonnet

**Fecha:** 29 de noviembre de 2026.  
**Repositorio:** `~/Downloads/brkl-motor`.

La propietaria pidió pausar el trabajo de Codex y continuar con Sonnet. Este documento registra el último estado verificado y el siguiente paso propuesto. La [memoria técnica](MEMORIA.md) conserva el contexto por área. Su nota que deja pendiente el candidato `1ae023a` quedó superada por la promoción descrita aquí. El `HANDOFF.md` de la raíz es histórico.

> **Actualización del 29-nov, 18:40:** esta sección quedó superada. Producción volvió a `main` (`ebde43c`). **No publicar desde `vortice/h1b1-p0e-puro` ni desde `1ae023a` sin integrar antes `origin/main`.** Tampoco restaurar los despliegues listados abajo. Ver `MEMORIA.md`.

## Producción y punto de recuperación

| Dato | Último estado comprobado |
| --- | --- |
| Proyecto Vercel | `brkl` |
| Despliegue activo | `dpl_CWPcnisPqbHrJixSe3HXJJPHyQMi` |
| SHA publicado | `1ae023a8a7933889fad9ee1320ec14f31821b1aa`, rama local `codex/vortice-estabilizacion-piloto` |
| Dominios oficiales | `barkleyinstituto.cl` y `www.barkleyinstituto.cl`, ambos en el despliegue activo |
| Punto de recuperación | `dpl_HkZfz3z9FKWxwK3xjLxfEAZ1D2PH`, versión registrada en `3f324ab0500a5dcb2dab3ada330a11d34c16f26c` |

- La propietaria autorizó la promoción de ese candidato y se verificó el traslado de los dominios. El despliegue salió de una copia limpia del SHA publicado. Los hashes de los doce archivos cambiados coincidieron con los subidos a Vercel.
- En la copia de publicación pasaron `npm run check`, `npm run build` y los 92 scripts de `npm run check:vortice`. Esos resultados corresponden al SHA publicado. La rama de trabajo requiere su propia validación.
- En el dominio oficial, Aula y Administración sirvieron HTML del nuevo build con HTTP 200. `GET /api/health/vortice` devolvió `ok: true`, sin tablas faltantes ni deriva. Las consultas sin sesión a catálogo, lección OA 7 y autonomía OA 7 devolvieron HTTP 401. El filtro de errores de ejecución de Vercel quedó vacío en la ventana revisada.
- La propietaria actualizó [Aula en Producción](https://www.barkleyinstituto.cl/vortice/aula). Se verificó el bundle promovido y la presencia visible de OA 7, 8, 10, 11 y 13 de Matemática de 5.º Básico, Unidad 3. La cuenta tenía acceso a Aula. El rol exacto, el ingreso desde Portal Alumno y la persistencia del avance siguen por verificar.
- Durante esta promoción y sus comprobaciones no se ejecutaron migraciones, seeds, push ni operaciones de escritura académica.

## Estado local que hay que preservar

- Rama activa `vortice/h1b1-p0e-puro`, HEAD `5bc9e9395c0ae4c0f6737ab0a925ac84d28fc4cc`. Antes de agregar este relevo, `git status --porcelain=v1` mostró 48 cambios locales entre archivos modificados y no rastreados.
- Los cambios mezclan trabajo en interfaz y servidor, pruebas, banco de Matemática, autonomía y la revisión local de OA 26. Algunos archivos tienen cambios equivalentes a la versión publicada y otros contienen trabajo posterior o experimental. Comparar por archivo antes de incorporar o descartar cambios. Evitar `git add -A`, resets y reemplazos masivos del árbol.
- El candidato excluyó `db.sqlite`, configuraciones locales y el prototipo `/vortice/aula/revision/oa26`. La revisión del OA 26 existe en el árbol de trabajo. Mantenerla como material de revisión hasta su aceptación.
- Para probar el SHA publicado, usar una copia limpia exportada a un directorio temporal. Para integrar trabajo nuevo, conservar primero el árbol actual y preparar un diff acotado contra el SHA publicado. Confirmar qué código y esquema se están probando antes de usar cualquier script que escriba datos.

## Primera tarea para retomar

Verificar de punta a punta el recorrido **Portal Alumno → Aula → lección → práctica → autonomía → salir y volver a entrar → retomar avance** con un estudiante de prueba cuyo rol esté confirmado. Usar el backend real con una base temporal aislada para las pruebas de escritura. Reutilizar los mecanismos de prueba y autenticación existentes. El recorrido desde el Portal y la persistencia del avance son los dos resultados pendientes más importantes.

1. Identificar la ruta efectiva de Portal Alumno desde el código y comprobar su destino con los permisos de estudiante. Revisar el commit `5bc9e93` sobre acceso al portal y cotejar su implementación con la publicada antes de atribuir fallos.
2. Verificar que un estudiante autorizado ve sus cinco objetivos, que una sesión ausente recibe 401 y que el rol o matrícula incorrectos no reciben acceso indebido. Verificar que el estudiante no accede a Administración.
3. Completar una lección en la base aislada y confirmar que se restaura el progreso al volver a entrar. Comprobar los umbrales publicados de autonomía con diez ejercicios por tema: **7/10 regular** y **6/10 neurodivergente**. Son decisiones aprobadas. Cualquier extensión a otro uso evaluativo requiere su propio criterio documentado.
4. Registrar la identidad del entorno por su tipo, el SHA, las pruebas y los resultados observables, sin incluir credenciales ni datos personales. Ejecutar `npm run check`, `npm run build` y `npm run check:vortice` si se modifica código. Corregir los defectos del recorrido en cambios pequeños.

Referencias iniciales: [vista del Aula](../../client/src/pages/vortice/VorticeAula.tsx), [rutas del servidor](../../server/routes.ts), [catálogo persistido del Aula](../../server/aulaUniversalDb.ts), [regresión del Aula](../../script/aula-universal.check.ts) y [ejemplo de prueba HTTP aislada](../../script/vortice-admin-http.integration.ts). Esta última usa una base temporal para la prueba administrativa y sirve como referencia de infraestructura.

## Después del cierre del piloto

1. **Generalizar por datos.** La experiencia se debe reutilizar por curso, asignatura y unidad. El código publicado todavía fija elementos del piloto, entre ellos el nivel y la asignatura en el encabezado, OA 7 como valor inicial y el dominio piloto por omisión. Hacer configurable ese contexto y comprobar el aislamiento de catálogo y progreso. La primera prueba de reutilización propuesta es una segunda unidad de Matemática de 5.º y, después, una unidad pequeña de otra asignatura. El contenido, los estímulos y los tipos de respuesta pueden variar con el mismo recorrido.
2. **Cerrar Matemática de 5.º.** El banco restante tiene 81 preguntas pendientes de aprobación pedagógica final. El estado técnico de un archivo no equivale a esa aprobación. Revisar especialmente OA 4, 6, 19 y 26 y comprobar los gráficos accesibles del OA 26. Ver [memoria técnica](MEMORIA.md) y [verificador del banco restante](../../script/mat5-resto.check.ts).
3. **Verificar el piloto interno.** Recorrer los permisos y las experiencias de estudiante, familia, tutor y administración, con énfasis en evaluación y resultados, recuperación de errores y móvil. El piloto con estudiantes reales requiere autorización y revisión de privacidad. Flow y el copiloto pueden avanzar por separado. Flow aún tiene pendiente verificar su callback real en sandbox. El copiloto queda después del piloto interno.

La propietaria pidió reducir pausas y consumo. Trabajar en un único contexto por defecto, cerrar cada bloque con evidencias y escalar solo decisiones pedagógicas, estratégicas o acciones que requieran autorización. La promoción anterior autorizó el SHA indicado. Para futuras publicaciones, migraciones, cambios de autenticación o pruebas que escriban en Producción, confirmar el alcance de la autorización aplicable.

**Mensaje de arranque para Sonnet:** «Lee `docs/vortice/RELEVO_SONNET.md` en `brkl-motor` y continúa con la primera tarea. Preserva los cambios locales. Empieza por la prueba aislada del recorrido de estudiante y solo consúltame si hace falta una decisión pedagógica o una autorización».

## Resultado del recorrido de estudiante (Sonnet, 29 de noviembre de 2026)

- Entorno: copia limpia del SHA `1ae023a`, base SQLite temporal local, backend real, OAuth de prueba, navegador sin interfaz.
- Verificado: el portal lleva a `/vortice`; sin sesión 401; sin matrícula 403; estudiante matriculado accede a OA 7, 8, 10, 11 y 13 y recibe 403 en Administración; retoma paso y tramo al volver y con sesión nueva; autonomía regular 6/10 no aprueba y 7/10 aprueba; neurodivergente 6/10 aprueba; sin desborde a 375 px.
- Defecto: sin tema en la URL, el Aula abría siempre OA 7. Corregido en `VorticeAula.tsx` (abre el último tema con avance). En commit `9b69a45`, sin publicar.
- Prueba: `script/vortice-recorrido-estudiante.integration.ts`. En la copia del árbol de trabajo pasaron `tsc`, `build`, `check:vortice` y el recorrido.
- Corregido también: `planificadorAdaptativo.ts` enlazaba `/vortice/aula?oa=...`, que el Aula no lee; ahora usa `/vortice/aula/:oaId`. En commit `9b69a45`, sin publicar.
- Pendiente: no se probó con cuenta real en el dominio oficial.
- Integración local (29 de noviembre): `bcb7df2` une `1ae023a` en `vortice/h1b1-p0e-puro`, sin push. Difiere de lo publicado solo en los dos arreglos y su prueba. En esa copia pasaron `tsc`, `build`, `check:vortice` y el recorrido. Esto reemplaza el HEAD y el conteo de cambios de «Estado local»: quedan sin commit el banco de Matemática, la revisión de OA 26, las pruebas del recorrido y de administración, y las notas.
