import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Activity, ArrowLeft, ArrowRight, BookOpen, Calendar, ChevronLeft, ChevronRight, CircleAlert,
  ClipboardCheck, LayoutDashboard, Layers3, LoaderCircle, Menu, ShieldCheck, Users, X,
} from "lucide-react";
import AdminPlanificacionGantt from "@/components/vortice/AdminPlanificacionGantt";
import { Link, useSearch } from "wouter";
import { trackForLevel } from "@shared/vortice";
import type {
  AsignaturaInstitucional, ContenidoObjetivoInstitucional, EstadoInstitucional, NivelInstitucional,
  PaginaObjetivosInstitucional, ResumenInstitucionalVortice,
} from "@shared/vorticeAdmin";
import "./vortice-editorial.css";
import "./vortice-admin.css";

const API = "/api/admin/vortice/institucional";
const LOGIN = "/api/login?returnTo=/vortice/admin";
const formato = new Intl.NumberFormat("es-CL");

const SECCIONES = {
  inicio: { titulo: "Dirección académica", enlace: "Inicio", icono: LayoutDashboard },
  planificacion: { titulo: "Carta Gantt y Mallas", enlace: "Carta Gantt y Mallas", icono: Calendar },
  estructura: { titulo: "Estructura académica", enlace: "Estructura académica", icono: Layers3 },
  actividad: { titulo: "Actividad estudiantil", enlace: "Actividad estudiantil", icono: Activity },
  preparacion: { titulo: "Preparación institucional", enlace: "Preparación institucional", icono: ClipboardCheck },
} as const;
type Seccion = keyof typeof SECCIONES;

const GRUPOS: { titulo: string; seccion: Seccion }[] = [
  { titulo: "Dirección institucional", seccion: "inicio" },
  { titulo: "Planificación anual", seccion: "planificacion" },
  { titulo: "Gestión académica", seccion: "estructura" },
  { titulo: "Comunidad educativa", seccion: "actividad" },
  { titulo: "Sistema", seccion: "preparacion" },
];

// Posiciones de presentación. El alcance se valida con la clasificación de Vórtice.
// Solo una coincidencia en el catálogo entrega un identificador para consultar.
const CICLOS = [
  { nombre: "Primer ciclo básico", desde: 1, letra: "b", etapa: "Básico" },
  { nombre: "Segundo ciclo básico", desde: 5, letra: "b", etapa: "Básico" },
  { nombre: "Enseñanza Media", desde: 1, letra: "m", etapa: "Medio" },
] as const;
const ALCANCE = CICLOS.map((ciclo) => ({
  nombre: ciclo.nombre,
  niveles: Array.from({ length: 4 }, (_, indice) => {
    const ordinal = ciclo.desde + indice;
    return { clave: `${ordinal}${ciclo.letra}`, nombre: `${ordinal}.º ${ciclo.etapa}` };
  }).filter(({ clave }) => trackForLevel(clave) !== null),
}));
const TOTAL_PREVISTOS = ALCANCE.reduce((sum, ciclo) => sum + ciclo.niveles.length, 0);

class HttpError extends Error {
  constructor(readonly status: number) { super(`HTTP ${status}`); }
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { credentials: "include" });
  if (!response.ok) throw new HttpError(response.status);
  return response.json() as Promise<T>;
}

function hrefSeccion(seccion: Seccion) {
  return seccion === "inicio" ? "/vortice/admin" : `/vortice/admin?seccion=${seccion}`;
}

function Cargando() {
  return <p className="vxa-loading" role="status"><LoaderCircle size={17} aria-hidden="true" />Cargando…</p>;
}

function EstadoAcceso({ status, reintentar }: { status?: number; reintentar: () => void }) {
  return (
    <main className="vxa-access vx-editorial">
      <div className="vxa-access-card">
        <ShieldCheck aria-hidden="true" size={26} />
        <p className="vxa-kicker">Vórtice · Administración</p>
        <h1>{status === 401 ? "Inicia sesión para ver esta área" : status === 403 ? "Acceso administrativo requerido" : "No pudimos abrir Dirección académica"}</h1>
        {status === 401 && <a className="vxa-primary" href={LOGIN}>Continuar con Google</a>}
        {status === 403 && <p>Tu cuenta no tiene acceso a la administración de Vórtice.</p>}
        {!status && <button className="vxa-primary" onClick={reintentar}>Reintentar</button>}
      </div>
    </main>
  );
}

