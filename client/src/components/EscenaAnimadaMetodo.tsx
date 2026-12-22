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
    </div>
  );
}

type PropsEscena = { animar: boolean; reducir: boolean };

/** Bucle de video sin sonido: se descarga al activarse la tarjeta y se detiene al salir de pantalla. */
function VideoEscena({ src, poster, animar, reducir }: PropsEscena & { src: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const elemento = video.current;
    if (!elemento) return;
    if (animar) void elemento.play().catch(() => {});
    else elemento.pause();
  }, [animar]);
  return <video ref={video} className="bka-video" muted loop playsInline preload="none" src={reducir ? undefined : src} poster={poster} />;
}

const escena3d = (nombre: string) => (props: PropsEscena) => (
  <div><VideoEscena {...props} src={`/videos/metodo/${nombre}.mp4`} poster={`/videos/metodo/${nombre}.webp`} /></div>
);

function Together(props: PropsEscena) {
  return (
    <div>
      <VideoEscena {...props} src="/together/portada.mp4" poster="/together/escenas/thumbs/cabana-metodo.jpg" />
      <div className="bka-together-shade" />
      <div className="bka-together-halo" />
    </div>
  );
}

const ESCENAS: Record<PilarMetodoId, ComponentType<PropsEscena>> = {
  asincrono: Asincrono,
  brujula: escena3d("brujula"),
  together: Together,
  vortice: escena3d("vortice"),
  umbral: escena3d("umbral"),
};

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
