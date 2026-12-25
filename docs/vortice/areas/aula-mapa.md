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

## Candado de módulos y prueba final (2026-12-25)
- Un módulo está abierto si es el primero, si está aprobado o si el anterior lo está. Lo decide `server/modulosDesbloqueo.ts`; la pantalla solo lo muestra.
- En un módulo cerrado, leer, practicar, comprobar, guardar progreso y autonomía responden 403. El catálogo lo lista sin contenido (`ocultarContenido`). Administración no tiene módulos cerrados ni límite diario.
- Repaso, mapa, ensayos, juegos y diagnóstico de bases no usan el candado: sugieren, no bloquean.
- `module_exam_attempts` es de solo inserción: un intento por estudiante, módulo y día de Chile. La restricción única resuelve envíos simultáneos. Un envío incompleto no gasta el intento.
- La aprobación guarda las lecciones evaluadas, no la posición: pertenece al módulo actual que reúne más de ellas. Insertar, reordenar o renombrar módulos no la corre. Cambiar los `oa_id` sí la pierde.
- Las preguntas salen del servidor (`armarPruebaModulo`): 2 o 3 reservadas por contenido (`bank = 'evaluacion'`, que ninguna otra pantalla muestra); sin ellas, las de la lección. La evaluación de cierre no comparte contenidos con esta prueba.
- Umbral: 70 %, o 50 % con perfil neurodivergente (`UMBRAL_PRUEBA_MODULO`). El resultado informa temas por repasar, nunca qué pregunta falló.
- Pendiente: `module_games` y `module_explanations` siguen guardando el número del módulo.
