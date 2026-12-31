import { medirUnaVez } from "@/lib/medir";
import { AvisoMedio } from "@/components/AvisoMedio";
import { BannerModulo } from "@/components/vortice/BannerModulo";
import { InicioContenido, RutaContenido, TramosContenido, type EtapaContenido, type PaginasContenido, type TramoContenido } from "@/components/vortice/RutaContenido";
import { etapasLogradas } from "@/components/vortice/etapasLogradas";
import { ActividadDemo } from "./ActividadesDemoCiencias";
import { FRAGMENTO_CLASE, recorridoCiencias } from "@/data/recorridoCiencias";
import { BienvenidaDemo, CierreDemo } from "./DemoFamilias";
import "./aula-limpia.css";
import { lazy, Suspense, useEffect, useState, type ComponentProps, type ComponentType } from "react";
import type GuiaDemo from "./GuiaDemoCiencias";
import type VisorLibro from "@/components/vortice/VisorLibro";
import { Link, useRoute } from "wouter";
import { VorticeShell } from "@/components/vortice/VorticeShell";
import contenidos from "@/data/demo-ciencias.json";
import type { VorticeOverview, NextStep } from "@shared/vortice";
import { InicioPanoramico } from "./InicioPanoramico";
import "./vortice.css";
import "./vortice-editorial.css";

import { obtenerLibroMineducParaOa } from "@/data/libros-mineduc/registroMineduc";

// Sin conexión, un trozo que no llega no debe botar la demo entera.
const NoCargo = () => (
  <p role="alert">No se pudo cargar. Revisa tu conexión. <button type="button" className="min-h-11 font-semibold underline underline-offset-4" onClick={() => window.location.reload()}>Volver a cargar</button></p>
);
const Guia = lazy<ComponentType<ComponentProps<typeof GuiaDemo>>>(() => import("./GuiaDemoCiencias").catch(() => ({ default: NoCargo })));
const Visor = lazy<ComponentType<ComponentProps<typeof VisorLibro>>>(() => import("@/components/vortice/VisorLibro").catch(() => ({ default: NoCargo })));

const inicio = "/vortice/demo";
const modulo = inicio + "/modulo-1";
const FRAGMENTO = `#t=${FRAGMENTO_CLASE.join(",")}`;
const navegacion = [
  { id: "inicio", texto: "Inicio", href: inicio },
  { id: "aula", texto: "Aula", href: modulo },
];
const siguiente: NextStep = {
  kind: "resource", levelSubjectId: "8b-ciencias-naturales", subjectName: "Ciencias Naturales",
  objectiveId: contenidos[0].id, objectiveTitle: contenidos[0].titulo, itemId: "video1",
  itemTitle: "Módulo 1 · Biología", resourceType: "video", pedagogicalStep: null,
};
const totalItems = contenidos.reduce((total, c) => total + c.recursos.length, 0);
const muestra: VorticeOverview = {
  level: { id: "8b", name: "8.º básico" }, track: "basica-5-8",
  subjects: [{
    levelSubjectId: siguiente.levelSubjectId, subjectName: siguiente.subjectName, subjectSlug: "ciencias-naturales",
    deliveryMode: "aula_universal", totalItems, completedItems: 0, percent: 0, waitingForRelease: false,
    currentObjective: null, next: siguiente,
  }],
  nextStep: siguiente, totals: { totalItems, completedItems: 0, percent: 0 },
};
const etiquetas: Record<string, string> = {
  guia: "Guía de estudio", libro: "Libro MINEDUC", video1: "Video 1", video2: "Video 2", podcast: "Podcast", infografia1: "Infografía 1", infografia2: "Infografía 2",
};