function ErrorExplorador({ error, reintentar }: { error: Error; reintentar: () => void }) {
  const status = error instanceof HttpError ? error.status : undefined;
  return (
    <div className="vxa-query-error" role="alert">
      <CircleAlert size={18} aria-hidden="true" />
      <div>
        <p>{status === 401 ? "Tu sesión ya no está disponible." : status === 403 ? "Tu cuenta no tiene permiso para esta consulta." : "No pudimos cargar esta sección."}</p>
        {status === 401 && <a href={LOGIN}>Iniciar sesión</a>}
        {status !== 401 && status !== 403 && <button type="button" onClick={reintentar}>Reintentar</button>}
      </div>
    </div>
  );
}

const ESTADOS = {
  configurado: "Configurado", parcial: "Parcial", pendiente: "Pendiente", sinVerificar: "Sin verificar",
} as const;
type EstadoVisual = keyof typeof ESTADOS;

function Etiqueta({ estado, children }: { estado: EstadoVisual; children?: string }) {
  return <span className={`vxa-status vxa-status--${estado}`}>{children ?? ESTADOS[estado]}</span>;
}

function estadoDe(item: EstadoInstitucional): EstadoVisual {
  return /(?:tabla|tablas).+no est[áa]n? disponibles?/i.test(item.detalle) ? "sinVerificar" : item.estado;
}

function alcanceCatalogado(data: ResumenInstitucionalVortice) {
  const previstos = new Set(ALCANCE.flatMap((ciclo) => ciclo.niveles.map((nivel) => nivel.clave)));
  return data.niveles.filter((nivel) => nivel.incluidoEnVortice && previstos.has(nivel.id));
}

function NivelTarjeta({ nombre, nivel, abrir }: { nombre: string; nivel?: NivelInstitucional; abrir?: (nivel: NivelInstitucional) => void }) {
  const tieneEstructura = Boolean(nivel && (nivel.asociaciones || nivel.objetivos || nivel.recursos || nivel.evaluaciones || nivel.leccionesAula));
  const estado = !nivel ? "pendiente" : tieneEstructura ? "parcial" : "pendiente";
  const interior = <>
    <strong>{nombre}</strong>
    <span>{nivel ? "En catálogo" : "Nivel previsto"}</span>
    <Etiqueta estado={estado}>{tieneEstructura ? "Preparación parcial" : "Por configurar"}</Etiqueta>
  </>;
  if (nivel && abrir) {
    return <button type="button" className="vxa-level" onClick={() => abrir(nivel)}>
      {interior}<ChevronRight className="vxa-level-arrow" size={16} aria-hidden="true" />
    </button>;
  }
  return <div className="vxa-level" data-previsto={!nivel || undefined}>{interior}</div>;
}

function Alcance({ data, abrir }: { data: ResumenInstitucionalVortice; abrir?: (nivel: NivelInstitucional) => void }) {
  const regulares = alcanceCatalogado(data);
  const porId = new Map(regulares.map((nivel) => [nivel.id, nivel]));
  const fuera = data.niveles.filter(({ id }) => !porId.has(id));
  return (
    <section className="vxa-card vxa-scope" aria-labelledby="vxa-alcance">
      <div className="vxa-card-head">
        <div><h2 id="vxa-alcance">Alcance académico</h2><p>{TOTAL_PREVISTOS} niveles previstos · {regulares.length} en catálogo</p></div>
        {!abrir && <Link className="vxa-text-link" href={hrefSeccion("estructura")}>Ver estructura <ArrowRight size={16} aria-hidden="true" /></Link>}
      </div>
      <div className="vxa-cycles">
        {ALCANCE.map((ciclo) => (
          <section className="vxa-cycle" key={ciclo.nombre}>
            <h3>{ciclo.nombre}</h3>
            <div className="vxa-level-grid">
              {ciclo.niveles.map((nivel) => <NivelTarjeta key={nivel.clave} nombre={nivel.nombre} nivel={porId.get(nivel.clave)} abrir={abrir} />)}
            </div>
          </section>
        ))}
      </div>
      {abrir && <p className="vxa-note">La ficha por nivel acredita registros de catálogo. La cobertura completa se revisa por componente en Preparación institucional.</p>}
      {fuera.length > 0 && (
        <details className="vxa-secondary">
          <summary>Catálogo fuera del alcance regular ({fuera.length})</summary>
          <div className="vxa-outside">
            {fuera.map((nivel) => abrir
              ? <button key={nivel.id} className="vxa-list-row" onClick={() => abrir(nivel)}><strong>{nivel.nombre}</strong><ChevronRight size={16} aria-hidden="true" /></button>
              : <span key={nivel.id}>{nivel.nombre}</span>)}
          </div>
        </details>
      )}
    </section>
  );
}

