// Catálogo de Aula Universal + Modo Libro Editorial de 3.º Medio (6 asignaturas).
// Cada asignatura tiene su archivo en ./lecciones3m. Se siembra en `universal_lessons`.
import type { Client } from "@libsql/client";
import type { LeccionUniversalPublica, PuertaDetalle } from "@shared/aulaUniversal";
import type { Leccion3m, Pregunta3m } from "./lecciones3m/tipos";
import { LECCIONES_3M_MATEMATICA } from "./lecciones3m/matematica";
import { LECCIONES_3M_LENGUAJE } from "./lecciones3m/lenguaje";
import { LECCIONES_3M_CIENCIAS } from "./lecciones3m/ciencias";
import { LECCIONES_3M_CIUDADANA } from "./lecciones3m/ciudadana";
import { LECCIONES_3M_FILOSOFIA } from "./lecciones3m/filosofia";
import { LECCIONES_3M_INGLES } from "./lecciones3m/ingles";

export const ASIGNATURAS_3M: readonly { slug: string; dbSlugs: readonly string[]; nombre: string; lecciones: Leccion3m[] }[] = [
  { slug: "matematica", dbSlugs: ["matematica"], nombre: "Matemática", lecciones: LECCIONES_3M_MATEMATICA },
  { slug: "lengua-y-literatura", dbSlugs: ["lengua-y-literatura"], nombre: "Lengua y Literatura", lecciones: LECCIONES_3M_LENGUAJE },
  { slug: "ciencias-para-la-ciudadania", dbSlugs: ["ciencias-para-la-ciudadania", "ciencias-naturales"], nombre: "Ciencias para la Ciudadanía", lecciones: LECCIONES_3M_CIENCIAS },
  { slug: "educacion-ciudadana", dbSlugs: ["educacion-ciudadana"], nombre: "Educación Ciudadana", lecciones: LECCIONES_3M_CIUDADANA },
  { slug: "filosofia", dbSlugs: ["filosofia"], nombre: "Filosofía", lecciones: LECCIONES_3M_FILOSOFIA },
  { slug: "ingles", dbSlugs: ["ingles"], nombre: "Inglés", lecciones: LECCIONES_3M_INGLES },
];

export const VERSION_CATALOGO_3M = 1;

function construirPuertas(titulo: string, objetivo: string): Record<"video" | "podcast" | "presentacion" | "explorar", PuertaDetalle> {
  return {
    video: { tipo: "video", etiqueta: "Video", duracion: "4 min", descripcion: titulo, transcripcion: objetivo, mediaUrl: null },
    podcast: { tipo: "podcast", etiqueta: "Audio", duracion: "4 min", descripcion: titulo, transcripcion: objetivo, mediaUrl: null },
    presentacion: { tipo: "presentacion", etiqueta: "Guía visual", duracion: "5 min", descripcion: titulo, transcripcion: objetivo, mediaUrl: null },
    explorar: {
      tipo: "explorar",
      etiqueta: "Explorar",
      duracion: "6 min",
      descripcion: `Explora los conceptos centrales de ${titulo} en el Modo Libro Editorial.`,
      transcripcion: objetivo,
    },
  };
}

/** Arma el payload público campo por campo: nunca copia `correcta` ni `explicacion`. */
export function aLeccionPublica3m(def: Leccion3m, asignatura: string): LeccionUniversalPublica {
  const publica = (p: Pregunta3m, sufijo: string) => ({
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
    curso: "3.º Medio",
    asignatura,
    prioridad: "nucleo_examen",
    objetivo: def.objetivo,
    tiempoEstimadoMin: 20,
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

export async function sembrarLecciones3mSql(
  c: Pick<Client, "execute">,
): Promise<{ sembradas: number; asignaturasActivadas: string[] }> {
  const lsRows = (
    await c.execute(
      `SELECT ls.id, s.slug
       FROM level_subjects ls
       JOIN subjects s ON s.id = ls.subject_id
       WHERE ls.level_id = '3m'`,
    )
  ).rows;
  const lsBySlug = new Map(lsRows.map((r) => [String(r.slug).toLowerCase(), String(r.id)]));

  const ahora = Math.floor(Date.now() / 1000);
  let sembradas = 0;
  const activadas: string[] = [];

  for (const asig of ASIGNATURAS_3M) {
    const lsId = asig.dbSlugs.map((s) => lsBySlug.get(s)).find(Boolean);
    if (!lsId || asig.lecciones.length === 0) continue;
    for (let idx = 0; idx < asig.lecciones.length; idx++) {
      const def = asig.lecciones[idx];
      const payload = JSON.stringify(aLeccionPublica3m(def, asig.nombre));
      const orden = idx + 1;
      await c.execute({
        sql: `INSERT INTO universal_lessons
                (id, oa_id, level_subject_id, learning_objective_id, knowledge_item_id, version, sort_order, payload_json, updated_at)
              VALUES (?, ?, ?, NULL, NULL, ?, ?, ?, ?)
              ON CONFLICT(oa_id) DO UPDATE SET level_subject_id = excluded.level_subject_id, version = excluded.version,
                sort_order = excluded.sort_order, payload_json = excluded.payload_json, updated_at = excluded.updated_at`,
        args: [`ul-${def.oaId}`, def.oaId, lsId, VERSION_CATALOGO_3M, orden, payload, ahora],
      });
      sembradas++;
    }
    await c.execute({ sql: "UPDATE level_subjects SET delivery_mode = 'aula_universal' WHERE id = ?", args: [lsId] });
    activadas.push(lsId);
  }

  return { sembradas, asignaturasActivadas: activadas };
}
