# Relevo de Vórtice y Barkley para GPT

**Fecha:** 29 de noviembre de 2026, cierre de la jornada.
**Escrito por:** Claude (sesión del 29-nov), para que otro modelo continúe sin perder contexto.
**Repositorio:** `juanpablomonsalvezb-alt/brkl` (público). Carpeta con esta rama: `~/Downloads/brkl-vortice-gpt` (`~/Downloads/brkl-motor` tiene la rama anterior `vortice/h1b1-p0e-puro`).

Leer primero `CLAUDE.md` de la raíz (reglas que mandan) y después este documento. `RELEVO_SONNET.md` y `MEMORIA.md` tienen contexto anterior; este documento manda sobre ellos donde difieran.

## 1. Reglas que no se negocian

1. **Producción solo con la orden escrita «PRODUCCION»** de la propietaria, una vez por cada publicación. Sin esa palabra: nada de push a `main`, merge, despliegue, migraciones ni base real.
2. **Se publica siempre desde `main`.** Nunca desplegar desde la rama de Vórtice ni desde `1ae023a` (ver incidente, sección 3).
3. Archivos protegidos (no modificar): `shared/p0e.ts`, `script/p0e.check.ts`, `script/mutar.ts`, `script/ventanas.check.ts`, `server/calendarUtils.ts`.
4. Contenido académico solo de libros oficiales (Mineduc y Casa del Saber). Umbrales aprobados de autonomía: 7/10 regular, 6/10 neurodivergente. Cualquier otro criterio evaluativo lo decide la propietaria.
5. No escribir contraseñas, RUN ni credenciales en formularios por la propietaria; ella inicia sesión.
6. Español latino con «tú», sin voseo, sin guiones largos en textos entregados.
7. Verificar antes de cerrar: `npx tsc --noEmit`, `npm run build`, todas las pruebas `script/*.check.ts`. En `main` hay 8 errores de `tsc` previos y ajenos (GeminiCopilotButton, PlanConfiguratorAdultsNew, PremiumButton); no deben aumentar.

## 2. Estado de producción al cierre

**Actualización 30-nov-2026:** Vórtice está en producción (`main` en `ec620c3`, PR 16). Lo que sigue en esta sección y en las secciones 4 y 5 describe el 29-nov. La regla «PRODUCCION» de la sección 1 no cambia.

- Sitio: `www.barkleyinstituto.cl`, proyecto Vercel `brkl`, plan Pro.
- **En producción está `main` en `81751b5`** (PR 15). Vercel publica solo cada merge a `main` (el rollback del incidente se deshizo).
- Verificado en vivo: matrícula $30.000 gratis hasta el 31 de diciembre de 2026, 7 cuotas de $59.990, pago anual $377.937, frase de cobro «a partir de enero 2027», rutas `/api/admin/*` en 401, sin login configurado en producción.
- Al 29-nov, Vórtice (plataforma de estudiantes) todavía no estaba en producción.

### PR publicados hoy (todos en `main`)

| PR | Commit de merge | Qué hizo |
|---|---|---|
| 12 | `f25f337` | El correo de confirmación escapa el nombre (antes permitía enviar enlaces propios desde el dominio). `/api/flow/payment-status/:token` ya no devuelve la reserva completa con datos del menor y su familia, solo el estado. |
| 13 | `79ef744` | Fecha de cobro unificada: «a partir de enero 2027» (frase exacta definida por la propietaria). Reembolso: «Matrícula $30.000, gratis si se inscriben hasta el 31 de diciembre del 2026». |
| 14 | `d4ebd26` | `db.sqlite` (tenía 2 correos reales de lista de espera) fuera del repositorio y en `.gitignore`. Sigue en el historial público. |
| 15 | `81751b5` | Se retiró la inscripción a la preparación PAES (decisión de la propietaria: no se ofrecerá). Fuera del formulario de reserva y de las rutas públicas. Quedan las rutas de administración y las tablas, los ensayos PAES incluidos en 4° medio y la página «Prepara tus exámenes». |

## 3. Incidente del día (resuelto)

