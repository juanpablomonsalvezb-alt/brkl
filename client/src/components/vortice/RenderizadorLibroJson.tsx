// Renderizador declarativo del Modo Libro Editorial de Vórtice.
// Transforma cualquier CapituloLibroJson validado en páginas editoriales con fracciones
// tipográficas (inline [[n/d]] en prosa y apiladas en ecuaciones/tablas), negritas **texto**,
// figuras SVG parametrizadas y micro-pausas reflexivas.
import { Fragment, useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { BloqueLibroJson, CapituloLibroJson, PaginaLibroJson } from "@shared/libroEditorial";
import FigurasLibroSvg from "./FigurasLibroSvg";

export interface PaginaEditorialRenderizable {
  numero: number;
  tituloCorto: string;
  subtituloIndice: string;
  textoVoz: string;
  render: () => ReactNode;
}

function FracInline({ n, d }: { n: string; d: string }) {
  return (
    <span className="vx-frac-inline" aria-label={`${n} partidos en ${d}`}>
      <span className="vx-frac-inline-n">{n}</span>
      <span className="vx-frac-inline-barra" aria-hidden="true">⁄</span>
      <span className="vx-frac-inline-d">{d}</span>
    </span>
  );
}

function FracDisplay({ n, d }: { n: string; d: string }) {
  return (
    <span className="vx-frac" aria-label={`${n} partidos en ${d}`}>
      <span className="vx-frac-n">{n}</span>
      <span className="vx-frac-d">{d}</span>
    </span>
  );
}

/**
 * Interpreta notación editorial liviana:
 *  - [[n/d]] -> fracción diagonal compacta (o apilada si modo === "display")
 *  - **texto** -> negrita semántica <strong>
 */
export function renderTextoEditorial(texto: string, modoFraccion: "inline" | "display" = "inline"): ReactNode {
  const partes = texto.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g);
  return partes.map((parte, idx) => {
    if (!parte) return null;
    if (parte.startsWith("**") && parte.endsWith("**")) {
      return <strong key={idx}>{renderTextoEditorial(parte.slice(2, -2), modoFraccion)}</strong>;
    }
    if (parte.startsWith("[[") && parte.endsWith("]]")) {
      const inner = parte.slice(2, -2);
      const [n, d] = inner.split("/");
      if (n && d) {
        return modoFraccion === "display"
          ? <FracDisplay key={idx} n={n.trim()} d={d.trim()} />
          : <FracInline key={idx} n={n.trim()} d={d.trim()} />;
      }
    }
    return <Fragment key={idx}>{parte}</Fragment>;
  });
}

function PausaReflexivaBloque({ pregunta, respuesta }: { pregunta: string; respuesta: string }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <aside className="vx-libro-pausa" aria-label="Pausa de comprobación">
      <p className="vx-libro-pausa-kicker">Detente y piensa 10 segundos · Sin nota</p>
      <p className="vx-libro-pausa-pregunta">{renderTextoEditorial(pregunta)}</p>
      <button
        type="button"
        className="vx-libro-pausa-toggle vx-libro-no-print"
        aria-expanded={abierta}
        onClick={() => setAbierta((v) => !v)}
      >
        {abierta ? (
          <>Ocultar explicación <ChevronUp size={14} aria-hidden="true" /></>
        ) : (
          <>Ver explicación <ChevronDown size={14} aria-hidden="true" /></>
        )}
      </button>
      {abierta && (
        <div className="vx-libro-pausa-respuesta">
          <p>{renderTextoEditorial(respuesta)}</p>
        </div>
      )}
    </aside>
  );
}

