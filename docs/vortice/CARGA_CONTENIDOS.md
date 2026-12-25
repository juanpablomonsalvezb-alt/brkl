# Carga de contenidos de Vórtice

Desde la semana del 11 de enero de 2027. Qué va en cada lugar y cómo entra. El estado por curso se ve en
`/vortice/contenido` (cuenta de administración).

| Contenido | Dónde lo ve el estudiante | Cómo se carga |
|---|---|---|
| Lección (objetivo, vocabulario, tramos, ejemplo, tarjetas) | Aula, Aprendo | `server/lecciones<curso>/<asignatura>.ts` y siembra del catálogo |
| Libro oficial | Aula, Aprendo | `client/src/data/libros/` y `client/src/data/libros-mineduc/<curso>.json` |
| Videos, podcast e infografías | Aula, Aprendo | Fábrica Multimedia: `piloto/flujo-multimedia.txt` |
| Diagnóstico, práctica guiada y comprobación | Aula y prueba final | Dentro de cada lección: 1, 2 y 3 preguntas |
| Banco de preguntas | Autonomía (10 por tema) y ensayos | `/vortice/contenido`, archivo JSON |
| Por qué falla cada alternativa | Practico, Compruebo y repasos, solo al elegirla | `/vortice/contenido`, `errores` |
| «Explícalo con tus palabras» | Antes de la prueba final del módulo | `/vortice/contenido`, `explicaciones`. Sin cargar, usa una pregunta general |
| Bases de cursos anteriores | Botón «Buscar qué me falta», al fallar | `/vortice/contenido`, `prerrequisitos` |
| Repaso de hoy | Inicio | Nada: usa las preguntas del mapa |
| Palabras para juegos | Aula, Actividades didácticas | Automático con el vocabulario de cada lección; se suman más en `/vortice/contenido` |

## Orden

1. Lecciones de la asignatura y botón «Activar mapas» en `/vortice/contenido`: conecta sus preguntas de práctica
   y de Comprueba con «Lo que sé». Si después se agregan lecciones, se pulsa de nuevo; la evidencia se conserva.
   También se pulsa («Actualizar mapas») tras corregir una pregunta de una lección: el mapa guarda su propia copia.
2. Preguntas. Con 10 de alternativas en un tema se activa su práctica de autonomía. Con una o más hay ensayo.
3. Multimedia, en cualquier momento.

## Archivo de preguntas

Hasta 200 por archivo. La pantalla ofrece un ejemplo. Primero revisa sin escribir y después se publica.

- `id`: único y permanente. Repetir un archivo no duplica ni modifica lo ya publicado.
- `oaId`: el de la lección, por ejemplo `mat-8b-oa1`.
- `familia` y `variante`: preguntas que miden lo mismo comparten familia y cambian el número de variante.
- `tipo`: `alternativas` (por defecto), `numerica`, `respuesta_corta` u `ordenar_pasos`.
- `fuenteMineduc`: texto y página de origen. Obligatorio.

## Dependencias entre lecciones

El mismo archivo acepta `prerrequisitos`, con o sin preguntas:
`{ "leccion": "mat-8b-oa3", "requiere": ["mat-8b-oa1"], "motivo": "..." }`.

- Reemplaza las dependencias de esa lección; `requiere: []` las quita. Las demás no cambian.
- Se rechazan círculos.
- `requiere` también acepta lecciones de cursos anteriores (por ejemplo `mat-7b-oa1`), de cualquier asignatura. Esas no entran al mapa: las usa el diagnóstico que busca la base que falta.
- Solo cambian lo que el mapa sugiere. No bloquean ninguna lección.

## Palabras para juegos

Rosco, conecta parejas, clasificador y sopa de letras se arman solos con el vocabulario de las lecciones. Un módulo con
menos de 6 palabras suma las de módulos anteriores. Matemática no usa estos juegos. Para agregar palabras, el mismo
archivo acepta `palabras`, con o sin preguntas:
`{ "leccion": "cie-8b-oa1", "fuenteMineduc": "...", "lista": [{ "termino": "Célula", "definicion": "...", "ejemplo": "..." }] }`.

- La lista reemplaza las palabras cargadas antes en esa lección; `lista: []` las quita. El vocabulario de la lección no cambia.
- `ejemplo` es opcional: con tres ejemplos en el módulo aparece el clasificador.
- La sopa usa solo términos de una palabra, sin ñ y de 3 a 12 letras.
- Los juegos no ponen nota ni bloquean. Se guarda lo que el estudiante falló para que vuelva a aparecer primero.

## Por qué falla cada alternativa

`errores`: `{ "pregunta": "8b-mat-oa1-001", "alternativas": { "A": "Olvidaste el signo..." } }`.

- Una frase por alternativa incorrecta; no hace falta cubrirlas todas. Explica el error sin decir la respuesta.
- Sirve para las preguntas de práctica y Comprueba de cada lección (con el mapa activo) y para las del banco. Las del diagnóstico no: van en la prueba final.
- Reemplaza las notas de esa pregunta; `alternativas: {}` las quita. Si corriges una pregunta, revisa también sus notas.

## Explícalo con tus palabras

`explicaciones`: `{ "modulo": 1, "pregunta": "...", "pauta": ["...", "..."] }`. `modulo` es su posición en el índice del Aula,
la misma de «Prueba final Módulo N». El estudiante ve la pauta, y el tutor la recibe junto al texto en su bandeja. No bloquea la prueba.

## Archivos por asignatura

Los paquetes listos viven en `docs/vortice/contenido/<curso>/<asignatura>.json`, en el mismo formato.

- Pauta por lección: 10 preguntas de práctica con pistas y nota en cada alternativa incorrecta, y 3 de `banco: "evaluacion"`
  reservadas para la prueba final. Con 2 o más, la prueba usa esas (hasta 3) y deja de repetir las de la lección. Por asignatura: bases y una explicación por módulo.
- `npx tsx script/paquetes-contenido.check.ts` publica cada paquete en una base temporal y revisa la pauta.
- `npx tsx script/cargar-contenido.ts <archivo>` revisa contra la base de `TURSO_DATABASE_URL`; con `--aplicar` publica. Respaldo antes.

| Curso | Asignatura | Preguntas | Guías |
|---|---|---|---|
| 4.º medio | Matemática | 30 de práctica y 9 de prueba | 3, de 9 páginas |
| 4.º medio | Educación Ciudadana | 50 de práctica y 15 de prueba | 5, de 9 páginas |
| 4.º medio | Filosofía | 40 de práctica y 12 de prueba | 4, de 9 páginas |
| 4.º medio | Ciencias para la Ciudadanía | 20 de práctica y 6 de prueba | 2, de 9 páginas |
| 4.º medio | Lengua y Literatura | 30 de práctica y 9 de prueba | 3, de 9 páginas |
| 4.º medio | Inglés | 30 de práctica y 9 de prueba | 3, de 9 páginas |
| 3.º medio | Matemática | 30 de práctica y 9 de prueba | 3, de 9 páginas |
| 3.º medio | Ciencias para la Ciudadanía | 40 de práctica y 12 de prueba | 4, de 9 páginas |
| 3.º medio | Educación Ciudadana | 60 de práctica y 18 de prueba | 6, de 9 páginas |
| 3.º medio | Filosofía | 40 de práctica y 12 de prueba | 4, de 9 páginas |
| 3.º medio | Lengua y Literatura | 40 de práctica y 12 de prueba | 4, de 9 páginas |
| 3.º medio | Inglés | 30 de práctica y 9 de prueba | 3, de 9 páginas |
