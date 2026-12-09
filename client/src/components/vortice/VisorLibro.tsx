import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  List,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";
import type { PDFDocumentProxy } from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import type { SubtemaLibro, UnidadIndiceLibro } from "@shared/libroMineduc";
import "./visor-libro.css";

// Worker empaquetado localmente por Vite (sin depender de CDN externo).
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface VisorLibroProps {
  /** URL del PDF (null cuando solo se ofrece referencia al portal oficial MINEDUC). */
  pdfUrl: string | null;
  /** Enlace oficial de respaldo (Currículum Nacional / Catálogo MINEDUC). */
  enlaceOficial: string;
  /** Título del libro escolar. */
  titulo: string;
  /** Código o editorial para contexto del estudiante. */
  subtituloLibro?: string;
  /** Nombre de la unidad y lección actuales. */
  unidadActual: string;
  leccionActual: string;
  /** Rango en páginas IMPRESAS correspondiente al OA/lección actual. */
  paginaInicial: number;
  paginaFinal: number;
  /** Total de páginas impresas del tomo (ej. 144). */
  paginasImpresas: number;
  /** Desfase fijo: paginaPdf = paginaImpresa + desfase. */
  desfase: number;
  /** Subtemas clicables dentro de la lección actual. */
  subtemas?: SubtemaLibro[];
  /** Unidades completas del tomo (para el modo "Libro completo"). */
  unidades?: UnidadIndiceLibro[];
}

function PdfCanvasPage({
  pdfDoc,
  paginaImpresa,
  desfase,
  escala,
  claseExtra,
  enLeccion,
  anchoBase,
}: {
  pdfDoc: PDFDocumentProxy;
  paginaImpresa: number;
  desfase: number;
  escala: number;
  claseExtra?: string;
  enLeccion: boolean;
  anchoBase: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cargandoPag, setCargandoPag] = useState(true);

  useEffect(() => {
    let cancelado = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    const paginaPdf = paginaImpresa + desfase;
    if (paginaPdf < 1 || paginaPdf > pdfDoc.numPages) {
      setCargandoPag(false);
      return;
    }

    setCargandoPag(true);
    pdfDoc
      .getPage(paginaPdf)
      .then((page) => {
        if (cancelado || !canvasRef.current) return;
        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = (anchoBase / baseViewport.width) * escala;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: fitScale });
        const hiDpiViewport = page.getViewport({ scale: fitScale * dpr });

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = Math.floor(hiDpiViewport.width);
        canvas.height = Math.floor(hiDpiViewport.height);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        renderTask = page.render({ canvasContext: ctx, viewport: hiDpiViewport, canvas });
        return renderTask.promise.then(() => {
          if (!cancelado) setCargandoPag(false);
        });
      })
      .catch((err: unknown) => {
        if (cancelado) return;
        const name = (err as { name?: string })?.name;
        if (name !== "RenderingCancelledException") {
          setCargandoPag(false);
        }
      });

    return () => {
      cancelado = true;
      try {
        renderTask?.cancel();
      } catch {
        // Ignorar cancelación limpia
      }
    };
  }, [pdfDoc, paginaImpresa, desfase, escala, anchoBase]);

  return (
    <div className={`vl-page-frame ${claseExtra ?? ""} ${enLeccion ? "en-leccion" : ""}`}>
      <canvas
        ref={canvasRef}
        className="vl-page-canvas"
        aria-label={`Página impresa ${paginaImpresa} del libro`}
        style={{ opacity: cargandoPag ? 0.55 : 1, transition: "opacity 0.16s ease" }}
      />
      <span className="vl-page-badge">Pág. {paginaImpresa}</span>
    </div>
  );
}