function Inicio({ data }: { data: ResumenInstitucionalVortice }) {
  const { estructura, actividad, preparacion } = data;
  const niveles = alcanceCatalogado(data);
  const conEstructura = niveles.filter((nivel) => nivel.asociaciones && nivel.objetivos).length;
  const pendientes = preparacion.filter((item) => estadoDe(item) !== "configurado");
  return (
    <div className="vxa-page-grid">
      <section className="vxa-card vxa-overview" aria-labelledby="vxa-panorama">
        <div className="vxa-card-head"><h2 id="vxa-panorama">Panorama institucional</h2></div>
        <dl className="vxa-key-metrics">
          <div><dt><Users size={17} aria-hidden="true" /> Matrículas</dt><dd>{formato.format(actividad.matriculas)}</dd></div>
          <div><dt><Activity size={17} aria-hidden="true" /> Estudiantes activos</dt><dd>{formato.format(actividad.estudiantesActivos)}</dd></div>
          <div><dt><Layers3 size={17} aria-hidden="true" /> Niveles en catálogo</dt><dd>{niveles.length} <small>de {TOTAL_PREVISTOS} previstos</small></dd><p className="vxa-metric-note">{conEstructura} con asignaturas y objetivos</p></div>
        </dl>
        <dl className="vxa-metrics">
          <Dato label="Asignaturas" value={estructura.asignaturas} />
          <Dato label="Asignaturas por nivel" value={estructura.asociacionesNivelAsignatura} />
          <Dato label="Objetivos de aprendizaje" value={estructura.objetivos} />
          <Dato label="Evaluaciones" value={estructura.evaluaciones} />
          <Dato label="Recursos" value={estructura.recursos} />
          <Dato label="Lecciones de Aula" value={estructura.leccionesAulaUniversal} />
        </dl>
      </section>
      <Alcance data={data} />
      <div className="vxa-home-bottom">
        <section className="vxa-card vxa-mini" aria-labelledby="vxa-preparacion-inicio">
          <div className="vxa-card-head"><h2 id="vxa-preparacion-inicio">Preparación académica</h2><Link className="vxa-text-link" href={hrefSeccion("preparacion")}>Ver detalle <ArrowRight size={16} aria-hidden="true" /></Link></div>
          {pendientes.length
            ? <ul className="vxa-mini-list">{pendientes.slice(0, 3).map((item) => (
              <li key={item.id}><span>{item.titulo.replace(" oficial persistido", "")}</span><Etiqueta estado={estadoDe(item)} /></li>
            ))}</ul>
            : <p className="vxa-note">Los componentes informados están configurados.</p>}
        </section>
        <section className="vxa-card vxa-mini" aria-labelledby="vxa-actividad-inicio">
          <div className="vxa-card-head"><h2 id="vxa-actividad-inicio">Actividad estudiantil</h2><Link className="vxa-text-link" href={hrefSeccion("actividad")}>Ver actividad <ArrowRight size={16} aria-hidden="true" /></Link></div>
          <p className="vxa-note">{actividad.matriculas === 0 && actividad.eventosAprendizaje === 0
            ? "La actividad aparecerá aquí a medida que se incorpore la comunidad estudiantil."
            : `${formato.format(actividad.eventosAprendizaje)} eventos de aprendizaje registrados.`}</p>
        </section>
      </div>
    </div>
  );
}

function Dato({ label, value }: { label: string; value: number | string }) {
  return <div><dt>{label}</dt><dd>{typeof value === "number" ? formato.format(value) : value}</dd></div>;
}

