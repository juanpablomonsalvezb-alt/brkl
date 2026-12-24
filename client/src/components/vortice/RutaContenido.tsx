import { Check, Play } from "lucide-react";
import type { EtapaContenido } from "./etapasLogradas";

export type { EtapaContenido };
export type PaginasContenido = readonly [number, number];

const etapas: ReadonlyArray<[EtapaContenido, string]> = [
  ["ubicar", "Me ubico"], ["estudiar", "Aprendo"], ["practicar", "Practico"], ["comprobar", "Compruebo"],
];

export function RutaContenido({ etapa, logradas, cambiar }: {
  etapa: EtapaContenido;
  logradas: ReadonlySet<EtapaContenido>;
  cambiar: (etapa: EtapaContenido) => void;
}) {
  const porcentaje = (logradas.size / etapas.length) * 100;
  return (
    <div className="space-y-2">
      <nav className="vx-aula-stepper vx-ruta-contenido" aria-label="Recorrido del contenido">
        {etapas.map(([id, titulo], i) => {
          const actual = id === etapa;
          const lograda = logradas.has(id);
          return (
            <button key={id} type="button" aria-current={actual ? "step" : undefined}
              className={`vx-aula-step-btn ${actual ? "activo" : ""}`} onClick={() => cambiar(id)}>
              {lograda ? (
                <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[var(--vx-primary-soft,#DEF4EE)] text-[var(--vx-primary,#25705A)]">
                  <Check size={11} strokeWidth={3} />
                </span>
              ) : (
                <span aria-hidden="true" className="text-xs font-semibold opacity-70">{i + 1}.</span>
              )}
              <span>{titulo}{lograda && <span className="sr-only">, completada</span>}</span>
            </button>
          );
        })}
      </nav>
      <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--vx-line,#CADFD9)]" aria-hidden="true">
        <div
          className="h-full rounded-full bg-[var(--vx-primary-2,#2F8C71)] transition-all duration-300"
          style={{ width: `${porcentaje}%` }}
        />
      </div>
    </div>
  );
}

export function InicioContenido({ objetivo, pregunta, empezar, leer, inicioEnVideo, portada, viene }: {
  portada?: string;
  viene?: readonly string[];
  objetivo: string;
  pregunta?: string;
  empezar: () => void;
  leer: () => void;
  inicioEnVideo: boolean;
}) {
  return <section className="vx-aula-card space-y-3">
    {portada && (
      <button type="button" onClick={empezar} aria-label="Ver el video 1" className="group relative mx-auto block w-full max-w-xl overflow-hidden rounded-xl bg-black">
        <video src={`${portada}#t=8`} preload="metadata" muted playsInline tabIndex={-1} aria-hidden="true" className="pointer-events-none aspect-video w-full object-cover" />
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-[#1A312C] shadow-lg transition-transform group-hover:scale-105"><Play size={28} fill="currentColor" /></span>
        </span>
      </button>
    )}
    <h2 className="vx-serif text-2xl">{pregunta || "¿Qué voy a aprender?"}</h2>
    <p>{objetivo}</p>
    <p>Estudia a tu ritmo. Después practica y comprueba lo que aprendiste.</p>
    {viene && <ul aria-label="Lo que viene en este contenido" className="flex flex-wrap gap-2 text-sm">
      {viene.map((v) => <li key={v} className="rounded-full border border-[var(--vx-line,#CADFD9)] px-3 py-1">{v}</li>)}
    </ul>}
    <div className="flex flex-wrap gap-2">
      <button type="button" className="vx-aula-btn-primario" onClick={empezar}>
        {inicioEnVideo ? "Empezar con el video 1" : "Empezar con la guía"}
      </button>
      {inicioEnVideo && <button type="button" className="vx-aula-btn-suave" onClick={leer}>Prefiero empezar con la guía</button>}
    </div>
  </section>;
}

export interface TramoContenido {
  titulo: string;
  paginas: PaginasContenido;
  recursos: ReadonlyArray<{ titulo: string; abrir: () => void }>;
}
export function TramosContenido({ tramos }: { tramos: readonly TramoContenido[] }) {
  if (!tramos.length) return null;
  return <section aria-label="Tramos de estudio" className="mb-3 grid gap-2.5 sm:grid-cols-2">
    {tramos.map(({ titulo, paginas, recursos }, i) => (
      <div className="rounded-xl border border-[var(--vx-line,#CADFD9)] bg-[var(--vx-bg,#F3F9F7)] p-3" key={i}>
        <div className="mb-2 flex items-baseline justify-between gap-2">
          <h3 className="text-base font-semibold text-[var(--vx-ink,#0C1C17)]">{titulo}</h3>
          <span className="text-sm text-[var(--vx-muted,#4A675F)]">MINEDUC · pp. {paginas.join("–")}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {recursos.map(r => <button type="button" key={r.titulo} className="vx-aula-btn-suave !h-11 !px-3.5 !text-[15px]" onClick={r.abrir}>{r.titulo}</button>)}
        </div>
      </div>
    ))}
  </section>;
}