function MiniaturaPagina({
  pdfDoc,
  paginaImpresa,
  desfase,
  activa,
  onIr,
}: {
  pdfDoc: PDFDocumentProxy;
  paginaImpresa: number;
  desfase: number;
  activa: boolean;
  onIr: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelado = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;
    const paginaPdf = paginaImpresa + desfase;
    if (paginaPdf < 1 || paginaPdf > pdfDoc.numPages) return;

    pdfDoc
      .getPage(paginaPdf)
      .then((page) => {
        if (cancelado || !canvasRef.current) return;
        const base = page.getViewport({ scale: 1 });
        const vp = page.getViewport({ scale: 112 / base.width });
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        canvas.width = Math.floor(vp.width);
        canvas.height = Math.floor(vp.height);
        renderTask = page.render({ canvasContext: ctx, viewport: vp, canvas });
        return renderTask.promise;
      })
      .catch(() => {
        // Ignorar cancelaciones al cambiar de pestaña
      });

    return () => {
      cancelado = true;
      try {
        renderTask?.cancel();
      } catch {
        // noop
      }
    };
  }, [pdfDoc, paginaImpresa, desfase]);

  return (
    <button
      type="button"
      className={`vl-thumb-btn ${activa ? "activo" : ""}`}
      onClick={onIr}
      aria-label={`Ir a página ${paginaImpresa}`}
      aria-current={activa ? "page" : undefined}
    >
      <canvas ref={canvasRef} className="vl-thumb-canvas" />
      <span className="vl-thumb-num">Pág. {paginaImpresa}</span>
    </button>
  );
}

