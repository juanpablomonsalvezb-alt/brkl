import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import { VorticeShell } from "@/components/vortice/VorticeShell";
import contenidos from "@/data/demo-ciencias.json";
import type { VorticeOverview, NextStep } from "@shared/vortice";
import { InicioPanoramico } from "./InicioPanoramico";
import "./vortice.css";
import "./vortice-editorial.css";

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
  video1: "Video 1", video2: "Video 2", podcast: "Podcast", infografia1: "Infografía 1", infografia2: "Infografía 2",
};

function ModuloDemo() {
  const [contenido, seleccionar] = useState(contenidos[0]);
  const [tipo, cambiarTipo] = useState("video1");
  const recurso = contenido.recursos.find(r => r.tipo === tipo)!;
  const etiqueta = etiquetas[tipo];
  return (
    <div className="vx-editorial mx-auto w-full max-w-4xl px-4 py-6">
      <Link className="underline" href={inicio}>Volver a mi inicio</Link>
      <header className="my-6">
        <p>Ciencias Naturales · 8.º básico</p>
        <h1 className="vx-serif text-4xl">Módulo 1 · Biología</h1>
      </header>
      <label className="grid gap-2 font-semibold">Contenido
        <select className="w-full rounded-lg border bg-white p-3" value={contenido.id} onChange={e => {
          seleccionar(contenidos.find(c => c.id === e.target.value)!);
          cambiarTipo("video1");
        }}>
          {contenidos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
        </select>
      </label>
      <section className="vx-paper my-5 rounded-2xl border p-4 sm:p-6" aria-label="Recursos del contenido">
        <div className="mb-5 flex flex-wrap gap-2" aria-label="Elegir recurso" role="group">
          {contenido.recursos.map(r => <button type="button" key={r.tipo} aria-pressed={r.tipo === tipo}
            className="rounded-full border px-4 py-2 font-semibold aria-pressed:bg-[#193f78] aria-pressed:text-white"
            onClick={() => cambiarTipo(r.tipo)}>{etiquetas[r.tipo]}</button>)}
        </div>
        <h2 className="vx-serif text-2xl">{etiqueta} · {contenido.titulo}</h2>
        <p className="mb-4">Texto del estudiante MINEDUC · páginas {recurso.paginas.join("–")}</p>
        {tipo.startsWith("video") ? (
          <video key={recurso.url} controls playsInline preload="metadata" className="aspect-video w-full rounded-lg bg-black" src={recurso.url} aria-label={etiqueta} />
        ) : tipo === "podcast" ? (
          <audio key={recurso.url} controls preload="metadata" className="w-full" src={recurso.url} aria-label={etiqueta} />
        ) : (
          <a href={recurso.url} target="_blank" rel="noreferrer" className="block underline">
            <img className="mb-3 h-auto w-full" src={recurso.url} alt={etiqueta + " · " + contenido.titulo} />
            Abrir la infografía en tamaño completo
          </a>
        )}
      </section>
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
