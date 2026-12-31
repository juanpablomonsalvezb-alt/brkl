// Guía de Estudio Teórica Oficial de Vórtice en Modo Libro Editorial Paginado.
// Usa capítulos editoriales MINEDUC 2026 cuando existen (ej. OA 7 Fracciones equivalentes)
// y formatea automáticamente cualquier lección de cualquier curso con el mismo estándar libro:
// párrafos justificados, índice colapsable, lectura en voz alta y exportación limpia a PDF.
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Download, List, Maximize2, Minimize2, Volume2, VolumeX, X } from "lucide-react";
import type { LeccionUniversalPiloto, OaLeccionId, PasoLeccion } from "@shared/aulaUniversal";
import type { CapituloLibroJson } from "@shared/libroEditorial";
import { ENRIQUECIMIENTO_MATEMATICA_M1, type EnriquecimientoGuiaOA } from "@/data/iabarkley/matematica-m1";
import { cargarCapituloEditorial, tieneCapituloEditorial } from "@/data/libros/registroLibros";
import {
  renderizarCapituloLibro,
  type PaginaEditorialRenderizable,
} from "./RenderizadorLibroJson";
import "../../pages/vortice/vortice.css";
import "../../pages/vortice/libro-guia.css";

type EscalaLibro = "normal" | "grande" | "xl";

interface Props {
  curso: string;
  asignatura: string;
  modulo: string;
  lecciones: readonly LeccionUniversalPiloto[];
  oaActualId: OaLeccionId;
  onVolverAula: () => void;
  onIrAlAula: (oaId: OaLeccionId, paso: PasoLeccion) => void;
  embebidoEnAula?: boolean;
}

