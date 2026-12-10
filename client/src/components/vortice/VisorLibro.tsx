import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  List,
  Maximize2,
  Minimize2,
  MoveHorizontal,
  RectangleVertical,
  RotateCcw,
  X,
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
  /** URL directa del PDF (con soporte de HTTP Range Requests 206). */
  pdfUrl: string;
  /** Enlace oficial de referencia (opcional). */
  enlaceOficial?: string;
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
  /** Callback para cerrar el lector a pantalla completa y volver al aula. */
  onCerrar?: () => void;
}

function CargadorLibro({
  mensaje,
  detalle,
  compacto = false,
}: {
  mensaje: string;
  detalle?: string;
  compacto?: boolean;
}) {
  return (
    <div className={`vl-loader ${compacto ? "compacto" : ""}`} role="status" aria-live="polite">
      <div className="vl-loader-book" aria-hidden="true">
        <span className="vl-loader-cover izq" />
        <span className="vl-loader-cover der" />
        <span className="vl-loader-page p1" />
        <span className="vl-loader-page p2" />
        <span className="vl-loader-page p3" />
      </div>
      <p className="vl-loader-titulo">{mensaje}</p>
      {detalle && <p className="vl-loader-detalle">{detalle}</p>}
      <div className="vl-loader-bar" aria-hidden="true">
        <span className="vl-loader-bar-indet" />
      </div>
    </div>
  );
}

