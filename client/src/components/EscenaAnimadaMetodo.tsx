import { useEffect, useRef, useState, type ComponentType } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

export type PilarMetodoId = "asincrono" | "brujula" | "together" | "vortice" | "umbral";

function Asincrono() {
  return (
    <div className="bka-day">
      <div className="bka-day-photo bka-day-morning" />
      <div className="bka-day-photo bka-day-evening" />
      <div className="bka-day-shade" />
      <div className="bka-day-path" />
      <div className="bka-day-light"><span /></div>
    </div>
  );
}

function Brujula() {
  return (
    <div className="bka-compass-stage">
      <div className="bka-compass-shadow" />
      <div className="bka-compass">
        <div className="bka-compass-face">
          <div className="bka-compass-ticks" />
          <div className="bka-compass-track" />
          <div className="bka-compass-needle"><i /><span /></div>
          <div className="bka-compass-center" />
        </div>
      </div>
      <div className="bka-compass-reflection" />
    </div>
  );
}

function Together({ animar, reducir }: { animar: boolean; reducir: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const elemento = video.current;
    if (!elemento) return;
    if (animar) void elemento.play().catch(() => {});
    else elemento.pause();
  }, [animar]);
  return (
    <div className="bka-together">
      <video ref={video} className="bka-together-photo" muted loop playsInline preload="none"
        src={reducir ? undefined : "/together/portada.mp4"}
        poster="/together/escenas/thumbs/cabana-metodo.jpg" />
      <div className="bka-together-shade" />
      <div className="bka-together-halo" />
      <div className="bka-together-orbs"><i /><i /><i /></div>
    </div>
  );
}

const RECURSOS = [
  { clase: "bka-resource-math", image: "matematica-400.webp" },
  { clase: "bka-resource-language", image: "lenguaje-400.webp" },
  { clase: "bka-resource-science", image: "ciencias-naturales-400.webp" },
];

function Vortice() {
  return (
    <div className="bka-vortex-stage">
      <div className="bka-vortex-shadow" />
      <div className="bka-vortex-orbit" />
      <div className="bka-vortex-core">
        {RECURSOS.map(({ clase, image }) => (
          <div key={clase} className={`bka-resource ${clase}`}>
            <img src={`/images/vortice/asignaturas/${image}`} alt="" loading="lazy" decoding="async" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Umbral() {
  return (
    <div className="bka-portal-stage">
      <div className="bka-portal-floor" />
      <div className="bka-portal-rays" />
      <div className="bka-portal">
        <div className="bka-portal-interior"><div /></div>
        <div className="bka-portal-door"><i /></div>
      </div>
      <div className="bka-portal-threshold" />
    </div>
  );
}

const ESCENAS: Record<PilarMetodoId, ComponentType<{ animar: boolean; reducir: boolean }>> = { asincrono: Asincrono, brujula: Brujula, together: Together, vortice: Vortice, umbral: Umbral };

export function EscenaAnimadaMetodo({ id, activo }: { id: PilarMetodoId; activo: boolean }) {
  const reducir = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.35 });
  const [pausado, setPausado] = useState(false);
  const Escena = ESCENAS[id];
  const animar = activo && visible && !reducir && !pausado;

  return (
    <div ref={ref} className="bka-canvas" data-scene={id} data-running={animar}>
      <div className="bka-body" aria-hidden="true"><Escena animar={animar} reducir={reducir} /></div>
      {!reducir && (
        <button type="button" className="bka-pause" onClick={() => setPausado((p) => !p)}
          aria-label={pausado ? "Reanudar animación" : "Pausar animación"}>
          {pausado ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