export default function VisorLibro({
  pdfUrl,
  enlaceOficial,
  titulo,
  subtituloLibro,
  unidadActual,
  leccionActual,
  paginaInicial,
  paginaFinal,
  paginasImpresas,
  desfase,
  subtemas = [],
  unidades = [],
}: VisorLibroProps) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [cargandoDoc, setCargandoDoc] = useState(Boolean(pdfUrl));
  const [errorDoc, setErrorDoc] = useState<string | null>(null);

  // Opción C: por defecto "leccion" (rango acotado); botón opcional "completo"
  const [modo, setModo] = useState<"leccion" | "completo">("leccion");
  const [paginaActual, setPaginaActual] = useState<number>(paginaInicial);
  const [inputPag, setInputPag] = useState<string>(String(paginaInicial));
  const [zoom, setZoom] = useState<number>(1);
  const [panelAbierto, setPanelAbierto] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : false,
  );
  const [tabPanel, setTabPanel] = useState<"indice" | "miniaturas">("indice");
  const [pantallaCompleta, setPantallaCompleta] = useState<boolean>(false);
  const [animDir, setAnimDir] = useState<"next" | "prev" | null>(null);
  const [anchoContenedor, setAnchoContenedor] = useState<number>(860);

  // Al cambiar de lección (props), reubicar automáticamente al inicio del nuevo OA en modo lección.
  useEffect(() => {
    setModo("leccion");
    setPaginaActual(paginaInicial);
    setInputPag(String(paginaInicial));
  }, [paginaInicial, paginaFinal, pdfUrl]);

  // Responsivo y ancho disponible para ajustar la página con nitidez.
  useEffect(() => {
    const actualizar = () => {
      if (stageRef.current) {
        setAnchoContenedor(stageRef.current.clientWidth);
      }
    };
    actualizar();
    window.addEventListener("resize", actualizar);
    return () => window.removeEventListener("resize", actualizar);
  }, [panelAbierto, pantallaCompleta]);

  // Estado de Fullscreen
  useEffect(() => {
    const onFs = () => setPantallaCompleta(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // Carga bajo demanda con pdf.js (HTTP Range Requests; nunca descarga todo el tomo de una vez).
  const cargarDocumento = useCallback(() => {
    if (!pdfUrl) {
      setPdfDoc(null);
      setCargandoDoc(false);
      setErrorDoc(null);
      return () => {};
    }
    let cancelado = false;
    setCargandoDoc(true);
    setErrorDoc(null);

    const loadingTask = pdfjsLib.getDocument({
      url: pdfUrl,
      disableAutoFetch: true,
      disableStream: false,
      rangeChunkSize: 65536,
    });

    loadingTask.promise
      .then((doc) => {
        if (cancelado) {
          doc.destroy();
          return;
        }
        setPdfDoc(doc);
        setCargandoDoc(false);
      })
      .catch((err: unknown) => {
        if (cancelado) return;
        setErrorDoc(
          err instanceof Error
            ? "No pudimos cargar las páginas del libro en este momento."
            : "Error al abrir el libro digital.",
        );
        setCargandoDoc(false);
      });

    return () => {
      cancelado = true;
      loadingTask.destroy().catch(() => {});
    };
  }, [pdfUrl]);

  useEffect(() => {
    const cleanup = cargarDocumento();
    return () => {
      cleanup();
    };
  }, [cargarDocumento]);

  useEffect(() => {
    return () => {
      pdfDoc?.destroy().catch(() => {});
    };
  }, [pdfDoc]);

  const minPag = modo === "leccion" ? paginaInicial : 1;
  const maxPag = modo === "leccion" ? paginaFinal : paginasImpresas;

  const irAPagina = useCallback(
    (destino: number, dir?: "next" | "prev") => {
      const clamped = Math.max(minPag, Math.min(maxPag, destino));
      if (dir) {
        setAnimDir(dir);
        window.setTimeout(() => setAnimDir(null), 290);
      }
      setPaginaActual(clamped);
      setInputPag(String(clamped));
    },
    [minPag, maxPag],
  );

  const siguiente = useCallback(() => {
    if (paginaActual < maxPag) {
      irAPagina(paginaActual + 1, "next");
    }
  }, [paginaActual, maxPag, irAPagina]);

  const anterior = useCallback(() => {
    if (paginaActual > minPag) {
      irAPagina(paginaActual - 1, "prev");
    }
  }, [paginaActual, minPag, irAPagina]);

  // Atajos de teclado (flechas, zoom, Escape).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        siguiente();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        anterior();
      } else if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(1.8, +(z + 0.15).toFixed(2)));
      } else if (e.key === "-") {
        setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [siguiente, anterior]);

  const alternarModo = (nuevo: "leccion" | "completo") => {
    setModo(nuevo);
    if (nuevo === "leccion") {
      const destino = paginaActual < paginaInicial || paginaActual > paginaFinal ? paginaInicial : paginaActual;
      setPaginaActual(destino);
      setInputPag(String(destino));
    }
  };

  const toggleFullscreen = () => {
    if (!shellRef.current) return;
    if (!document.fullscreenElement) {
      shellRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const enRangoLeccion = paginaActual >= paginaInicial && paginaActual <= paginaFinal;
  const totalTramo = Math.max(1, maxPag - minPag + 1);
  const posRelativa = Math.max(1, paginaActual - minPag + 1);
  const pctProgreso = Math.min(100, Math.round((posRelativa / totalTramo) * 100));

  // Subtema activo según la página actual
  const subtemaActivoIdx = useMemo(() => {
    let idx = -1;
    for (let i = 0; i < subtemas.length; i++) {
      if (paginaActual >= subtemas[i].pagina) idx = i;
    }
    return idx;
  }, [subtemas, paginaActual]);

  // Miniaturas acotadas a una ventana cómoda alrededor de la página actual (máx. 18 páginas a la vez)
  const paginasMiniaturas = useMemo(() => {
    if (modo === "leccion") {
      const arr: number[] = [];
      for (let p = paginaInicial; p <= paginaFinal; p++) arr.push(p);
      return arr;
    }
    const ini = Math.max(1, paginaActual - 6);
    const fin = Math.min(paginasImpresas, ini + 15);
    const arr: number[] = [];
    for (let p = ini; p <= fin; p++) arr.push(p);
    return arr;
  }, [modo, paginaInicial, paginaFinal, paginaActual, paginasImpresas]);

  const anchoBasePagina = useMemo(() => {
    const libre = Math.max(280, anchoContenedor - 44);
    const tope = pantallaCompleta ? 860 : 720;
    return Math.min(tope, libre);
  }, [anchoContenedor, pantallaCompleta]);

  // Estado cuando no hay PDF alojado (licencia pendiente -> referencia limpia al portal oficial)
  if (!pdfUrl) {
    return (
      <section className="vl-shell" aria-label={`Referencia al ${titulo}`}>
        <div className="vl-topbar">
          <div className="vl-brand">
            <span className="vl-brand-kicker">{unidadActual}</span>
            <h2 className="vl-brand-titulo">{titulo}</h2>
          </div>
        </div>
        <div className="vl-estado-box">
          <BookOpen size={36} style={{ color: "#1A4B8C" }} aria-hidden="true" />
          <h3 className="vl-estado-titulo">
            {leccionActual} · Páginas {paginaInicial} a {paginaFinal}
          </h3>
          <p className="vl-estado-desc">
            Este tomo corresponde al Texto del Estudiante oficial del MINEDUC ({subtituloLibro ?? "edición oficial"}).
            Para respetar los derechos editoriales, puedes abrirlo directamente en el portal oficial de Currículum
            Nacional y ubicarte en las páginas <strong>{paginaInicial} a {paginaFinal}</strong>.
          </p>
          {subtemas.length > 0 && (
            <div style={{ width: "100%", textAlign: "left", background: "#FFFFFF", border: "1px solid #E5DFD4", borderRadius: 12, padding: 14 }}>
              <p className="vl-sec-label">Dónde encontrar cada subtema en el libro</p>
              <ul style={{ margin: "6px 0 0", paddingLeft: 18, fontSize: 13.5, lineHeight: 1.6 }}>
                {subtemas.map((s) => (
                  <li key={s.titulo}>
                    {s.titulo} (pág. {s.pagina})
                  </li>
                ))}
              </ul>
            </div>
          )}
          <a
            href={enlaceOficial}
            target="_blank"
            rel="noopener noreferrer"
            className="vl-btn vl-btn-primario"
            style={{ textDecoration: "none", padding: "0 16px", height: 38 }}
          >
            <ExternalLink size={15} />
            Abrir en Currículum Nacional (MINEDUC)
          </a>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={shellRef}
      className="vl-shell"
      aria-label={`Visor de ${titulo}`}
    >
      <header className="vl-topbar">
        <div className="vl-brand">
          <span className="vl-brand-kicker">
            {unidadActual} · {subtituloLibro ?? "Texto escolar"}
          </span>
          <h2 className="vl-brand-titulo">{titulo}</h2>
        </div>

        <div className="vl-modo-switch" role="group" aria-label="Alcance de lectura del libro">
          <button
            type="button"
            className={`vl-modo-btn ${modo === "leccion" ? "activo" : ""}`}
            onClick={() => alternarModo("leccion")}
            aria-pressed={modo === "leccion"}
          >
            Tu lección (págs. {paginaInicial}-{paginaFinal})
          </button>
          <button
            type="button"
            className={`vl-modo-btn ${modo === "completo" ? "activo" : ""}`}
            onClick={() => alternarModo("completo")}
            aria-pressed={modo === "completo"}
          >
            Libro completo ({paginasImpresas} págs.)
          </button>
        </div>

        <div className="vl-controles">
          <button
            type="button"
            className={`vl-btn ${panelAbierto ? "activo" : ""}`}
            onClick={() => setPanelAbierto((v) => !v)}
            aria-label={panelAbierto ? "Ocultar índice lateral" : "Mostrar índice lateral"}
            title="Índice y miniaturas"
          >
            <List size={15} />
            <span>Índice</span>
          </button>

          <button
            type="button"
            className="vl-btn"
            onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}
            aria-label="Alejar"
            disabled={zoom <= 0.7}
          >
            <ZoomOut size={15} />
          </button>
          <span className="vl-zoom-pill" aria-live="polite">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            className="vl-btn"
            onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.15).toFixed(2)))}
            aria-label="Acercar"
            disabled={zoom >= 1.8}
          >
            <ZoomIn size={15} />
          </button>
          {zoom !== 1 && (
            <button
              type="button"
              className="vl-btn"
              onClick={() => setZoom(1)}
              aria-label="Restablecer zoom a 100%"
              title="Ajustar"
            >
              <RotateCcw size={14} />
            </button>
          )}

          <button
            type="button"
            className={`vl-btn ${pantallaCompleta ? "activo" : "vl-btn-primario"}`}
            onClick={toggleFullscreen}
            aria-label={pantallaCompleta ? "Salir de pantalla completa" : "Ver en pantalla completa"}
            title={pantallaCompleta ? "Salir de pantalla completa (Esc)" : "Ver en pantalla completa"}
          >
            {pantallaCompleta ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            <span>{pantallaCompleta ? "Salir" : "Pantalla completa"}</span>
          </button>
        </div>
      </header>

      {modo === "completo" && !enRangoLeccion && (
        <div className="vl-banner-fuera" role="status">
          <span>
            Estás hojeando fuera de tu lección actual (<strong>{leccionActual}</strong> corresponde a las páginas{" "}
            <strong>{paginaInicial} a {paginaFinal}</strong>).
          </span>
          <button
            type="button"
            className="vl-btn vl-btn-primario"
            onClick={() => irAPagina(paginaInicial, "prev")}
          >
            Volver a mi lección (pág. {paginaInicial})
          </button>
        </div>
      )}

      <div className={`vl-body ${panelAbierto ? "" : "sin-panel"}`}>
        {panelAbierto && (
          <aside className="vl-sidebar" aria-label="Mapa del libro y miniaturas">
            <div className="vl-sidebar-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tabPanel === "indice"}
                className={`vl-stab ${tabPanel === "indice" ? "activo" : ""}`}
                onClick={() => setTabPanel("indice")}
              >
                Mapa del libro
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tabPanel === "miniaturas"}
                className={`vl-stab ${tabPanel === "miniaturas" ? "activo" : ""}`}
                onClick={() => setTabPanel("miniaturas")}
              >
                Miniaturas
              </button>
            </div>

            <div className="vl-sidebar-scroll">
              {tabPanel === "indice" ? (
                <>
                  <div className="vl-tramo-card">
                    <span className="vl-tramo-etiqueta">Tramo de tu lección actual</span>
                    <p className="vl-tramo-titulo">{leccionActual}</p>
                    <p className="vl-tramo-rango">
                      De la <strong>pág. {paginaInicial}</strong> hasta la <strong>pág. {paginaFinal}</strong> corresponde a
                      este contenido.
                    </p>
                  </div>

                  {subtemas.length > 0 && (
                    <div>
                      <p className="vl-sec-label">Subtemas de esta lección</p>
                      <div className="vl-lista-subtemas">
                        {subtemas.map((sub, i) => {
                          const activo = enRangoLeccion && i === subtemaActivoIdx;
                          return (
                            <button
                              key={sub.titulo}
                              type="button"
                              className={`vl-subtema-btn ${activo ? "activo" : ""}`}
                              onClick={() => irAPagina(sub.pagina)}
                            >
                              <span>{sub.titulo}</span>
                              <span className="vl-subtema-pag">p. {sub.pagina}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {unidades.length > 0 && (
                    <div>
                      <p className="vl-sec-label">
                        {modo === "completo" ? "Todas las unidades del tomo" : "Otras secciones del tomo"}
                      </p>
                      <div className="vl-lista-subtemas">
                        {unidades.map((u) => {
                          const esActual = u.titulo === unidadActual;
                          const activa = paginaActual >= u.desde && paginaActual <= u.hasta;
                          return (
                            <button
                              key={u.titulo}
                              type="button"
                              className={`vl-subtema-btn ${activa ? "activo" : ""}`}
                              onClick={() => {
                                if (modo === "leccion" && (u.desde < paginaInicial || u.desde > paginaFinal)) {
                                  setModo("completo");
                                }
                                setPaginaActual(u.desde);
                                setInputPag(String(u.desde));
                              }}
                            >
                              <span>
                                {u.titulo}
                                {esActual && <span className="vl-unidad-chip">Actual</span>}
                              </span>
                              <span className="vl-subtema-pag">
                                {u.desde}-{u.hasta}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              ) : pdfDoc ? (
                <div className="vl-thumbs-grid">
                  {paginasMiniaturas.map((p) => (
                    <MiniaturaPagina
                      key={p}
                      pdfDoc={pdfDoc}
                      paginaImpresa={p}
                      desfase={desfase}
                      activa={p === paginaActual}
                      onIr={() => irAPagina(p)}
                    />
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: 12.5, color: "#6B7280" }}>Cargando miniaturas...</p>
              )}
            </div>
          </aside>
        )}

        <div className="vl-stage-wrap">
          <div
            ref={stageRef}
            className="vl-stage"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              touchStartX.current = null;
              if (dx < -48) siguiente();
              else if (dx > 48) anterior();
            }}
          >
            {cargandoDoc ? (
              <div className="vl-estado-box" role="status" aria-live="polite">
                <div className="vl-skeleton-libro" />
                <p className="vl-estado-desc">Abriendo {leccionActual} (pág. {paginaInicial})...</p>
              </div>
            ) : errorDoc || !pdfDoc ? (
              <div className="vl-estado-box" role="alert">
                <h3 className="vl-estado-titulo">No pudimos abrir el libro aquí</h3>
                <p className="vl-estado-desc">
                  {errorDoc ?? "El archivo del libro no está disponible en este momento."} Puedes reintentar o consultarlo
                  en el portal oficial del MINEDUC (páginas {paginaInicial} a {paginaFinal}).
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
                  <button type="button" className="vl-btn vl-btn-primario" onClick={() => cargarDocumento()}>
                    Reintentar
                  </button>
                  <a
                    href={enlaceOficial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vl-btn"
                    style={{ textDecoration: "none" }}
                  >
                    <ExternalLink size={14} />
                    Abrir en Currículum Nacional
                  </a>
                </div>
              </div>
            ) : (
              <div
                className={`vl-book simple ${
                  animDir === "next" ? "vl-anim-next" : animDir === "prev" ? "vl-anim-prev" : ""
                }`}
              >
                <PdfCanvasPage
                  pdfDoc={pdfDoc}
                  paginaImpresa={paginaActual}
                  desfase={desfase}
                  escala={zoom}
                  enLeccion={paginaActual >= paginaInicial && paginaActual <= paginaFinal}
                  anchoBase={anchoBasePagina}
                />
              </div>
            )}
          </div>

          <footer className="vl-footer">
            <div className="vl-nav-grupo">
              <button
                type="button"
                className="vl-btn"
                onClick={anterior}
                disabled={paginaActual <= minPag}
                aria-label="Página anterior"
              >
                <ChevronLeft size={16} />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                className="vl-btn vl-btn-primario"
                onClick={siguiente}
                disabled={paginaActual >= maxPag}
                aria-label="Página siguiente"
              >
                <span>Siguiente</span>
                <ChevronRight size={16} />
              </button>
            </div>

            <form
              className="vl-nav-grupo"
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = Number.parseInt(inputPag, 10);
                if (!Number.isNaN(parsed)) irAPagina(parsed);
              }}
            >
              <label htmlFor="vl-pag-input" className="vl-pag-texto">
                Página
              </label>
              <input
                id="vl-pag-input"
                className="vl-pag-input"
                type="number"
                min={minPag}
                max={maxPag}
                value={inputPag}
                onChange={(e) => setInputPag(e.target.value)}
                onBlur={() => {
                  const parsed = Number.parseInt(inputPag, 10);
                  if (!Number.isNaN(parsed)) irAPagina(parsed);
                  else setInputPag(String(paginaActual));
                }}
                aria-label="Número de página impresa"
              />
              <span className="vl-pag-texto">
                de {maxPag} ({modo === "leccion" ? "lección" : "libro"})
              </span>
            </form>

            <div className="vl-progreso-barra" aria-hidden="true">
              <div className="vl-progreso-fill" style={{ width: `${pctProgreso}%` }} />
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
