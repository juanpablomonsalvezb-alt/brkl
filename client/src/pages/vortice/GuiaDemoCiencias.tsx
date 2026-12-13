import { useRef, useState } from "react";
import { capituloLibroSchema } from "@shared/libroEditorial";
import { renderizarCapituloLibro } from "@/components/vortice/RenderizadorLibroJson";
import sistemas from "@/data/libros/cie-8b-oa5.json";
import celula from "@/data/libros/cie-8b-oa2.json";
import "./libro-guia.css";

const capitulos = new Map([sistemas, celula].map(libro =>
  [libro.oaId, renderizarCapituloLibro(capituloLibroSchema.parse(libro))] as const));

export default function GuiaDemoCiencias({ oa }: { oa: string }) {
  const [indice, seleccionar] = useState(0);
  const guia = useRef<HTMLDivElement>(null);
  const paginas = capitulos.get(oa);
  if (!paginas) return <p>Guía no disponible.</p>;
  const pagina = paginas[indice];
  function irA(n: number) {
    seleccionar(n);
    guia.current?.scrollIntoView({ block: "start" });
  }
  return (
    <div ref={guia} className="vx-libro-entorno">
      <label className="mb-4 grid gap-2">Índice de la guía
        <select className="rounded-lg border bg-white p-2" value={indice} onChange={e => irA(Number(e.target.value))}>
          {paginas.map((p,i) => <option key={p.numero} value={i}>{p.numero}. {p.tituloCorto}</option>)}
        </select>
      </label>
      <article className="vx-libro-hoja" aria-label={pagina.tituloCorto}>
        <div className="vx-libro-cornisa">{pagina.tituloCorto}</div>
        <div key={indice} className="vx-libro-cuerpo">{pagina.render()}</div>
        <footer className="vx-libro-pie">
          <button className="vx-libro-btn" disabled={!indice} onClick={() => irA(indice-1)}>Anterior</button>
          <span aria-live="polite">{pagina.numero} de {paginas.length}</span>
          <button className="vx-libro-btn" disabled={indice === paginas.length-1} onClick={() => irA(indice+1)}>Siguiente</button>
        </footer>
      </article>
    </div>
  );
}
