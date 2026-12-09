// Catálogo de Aula Universal + Modo Libro Editorial de 2.º Básico (4 asignaturas).
// Cada asignatura tiene su archivo en ./lecciones2b. Se siembra en `universal_lessons`.
import type { Client } from "@libsql/client";
import type { LeccionUniversalPublica, PuertaDetalle } from "@shared/aulaUniversal";
import type { Leccion2b, Pregunta2b } from "./lecciones2b/tipos";
import { LECCIONES_2B_MATEMATICA } from "./lecciones2b/matematica";
import { LECCIONES_2B_LENGUAJE } from "./lecciones2b/lenguaje";
import { LECCIONES_2B_CIENCIAS } from "./lecciones2b/ciencias";
import { LECCIONES_2B_HISTORIA } from "./lecciones2b/historia";

export const ASIGNATURAS_2B: readonly { slug: string; dbSlugs: readonly string[]; nombre: string; lecciones: Leccion2b[] }[] = [
  { slug: "matematica", dbSlugs: ["matematica"], nombre: "Matemática", lecciones: LECCIONES_2B_MATEMATICA },
  { slug: "lenguaje-y-comunicacion", dbSlugs: ["lenguaje-y-comunicacion", "lenguaje", "lengua-y-literatura"], nombre: "Lenguaje y Comunicación", lecciones: LECCIONES_2B_LENGUAJE },
  { slug: "ciencias-naturales", dbSlugs: ["ciencias-naturales"], nombre: "Ciencias Naturales", lecciones: LECCIONES_2B_CIENCIAS },
  { slug: "historia", dbSlugs: ["historia", "historia-geografia-ciencias-sociales"], nombre: "Historia, Geografía y Ciencias Sociales", lecciones: LECCIONES_2B_HISTORIA },
];

export const VERSION_CATALOGO_2B = 1;

function construirPuertas(titulo: string, objetivo: string): Record<"video" | "podcast" | "presentacion" | "explorar", PuertaDetalle> {
  return {
    video: { tipo: "video", etiqueta: "Video", duracion: "3 min", descripcion: titulo, transcripcion: objetivo, mediaUrl: null },
    podcast: { tipo: "podcast", etiqueta: "Audio", duracion: "3 min", descripcion: titulo, transcripcion: objetivo, mediaUrl: null },
    presentacion: { tipo: "presentacion", etiqueta: "Guía visual", duracion: "4 min", descripcion: titulo, transcripcion: objetivo, mediaUrl: null },
    explorar: {
      tipo: "explorar",
      etiqueta: "Explorar",
      duracion: "5 min",
      descripcion: `Explora paso a paso ${titulo} en el Modo Libro Editorial.`,
      transcripcion: objetivo,
    },
  };
}

/** Arma el payload público campo por campo: nunca copia `correcta` ni `explicacion`. */
export function aLeccionPublica2b(def: Leccion2b, asignatura: string): LeccionUniversalPublica {
  const publica = (p: Pregunta2b, sufijo: string) => ({
    id: `${def.oaId}-${sufijo}`,
    enunciado: p.enunciado,
    alternativas: p.alternativas.map((texto, i) => ({ id: "abc"[i], texto })),
  });
  const [p1, p2] = def.practica;
  const [c1, c2, c3] = def.comprobacion;
  return {
    oaId: def.oaId,
    codigo: def.codigo,
    titulo: def.titulo,
    modulo: def.modulo,
    curso: "2.º Básico",
    asignatura,
    prioridad: "nucleo_examen",
    objetivo: def.objetivo,
    tiempoEstimadoMin: 15,
    vocabulario: def.vocabulario,
    microTramos: [def.microTramo],
    ejemploResuelto: def.ejemplo,
    puertaSugerida: "explorar",
    puertas: construirPuertas(def.titulo, def.objetivo),
    apoyos: {
      mapaMental: def.vocabulario.map((v) => ({ nodo: v.termino, detalle: v.definicion })),
      infografiaResumen: [def.objetivo, def.ejemplo.errorFrecuente],
      tarjetas: def.tarjetas,
    },
    preguntaDiagnostico: publica(def.diagnostico, "d1"),
    ejerciciosPractica: [
      { ...publica(p1, "p1"), pistas: p1.pistas },
      { ...publica(p2, "p2"), pistas: p2.pistas },
    ],
    ejerciciosComprobacion: [publica(c1, "c1"), publica(c2, "c2"), publica(c3, "c3")],
  };
}

export async function sembrarLecciones2bSql(
  c: Pick<Client, "execute">,
): Promise<{ sembradas: number; asignaturasActivadas: string[] }> {
  const lsRows = (
    await c.execute(
      `SELECT ls.id, s.slug
       FROM level_subjects ls
       JOIN subjects s ON s.id = ls.subject_id
       WHERE ls.level_id = '2b'`,
    )
  ).rows;
  const lsBySlug = new Map(lsRows.map((r) => [String(r.slug).toLowerCase(), String(r.id)]));

  const ahora = Math.floor(Date.now() / 1000);
  let sembradas = 0;
  const activadas: string[] = [];

  for (const asig of ASIGNATURAS_2B) {
    const lsId = asig.dbSlugs.map((s) => lsBySlug.get(s)).find(Boolean);
    if (!lsId || asig.lecciones.length === 0) continue;
    for (let idx = 0; idx < asig.lecciones.length; idx++) {
      const def = asig.lecciones[idx];
      const payload = JSON.stringify(aLeccionPublica2b(def, asig.nombre));
      const orden = idx + 1;
      await c.execute({
        sql: `INSERT INTO universal_lessons
                (id, oa_id, level_subject_id, learning_objective_id, knowledge_item_id, version, sort_order, payload_json, updated_at)
              VALUES (?, ?, ?, NULL, NULL, ?, ?, ?, ?)
              ON CONFLICT(oa_id) DO UPDATE SET level_subject_id = excluded.level_subject_id, version = excluded.version,
                sort_order = excluded.sort_order, payload_json = excluded.payload_json, updated_at = excluded.updated_at`,
        args: [`ul-${def.oaId}`, def.oaId, lsId, VERSION_CATALOGO_2B, orden, payload, ahora],
      });
      sembradas++;
    }
    await c.execute({ sql: "UPDATE level_subjects SET delivery_mode = 'aula_universal' WHERE id = ?", args: [lsId] });
    activadas.push(lsId);
  }

  return { sembradas, asignaturasActivadas: activadas };
}
