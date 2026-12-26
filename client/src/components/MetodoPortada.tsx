import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import "./metodo-portada.css";

/** El horario libre: lo único del método que no muestra RecorridoPlataforma. */
export function MetodoPortada() {
  const reducir = !!useReducedMotion();
  const arte = useRef<HTMLDivElement>(null);
  const visible = useInView(arte, { amount: 0.35 });
  const [pausado, setPausado] = useState(false);

  return (
    <section className="bk-metodo" aria-labelledby="bk-metodo-title">
      <div className="bi-wrap bk-metodo-panel">
        <div ref={arte} className="bk-metodo-arte bka-canvas" data-running={visible && !reducir && !pausado}>
          <div className="bka-day" aria-hidden="true">
            <div className="bka-day-photo bka-day-morning" />
            <div className="bka-day-photo bka-day-evening" />
            <div className="bka-day-shade" />
          </div>
          {!reducir && (
            <button type="button" className="bka-pause" onClick={() => setPausado((p) => !p)}
              aria-label={pausado ? "Reanudar animación" : "Pausar animación"}>
              {pausado ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            </button>
          )}
        </div>
        <div className="bk-metodo-copy">
          <p className="bi-label">El método Barkley</p>
          <h2 id="bk-metodo-title">Un horario que cabe en su día.</h2>
          <p>Tu hijo puede empezar Ciencias por la mañana, detenerse para entrenar y retomar por la tarde. Las lecciones están disponibles sin conectarse a clases en vivo.</p>
          <a href="/colegio">Conocer la jornada de estudio <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
