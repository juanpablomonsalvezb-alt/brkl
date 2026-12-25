# Área: Aula Universal, mapa M3, retención M4, cruce M5/M6
**Archivos:** `shared/aulaUniversal.ts`, `server/aulaUniversal.ts`, `shared/mapaConocimiento.ts`, `server/mapaConocimiento.ts`, `shared/retencionMapa.ts`, `server/retencionMapa.ts`, `shared/cruceEvaluacionMapa.ts`, `server/cruceEvaluacionMapa.ts`, `server/sembrarPilotoPractica.ts`, vistas `/vortice/aula` y `/vortice/conocimientos`.
**Invariantes (según el registro de Antigravity):** no tocar `server/conocimiento.ts`, `practica.ts`, `reconstruccion.ts`; evaluaciones de proceso sin cronómetro ni porcentaje; el perfil neurodivergente solo afecta la Evaluación del módulo (`4`); retención sin castigo.
**Estado:** construida por Antigravity (commits `5e88351`, `4f16b84`); pasa sus pruebas; **no verificada a fondo por mí**. Solo local (no empujada).

## Multimedia MINEDUC

El publicador actualiza los videos, el podcast y las infografías de cada contenido en una sola escritura. El Aula usa las listas de recursos y la orientación del video a partir del payload. Las páginas fuente quedan guardadas en los apoyos. [Flujo operativo](../piloto/flujo-multimedia.txt).

## Mapa en todos los cursos (2026-12-24)
- `server/contenido.ts` `activarMapa`: publica el dominio `d-<curso>-<asignatura>` con las preguntas propias de cada lección (práctica y Comprueba). El diagnóstico se excluye: la prueba final lo usa como pregunta nueva.
- Esas preguntas (`FAMILIA_DE_LECCION`) no cuentan para autonomía, ensayos ni el tablero de preguntas cargadas.
- El dominio se resuelve desde la lección (`dominioDeLeccion`). Lección sin mapa: la respuesta se corrige y no se registra.
- Lecciones nuevas y dependencias publican otra versión del dominio, con continuidad `compatible`.
- Acceso sin asignatura indicada: basta una matrícula activa, y solo en rutas que devuelven datos propios.

## Apoyos al aprendizaje (2026-12-24)
- Repaso de hoy: cinco respuestas al día, marcadas por `client_submission_id` `repaso-hoy-<día>-<pregunta>`. Máximo tres errores si hay otros temas; lo estudiado hoy espera a mañana. Lo dominado y vencido se registra como `retencion`.
- Diagnóstico que retrocede: sin sesión; el servidor rehace el camino con las respuestas recibidas. No se guarda ni cambia el mapa.
- Las notas de error solo se devuelven junto a una respuesta ya corregida como incorrecta, y nunca en la prueba final.