function ModuloDemo() {
  const [corto, setCorto] = useState(() => new URLSearchParams(window.location.search).has("corto"));
  const [contenido, seleccionar] = useState(contenidos[0]);
  const [etapa, setEtapa] = useState<EtapaContenido>(corto ? "estudiar" : "ubicar");
  const [cerradas, setCerradas] = useState<ReadonlySet<EtapaContenido>>(() => new Set(corto ? ["ubicar"] : []));
  const [resueltas, setResueltas] = useState<ReadonlySet<string>>(new Set());
  const [tipo, cambiarTipo] = useState(corto ? "video2" : "video1");
  const [tramo, setTramo] = useState<number[] | null>(null);
  const libro = obtenerLibroMineducParaOa(contenido.id);
  const recurso = contenido.recursos.find(r => r.tipo === tipo);
  const paginasLibro = tramo ?? (libro ? [libro.rango.desde, libro.rango.hasta] : []);
  function abrirLibro(paginas: number[]) {
    setTramo(paginas);
    cambiarTipo("libro");
  }
  function estudiar(id: string) {
    setTramo(null);
    cambiarTipo(id);
    setEtapa("estudiar");
  }
  const cerrar = (e: EtapaContenido) => setCerradas((previas) => new Set(previas).add(e));
  const logradas = etapasLogradas({
    cerradas, ejercicios: ["practicar"], correctos: resueltas, comprobado: resueltas.has("comprobar"),
  });
  const recorrido = recorridoCiencias[contenido.id as keyof typeof recorridoCiencias];
  const tramos: TramoContenido[] = [1, 2].map(numero => {
    const video = `video${numero}`;
    const infografia = `infografia${numero}`;
    const [desde, hasta] = contenido.recursos.find(r => r.tipo === video)!.paginas;
    const paginas: PaginasContenido = [desde, hasta];
    return {
      titulo: `Tramo ${numero}`, paginas,
      recursos: [
        { titulo: etiquetas[video], abrir: () => estudiar(video) },
        { titulo: "Leer en el MINEDUC", abrir: () => abrirLibro([desde, hasta]) },
        { titulo: etiquetas[infografia], abrir: () => estudiar(infografia) },
      ],
    };
  });
  const etiqueta = etiquetas[tipo];
  return (
    <div className="vx-editorial mx-auto w-full max-w-5xl px-4 pb-6 pt-[82px] sm:pt-[92px]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <Link className="shrink-0 text-sm font-medium text-[var(--vx-primary,#25705A)] underline underline-offset-4" href={inicio}>← Volver a mi inicio</Link>
        <label className="flex min-w-0 max-w-full flex-1 items-center gap-2 text-sm font-semibold text-[var(--vx-ink,#0C1C17)] sm:flex-initial">
          <span className="shrink-0">Contenido:</span>
          <select className="min-w-0 flex-1 truncate rounded-lg border border-[var(--vx-line,#CADFD9)] bg-white px-3 py-1.5 text-sm font-medium text-[var(--vx-ink,#0C1C17)] sm:flex-initial" value={contenido.id} onChange={e => {
            setCorto(false);
            setTramo(null);
            seleccionar(contenidos.find(c => c.id === e.target.value)!);
            cambiarTipo("video1");
            setCerradas(new Set());
            setResueltas(new Set());
            setEtapa("ubicar");
          }}>
            {contenidos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
          </select>
        </label>
      </div>
      <h1 className="sr-only">Aula de muestra de Vórtice</h1>
      <BannerModulo modulo="Módulo 1 · Biología" asignatura="Ciencias Naturales" curso="8.º básico" />
      <div className="mt-3"><RutaContenido etapa={etapa} logradas={logradas} cambiar={setEtapa} /></div>
      {etapa === "ubicar" && (
        <InicioContenido objetivo={recorrido.objetivo} pregunta={recorrido.inicio} inicioEnVideo
          portada={contenido.recursos.find(r => r.tipo === "video1")?.url}
          viene={[...contenido.recursos.map(r => etiquetas[r.tipo]), etiquetas.guia, etiquetas.libro]}
          empezar={() => { cerrar("ubicar"); estudiar("video1"); }} leer={() => { cerrar("ubicar"); estudiar("guia"); }} />
      )}
      {(etapa === "practicar" || etapa === "comprobar") && (
        <ActividadDemo key={contenido.id + etapa} actividad={recorrido[etapa]} comprobacion={etapa === "comprobar"}
          lograr={() => {
            if (etapa === "practicar") medirUnaVez("demo_practica");
            setResueltas((previas) => new Set(previas).add(etapa));
          }}
          seguir={() => setEtapa("comprobar")} revisar={() => estudiar("guia")} />
      )}
      {etapa === "comprobar" && resueltas.has("comprobar") && <CierreDemo />}
      {etapa === "estudiar" && <section className="vx-paper my-4 rounded-2xl border p-4 sm:p-5" aria-label="Recursos del contenido">
        {corto && tipo === "video2" ? (
          <p className="mb-3">Mira este fragmento de 40 segundos. Después, dos preguntas. <button type="button" className="font-medium text-[var(--vx-primary,#25705A)] underline underline-offset-4" onClick={() => { setCorto(false); cambiarTipo("video1"); setEtapa("ubicar"); }}>Ver la clase completa</button></p>
        ) : tipo !== "libro" && <TramosContenido tramos={tramos} />}
        {!(corto && tipo === "video2") && <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Elegir recurso" role="group">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[var(--vx-muted,#4A675F)]">Consulta:</span>
            {["guia", "libro", "podcast"].map(id => <button type="button" key={id} aria-pressed={id === tipo}
              className="rounded-full border border-[var(--vx-line,#CADFD9)] bg-white px-3.5 py-1.5 text-sm font-semibold text-[var(--vx-ink,#0C1C17)] transition-colors aria-pressed:border-[#0C1C17] aria-pressed:bg-[#0C1C17] aria-pressed:text-white"
              onClick={() => { setTramo(null); cambiarTipo(id); }}>{etiquetas[id]}</button>)}
          </div>
          {recurso && <button type="button" className="text-sm font-medium text-[var(--vx-primary,#25705A)] underline underline-offset-4" onClick={() => abrirLibro(recurso.paginas)}>
            Ver págs. {recurso.paginas.join("–")} en libro MINEDUC
          </button>}
        </div>}
        <h2 className="vx-serif mb-3 text-xl sm:text-2xl">{etiqueta} · {contenido.titulo}</h2>
        {tipo === "guia" ? (
          <Suspense fallback={<p>Cargando guía…</p>}><Guia key={contenido.id} oa={contenido.id} /></Suspense>
        ) : tipo === "libro" && libro?.pdfUrlEfectiva ? (
          <Suspense fallback={<p>Cargando libro…</p>}>
            <Visor key={contenido.id + paginasLibro.join("-")} pdfUrl={libro.pdfUrlEfectiva}
              titulo={libro.libro.titulo} subtituloLibro={libro.libro.editorial} unidadActual={libro.rango.unidad}
              leccionActual={libro.rango.leccion} paginaInicial={paginasLibro[0]} paginaFinal={paginasLibro[1]}
              paginasImpresas={libro.libro.paginasImpresas} desfase={libro.libro.desfase} unidades={libro.libro.unidades}
              subtemas={libro.rango.subtemas?.filter(s => s.pagina >= paginasLibro[0] && s.pagina <= paginasLibro[1])}
              onCerrar={() => cambiarTipo("guia")} />
          </Suspense>
        ) : !recurso ? <p>Libro no disponible.</p> : tipo.startsWith("video") ? (
          <AvisoMedio key={recurso.url + corto}><video controls playsInline preload="metadata" className="aspect-video w-full rounded-lg bg-black" src={recurso.url + (corto && tipo === "video2" ? FRAGMENTO : "")} aria-label={etiqueta} /></AvisoMedio>
        ) : tipo === "podcast" ? (
          <AvisoMedio key={recurso.url}><audio controls preload="metadata" className="w-full" src={recurso.url} aria-label={etiqueta} /></AvisoMedio>
        ) : (
          <a href={recurso.url} target="_blank" rel="noreferrer" className="block underline">
            <img className="mb-3 h-auto w-full" src={recurso.url} alt={etiqueta + " · " + contenido.titulo} />
            Abrir la infografía en tamaño completo
          </a>
        )}
        <button type="button" className="vx-aula-btn-primario mt-5" onClick={() => { cerrar("estudiar"); setEtapa("practicar"); }}>{corto ? "Ir a las preguntas" : "Terminé de estudiar, ir a «Practico»"}</button>
      </section>}
    </div>
  );
}

export default function DemoPublica() {
  useEffect(() => medirUnaVez("llega_pagina"), []);
  useEffect(() => medirUnaVez("ve_demo"), []);
  const [enModulo] = useRoute(modulo);
  useEffect(() => {
    if (enModulo) medirUnaVez("demo_clase");
  }, [enModulo]);
  useEffect(() => {
    const anterior = document.title;
    document.title = (enModulo ? "Módulo 1 · Biología" : "Inicio del estudiante") + " · Demo Vórtice";
    window.scrollTo(0, 0);
    return () => { document.title = anterior; };
  }, [enModulo]);
  return (
    <VorticeShell variante="estudiante" activo={enModulo ? "aula" : "inicio"} nombre="Estudiante de muestra"
      detalle="8.º básico" tramo={muestra.track} salirHref="/" navegacion={navegacion} flotante>
      {enModulo ? <ModuloDemo /> : <><BienvenidaDemo corto={modulo + "?corto"} completa={modulo} /><div className="-mt-12"><InicioPanoramico muestra={muestra} nombre="Estudiante" linkSiguiente={modulo}
        aEvaluacion={false} repasosTotal={0} hrefAsignatura={() => modulo} miniatura={() => "ciencias-naturales"} /></div></>}
    </VorticeShell>
  );
}