function Preparacion({ data }: { data: ResumenInstitucionalVortice }) {
  const { coberturaEvaluaciones: c, estructura, preparacion } = data;
  const objetivos = { id: "objetivos", titulo: "Objetivos de aprendizaje" };
  const componentes: (EstadoInstitucional | typeof objetivos)[] = [...preparacion.slice(0, 1), objetivos, ...preparacion.slice(1)];
  return (
    <section className="vxa-card vxa-table-card" aria-label="Preparación académica por componente">
      <div className="vxa-card-head"><div><h2>Preparación académica</h2><p>Estado y cobertura por componente</p></div></div>
      <div className="vxa-readiness">
        <div className="vxa-readiness-labels" aria-hidden="true"><span>Componente</span><span>Estado</span><span>Cobertura y observaciones</span></div>
        {componentes.map((item) => {
          if (!("detalle" in item)) return (
            <article className="vxa-readiness-row" key={item.id}>
              <h3>{item.titulo}</h3><div><Etiqueta estado={estructura.objetivos ? "sinVerificar" : "pendiente"}>{estructura.objetivos ? "Con registros" : "Pendiente"}</Etiqueta></div>
              <p>{formato.format(estructura.objetivos)} objetivos en el catálogo. La cobertura curricular de esos objetivos se informa por separado.</p>
            </article>
          );
          const estado = estadoDe(item);
          return (
            <article className="vxa-readiness-row" key={item.id}>
              <h3>{item.titulo.replace(" oficial persistido", " oficial")}</h3><div><Etiqueta estado={estado} /></div>
              {item.id === "evaluaciones" ? (
                <div className="vxa-readiness-detail">
                  <p><strong>{c.porcentaje === null ? "Sin datos de cobertura" : `${formato.format(c.porcentaje)} % de cobertura completa`}</strong> · {formato.format(estructura.evaluaciones)} evaluaciones registradas</p>
                  <p>{c.completos - c.completosHeredados} completos según el esquema vigente · {c.completosHeredados} con cierre histórico · {c.parciales} parciales · {c.sinEvaluaciones} sin evaluaciones. {c.conAdicionales} con adicionales.</p>
                </div>
              ) : <p>{estado === "sinVerificar" ? "Información no disponible en este entorno." : item.id === "calendario" && estado === "pendiente" ? "Sin configuración institucional. Se aplica el calendario de referencia." : item.detalle.replace(/ persistid[oa]s?/gi, "")}</p>}
            </article>
          );
        })}
      </div>
      <div className="vxa-unavailable">
        <h2>Áreas sin vista propia</h2>
        <p>Currículo, Aula Universal, Evaluaciones, Mapa de conocimientos y Calendario se pueden supervisar desde esta sección. Las vistas de Estudiantes, Analítica académica y Configuración quedan pendientes.</p>
      </div>
    </section>
  );
}

function Actividad({ data }: { data: ResumenInstitucionalVortice }) {
  const a = data.actividad;
  return (
    <section className="vxa-card" aria-label="Indicadores de actividad estudiantil">
      <div className="vxa-card-head"><div><h2>Actividad registrada</h2><p>Participación y resultados de la comunidad estudiantil</p></div></div>
      {a.matriculas === 0 && <p className="vxa-info"><Users size={19} aria-hidden="true" />Aún no hay matrículas. Los indicadores se actualizarán con la incorporación de estudiantes.</p>}
      <dl className="vxa-activity">
        <Dato label="Matrículas" value={a.matriculas} />
        <Dato label="Estudiantes activos" value={a.estudiantesActivos} />
        <Dato label="Eventos de aprendizaje" value={a.eventosAprendizaje} />
        <Dato label="Progreso registrado" value={a.progresoRegistrado || "Sin datos"} />
        <Dato label="Evaluaciones realizadas" value={a.evaluacionesRealizadas} />
        <Dato label="Resultados registrados" value={a.resultadosDisponibles} />
        <Dato label="Evaluaciones aprobadas" value={a.evaluacionesAprobadas} />
        <Dato label="Evaluaciones reprobadas" value={a.evaluacionesReprobadas} />
      </dl>
      <p className="vxa-note">Las entregas externas pendientes de revisión se incluyen entre las realizadas.</p>
    </section>
  );
}

