import { Fragment, useState } from "react";
import type { AsignaturaContenido, AvanceLeccion } from "@shared/contenido";
import { tieneCapituloEditorial } from "@/data/libros/registroLibros";
import "./avance-contenido.css";

const PIEZAS = [
  ["guia", "Guía"], ["video", "Video"], ["podcast", "Podcast"], ["infografia", "Infografía"], ["presentacion", "Presentación"], ["preguntas", "10 preguntas"],
] as const satisfies readonly (readonly [keyof AvanceLeccion | "guia", string])[];

// Las guías viven en el sitio y no en la base: se consultan en su propio registro.
const tiene = (l: AvanceLeccion, k: (typeof PIEZAS)[number][0]) => (k === "guia" ? tieneCapituloEditorial(l.oaId) : l[k]);

/** Tablero de avance: todos los cursos arriba; al elegir uno, qué pieza tiene y cuál le falta a cada lección. */
export default function AvanceContenido({ filas }: { filas: AsignaturaContenido[] }) {
  const cursos = Array.from(new Map(filas.map((f) => [f.curso, f.nombreCurso])));
  const [curso, setCurso] = useState(() => new URLSearchParams(window.location.search).get("curso") ?? cursos[0][0]);
  const [soloFaltan, setSoloFaltan] = useState(false);
  const elegido = cursos.some(([id]) => id === curso) ? curso : cursos[0][0];
  const de = (id: string) => filas.filter((f) => f.curso === id);
  const incompleta = (l: AvanceLeccion) => PIEZAS.some(([k]) => !tiene(l, k));

  const elegir = (id: string) => {
    setCurso(id);
    window.history.replaceState(null, "", `?curso=${id}`);
    document.getElementById("avance-curso")?.scrollIntoView({ block: "start" });
  };

  const barras = (lecciones: AvanceLeccion[]) => PIEZAS.map(([k, nombre]) => {
    const n = lecciones.filter((l) => tiene(l, k)).length;
    return (
      <td key={k} data-t={nombre}>
        <span className="av-barra" aria-hidden="true"><i style={{ width: `${(100 * n) / lecciones.length}%` }} /></span>
        <span className="av-n">{n} de {lecciones.length}</span>
      </td>
    );
  });
  const titulos = PIEZAS.map(([k, nombre]) => <th key={k} scope="col">{nombre}</th>);

  return (
    <>
      <section aria-labelledby="avance" className="space-y-3">
        <h2 id="avance" className="text-xl">Avance por curso</h2>
        <p>Cuántas lecciones ya tienen cada pieza. Elige un curso para ver el detalle.</p>
        <div className="av-marco" tabIndex={0} role="region" aria-labelledby="avance">
          <table className="av-tabla">
            <thead><tr><th scope="col">Curso</th>{titulos}</tr></thead>
            <tbody>
              {cursos.map(([id, nombre]) => (
                <tr key={id} className={id === elegido ? "av-elegido" : undefined}>
                  <th scope="row"><button type="button" aria-pressed={id === elegido} onClick={() => elegir(id)}>{nombre}</button></th>
                  {barras(de(id).flatMap((f) => f.detalle))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="avance-curso" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="avance-curso" className="text-xl">{cursos.find(([id]) => id === elegido)![1]}, lección por lección</h2>
          <label className="flex items-center gap-2"><input type="checkbox" checked={soloFaltan} onChange={(e) => setSoloFaltan(e.target.checked)} /> Mostrar solo las incompletas</label>
        </div>
        <div className="av-marco" tabIndex={0} role="region" aria-labelledby="avance-curso">
          <table className="av-tabla av-detalle">
            <thead><tr><th scope="col">Lección</th>{titulos}</tr></thead>
            <tbody>
              {de(elegido).map((f) => {
                const visibles = f.detalle.filter((l) => !soloFaltan || incompleta(l));
                return (
                  <Fragment key={f.asignatura}>
                    <tr className="av-asignatura"><th scope="rowgroup">{f.nombreAsignatura}</th>{barras(f.detalle)}</tr>
                    {visibles.map((l) => (
                      <tr key={l.oaId}>
                        <th scope="row">{f.detalle.indexOf(l) + 1}. {l.titulo}</th>
                        {PIEZAS.map(([k]) => (
                          <td key={k}>{tiene(l, k) ? <span className="av-si"><span aria-hidden="true">✓</span><span className="sr-only">Tiene</span></span> : <span className="av-no"><span aria-hidden="true">✗</span><span className="sr-only">Falta</span></span>}</td>
                        ))}
                      </tr>
                    ))}
                    {visibles.length === 0 && <tr><td colSpan={PIEZAS.length + 1}>Completa.</td></tr>}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
