# Vórtice / Barkley: reglas del proyecto (mandan sobre `~/.claude/CLAUDE.md`)

Si se menciona **Fábrica Multimedia Vórtice** o **Fábrica Vórtice**, empieza por `docs/vortice/piloto/flujo-multimedia.txt`. Ahí están el procedimiento por módulo y contenido, los scripts y cómo retomar un lote.

Carpeta raíz: `~/Downloads/brkl-motor`, rama `vortice/h1b1-p0e-puro` (worktree de `~/Downloads/Moodle-Theme-Creator`). Remoto: `juanpablomonsalvezb-alt/brkl`.

## Roles (decisión del sostenedor, 29-nov-2026)
- **Arquitectura: Opus 5.5, esfuerzo medio.** Todo diseño, plan, decisión técnica, modelo de datos, seguridad y revisión se delega al agente `arquitecto` (`.claude/agents/arquitecto.md`).
- **Programación: Sonnet 5.5, esfuerzo medio.** Todo código, corrección y prueba se delega al agente `programador` (`.claude/agents/programador.md`).
- Flujo: arquitecto entrega brief, programador implementa, arquitecto revisa el diff. La sesión principal coordina y verifica; no hace por su cuenta lo que corresponde a un agente. Esta instrucción autoriza lanzar esos dos agentes sin preguntar.
- **Junie** deja de ser el programador por defecto; solo se usa si el sostenedor lo pide.

## Reglas inamovibles
1. **Publicación sin preguntar (orden de la propietaria, 30-nov-2026: «todo se irá a producción, no preguntar»).** Reemplaza la orden «PRODUCCION». Antes de publicar: tsc, build, pruebas y CI en verde; respaldo antes de tocar la base y verificación después. Se publica siempre desde `main` (Vórtice incluido desde `ec620c3`). Se sigue pidiendo confirmación antes de borrar datos de forma permanente, reescribir historial, gastar dinero o debilitar la seguridad. Sin pruebas de carga contra la base real.
2. **Archivos protegidos (no modificar):** `shared/p0e.ts`, `script/p0e.check.ts`, `script/mutar.ts`, `script/ventanas.check.ts`, `server/calendarUtils.ts`. Verificar sus hashes al iniciar y al cerrar.
3. **Turso:** nunca la cuenta real para pruebas de carga. El Preview solo acepta `brkl-preview-*` (`server/dbGuard.ts`).
4. Respuestas de la evaluación: solo inserción. Porcentajes sin redondeo (truncados). Brújula sin castigos ni puntajes.
5. Contenido solo de los libros oficiales (MINEDUC y Casa del Saber, ambas fuentes). Sin Khan Academy ni Coursera como referente.
6. El sitio no nombra al fundador ni a su colegio anterior. Sin ofrecer llamadas en correos o respuestas de Barkley.
7. Pagos Flow: suscripciones solo en sandbox hasta que la corrección T40 esté verificada y se ordene producción.
8. Cierre 2027: **15-oct** (resto de cursos) y **15-sep** (4.º medio). Precios fuente única: `shared/precios.ts`.
9. Guías de 1.º a 6.º básico: seguir `docs/vortice/piloto/criterios-guias.txt` (redacción, ejemplos y ejercicios propios).

## Verificar antes de cerrar
`npx tsc --noEmit` y `npm run check:vortice` (comprobar `echo $?`). Cambios de nivel 2 y 3: `/code-review` y `/security-review`.

## Niveles de tarea
| Nivel | Qué es | Cómo |
|---|---|---|
| 1 Rutinario | Documentación, correcciones simples | Brief corto, esfuerzo bajo o medio |
| 2 Intermedio | Varios archivos, integración | Esfuerzo medio, verificación estándar |
| 3 Crítico | Seguridad, auth, BD, migraciones, pagos, arquitectura transversal | Razonamiento profundo y verificación independiente obligatoria; nunca sin revisión |

## Cómo se trabaja una tarea (exploración selectiva)
1. Objetivo. 2. Leer solo `docs/vortice/MEMORIA.md` y el documento de su área en `docs/vortice/areas/`. 3. Ver los archivos involucrados y si cambiaron desde la última revisión: `git diff --stat <commit en docs/vortice/CAMBIOS.md> -- <rutas>`. 4. Examinar solo lo necesario; ampliar solo si hay dependencia o riesgo. Exploración completa solo en auditorías, cambios transversales o fallos sin causa localizada.
5. Al cerrar una tarea importante, actualizar `MEMORIA.md`, el documento del área y `CAMBIOS.md` (sin duplicar).

## Mapa de documentos (cargar bajo demanda, no todos)
- Estado vivo: `docs/vortice/MEMORIA.md`. Cambios y último commit revisado por área: `docs/vortice/CAMBIOS.md`.
- Áreas: `docs/vortice/areas/{evaluacion,brujula,calendario,flow,precios,aula-mapa,banco}.md`.
- Decisiones: índice `docs/vortice/DECISIONES_INDICE.md` (el detalle completo está en `.junie/DECISIONES_DIRECCION.md`, no cargarlo entero).
- Brief a Junie: plantilla `.junie/PLANTILLA_TAREA.md`. Reglas fijas de Junie: `.junie/REGLAS_FIJAS.md`. `.junie/` va en dos repos (el principal es público): ver `docs/vortice/JUNIE_PRIVADO.md`.
- Medición de consumo: `docs/vortice/MEDICION.md`.
- Histórico (no cargar por defecto): `HANDOFF.md`, `.junie/ESTADO.md`, `~/Downloads/BRKL_TRASPASO_2026-11-20.md`.