function construirPaginasGenericas(
  leccion: LeccionUniversalPiloto,
  numeroCapitulo: number,
  modulo: string,
  ia?: EnriquecimientoGuiaOA,
): PaginaEditorialRenderizable[] {
  const numFormateado = String(numeroCapitulo).padStart(2, "0");
  const paginas: PaginaEditorialRenderizable[] = [
    {
      numero: 1,
      tituloCorto: "Apertura y conceptos clave",
      subtituloIndice: "Qué aprenderás y vocabulario fundamental",
      textoVoz: `${leccion.codigo}. ${leccion.titulo}. ${leccion.objetivo}. ${leccion.vocabulario.map((v) => `${v.termino}: ${v.definicion}`).join(". ")}`,
      render: () => (
        <>
          <header className="vx-libro-apertura">
            <div className="vx-libro-num-grande" aria-hidden="true">{numFormateado}</div>
            <div>
              <p className="vx-libro-etiqueta-cap">{modulo} · {leccion.codigo}</p>
              <h1 className="vx-libro-h1">{leccion.titulo}</h1>
            </div>
          </header>

          <p className="vx-libro-bajada">{leccion.objetivo}</p>

          {ia && ia.conocimientosPrevios.length > 0 && (
            <div className="vx-libro-puente-grid">
              <section className="vx-libro-puente-box" aria-label="Antes de empezar">
                <p className="vx-libro-puente-kicker">Antes de empezar, recuerda</p>
                <ul className="vx-libro-puente-lista">
                  {ia.conocimientosPrevios.map((idea, idx) => (
                    <li key={idx}>{idea}</li>
                  ))}
                </ul>
              </section>
              <section className="vx-libro-puente-box" aria-label="Meta de lectura">
                <p className="vx-libro-puente-kicker">Enfoque de estudio</p>
                <ul className="vx-libro-puente-lista">
                  <li>Tiempo estimado de lectura tranquila: {leccion.tiempoEstimadoMin} minutos.</li>
                  {leccion.prioridad === "nucleo_examen" && (
                    <li>Tema prioritario para los Exámenes Libres MINEDUC.</li>
                  )}
                  <li>Avanza página a página y luego pasa al Cuaderno de Práctica.</li>
                </ul>
              </section>
            </div>
          )}

          {leccion.vocabulario.length > 0 && (
            <>
              <h2 className="vx-libro-h2">Conceptos fundamentales</h2>
              <table className="vx-libro-tabla">
                <thead>
                  <tr>
                    <th>Concepto</th>
                    <th>Explicación</th>
                    <th>Ejemplo</th>
                  </tr>
                </thead>
                <tbody>
                  {leccion.vocabulario.map((v) => (
                    <tr key={v.termino}>
                      <td><strong>{v.termino}</strong></td>
                      <td>{v.definicion}</td>
                      <td><span className="font-mono text-sm">{v.ejemplo}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </>
      ),
    },
    {
      numero: 2,
      tituloCorto: "Desarrollo de la materia",
      subtituloIndice: "Explicación secuencial y comprensión profunda",
      textoVoz: leccion.microTramos.map((t) => `${t.titulo}. ${t.consigna}. ${t.contenido}`).join(". "),
      render: () => (
        <>
          <h2 className="vx-libro-h2">Desarrollo de la materia</h2>
          {leccion.microTramos.map((tramo) => (
            <section key={tramo.titulo} style={{ marginBottom: 20 }}>
              <h3 className="vx-libro-h3">{tramo.titulo}</h3>
              <p><strong>{tramo.consigna}</strong></p>
              <p>{tramo.contenido}</p>
            </section>
          ))}

          {ia && (
            <>
              <div className="vx-libro-recuadro">
                <p className="vx-libro-recuadro-titulo">Para entenderlo mejor: {ia.analogia.titulo}</p>
                <p>{ia.analogia.explicacion}</p>
                <p><strong>Límite de la comparación:</strong> {ia.analogia.limite}</p>
              </div>
              <div className="vx-libro-alerta">
                <p className="vx-libro-alerta-titulo">Qué no funciona (contraejemplo)</p>
                <p><strong>{ia.contraejemplo.enunciado}</strong></p>
                <p>{ia.contraejemplo.porQueNoSirve}</p>
              </div>
            </>
          )}
        </>
      ),
    },
    {
      numero: 3,
      tituloCorto: "Ejemplo desarrollado y trampa típica",
      subtituloIndice: "Resolución paso a paso y cómo evitar errores",
      textoVoz: `Ejemplo desarrollado: ${leccion.ejemploResuelto.titulo}. ${leccion.ejemploResuelto.pasos.join(". ")}. Error frecuente: ${leccion.ejemploResuelto.errorFrecuente}`,
      render: () => (
        <>
          <h2 className="vx-libro-h2">Ejemplo desarrollado paso a paso</h2>
          <div className="vx-libro-ejemplo">
            <p className="vx-libro-ejemplo-kicker">Modelo resuelto · {leccion.codigo}</p>
            <p className="vx-libro-ejemplo-enunciado">{leccion.ejemploResuelto.titulo}</p>
            <ol className="vx-libro-pasos">
              {leccion.ejemploResuelto.pasos.map((paso, idx) => (
                <li key={idx}>
                  <span className="vx-libro-paso-num">{idx + 1}.</span>
                  <span>{paso}</span>
                </li>
              ))}
            </ol>
          </div>

          {ia && (
            <div className="vx-libro-recuadro">
              <p className="vx-libro-recuadro-titulo">Por qué funciona y cómo verificarlo</p>
              <p>{ia.modeladoPorque.porqueFunciona}</p>
              <p><strong>Cómo comprobar tu resultado:</strong> {ia.modeladoPorque.comoVerificar}</p>
            </div>
          )}

          <div className="vx-libro-alerta">
            <p className="vx-libro-alerta-titulo">Cuidado con esta trampa frecuente</p>
            <p>{leccion.ejemploResuelto.errorFrecuente}</p>
            {ia && (
              <>
                <p><strong>Por qué ocurre:</strong> {ia.errorFrecuenteCausa.porqueOcurre}</p>
                <p><strong>Cómo evitarlo:</strong> {ia.errorFrecuenteCausa.comoEvitarlo}</p>
              </>
            )}
          </div>
        </>
      ),
    },
    {
      numero: 4,
      tituloCorto: "Síntesis y reflexión",
      subtituloIndice: "Ideas clave y preguntas para pensar sin nota",
      textoVoz: `Síntesis de ${leccion.titulo}. ${leccion.apoyos.infografiaResumen.join(". ")}`,
      render: () => (
        <>
          <h2 className="vx-libro-h2">Síntesis del capítulo</h2>
          <p>
            Antes de pasar a ejercitar en el Cuaderno de Práctica, repasa los puntos centrales de {leccion.titulo}:
          </p>

          {leccion.apoyos.infografiaResumen.length > 0 && (
            <ol className="vx-libro-pasos" style={{ marginBottom: 22 }}>
              {leccion.apoyos.infografiaResumen.map((linea, idx) => (
                <li key={idx}>
                  <span className="vx-libro-paso-num">{String(idx + 1).padStart(2, "0")}</span>
                  <span>{linea}</span>
                </li>
              ))}
            </ol>
          )}

          {ia && (
            <div className="vx-libro-recuadro">
              <p className="vx-libro-recuadro-titulo">Otra forma de verlo</p>
              <p>{ia.guiaLecturaVisual.queObservar}</p>
              <p>{ia.guiaLecturaVisual.otraForma}</p>
            </div>
          )}

          {ia && ia.reflexionMetacognitiva.length > 0 && (
            <aside className="vx-libro-pausa" aria-label="Reflexión personal">
              <p className="vx-libro-pausa-kicker">Sin nota · solo para reflexionar</p>
              <ol className="vx-libro-pasos">
                {ia.reflexionMetacognitiva.map((preg, idx) => (
                  <li key={idx}>
                    <span className="vx-libro-paso-num">{idx + 1}.</span>
                    <span>{preg}</span>
                  </li>
                ))}
              </ol>
            </aside>
          )}

          <p className="vx-libro-fuente">
            Guía de Estudio Teórica · Barkley, Colegio Online · {modulo} · {leccion.codigo}.
          </p>
        </>
      ),
    },
  ];

  return paginas;
}

export default function GuiaEstudioModulo({
  curso,
  asignatura,
  modulo,
  lecciones,
  oaActualId,
  onVolverAula,
  onIrAlAula,
  embebidoEnAula = false,
}: Props) {
  const [oaSeleccionado, setOaSeleccionado] = useState<OaLeccionId>(oaActualId);
  const [paginaIdx, setPaginaIdx] = useState(0);
  const [escala, setEscala] = useState<EscalaLibro>("normal");
  const [indiceAbierto, setIndiceAbierto] = useState(false);
  const [pantallaCompleta, setPantallaCompleta] = useState(false);
  const [leyendo, setLeyendo] = useState(false);
  const [capituloEditorial, setCapituloEditorial] = useState<CapituloLibroJson | null>(null);
  const [cargandoEditorial, setCargandoEditorial] = useState<boolean>(() => tieneCapituloEditorial(oaActualId));
  const hojaRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOaSeleccionado(oaActualId);
    setPaginaIdx(0);
  }, [oaActualId]);

  const indiceLeccion = Math.max(
    0,
    lecciones.findIndex((l) => l.oaId === oaSeleccionado),
  );
  const leccionActiva = lecciones[indiceLeccion] ?? lecciones[0];

  useEffect(() => {
    let cancelado = false;
    const oaId = leccionActiva?.oaId;
    if (!oaId || !tieneCapituloEditorial(oaId)) {
      setCapituloEditorial(null);
      setCargandoEditorial(false);
      return;
    }
    setCargandoEditorial(true);
    cargarCapituloEditorial(oaId)
      .then((cap) => {
        if (!cancelado) {
          setCapituloEditorial(cap);
          setCargandoEditorial(false);
        }
      })
      .catch(() => {
        if (!cancelado) {
          setCapituloEditorial(null);
          setCargandoEditorial(false);
        }
      });
    return () => {
      cancelado = true;
    };
  }, [leccionActiva?.oaId]);

  const { capituloEtiqueta, paginas } = useMemo(() => {
    if (!leccionActiva) {
      return { capituloEtiqueta: modulo, paginas: [] as PaginaEditorialRenderizable[] };
    }
    if (capituloEditorial && capituloEditorial.oaId === leccionActiva.oaId) {
      return {
        capituloEtiqueta: capituloEditorial.capituloEtiqueta,
        paginas: renderizarCapituloLibro(capituloEditorial),
      };
    }
    const ia = (ENRIQUECIMIENTO_MATEMATICA_M1 as Record<string, EnriquecimientoGuiaOA | undefined>)[leccionActiva.oaId];
    return {
      capituloEtiqueta: `${leccionActiva.codigo} · ${leccionActiva.titulo}`,
      paginas: construirPaginasGenericas(leccionActiva, indiceLeccion + 1, modulo, ia),
    };
  }, [leccionActiva, indiceLeccion, modulo, capituloEditorial]);

  const total = paginas.length;
  const paginaSeguraIdx = Math.min(paginaIdx, Math.max(0, total - 1));
  const pagina = paginas[paginaSeguraIdx];
  const porcentaje = total > 0 ? Math.round(((paginaSeguraIdx + 1) / total) * 100) : 100;

  const detenerVoz = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setLeyendo(false);
    }
  };

  const irAPagina = (idx: number) => {
    const limpio = Math.max(0, Math.min(total - 1, idx));
    detenerVoz();
    setPaginaIdx(limpio);
    if (hojaRef.current) {
      hojaRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const cambiarCapitulo = (oaId: OaLeccionId) => {
    detenerVoz();
    setOaSeleccionado(oaId);
    setPaginaIdx(0);
    setIndiceAbierto(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight" && paginaSeguraIdx < total - 1) irAPagina(paginaSeguraIdx + 1);
      if (e.key === "ArrowLeft" && paginaSeguraIdx > 0) irAPagina(paginaSeguraIdx - 1);
      if (e.key === "Escape") {
        setIndiceAbierto(false);
        setPantallaCompleta(false);
      }
    };
    const onFsChange = () => {
      if (!document.fullscreenElement) setPantallaCompleta(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFsChange);
    };
  }, [paginaSeguraIdx, total]);

  const alternarPantallaCompleta = () => {
    const siguiente = !pantallaCompleta;
    setPantallaCompleta(siguiente);
    if (typeof document === "undefined") return;
    if (siguiente) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // fallback visual CSS activo aunque el navegador bloquee fullscreen nativo
      });
    } else if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const alternarLecturaVoz = () => {
    if (!pagina || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (leyendo) {
      detenerVoz();
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(pagina.textoVoz);
    u.lang = "es-CL";
    u.rate = 0.96;
    u.onend = () => setLeyendo(false);
    u.onerror = () => setLeyendo(false);
    setLeyendo(true);
    window.speechSynthesis.speak(u);
  };

  const imprimirPdf = () => {
    const tituloPrevio = document.title;
    const codigo = leccionActiva ? leccionActiva.codigo.replace(/\s+/g, "") : "Modulo";
    document.title = `Guia_Libro_${asignatura}_${curso.replace(/\s+/g, "_")}_${codigo}`;
    window.print();
    window.setTimeout(() => {
      document.title = tituloPrevio;
    }, 500);
  };

  if (!leccionActiva || !pagina) return null;

  if (cargandoEditorial) {
    return (
      <div className="vx-editorial vx-libro-entorno" lang="es">
        <main className="vx-libro-escenario">
          <article className="vx-libro-hoja" aria-busy="true">
            <p className="text-sm" style={{ color: "var(--vx-ink-soft)" }}>Abriendo capítulo en Modo Libro…</p>
          </article>
        </main>
      </div>
    );
  }

  return (
    <div
      className={`vx-editorial vx-libro-entorno ${embebidoEnAula ? "vx-libro-embebido" : ""} ${pantallaCompleta ? "vx-libro-fullscreen" : ""}`}
      lang="es"
    >
      {!embebidoEnAula && (
        <header className="vx-libro-barra vx-libro-no-print">
          <div className="vx-libro-barra-inner">
            <div className="vx-libro-barra-izq">
              <button type="button" className="vx-libro-btn" onClick={() => { detenerVoz(); onVolverAula(); }}>
                <ArrowLeft size={14} aria-hidden="true" />
                Volver al Aula
              </button>
              <button
                type="button"
                className="vx-libro-btn"
                aria-expanded={indiceAbierto}
                onClick={() => setIndiceAbierto(true)}
              >
                <List size={14} aria-hidden="true" />
                Índice
              </button>
              <span className="vx-libro-miga hidden sm:inline">
                {asignatura} · {curso}
              </span>
            </div>

            <div className="vx-libro-barra-der">
              <button
                type="button"
                className="vx-libro-btn"
                aria-pressed={leyendo}
                onClick={alternarLecturaVoz}
                title="Escuchar esta página en voz alta"
              >
                {leyendo ? <VolumeX size={14} aria-hidden="true" /> : <Volume2 size={14} aria-hidden="true" />}
                {leyendo ? "Detener voz" : "Escuchar"}
              </button>

              <button
                type="button"
                className="vx-libro-btn"
                onClick={() => setEscala((e) => (e === "normal" ? "grande" : e === "grande" ? "xl" : "normal"))}
                title="Cambiar tamaño de letra"
              >
                {escala === "normal" ? "A" : escala === "grande" ? "A+" : "A++"}
              </button>

              <button type="button" className="vx-libro-btn vx-libro-btn-primario" onClick={imprimirPdf}>
                <Download size={14} aria-hidden="true" />
                Guardar PDF
              </button>
            </div>
          </div>
          <div className="vx-libro-progreso-track" aria-hidden="true">
            <div className="vx-libro-progreso-fill" style={{ width: `${porcentaje}%` }} />
          </div>
        </header>
      )}

      {indiceAbierto && (
        <div
          className="vx-libro-overlay vx-libro-no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Índice del libro"
          onClick={() => setIndiceAbierto(false)}
        >
          <aside className="vx-libro-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="vx-libro-drawer-head">
              <div>
                <p className="vx-libro-drawer-kicker">Guía de estudio · Modo Libro</p>
                <strong style={{ fontSize: 16 }}>{leccionActiva.codigo} · {leccionActiva.titulo}</strong>
              </div>
              <button
                type="button"
                className="vx-libro-btn"
                aria-label="Cerrar índice"
                onClick={() => setIndiceAbierto(false)}
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Páginas del capítulo actual">
              <p className="vx-libro-drawer-kicker" style={{ marginBottom: 6 }}>Páginas de este capítulo</p>
              {paginas.map((p, idx) => (
                <button
                  key={p.numero}
                  type="button"
                  className="vx-libro-indice-item"
                  aria-current={idx === paginaSeguraIdx ? "page" : undefined}
                  onClick={() => {
                    irAPagina(idx);
                    setIndiceAbierto(false);
                  }}
                >
                  <span className="vx-libro-indice-num">p.{p.numero}</span>
                  <span>
                    <span className="vx-libro-indice-titulo">{p.tituloCorto}</span>
                    <span className="vx-libro-indice-sub">{p.subtituloIndice}</span>
                  </span>
                </button>
              ))}
            </nav>

            {lecciones.length > 1 && (
              <nav aria-label="Otros capítulos del módulo" style={{ borderTop: "1px solid var(--vx-line)", paddingTop: 14 }}>
                <p className="vx-libro-drawer-kicker" style={{ marginBottom: 6 }}>Capítulos del módulo</p>
                {lecciones.map((item) => (
                  <button
                    key={item.oaId}
                    type="button"
                    className="vx-libro-indice-item"
                    aria-current={item.oaId === leccionActiva.oaId ? "page" : undefined}
                    onClick={() => cambiarCapitulo(item.oaId)}
                  >
                    <span className="vx-libro-indice-num">{item.codigo}</span>
                    <span>
                      <span className="vx-libro-indice-titulo">{item.titulo}</span>
                    </span>
                  </button>
                ))}
              </nav>
            )}
          </aside>
        </div>
      )}

      <main className="vx-libro-escenario vx-libro-pantalla-activa">
        <article ref={hojaRef} className="vx-libro-hoja" data-escala={escala} aria-label={`Página ${pagina.numero} de ${total}`}>
          <div className="vx-libro-cornisa">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={13} aria-hidden="true" />
              {asignatura} · {curso}
            </span>
            {embebidoEnAula ? (
              <span className="vx-libro-acciones-sutiles vx-libro-no-print">
                <button type="button" onClick={() => setIndiceAbierto(true)} title="Ver páginas del capítulo">
                  <List size={13} aria-hidden="true" />
                  Índice ({pagina.numero}/{total})
                </button>
                <button type="button" onClick={alternarLecturaVoz} title="Escuchar esta página">
                  {leyendo ? <VolumeX size={13} aria-hidden="true" /> : <Volume2 size={13} aria-hidden="true" />}
                  {leyendo ? "Detener" : "Escuchar"}
                </button>
                <button type="button" onClick={imprimirPdf} title="Guardar capítulo en PDF">
                  <Download size={13} aria-hidden="true" />
                  PDF
                </button>
                <button
                  type="button"
                  onClick={alternarPantallaCompleta}
                  title={pantallaCompleta ? "Salir de pantalla completa" : "Ver en pantalla completa"}
                >
                  {pantallaCompleta ? <Minimize2 size={13} aria-hidden="true" /> : <Maximize2 size={13} aria-hidden="true" />}
                  {pantallaCompleta ? "Salir" : "Pantalla completa"}
                </button>
              </span>
            ) : (
              <span className="vx-libro-cornisa-cap">{capituloEtiqueta}</span>
            )}
          </div>

          <div className="vx-libro-cuerpo">{pagina.render()}</div>

          <footer className="vx-libro-pie vx-libro-no-print">
            <button
              type="button"
              className="vx-libro-btn"
              disabled={paginaSeguraIdx === 0}
              onClick={() => irAPagina(paginaSeguraIdx - 1)}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Página anterior
            </button>

            <div className="vx-libro-folio">
              <span>Página {pagina.numero} de {total}</span>
              <span className="vx-libro-puntos" role="tablist" aria-label="Cambiar de página">
                {paginas.map((p, idx) => (
                  <button
                    key={p.numero}
                    type="button"
                    className="vx-libro-punto"
                    aria-label={`Ir a página ${p.numero}`}
                    aria-current={idx === paginaSeguraIdx ? "page" : undefined}
                    onClick={() => irAPagina(idx)}
                  />
                ))}
              </span>
            </div>

            {paginaSeguraIdx < total - 1 ? (
              <button
                type="button"
                className="vx-libro-btn vx-libro-btn-primario"
                onClick={() => irAPagina(paginaSeguraIdx + 1)}
              >
                Siguiente página
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                className="vx-libro-btn vx-libro-btn-primario"
                onClick={() => {
                  detenerVoz();
                  onIrAlAula(leccionActiva.oaId, "intentalo");
                }}
              >
                Ir a practicar este tema
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </footer>
        </article>
      </main>

      <div className="vx-libro-solo-print" aria-hidden="true">
        {paginas.map((p) => (
          <article key={p.numero} className="vx-libro-hoja" data-escala="normal">
            <div className="vx-libro-cornisa">
              <span>Barkley, Colegio Online · {asignatura} {curso}</span>
              <span className="vx-libro-cornisa-cap">{capituloEtiqueta} · Página {p.numero}/{total}</span>
            </div>
            <div className="vx-libro-cuerpo">{p.render()}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
