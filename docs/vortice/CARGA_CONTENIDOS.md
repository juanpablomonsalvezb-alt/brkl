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
- Se rechazan círculos y lecciones de otra asignatura.
- Solo cambian lo que el mapa sugiere. No bloquean ninguna lección.
