import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight, BookOpen, CalendarDays, Check, Clock3, LockOpen, Moon,
  Pause, Play, PlayCircle, Sun, Sunset, Users, VideoOff, MessageSquareOff,
} from "lucide-react";

export type PilarMetodoId = "asincrono" | "brujula" | "together" | "vortice" | "umbral";

const SUBTITULOS: Record<PilarMetodoId, string> = {
  asincrono: "Elige cuándo aprender",
  brujula: "Organiza y ajusta tu semana",
  together: "Tiempo de estudio compartido",
  vortice: "Todo lo que necesitas para tu lección",
  umbral: "Tu aprendizaje abre el siguiente paso",
};

function Asincrono() {
  const momentos = [
    { nombre: "Mañana", hora: "08:30", tarea: "Comenzar", icono: Sun },
    { nombre: "Tarde", hora: "16:00", tarea: "Retomar", icono: Sunset },
    { nombre: "Noche", hora: "20:00", tarea: "Repasar", icono: Moon },
  ];
  return (
    <div className="bka-day">
      <div className="bka-day-sky" />
      <div className="bka-day-orbit"><span /></div>
      <div className="bka-day-cards">
        {momentos.map(({ nombre, hora, tarea, icono: Icono }, i) => (
          <div className="bka-time-card" key={nombre} style={{ "--i": i } as React.CSSProperties}>
            <Icono size={22} />
            <small>{nombre}</small>
            <strong>{hora}</strong>
            <span>{tarea}</span>
          </div>
        ))}
      </div>
      <div className="bka-status"><Check size={13} /> Tu avance queda guardado</div>
    </div>
  );
}

function Brujula() {
  return (
    <div className="bka-calendar bka-surface">
      <div className="bka-panel-header">
        <span><CalendarDays size={17} /> Mi semana</span>
        <span className="bka-status"><Check size={12} /> Flexible</span>
      </div>
      <div className="bka-week">
        {["Lun", "Mar", "Mié", "Jue", "Vie"].map((dia) => <span key={dia}>{dia}</span>)}
        <div className="bka-week-grid">
          <span className="bka-week-block bka-block-one">Lenguaje</span>
          <span className="bka-week-block bka-block-two">Ciencias</span>
          <span className="bka-week-block bka-move-block">Matemática</span>
          <span className="bka-week-block bka-block-four">Repaso</span>
        </div>
      </div>
      <div className="bka-calendar-note"><span className="bka-dot" /> Ajusta un bloque al día que te acomode</div>
    </div>
  );
}

function Together() {
  return (
    <div className="bka-focus">
      <img src="/together/escenas/thumbs/cabana.jpg" alt="" loading="lazy" decoding="async" />
      <div className="bka-focus-shade" />
      <div className="bka-focus-top">
        <span><Users size={16} /> Sala de estudio</span>
        <span className="bka-focus-dot" />
      </div>
      <div className="bka-focus-timer">
        <div className="bka-clock">
          <Clock3 size={16} />
          <strong>15:00</strong>
          <small>Concentración</small>
        </div>
      </div>
      <div className="bka-focus-bottom"><span><VideoOff size={16} /> Sin cámara</span><span><MessageSquareOff size={16} /> Sin chat</span></div>
    </div>
  );
}

function Vortice() {
  return (
    <div className="bka-lesson bka-surface">
      <div className="bka-panel-header"><span><BookOpen size={17} /> Mi aula</span><span className="bka-status"><Check size={12} /> Guardado</span></div>
      <div className="bka-lesson-content">
        <img src="/images/vortice/asignaturas/matematica-400.webp" alt="" decoding="async" loading="lazy" />
        <div className="bka-lesson-title"><small>Matemática</small><strong>Fracciones</strong><span>Continúa donde quedaste</span></div>
      </div>
      <div className="bka-lesson-steps">
        <div><BookOpen size={17} /><span>Aprende</span></div>
        <div><PlayCircle size={17} /><span>Practica</span></div>
        <div><Check size={17} /><span>Comprueba</span></div>
      </div>
      <div className="bka-lesson-progress"><span /></div>
    </div>
  );
}

function Umbral() {
  return (
    <div className="bka-mastery bka-surface">
      <div className="bka-panel-header"><span><Check size={17} /> Comprueba lo aprendido</span></div>
      <div className="bka-mastery-score"><strong>70<span>%</span></strong><small>Umbral de dominio</small></div>
      <div className="bka-mastery-bars">
        {Array.from({ length: 10 }, (_, i) => <span key={i} data-filled={i < 7} style={{ "--i": i } as React.CSSProperties} />)}
      </div>
      <div className="bka-mastery-next">
        <span className="bka-mastery-icon"><LockOpen size={22} /></span>
        <div><small>Dominio alcanzado</small><strong>Siguiente módulo</strong></div>
        <ArrowRight size={20} />
      </div>
    </div>
  );
}

const ESCENAS = { asincrono: Asincrono, brujula: Brujula, together: Together, vortice: Vortice, umbral: Umbral };

export function EscenaAnimadaMetodo({ id, activo }: { id: PilarMetodoId; activo: boolean }) {
  const reducir = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.35 });
  const [pausado, setPausado] = useState(false);
  const Escena = ESCENAS[id];
  const animar = activo && visible && !reducir && !pausado;

  return (
    <div ref={ref} className="bka-canvas" data-scene={id} data-running={animar}>
      <div className="bka-body" aria-hidden="true"><Escena /></div>
      <div className="bka-footer">
        <span className="bka-fase-label">{SUBTITULOS[id]}</span>
        {!reducir && (
          <button type="button" className="bka-pause" onClick={() => setPausado((p) => !p)}
            aria-label={pausado ? "Reanudar animación" : "Pausar animación"}>
            {pausado ? <Play size={14} /> : <Pause size={14} />}
          </button>
        )}
      </div>
    </div>
  );
}