function PanelExplorador({ data }: { data: ResumenInstitucionalVortice }) {
  const [nivel, setNivel] = useState<NivelInstitucional | null>(null);
  const [asignatura, setAsignatura] = useState<AsignaturaInstitucional | null>(null);
  const [pagina, setPagina] = useState(1);
  const [objetivoId, setObjetivoId] = useState<string | null>(null);
  const espacio = useRef<HTMLElement>(null);
  const primerRender = useRef(true);
  const etapa = objetivoId ? "contenido" : asignatura ? "objetivos" : nivel ? "asignaturas" : "niveles";

  useEffect(() => {
    if (primerRender.current) { primerRender.current = false; return; }
    espacio.current?.querySelector<HTMLElement>(`[data-focus="${etapa}"]`)?.focus({ preventScroll: true });
  }, [etapa]);

  const asignaturas = useQuery({
    queryKey: [API, "niveles", nivel?.id, "asignaturas"],
    queryFn: () => getJson<AsignaturaInstitucional[]>(`${API}/niveles/${encodeURIComponent(nivel!.id)}/asignaturas`),
    enabled: !!nivel,
  });
  const objetivos = useQuery({
    queryKey: [API, "asignaturas", asignatura?.id, "objetivos", pagina],
    queryFn: () => getJson<PaginaObjetivosInstitucional>(`${API}/asignaturas/${encodeURIComponent(asignatura!.id)}/objetivos?pagina=${pagina}&tamanoPagina=12`),
    enabled: !!asignatura,
  });
  const contenido = useQuery({
    queryKey: [API, "objetivos", objetivoId, "contenido"],
    queryFn: () => getJson<ContenidoObjetivoInstitucional>(`${API}/objetivos/${encodeURIComponent(objetivoId!)}/contenido`),
    enabled: !!objetivoId,
  });

  function elegirNivel(value: NivelInstitucional | null) {
    setNivel(value);
    elegirAsignatura(null);
  }

  function elegirAsignatura(value: AsignaturaInstitucional | null) {
    setAsignatura(value);
    setObjetivoId(null);
    setPagina(1);
  }

  function cambiarPagina(value: number) {
    setObjetivoId(null);
    setPagina(value);
  }

  const paginaActual = objetivos.data;
  const paginas = paginaActual ? Math.max(1, Math.ceil(paginaActual.total / paginaActual.tamanoPagina)) : 1;

  return (
    <section className="vxa-explorer" ref={espacio} data-etapa={etapa} aria-label="Explorador académico">
      <div className="vxa-explorer-head">
        <div>
          <h2 tabIndex={-1} data-focus="niveles">Explorador académico</h2>
          {nivel && <nav aria-label="Ruta del explorador" className="vxa-crumbs">
            <button type="button" onClick={() => elegirNivel(null)}>Niveles</button>
            <ChevronRight size={14} aria-hidden="true" />
            {asignatura ? <button type="button" onClick={() => elegirAsignatura(null)}>{nivel.nombre}</button> : <span aria-current="location">{nivel.nombre}</span>}
            {asignatura && <><ChevronRight size={14} aria-hidden="true" />
              {objetivoId ? <button type="button" onClick={() => setObjetivoId(null)}>{asignatura.nombre}</button> : <span aria-current="location">{asignatura.nombre}</span>}
            </>}
            {objetivoId && <><ChevronRight size={14} aria-hidden="true" /><span aria-current="location">{contenido.data?.objetivo.codigo ?? paginaActual?.items.find(({ id }) => id === objetivoId)?.codigo ?? "Objetivo"}</span></>}
          </nav>}
        </div>
        {nivel && <button type="button" className="vxa-text-link" onClick={() => {
          if (objetivoId) setObjetivoId(null);
          else if (asignatura) elegirAsignatura(null);
          else elegirNivel(null);
        }}><ArrowLeft size={16} aria-hidden="true" /> Volver</button>}
      </div>
      {!nivel ? <Alcance data={data} abrir={elegirNivel} /> : (
        <div className="vxa-explorer-columns">
          <section className="vxa-card vxa-explorer-pane" data-pane="asignaturas">
            <div className="vxa-pane-head"><h3 tabIndex={-1} data-focus="asignaturas">Asignaturas</h3><p>{nivel.nombre}</p></div>
            {asignaturas.isFetching ? <Cargando /> : asignaturas.isError
              ? <ErrorExplorador error={asignaturas.error} reintentar={() => void asignaturas.refetch()} />
              : asignaturas.data?.length ? <div className="vxa-list">{asignaturas.data.map((item) => (
                <button type="button" className="vxa-list-row" key={item.id}
                  aria-pressed={asignatura?.id === item.id} onClick={() => elegirAsignatura(item)}>
                  <span><strong>{item.nombre}</strong><small>{item.modalidadEntrega === "aula_universal" ? "Aula Universal" : "Modalidad estándar"}</small></span>
                  <span className="vxa-meta">{item.objetivos} módulos</span>
                </button>
              ))}</div> : <p className="vxa-empty">Este nivel no tiene asociaciones con asignaturas.</p>}
          </section>
          <section className="vxa-card vxa-explorer-pane" data-pane="objetivos">
            <div className="vxa-pane-head"><h3 tabIndex={-1} data-focus="objetivos">Objetivos de aprendizaje</h3><p>{asignatura?.nombre ?? "Selecciona una asignatura"}</p></div>
            {!asignatura ? <p className="vxa-empty">Elige una asignatura para revisar sus objetivos y módulos.</p>
              : objetivos.isFetching ? <Cargando /> : objetivos.isError
                ? <ErrorExplorador error={objetivos.error} reintentar={() => void objetivos.refetch()} />
                : paginaActual?.items.length ? <>
                  <div className="vxa-list">{paginaActual.items.map((item) => (
                    <button type="button" className="vxa-list-row" key={item.id}
                      aria-pressed={objetivoId === item.id} onClick={() => setObjetivoId(item.id)}>
                      <span><strong>{item.titulo}</strong><small>{item.codigo} · Módulo {item.modulo}</small></span>
                      <span className="vxa-meta" aria-label={`${item.recursos} recursos, ${item.evaluaciones} evaluaciones`}>{item.recursos} R · {item.evaluaciones} E</span>
                    </button>
                  ))}</div>
                  <div className="vxa-pagination">
                    <button type="button" aria-label="Página anterior" disabled={pagina <= 1} onClick={() => cambiarPagina(pagina - 1)}><ChevronLeft size={17} /></button>
                    <span>{pagina} de {paginas} · {paginaActual.total} objetivos</span>
                    <button type="button" aria-label="Página siguiente" disabled={pagina >= paginas} onClick={() => cambiarPagina(pagina + 1)}><ChevronRight size={17} /></button>
                  </div>
                </> : <p className="vxa-empty">No hay objetivos registrados para esta asignatura.</p>}
          </section>
          <section className="vxa-card vxa-explorer-pane" data-pane="contenido">
            <div className="vxa-pane-head"><h3 tabIndex={-1} data-focus="contenido">Recursos y evaluaciones</h3><p>{contenido.data?.objetivo.titulo ?? "Detalle del objetivo"}</p></div>
            {!objetivoId ? <p className="vxa-empty">Elige un objetivo para consultar su contenido.</p>
              : contenido.isFetching ? <Cargando /> : contenido.isError
                ? <ErrorExplorador error={contenido.error} reintentar={() => void contenido.refetch()} />
                : contenido.data ? <DetalleObjetivo detalle={contenido.data} />
                  : <p className="vxa-empty">Sin contenido registrado.</p>}
          </section>
        </div>
      )}
    </section>
  );
}