- Codex publicó Vórtice (`1ae023a` y despliegues previos de la rama) **sin integrar `main`**. El sitio retrocedió: precios antiguos, matrícula gratis «antes del 30 de noviembre», dos páginas en 404, correos sin esperar el envío, inscripción sin respaldo.
- Se restauró `main` con Instant Rollback (18:40) y luego se deshizo el rollback al publicar el PR 12.
- **Pendiente de la propietaria:** revisar las inscripciones recibidas durante cerca de un día por si algún aviso o confirmación no salió, y decidir si avisa a las 2 personas cuyos correos estaban en `db.sqlite`.
- **No usar** los puntos de recuperación anotados en `RELEVO_SONNET.md`.

## 4. Rama de Vórtice: `vortice/integra-main` (local, sin push)

Es la rama candidata para publicar Vórtice. Contiene todo `main` al día más Vórtice. **Solo existe en este equipo**: no está en GitHub.

| Commit | Contenido |
|---|---|
| `9b69a45` | El Aula retoma el último tema con avance; el calendario enlaza a `/vortice/aula/:oaId`. |
| `59e241b` | Pruebas atrasadas y fecha de reembolso. |
| `bcb7df2` | Integra lo publicado por Codex (`1ae023a`). |
| `4d6274f` | Prueba de recorrido de estudiante (`script/vortice-recorrido-estudiante.integration.ts`). |
| `0f0380c` | Banco restante de Matemática 5.º como **borrador** (ver sección 6). |
| `986b5ba` | Revisión local del gráfico de OA 26 (solo en desarrollo, no entra en la build de producción). |
| `f75cca7`, `b80a293`, `46016b3`, `e3abb59` | Notas y prueba de administración. |
| `4f80616` | Primera unión con `main` (31 conflictos resueltos; precios de `main`, cobro Flow con fuente única en `shared/precios.ts`). |
| `e85d299` | Arreglos de las revisiones: factura Flow pendiente que luego se paga, doble suscripción, nombre escapado en correo, estado de pago reducido, plan mensual oculto salvo `VITE_FLOW_SUSCRIPCIONES=1`. |
| `10c599e` | Segunda unión con `main` (PR 12 a 15). Login de Google mal configurado ya no tumba el sitio (prueba `login-incompleto`). `together_presence.email` se conserva (NOT NULL en producción). «Portal Alumno» lleva a `/#inscripcion` mientras no haya login. Sin planes PAES. |
| `a511117` | Cuentas creadas antes de Google pueden volver a entrar (identidad en `provider = "google:<sub>"`). Quien sale de `ADMIN_EMAILS` pierde el rol admin al arrancar y en cada ingreso (prueba `login-cuenta-previa`). |

Verificación en `10c599e`: `tsc` 0, `build` 0, 94 pruebas y los dos recorridos (`vortice-recorrido-estudiante`, `vortice-admin-http`) pasan. En `a511117` se repitió la batería: 94 de 95 pasaron, el fallo era `google-auth.check.ts` esperando el valor antiguo de `provider`; se corrigió en el mismo commit. Batería final sobre `3e69c57`: 95 pruebas y el recorrido de estudiante pasan.

Rama `vortice/h1b1-p0e-puro` (`e3abb59`): rama de trabajo anterior, limpia, ya contenida en `vortice/integra-main`.

### Cómo correr las pruebas

```bash
npm run build
for f in script/*.check.ts; do env -u TURSO_DATABASE_URL -u TURSO_AUTH_TOKEN node_modules/.bin/tsx "$f" || echo "FALLA $f"; done
env -u TURSO_DATABASE_URL -u TURSO_AUTH_TOKEN NODE_ENV=test node_modules/.bin/tsx script/vortice-recorrido-estudiante.integration.ts
env -u TURSO_DATABASE_URL -u TURSO_AUTH_TOKEN NODE_ENV=test node --import tsx script/vortice-admin-http.integration.ts --solo-http
```

`npm run check:vortice` se detiene en el primer fallo; el bucle anterior muestra todos. Algunas pruebas tardan; `catalogo.check.ts` falló una vez de forma intermitente (publicaciones simultáneas).

## 5. Qué falta para publicar Vórtice