function PdfCanvasPage({
  pdfDoc,
  paginaImpresa,
  desfase,
  escala,
  anchoBase,
  altoBase,
  ajuste,
  maxPag,
}: {
  pdfDoc: PDFDocumentProxy;
  paginaImpresa: number;
  desfase: number;
  escala: number;
  anchoBase: number;
  altoBase: number;
  ajuste: "pagina" | "ancho";
  maxPag: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cargandoPag, setCargandoPag] = useState(true);
  const [yaPintoAlguna, setYaPintoAlguna] = useState(false);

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
        const escalaAncho = anchoBase / baseViewport.width;
        const escalaAlto = altoBase / baseViewport.height;
        const baseScale = ajuste === "pagina" ? Math.min(escalaAncho, escalaAlto) : escalaAncho;
        const fitScale = baseScale * escala;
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
          if (!cancelado) {
            setCargandoPag(false);
            setYaPintoAlguna(true);
            // Precarga silenciosa de la página siguiente para que avanzar sea instantáneo.
            const sigImpresa = paginaImpresa + 1;
            const sigPdf = sigImpresa + desfase;
            if (sigImpresa <= maxPag && sigPdf >= 1 && sigPdf <= pdfDoc.numPages) {
              pdfDoc.getPage(sigPdf).catch(() => {});
            }
          }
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
  }, [pdfDoc, paginaImpresa, desfase, escala, anchoBase, altoBase, ajuste, maxPag]);

  return (
    <div className={`vl-page-frame ${!yaPintoAlguna ? "vl-page-inicial" : ""}`}>
      <canvas
        ref={canvasRef}
        className="vl-page-canvas"
        aria-label={`Página impresa ${paginaImpresa} del libro`}
        style={{
          opacity: cargandoPag ? (yaPintoAlguna ? 0.35 : 0) : 1,
          transition: "opacity 0.18s ease",
        }}
      />
      {cargandoPag && (
        <div className="vl-page-overlay">
          <CargadorLibro
            compacto={yaPintoAlguna}
            mensaje={`Cargando página ${paginaImpresa}...`}
            detalle={yaPintoAlguna ? undefined : "Preparando el texto escolar MINEDUC..."}
          />
        </div>
      )}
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
  titulo,
  unidadActual,
  leccionActual,
  paginaInicial,
  paginaFinal,
  paginasImpresas,
  desfase,
  subtemas = [],
  unidades = [],
  onCerrar,
}: VisorLibroProps) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [cargandoDoc, setCargandoDoc] = useState(Boolean(pdfUrl));
  const [errorDoc, setErrorDoc] = useState<string | null>(null);

  const [modo, setModo] = useState<"leccion" | "completo">("leccion");
  const [ajuste, setAjuste] = useState<"pagina" | "ancho">("pagina");
  const [paginaActual, setPaginaActual] = useState<number>(paginaInicial);
  const [inputPag, setInputPag] = useState<string>(String(paginaInicial));
  const [zoom, setZoom] = useState<number>(1);
  // Siempre cerrado por defecto: lectura minimalista y sin doble menú lateral.
  const [panelAbierto, setPanelAbierto] = useState<boolean>(false);
  const [tabPanel, setTabPanel] = useState<"indice" | "miniaturas">("indice");
  const [pantallaCompleta, setPantallaCompleta] = useState<boolean>(false);
  const [animDir, setAnimDir] = useState<"next" | "prev" | null>(null);
  const [tamEscenario, setTamEscenario] = useState<{ ancho: number; alto: number }>(() => ({
    ancho: typeof window !== "undefined" ? window.innerWidth : 1200,
    alto: typeof window !== "undefined" ? Math.max(480, window.innerHeight - 44) : 760,
  }));

  // Bloquea el scroll del documento de fondo mientras el lector está a pantalla total.
  useEffect(() => {
    if (!onCerrar) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [onCerrar]);

  // Al cambiar de lección (props), reubicar automáticamente al inicio del nuevo OA.
  useEffect(() => {
    setModo("leccion");
    setPaginaActual(paginaInicial);
    setInputPag(String(paginaInicial));
    setPanelAbierto(false);
  }, [paginaInicial, paginaFinal, pdfUrl]);

  // Medición en vivo de ancho y alto reales del escenario de lectura.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const actualizar = () => {
      if (stageRef.current) {
        setTamEscenario({
          ancho: stageRef.current.clientWidth,
          alto: stageRef.current.clientHeight,
        });
      }
    };
    actualizar();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(actualizar);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", actualizar);
    return () => window.removeEventListener("resize", actualizar);
  }, [pantallaCompleta]);

  // Estado de Fullscreen
  useEffect(() => {
    const onFs = () => setPantallaCompleta(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // Carga bajo demanda con pdf.js (solo HTTP Range Requests 206; nunca descarga el tomo entero).
  const cargarDocumento = useCallback(() => {
    let cancelado = false;
    setCargandoDoc(true);
    setErrorDoc(null);

    const loadingTask = pdfjsLib.getDocument({
      url: pdfUrl,
      disableAutoFetch: true,
      disableStream: true,
      rangeChunkSize: 524288,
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
        window.setTimeout(() => setAnimDir(null), 240);
      }
      setPaginaActual(clamped);
      setInputPag(String(clamped));
      stageRef.current?.scrollTo({ top: 0, behavior: "smooth" });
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

  // Atajos de teclado (flechas, zoom, Escape para cerrar drawer).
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
        setZoom((z) => Math.min(2.0, +(z + 0.15).toFixed(2)));
      } else if (e.key === "-") {
        setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)));
      } else if (e.key === "Escape") {
        if (panelAbierto) {
          setPanelAbierto(false);
        } else if (!document.fullscreenElement && onCerrar) {
          onCerrar();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [siguiente, anterior, panelAbierto, onCerrar]);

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

  const subtemaActivoIdx = useMemo(() => {
    let idx = -1;
    for (let i = 0; i < subtemas.length; i++) {
      if (paginaActual >= subtemas[i].pagina) idx = i;
    }
    return idx;
  }, [subtemas, paginaActual]);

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

  // Ajuste inteligente: "pagina" encaja la hoja completa sin cortar; "ancho" maximiza tamaño de letra.
  const anchoBasePagina = useMemo(() => {
    const esMovil = tamEscenario.ancho < 640;
    const margenLateral = esMovil ? 16 : 120;
    const libre = Math.max(290, tamEscenario.ancho - margenLateral);
    const tope = ajuste === "ancho" ? (pantallaCompleta ? 1080 : 960) : 1120;
    return Math.min(tope, libre);
  }, [tamEscenario.ancho, pantallaCompleta, ajuste]);

  const altoBasePagina = useMemo(() => {
    return Math.max(360, tamEscenario.alto - 28);
  }, [tamEscenario.alto]);

  return (
    <section
      ref={shellRef}
      className={`vl-shell ${onCerrar ? "vl-overlay-total" : ""}`}
      aria-label={`Visor de ${titulo}`}
    >
      {/* Una sola barra superior para toda la pantalla: Volver + Índice + Alcance | Paginación | Ajuste + Zoom + Pantalla completa */}
      <header className="vl-topbar">
        <div className="vl-topbar-izq">
          {onCerrar && (
            <>
              <button
                type="button"
                className="vl-btn vl-btn-volver"
                onClick={onCerrar}
                aria-label="Volver al aula"
                title="Volver al aula (Esc)"
              >
                <ArrowLeft size={15} />
                <span>Volver</span>
              </button>
              <span className="vl-sep" aria-hidden="true" />
            </>
          )}

          <button
            type="button"
            className={`vl-btn vl-btn-ghost ${panelAbierto ? "activo" : ""}`}
            onClick={() => setPanelAbierto((v) => !v)}
            aria-label={panelAbierto ? "Ocultar índice del libro" : "Mostrar índice del libro"}
            aria-expanded={panelAbierto}
            title="Índice y miniaturas del libro"
          >
            <List size={15} />
            <span className="vl-hide-xs">Índice</span>
          </button>

          <div className="vl-modo-switch" role="group" aria-label="Alcance de lectura">
            <button
              type="button"
              className={`vl-modo-btn ${modo === "leccion" ? "activo" : ""}`}
              onClick={() => alternarModo("leccion")}
              aria-pressed={modo === "leccion"}
            >
              Lección ({paginaInicial}-{paginaFinal})
            </button>
            <button
              type="button"
              className={`vl-modo-btn ${modo === "completo" ? "activo" : ""}`}
              onClick={() => alternarModo("completo")}
              aria-pressed={modo === "completo"}
            >
              Todo ({paginasImpresas})
            </button>
          </div>
        </div>

        <form
          className="vl-topbar-centro"
          onSubmit={(e) => {
            e.preventDefault();
            const parsed = Number.parseInt(inputPag, 10);
            if (!Number.isNaN(parsed)) irAPagina(parsed);
          }}
        >
          <button
            type="button"
            className="vl-btn vl-btn-icon"
            onClick={anterior}
            disabled={paginaActual <= minPag}
            aria-label="Página anterior"
            title="Página anterior (←)"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="vl-pag-grupo">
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
            <span className="vl-pag-texto">/ {maxPag}</span>
          </div>
          <button
            type="button"
            className="vl-btn vl-btn-icon"
            onClick={siguiente}
            disabled={paginaActual >= maxPag}
            aria-label="Página siguiente"
            title="Página siguiente (→)"
          >
            <ChevronRight size={16} />
          </button>
        </form>

        <div className="vl-topbar-der">
          <button
            type="button"
            className="vl-btn vl-btn-ghost vl-hide-xs"
            onClick={() => {
              setAjuste((a) => (a === "pagina" ? "ancho" : "pagina"));
              setZoom(1);
            }}
            aria-label={ajuste === "pagina" ? "Ajustar al ancho de lectura" : "Ver página entera"}
            title={ajuste === "pagina" ? "Cambiar a ajustar al ancho" : "Cambiar a página entera"}
          >
            {ajuste === "pagina" ? <MoveHorizontal size={15} /> : <RectangleVertical size={15} />}
            <span className="vl-hide-sm">{ajuste === "pagina" ? "Ajustar ancho" : "Página entera"}</span>
          </button>

          <div className="vl-zoom-grupo">
            <button
              type="button"
              className="vl-btn vl-btn-icon"
              onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}
              aria-label="Alejar"
              title="Alejar (-)"
              disabled={zoom <= 0.7}
            >
              <ZoomOut size={15} />
            </button>
            <span className="vl-zoom-pill" aria-live="polite">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              className="vl-btn vl-btn-icon"
              onClick={() => setZoom((z) => Math.min(2.0, +(z + 0.15).toFixed(2)))}
              aria-label="Acercar"
              title="Acercar (+)"
              disabled={zoom >= 2.0}
            >
              <ZoomIn size={15} />
            </button>
            {zoom !== 1 && (
              <button
                type="button"
                className="vl-btn vl-btn-icon"
                onClick={() => setZoom(1)}
                aria-label="Restablecer zoom a 100%"
                title="Ajustar al ancho"
              >
                <RotateCcw size={14} />
              </button>
            )}
          </div>

          <button
            type="button"
            className={`vl-btn ${pantallaCompleta ? "activo" : "vl-btn-primario"}`}
            onClick={toggleFullscreen}
            aria-label={pantallaCompleta ? "Salir de pantalla completa" : "Ver en pantalla completa"}
            title={pantallaCompleta ? "Salir de pantalla completa (Esc)" : "Pantalla completa"}
          >
            {pantallaCompleta ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            <span className="vl-hide-sm">{pantallaCompleta ? "Salir" : "Pantalla completa"}</span>
          </button>
        </div>

        <div className="vl-progreso-linea" aria-hidden="true">
          <div className="vl-progreso-fill" style={{ width: `${pctProgreso}%` }} />
        </div>
      </header>

      {modo === "completo" && !enRangoLeccion && (
        <div className="vl-banner-fuera" role="status">
          <span>
            Fuera de tu lección ({paginaInicial}-{paginaFinal})
          </span>
          <button
            type="button"
            className="vl-banner-link"
            onClick={() => irAPagina(paginaInicial, "prev")}
          >
            Volver a pág. {paginaInicial}
          </button>
        </div>
      )}

      {/* Área central 100% dedicada al libro; índice abre como drawer flotante solo bajo demanda */}
      <div className="vl-stage-wrap">
        {panelAbierto && (
          <>
            <div
              className="vl-drawer-backdrop"
              onClick={() => setPanelAbierto(false)}
              aria-hidden="true"
            />
            <aside className="vl-drawer" aria-label="Índice y miniaturas del libro">
              <div className="vl-drawer-head">
                <div className="vl-sidebar-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tabPanel === "indice"}
                    className={`vl-stab ${tabPanel === "indice" ? "activo" : ""}`}
                    onClick={() => setTabPanel("indice")}
                  >
                    Índice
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
                <button
                  type="button"
                  className="vl-btn vl-btn-icon"
                  onClick={() => setPanelAbierto(false)}
                  aria-label="Cerrar índice"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="vl-sidebar-scroll">
                {tabPanel === "indice" ? (
                  <>
                    <div className="vl-tramo-card">
                      <span className="vl-tramo-etiqueta">Tu lección</span>
                      <p className="vl-tramo-titulo">{leccionActual}</p>
                      <p className="vl-tramo-rango">
                        Págs. {paginaInicial} a {paginaFinal}
                      </p>
                    </div>

                    {subtemas.length > 0 && (
                      <div>
                        <p className="vl-sec-label">Subtemas</p>
                        <div className="vl-lista-subtemas">
                          {subtemas.map((sub, i) => {
                            const activo = enRangoLeccion && i === subtemaActivoIdx;
                            return (
                              <button
                                key={sub.titulo}
                                type="button"
                                className={`vl-subtema-btn ${activo ? "activo" : ""}`}
                                onClick={() => {
                                  irAPagina(sub.pagina);
                                  setPanelAbierto(false);
                                }}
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
                        <p className="vl-sec-label">Unidades del tomo</p>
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
                                  setPanelAbierto(false);
                                  stageRef.current?.scrollTo({ top: 0, behavior: "smooth" });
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
                        onIr={() => {
                          irAPagina(p);
                          setPanelAbierto(false);
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: 12.5, color: "#6B7280" }}>Cargando miniaturas...</p>
                )}
              </div>
            </aside>
          </>
        )}

        {/* Flechas laterales discretas para pasar de página sin quitar altura al libro */}
        {!cargandoDoc && pdfDoc && (
          <>
            <button
              type="button"
              className="vl-edge-arrow vl-edge-prev"
              onClick={anterior}
              disabled={paginaActual <= minPag}
              aria-label="Página anterior"
              title="Página anterior (←)"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="vl-edge-arrow vl-edge-next"
              onClick={siguiente}
              disabled={paginaActual >= maxPag}
              aria-label="Página siguiente"
              title="Página siguiente (→)"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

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
            <div className="vl-estado-box">
              <CargadorLibro
                mensaje="Cargando libro MINEDUC..."
                detalle={`Abriendo página ${paginaInicial}. Esto puede tardar unos segundos la primera vez.`}
              />
            </div>
          ) : errorDoc || !pdfDoc ? (
            <div className="vl-estado-box" role="alert">
              <h3 className="vl-estado-titulo">No pudimos cargar el libro</h3>
              <p className="vl-estado-desc">
                {errorDoc ?? "Revisa tu conexión e intenta abrirlo nuevamente."}
              </p>
              <button type="button" className="vl-btn vl-btn-primario" onClick={() => cargarDocumento()}>
                Reintentar
              </button>
            </div>
          ) : (
            <div
              className={`vl-book simple ${
                animDir === "next" ? "vl-anim-next" : animDir === "prev" ? "vl-anim-prev" : ""
              }`}
            >
              <PdfCanvasPage
                key={pdfUrl}
                pdfDoc={pdfDoc}
                paginaImpresa={paginaActual}
                desfase={desfase}
                escala={zoom}
                anchoBase={anchoBasePagina}
                altoBase={altoBasePagina}
                ajuste={ajuste}
                maxPag={maxPag}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