function DetalleObjetivo({ detalle }: { detalle: ContenidoObjetivoInstitucional }) {
  return (
    <div className="vxa-detail">
      <h4><BookOpen size={15} aria-hidden="true" /> Recursos <span>{detalle.recursos.length}</span></h4>
      {detalle.recursos.length ? <ul>{detalle.recursos.map((item) =>
        <li key={item.id}><strong>{item.titulo}</strong><small>{item.tipo} · {item.activo ? "Activo" : "Inactivo"}</small></li>
      )}</ul> : <p className="vxa-empty">Sin recursos asociados.</p>}
      <h4><ClipboardCheck size={15} aria-hidden="true" /> Evaluaciones <span>{detalle.evaluaciones.length}</span></h4>
      {detalle.evaluaciones.length ? <ul>{detalle.evaluaciones.map((item) =>
        <li key={item.id}><strong>{item.titulo}</strong><small>E{item.numero}{item.funcion ? ` · ${item.funcion}` : " · Sin clasificación declarada"}{item.requerida === false ? " · Opcional" : ""}</small></li>
      )}</ul> : <p className="vxa-empty">Sin evaluaciones asociadas.</p>}
    </div>
  );
}

function Escritorio({ data }: { data: ResumenInstitucionalVortice }) {
  const solicitada = new URLSearchParams(useSearch()).get("seccion");
  const seccion: Seccion = solicitada && Object.hasOwn(SECCIONES, solicitada) ? solicitada as Seccion : "inicio";
  const [menuAbierto, setMenuAbierto] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const botonMenu = useRef<HTMLButtonElement>(null);
  const previa = useRef(seccion);

  useEffect(() => {
    if (previa.current !== seccion) {
      previa.current = seccion;
      titulo.current?.focus();
    }
  }, [seccion]);

  const local = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
  const datosDePrueba = local && document.querySelector('meta[name="vortice-local-review"]') !== null;

  return (
    <div className="vxa vx-editorial" onKeyDown={(event) => {
      if (event.key === "Escape" && menuAbierto) {
        setMenuAbierto(false);
        botonMenu.current?.focus();
      }
    }}>
      <a className="vxa-skip" href="#vxa-trabajo">Saltar al contenido</a>
      <aside className="vxa-sidebar" id="vxa-nav" data-abierto={menuAbierto}>
        <Link href={hrefSeccion("inicio")} className="vxa-brand" onClick={() => setMenuAbierto(false)}>
          <span className="vxa-mark"><BookOpen size={21} strokeWidth={1.7} aria-hidden="true" /></span>
          <span><strong>Vórtice</strong><small>Barkley, Colegio Online</small></span>
        </Link>
        <nav aria-label="Administración de Vórtice">
          {GRUPOS.map((grupo) => {
            const item = SECCIONES[grupo.seccion];
            return <div className="vxa-nav-group" key={grupo.seccion}>
              <p>{grupo.titulo}</p>
              <Link href={hrefSeccion(grupo.seccion)} aria-current={seccion === grupo.seccion ? "page" : undefined}
                onClick={() => setMenuAbierto(false)}><item.icono size={17} aria-hidden="true" />{item.enlace}</Link>
            </div>;
          })}
        </nav>
        <div className="vxa-sidebar-foot space-y-2">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={16} aria-hidden="true" /> Acceso administrativo
          </div>
          <div className="flex flex-wrap gap-3 text-xs">
            <Link href="/vortice/contenido" className="underline hover:no-underline">Contenido</Link>
            <Link href="/tutor" className="underline hover:no-underline">Tutoría</Link>
            <Link href="/barkley-admin" className="underline hover:no-underline">Panel Barkley</Link>
            <a href="/api/logout" className="underline hover:no-underline">Salir</a>
          </div>
        </div>
      </aside>
      <header className="vxa-header">
        <div className="vxa-header-location">
          <button type="button" className="vxa-menu" ref={botonMenu} aria-expanded={menuAbierto} aria-controls="vxa-nav"
            onClick={() => setMenuAbierto(!menuAbierto)} aria-label={menuAbierto ? "Cerrar navegación" : "Abrir navegación"}>
            {menuAbierto ? <X size={21} /> : <Menu size={21} />}
          </button>
          <span className="vxa-mobile-brand">Vórtice <small>Barkley, Colegio Online</small></span>
          <span className="vxa-header-admin">Administración</span>
          <ChevronRight size={14} aria-hidden="true" />
          <strong>{SECCIONES[seccion].enlace}</strong>
        </div>
        <span className="vxa-role"><ShieldCheck size={16} aria-hidden="true" /> Administrador</span>
      </header>
      <main id="vxa-trabajo" className="vxa-main" tabIndex={-1}>
        {local && <p className="vxa-environment">{datosDePrueba ? "Revisión local · Datos de prueba" : "Entorno local"}</p>}
        <div className="vxa-page-title">
          <h1 ref={titulo} tabIndex={-1}>{SECCIONES[seccion].titulo}</h1>
          {seccion === "inicio" && <p>Panorama institucional de Barkley</p>}
        </div>
        {seccion === "inicio" && <Inicio data={data} />}
        {seccion === "planificacion" && <AdminPlanificacionGantt />}
        {seccion === "estructura" && <PanelExplorador data={data} />}
        {seccion === "preparacion" && <Preparacion data={data} />}
        {seccion === "actividad" && <Actividad data={data} />}
      </main>
    </div>
  );
}

export default function VorticeAdmin() {
  const resumen = useQuery({
    queryKey: [API, "resumen"],
    queryFn: () => getJson<ResumenInstitucionalVortice>(`${API}/resumen`),
    retry: false,
  });
  if (resumen.isLoading) return <main className="vxa-access vx-editorial"><Cargando /></main>;
  if (resumen.isError || !resumen.data) {
    const status = resumen.error instanceof HttpError ? resumen.error.status : undefined;
    return <EstadoAcceso status={status === 401 || status === 403 ? status : undefined} reintentar={() => void resumen.refetch()} />;
  }
  return <Escritorio data={resumen.data} />;
}