function renderBloque(bloque: BloqueLibroJson, key: number): ReactNode {
  switch (bloque.tipo) {
    case "apertura":
      return (
        <header key={key} className="vx-libro-apertura">
          <div className="vx-libro-num-grande" aria-hidden="true">{bloque.numeroCapitulo}</div>
          <div>
            <p className="vx-libro-etiqueta-cap">{bloque.etiquetaUnidad}</p>
            <h1 className="vx-libro-h1">{bloque.titulo}</h1>
          </div>
        </header>
      );
    case "bajada":
      return <p key={key} className="vx-libro-bajada">{renderTextoEditorial(bloque.texto)}</p>;
    case "puente_doble":
      return (
        <div key={key} className="vx-libro-puente-grid">
          <section className="vx-libro-puente-box" aria-label={bloque.izquierdaTitulo}>
            <p className="vx-libro-puente-kicker">{bloque.izquierdaTitulo}</p>
            <ul className="vx-libro-puente-lista">
              {bloque.izquierdaItems.map((it, i) => <li key={i}>{renderTextoEditorial(it)}</li>)}
            </ul>
          </section>
          <section className="vx-libro-puente-box" aria-label={bloque.derechaTitulo}>
            <p className="vx-libro-puente-kicker">{bloque.derechaTitulo}</p>
            <ul className="vx-libro-puente-lista">
              {bloque.derechaItems.map((it, i) => <li key={i}>{renderTextoEditorial(it)}</li>)}
            </ul>
          </section>
        </div>
      );
    case "subtitulo":
      return <h2 key={key} className="vx-libro-h2">{bloque.texto}</h2>;
    case "subtitulo_h3":
      return <h3 key={key} className="vx-libro-h3">{bloque.texto}</h3>;
    case "parrafo":
      return <p key={key}>{renderTextoEditorial(bloque.texto)}</p>;
    case "ecuacion":
      return (
        <div key={key} className="vx-libro-ecuacion" aria-label={bloque.ariaLabel}>
          {bloque.elementos.map((el, i) => (
            <span key={i}>{renderTextoEditorial(el, "display")}</span>
          ))}
        </div>
      );
    case "figura":
      return <FigurasLibroSvg key={key} spec={bloque.figura} />;
    case "recuadro":
      return (
        <div key={key} className="vx-libro-recuadro">
          <p className="vx-libro-recuadro-titulo">{bloque.titulo}</p>
          {bloque.parrafos.map((p, i) => <p key={i}>{renderTextoEditorial(p)}</p>)}
        </div>
      );
    case "alerta":
      return (
        <div key={key} className="vx-libro-alerta">
          <p className="vx-libro-alerta-titulo">{bloque.titulo}</p>
          {bloque.parrafos.map((p, i) => <p key={i}>{renderTextoEditorial(p)}</p>)}
        </div>
      );
    case "ejemplo":
      return (
        <div key={key} className="vx-libro-ejemplo">
          <p className="vx-libro-ejemplo-kicker">{bloque.kicker}</p>
          <p className="vx-libro-ejemplo-enunciado">{renderTextoEditorial(bloque.enunciado)}</p>
          <ol className="vx-libro-pasos">
            {bloque.pasos.map((paso, idx) => (
              <li key={idx}>
                <span className="vx-libro-paso-num">{idx + 1}.</span>
                <span>{renderTextoEditorial(paso)}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case "pausa_reflexiva":
      return <PausaReflexivaBloque key={key} pregunta={bloque.pregunta} respuesta={bloque.respuesta} />;
    case "lista_numerada":
      return (
        <ol key={key} className="vx-libro-pasos" style={{ marginBottom: 22 }}>
          {bloque.items.map((item, idx) => (
            <li key={idx}>
              <span className="vx-libro-paso-num">{String(idx + 1).padStart(2, "0")}</span>
              <span>{renderTextoEditorial(item)}</span>
            </li>
          ))}
        </ol>
      );
    case "tabla":
      return (
        <table key={key} className="vx-libro-tabla">
          <thead>
            <tr>
              {bloque.columnas.map((col) => <th key={col}>{col}</th>)}
            </tr>
          </thead>
          <tbody>
            {bloque.filas.map((fila, rIdx) => (
              <tr key={rIdx}>
                {fila.map((celda, cIdx) => (
                  <td key={cIdx}>{renderTextoEditorial(celda, "display")}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "fuente":
      return <p key={key} className="vx-libro-fuente">{bloque.texto}</p>;
  }
}

export function renderizarCapituloLibro(capitulo: CapituloLibroJson): PaginaEditorialRenderizable[] {
  return capitulo.paginas.map((pagina: PaginaLibroJson) => ({
    numero: pagina.numero,
    tituloCorto: pagina.tituloCorto,
    subtituloIndice: pagina.subtituloIndice,
    textoVoz: pagina.textoVoz,
    render: () => <>{pagina.bloques.map((b, i) => renderBloque(b, i))}</>,
  }));
}
