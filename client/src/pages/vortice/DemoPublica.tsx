import { useEffect, useState } from "react";
import { capituloLibroSchema } from "@shared/libroEditorial";
import { renderizarCapituloLibro } from "@/components/vortice/RenderizadorLibroJson";
import fracciones from "@/data/libros/mat-5b-oa7.json";
import "./vortice-editorial.css";
import "./vortice.css";
import "./libro-guia.css";

const paginas = renderizarCapituloLibro(capituloLibroSchema.parse(fracciones));

export default function DemoPublica() {
  const [indice, setIndice] = useState(0);
  const pagina = paginas[indice];

  useEffect(() => {
    const anterior = document.title;
    document.title = "Demo de Vórtice · Instituto Barkley";
    return () => { document.title = anterior; };
  }, []);

  function irA(destino: number) {
    setIndice(destino);
    window.scrollTo(0, 0);
  }

  return (
    <main className="vx-editorial vx-libro-entorno min-h-screen">
      <header className="mx-auto w-full max-w-4xl px-4 py-5">
        <a href="/" className="text-sm underline">Volver a Instituto Barkley</a>
        <h1 className="vx-serif mt-4 text-3xl">Vórtice · Aula de muestra</h1>
        <p>Matemática de {fracciones.curso}. Recorre la guía de fracciones a tu ritmo.</p>
        <label className="mt-4 flex flex-wrap items-center gap-2">Índice de la guía
          <select className="max-w-full rounded border bg-white p-2" value={indice} onChange={e => irA(Number(e.target.value))}>
            {paginas.map((p, i) => <option key={p.numero} value={i}>{p.numero}. {p.tituloCorto}</option>)}
          </select>
        </label>
      </header>
      <div className="vx-libro-escenario">
        <article className="vx-libro-hoja" data-escala="normal" aria-label={pagina.tituloCorto}>
          <div className="vx-libro-cornisa"><span>{fracciones.asignatura}</span><span>{pagina.tituloCorto}</span></div>
          <div key={indice} className="vx-libro-cuerpo">{pagina.render()}</div>
          <footer className="vx-libro-pie">
            <button className="vx-libro-btn" disabled={!indice} onClick={() => irA(indice - 1)}>Anterior</button>
            <span aria-live="polite">{pagina.numero} de {paginas.length}</span>
            {indice < paginas.length - 1
              ? <button className="vx-libro-btn vx-libro-btn-primario" onClick={() => irA(indice + 1)}>Siguiente</button>
              : <a className="vx-libro-btn" href="/">Volver al colegio</a>}
          </footer>
        </article>
      </div>
    </main>
  );
}