1. **Intentos de la entrega antigua de evaluaciones:** resuelto en la rama (`828968e`): un intento por evaluación y día, hora de Chile continental. Sin publicar. Ver [evaluación](areas/evaluacion.md#primeras-evaluaciones-del-portal).
2. **Bases de producción y Preview (Turso):** las migraciones `migrations/vortice/0001` a `0007` ya están registradas en ambas; falta la paridad de columnas con `shared/schema.ts`. Ambas sin la tabla `flow_subscription_invoices`. Producción: sin columnas nuevas en `reservations`, `user_profiles.tutor_user_id` y `weekly_resources`, y `program_calendar` con `level_id` NOT NULL y sin sus índices únicos. Preview: sin `level_subjects.delivery_mode`, dos columnas de `notification_preferences` y `together_presence.email`. Se resuelve con `tsx script/migrar-todo.ts` (en seco) y luego `--aplicar` con `CONFIRMO_ESCRITURA_PRODUCCION=<host de la base>`, solo tras respaldo y con «PRODUCCION». Aborta sin escribir si `program_calendar` tiene filas duplicadas o huérfanas. No usar `docs/vortice-migracion.sql` sobre bases con datos. La misma orden convierte las fechas que el antiguo `.defaultNow()` guardó en milisegundos (en seco las cuenta por tabla y columna). Mientras siga desplegado el código antiguo pueden aparecer nuevas: repetir tras publicar.
3. **Variables en Vercel:** `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL` (o `PUBLIC_BASE_URL`), `SESSION_SECRET` (32+ caracteres), `ADMIN_EMAILS`. Revisar nombres exactos en `server/googleAuth.ts`.
4. **Rutas que hoy son anónimas pasarán a pedir sesión** (calendario, objetivos, textos, evaluation-links, copilotos Gemini). Confirmar que ningún estudiante de la intranet actual las use sin login.
5. **Probar en Preview** con datos ficticios (previewLogin solo con `VERCEL_ENV=preview` y su secreto).
6. **Flow:** cobro mensual solo en sandbox. Falta verificar con un callback real que Flow envía el campo `s` que exige `/api/flow/confirm` (ya era así en `main`).
7. **Limpiar `db.sqlite` del historial**: reescribir `main` y la rama de Vórtice juntas, con Codex y Junie detenidos, y pedir a GitHub que purgue las referencias de PR. Hacerlo justo antes de unir Vórtice.

## 6. Contenido académico

- Banco restante de Matemática 5.º: 81 preguntas. 40 cambiaron contenido; 24 quedaron en `borrador` y 16 siguen como `validada` (OA 1, 3, 6, 17, 18, 19). `validada` es una clasificación técnica previa, **no** aprobación pedagógica. La revisión de las 81 es de la propietaria.
- Guías didácticas del docente: el portal `catalogotextos.mineduc.cl` no deja entrar al establecimiento. Diagnóstico: la página envía la verificación del captcha (`validaCaptcha`) y la petición queda sin respuesta en todos los navegadores; el servidor responde rápido sin token. Es una falla del sitio del Mineduc: la propietaria debe reportarla a Ayuda Mineduc. Queda en pausa por decisión suya.
- Alternativa sin login: guías de Sumo Primero en `curriculumnacional.cl` (por ejemplo, Sumo Primero 5° básico, Guía Digital del Docente Tomo 1, edición 2026). Propuesta pendiente: comparar una secuencia generada por IA con la de la guía para un OA y que la propietaria decida.

## 7. Otros pendientes conocidos

- Activar 2FA en la cuenta de Vercel (propietaria).
- En enero de 2027: quitar los textos de «matrícula gratis hasta el 31 de diciembre» (el correo deja de prometerlo solo; portada, meta, snapshots, `llms.txt`, blog y chat siguen diciéndolo).
- `CoursePlayer.tsx` muestra «Tiempo de conexión 15.8h» fijo en el código (viene de antes).
- Enlaces a textos escolares visibles sin sesión: **descartado** a propósito; son 2 enlaces de Drive y la intranet actual funciona sin login.
- Muchas copias de trabajo antiguas en `~/Downloads/brkl-*` (git worktrees). Al actualizar una con `main`, git borra su `db.sqlite` local: respaldar antes si tiene datos de desarrollo útiles.

## 8. Mensaje de arranque sugerido

«Lee `CLAUDE.md` y `docs/vortice/RELEVO_GPT.md` en `~/Downloads/brkl-vortice-gpt` (rama local `vortice/integra-main`). Corre la batería completa de pruebas y confirma que todo pasa. Luego sigue con la sección 5. No publiques nada sin que escriba PRODUCCION.»
