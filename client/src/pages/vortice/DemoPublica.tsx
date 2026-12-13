import { BannerModulo } from "@/components/vortice/BannerModulo";
import { InicioContenido, RutaContenido, TramosContenido, type EtapaContenido, type PaginasContenido, type TramoContenido } from "@/components/vortice/RutaContenido";
import { ActividadDemo, recorridoCiencias } from "./ActividadesDemoCiencias";
import "./aula-limpia.css";
import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import { VorticeShell } from "@/components/vortice/VorticeShell";
import contenidos from "@/data/demo-ciencias.json";
import type { VorticeOverview, NextStep } from "@shared/vortice";
import { InicioPanoramico } from "./InicioPanoramico";
import "./vortice.css";
import "./vortice-editorial.css";

import { obtenerLibroMineducParaOa } from "@/data/libros-mineduc/registroMineduc";

const Guia = lazy(() => import("./GuiaDemoCiencias"));
const Visor = lazy(() => import("@/components/vortice/VisorLibro"));

const inicio = "/vortice/demo";
const modulo = inicio + "/modulo-1";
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
  const [contenido, seleccionar] = useState(contenidos[0]);
  const [etapa, setEtapa] = useState<EtapaContenido>("ubicar");
  const [tipo, cambiarTipo] = useState("video1");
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
    <div className="vx-editorial mx-auto w-full max-w-4xl px-4 py-6">
      <Link className="underline" href={inicio}>Volver a mi inicio</Link>
      <div className="mt-5">
        <h1 className="sr-only">Aula de muestra de Vórtice</h1>
        <BannerModulo modulo="Módulo 1 · Biología" asignatura="Ciencias Naturales" curso="8.º básico" />
      </div>
      <label className="grid gap-2 font-semibold">Contenido
        <select className="w-full rounded-lg border bg-white p-3" value={contenido.id} onChange={e => {
          setTramo(null);
          seleccionar(contenidos.find(c => c.id === e.target.value)!);
          cambiarTipo("video1");
          setEtapa("ubicar");
        }}>
          {contenidos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
        </select>
      </label>
      <div className="mt-5"><RutaContenido etapa={etapa} cambiar={setEtapa} /></div>
      {etapa === "ubicar" && (
        <InicioContenido objetivo={recorrido.objetivo} pregunta={recorrido.inicio} inicioEnVideo
          empezar={() => estudiar("video1")} leer={() => estudiar("guia")} />
      )}
      {(etapa === "practicar" || etapa === "comprobar") && (
        <ActividadDemo key={contenido.id + etapa} actividad={recorrido[etapa]} comprobacion={etapa === "comprobar"}
          seguir={() => setEtapa("comprobar")} revisar={() => estudiar("guia")} />
      )}
      {etapa === "estudiar" && <section className="vx-paper my-5 rounded-2xl border p-4 sm:p-6" aria-label="Recursos del contenido">
        {tipo !== "libro" && <TramosContenido tramos={tramos} />}
        <p className="mb-2 text-sm">Recursos de consulta para todo el contenido</p>
        <div className="mb-5 flex flex-wrap gap-2" aria-label="Elegir recurso" role="group">
          {["guia", "libro", "podcast"].map(id => <button type="button" key={id} aria-pressed={id === tipo}
            className="rounded-full border px-4 py-2 font-semibold aria-pressed:bg-[#193f78] aria-pressed:text-white"
            onClick={() => { setTramo(null); cambiarTipo(id); }}>{etiquetas[id]}</button>)}
        </div>
        <h2 className="vx-serif text-2xl">{etiqueta} · {contenido.titulo}</h2>
        {recurso && <button type="button" className="mb-4 underline" onClick={() => abrirLibro(recurso.paginas)}>
          Leer las páginas {recurso.paginas.join("–")} del libro MINEDUC
        </button>}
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
          <video key={recurso.url} controls playsInline preload="metadata" className="aspect-video w-full rounded-lg bg-black" src={recurso.url} aria-label={etiqueta} />
        ) : tipo === "podcast" ? (
          <audio key={recurso.url} controls preload="metadata" className="w-full" src={recurso.url} aria-label={etiqueta} />
        ) : (
          <a href={recurso.url} target="_blank" rel="noreferrer" className="block underline">
            <img className="mb-3 h-auto w-full" src={recurso.url} alt={etiqueta + " · " + contenido.titulo} />
            Abrir la infografía en tamaño completo
          </a>
        )}
        <button type="button" className="vx-aula-btn-primario mt-5" onClick={() => setEtapa("practicar")}>Ir a «Practico»</button>
      </section>}
    </div>
  );
}

export default function DemoPublica() {
  const [enModulo] = useRoute(modulo);
  useEffect(() => {
    const anterior = document.title;
    document.title = (enModulo ? "Módulo 1 · Biología" : "Inicio del estudiante") + " · Demo Vórtice";
    window.scrollTo(0, 0);
    return () => { document.title = anterior; };
  }, [enModulo]);
  return (
    <VorticeShell variante="estudiante" activo={enModulo ? "aula" : "inicio"} nombre="Estudiante de muestra"
      detalle="8.º básico" tramo={muestra.track} salirHref="/" navegacion={navegacion} flotante={!enModulo}>
      {enModulo ? <ModuloDemo /> : <InicioPanoramico muestra={muestra} nombre="Estudiante" linkSiguiente={modulo}
        aEvaluacion={false} repasosTotal={0} hrefAsignatura={() => modulo} miniatura={() => "ciencias-naturales"} />}
    </VorticeShell>
  );
}
