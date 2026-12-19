import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  Pause,
  Play,
  Sparkles,
  Unlock,
  Users,
  Video,
} from "lucide-react";

export type PilarMetodoId = "asincrono" | "brujula" | "together" | "vortice" | "umbral";

const FASES_ETIQUETAS: Record<PilarMetodoId, [string, string, string]> = {
  asincrono: ["Mañana · Ciencias", "Mediodía · Pausa libre", "Tarde · Meta cumplida"],
  brujula: ["Plan inicial", "Martes con torneo", "Semana reordenada"],
  together: ["Inicio de bloque", "Foco compartido", "Sesión completada"],
  vortice: ["Libro y guía", "Video y podcast", "Dominio comprobado"],
  umbral: ["Intento 1 · 58 %", "Repaso guiado", "88 % · Desbloqueado"],
};

const SPRING = { type: "spring" as const, stiffness: 260, damping: 26 };

/* ─── 01 · APRENDIZAJE ASINCRÓNICO ─── */
function AnimAsincrono({ fase }: { fase: number }) {
  const bloques = [
    { hora: "09:00", titulo: "Ciencias · Célula", detalle: "25 min · Bloque 1", tipo: "estudio" },
    { hora: "11:30", titulo: "Entrenamiento / Pausa", detalle: "Sin inasistencias", tipo: "pausa" },
    { hora: "16:00", titulo: "Matemática · Fracciones", detalle: "30 min · Bloque 2", tipo: "estudio" },
  ];
  const progreso = fase === 0 ? 33 : fase === 1 ? 66 : 100;

  return (
    <div className="bka-stage">
      <div className="bka-top-bar">
        <span className="bka-pill-live">
          <Clock size={12} />
          {fase === 0 ? "09:12 · Ritmo propio" : fase === 1 ? "11:45 · Pausa activa" : "16:30 · Día completo"}
        </span>
        <span className="bka-pill-soft">Sin clases en vivo</span>
      </div>

      {/* Línea de tiempo viva */}
      <div className="bka-timeline-track" aria-hidden="true">
        <motion.div
          className="bka-timeline-fill"
          animate={{ width: `${progreso}%` }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="bka-timeline-head"
          animate={{ left: `${progreso}%` }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="bka-stack">
        {bloques.map((b, idx) => {
          const hecho = idx < fase || (fase === 2 && idx === 2);
          const actual = idx === fase;
          return (
            <motion.div
              key={b.hora}
              className={`bka-row${actual ? " is-active" : ""}${hecho ? " is-done" : ""}`}
              animate={{
                scale: actual ? 1.02 : 0.985,
                opacity: actual || hecho ? 1 : 0.56,
                x: actual ? 4 : 0,
              }}
              transition={SPRING}
            >
              <span className="bka-time">{b.hora}</span>
              <div className="bka-row-body">
                <strong>{b.titulo}</strong>
                <small>{b.detalle}</small>
              </div>
              <motion.span
                className={`bka-status${hecho ? " done" : actual ? " now" : ""}`}
                animate={{ scale: actual ? [1, 1.12, 1] : 1 }}
                transition={{ duration: 1.4, repeat: actual ? Infinity : 0 }}
              >
                {hecho ? <Check size={13} /> : actual ? <Sparkles size={12} /> : <span className="bka-dot" />}
              </motion.span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── 02 · BRÚJULA™ ─── */
function AnimBrujula({ fase }: { fase: number }) {
  const dias = [
    { id: "L", label: "Lun", item: "Lenguaje" },
    { id: "M", label: "Mar", item: fase === 0 ? "Matemática" : fase === 1 ? "Torneo" : "Libre" },
    { id: "X", label: "Mié", item: "Ciencias" },
    { id: "J", label: "Jue", item: fase === 2 ? "Matemática" : "Historia" },
    { id: "V", label: "Vie", item: "Repaso" },
  ];

  return (
    <div className="bka-stage">
      <div className="bka-top-bar">
        <span className="bka-pill-live">
          <CalendarClock size={12} />
          {fase === 0 ? "Semana planificada" : fase === 1 ? "Cambio el martes" : "Reordenada en 1 clic"}
        </span>
        <motion.span
          key={fase}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="bka-pill-soft"
        >
          {fase === 2 ? "100 % al día ✓" : "5 bloques"}
        </motion.span>
      </div>

      <div className="bka-week-grid">
        {dias.map((d) => {
          const esAlerta = d.id === "M" && fase === 1;
          const tieneMat = (d.id === "M" && fase === 0) || (d.id === "J" && fase === 2);
          return (
            <div key={d.id} className={`bka-day${esAlerta ? " is-alert" : ""}${tieneMat ? " is-focus" : ""}`}>
              <span className="bka-day-label">{d.label}</span>
              <div className="bka-day-slot">
                {tieneMat ? (
                  <motion.div layoutId="brujula-mat-card" className="bka-mat-chip" transition={SPRING}>
                    <span>Mat</span>
                    <i />
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0.4, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`bka-day-chip${esAlerta ? " alert" : ""}`}
                  >
                    {d.item.slice(0, 4)}
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <motion.div
        className="bka-callout"
        animate={{ borderColor: fase === 2 ? "rgba(56,189,248,0.55)" : "rgba(186,230,253,0.18)" }}
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={fase}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            {fase === 0 && "Cada asignatura tiene su bloque sugerido para la semana."}
            {fase === 1 && "El martes hay torneo deportivo: Brújula libera ese día."}
            {fase === 2 && "Matemática se mueve al jueves sin acumular atraso."}
          </motion.p>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ─── 03 · TOGETHER™ ─── */
function AnimTogether({ fase }: { fase: number }) {
  const progreso = fase === 0 ? 0.22 : fase === 1 ? 0.68 : 1;
  const tiempo = fase === 0 ? "24:40" : fase === 1 ? "08:15" : "00:00";
  const estudiantes = [
    { nombre: "Sofía", ramo: "Lenguaje" },
    { nombre: "Tomás", ramo: "Matemática" },
    { nombre: "Valeria", ramo: "Ciencias" },
    { nombre: "Mateo", ramo: "Historia" },
  ];
  const r = 42;
  const c = 2 * Math.PI * r;

  return (
    <div className="bka-stage bka-together">
      <div className="bka-top-bar">
        <span className="bka-pill-live">
          <Users size={12} />
          Sala silenciosa · 18 en foco
        </span>
        <span className="bka-pill-soft">Sin cámara · Sin chat</span>
      </div>

      <div className="bka-ring-wrap">
        <motion.div
          className="bka-ring-halo"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <svg className="bka-ring-svg" viewBox="0 0 108 108" aria-hidden="true">
          <circle cx="54" cy="54" r={r} fill="none" stroke="rgba(186,230,253,0.16)" strokeWidth="5" />
          <motion.circle
            cx="54"
            cy="54"
            r={r}
            fill="none"
            stroke="url(#bkaCyanGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={c}
            animate={{ strokeDashoffset: c * (1 - progreso) }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            transform="rotate(-90 54 54)"
          />
          <defs>
            <linearGradient id="bkaCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
        </svg>
        <div className="bka-ring-center">
          <strong>{tiempo}</strong>
          <span>{fase === 2 ? "Bloque listo ✓" : "En silencio"}</span>
        </div>
      </div>

      <div className="bka-peers">
        {estudiantes.map((e, i) => (
          <motion.div
            key={e.nombre}
            className="bka-peer"
            animate={{ y: [0, i % 2 === 0 ? -3 : 3, 0] }}
            transition={{ duration: 3.2 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <i className="bka-peer-dot" />
            <span><strong>{e.nombre}</strong> · {e.ramo}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── 04 · VÓRTICE™ ─── */
function AnimVortice({ fase }: { fase: number }) {
  const tabs = [
    { id: 0, label: "Libro MINEDUC", Icono: BookOpen },
    { id: 1, label: "Video y Podcast", Icono: fase === 1 ? Headphones : Video },
    { id: 2, label: "Práctica", Icono: CheckCircle2 },
  ];

  return (
    <div className="bka-stage">
      <div className="bka-vortice-tabs">
        {tabs.map(({ id, label, Icono }) => (
          <div key={id} className={`bka-vtab${fase === id ? " active" : ""}`}>
            {fase === id && <motion.span layoutId="vortice-active-pill" className="bka-vtab-bg" transition={SPRING} />}
            <span className="bka-vtab-inner">
              <Icono size={12} />
              {label}
            </span>
          </div>
        ))}
      </div>

      <div className="bka-vortice-window">
        <AnimatePresence mode="wait">
          {fase === 0 && (
            <motion.div
              key="v0"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="bka-vpanel"
            >
              <span className="bka-vkicker">Ciencias 8.º · Texto oficial pp. 52–58</span>
              <div className="bka-lines">
                <div className="bka-line w85" />
                <motion.div
                  className="bka-line highlight"
                  initial={{ scaleX: 0.15 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="bka-line w70" />
              </div>
              <small>Guía editorial + visor de página única sin salir del aula.</small>
            </motion.div>
          )}

          {fase === 1 && (
            <motion.div
              key="v1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="bka-vpanel"
            >
              <span className="bka-vkicker">Cápsula 1 + Podcast de repaso</span>
              <div className="bka-eq" aria-hidden="true">
                {[0.4, 0.9, 0.65, 1, 0.55, 0.85, 0.5, 0.95, 0.6, 0.8].map((h, idx) => (
                  <motion.i
                    key={idx}
                    animate={{ scaleY: [0.3, h, 0.35] }}
                    transition={{ duration: 0.9 + (idx % 3) * 0.2, repeat: Infinity, ease: "easeInOut", delay: idx * 0.07 }}
                  />
                ))}
              </div>
              <small>Aprende mirando o escuchando, a tu velocidad.</small>
            </motion.div>
          )}

          {fase === 2 && (
            <motion.div
              key="v2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="bka-vpanel"
            >
              <span className="bka-vkicker">Comprobación del contenido</span>
              <motion.div
                className="bka-check-card"
                initial={{ scale: 0.94 }}
                animate={{ scale: 1 }}
                transition={SPRING}
              >
                <CheckCircle2 size={18} color="#38BDF8" />
                <div>
                  <strong>Respuesta correcta · 92 %</strong>
                  <small>Contenido listo para pasar a práctica final</small>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── 05 · UMBRAL™ ─── */
function AnimUmbral({ fase }: { fase: number }) {
  const pct = fase === 0 ? 58 : fase === 1 ? 70 : 88;
  const abierto = fase === 2;

  return (
    <div className="bka-stage">
      <div className="bka-top-bar">
        <span className="bka-pill-live">
          {abierto ? <Unlock size={12} /> : <Lock size={12} />}
          {abierto ? "Umbral superado" : "Umbral mínimo: 70 %"}
        </span>
        <span className="bka-pill-soft">{pct} %</span>
      </div>

      <div className="bka-gate-box">
        <div className="bka-gate-header">
          <span>Dominio del Módulo 1</span>
          <motion.strong key={pct} initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            {pct} %
          </motion.strong>
        </div>

        <div className="bka-gate-track">
          <div className="bka-gate-marker" aria-hidden="true">
            <span>70 %</span>
          </div>
          <motion.div
            className={`bka-gate-fill${abierto ? " unlocked" : ""}`}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <motion.div
          className={`bka-gate-card${abierto ? " unlocked" : ""}`}
          animate={{
            borderColor: abierto ? "rgba(56,189,248,0.65)" : "rgba(186,230,253,0.18)",
            scale: abierto ? 1.02 : 1,
          }}
          transition={SPRING}
        >
          <span className="bka-gate-icon">
            {abierto ? <Unlock size={16} color="#38BDF8" /> : <Lock size={16} color="#94A3B8" />}
          </span>
          <div>
            <strong>
              {fase === 0 && "Falta reforzar un concepto (58 %)"}
              {fase === 1 && "Repasando ejemplo guiado…"}
              {fase === 2 && "Módulo 2 · Desbloqueado"}
            </strong>
            <small>
              {fase === 0 && "No avanza con vacíos: vuelve al punto exacto."}
              {fase === 1 && "Nuevo intento habilitado sin presión."}
              {fase === 2 && "88 % de dominio comprobado. Siguiente bloque abierto."}
            </small>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function EscenaAnimadaMetodo({ id, activo }: { id: PilarMetodoId; activo: boolean }) {
  const reducir = !!useReducedMotion();
  const [pausado, setPausado] = useState(false);
  const [fase, setFase] = useState(0);

  useEffect(() => {
    if (reducir || pausado) return;
    const t = window.setInterval(() => {
      setFase((f) => (f + 1) % 3);
    }, 2600);
    return () => window.clearInterval(t);
  }, [reducir, pausado]);

  const etiquetas = FASES_ETIQUETAS[id];

  return (
    <div className="bka-canvas" data-activo={activo ? "true" : undefined}>
      <div className="bka-grid-bg" aria-hidden="true" />
      <div className="bka-aurora-1" aria-hidden="true" />
      <div className="bka-aurora-2" aria-hidden="true" />

      <div className="bka-body">
        {id === "asincrono" && <AnimAsincrono fase={fase} />}
        {id === "brujula" && <AnimBrujula fase={fase} />}
        {id === "together" && <AnimTogether fase={fase} />}
        {id === "vortice" && <AnimVortice fase={fase} />}
        {id === "umbral" && <AnimUmbral fase={fase} />}
      </div>

      <div className="bka-footer">
        <span className="bka-fase-label">{etiquetas[fase]}</span>
        <div className="bka-controls">
          <div className="bka-dots" role="tablist" aria-label="Fases de la animación">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={fase === i}
                aria-label={etiquetas[i]}
                onClick={() => setFase(i)}
                className={fase === i ? "active" : undefined}
              />
            ))}
          </div>
          {!reducir && (
            <button
              type="button"
              className="bka-pause"
              onClick={() => setPausado((p) => !p)}
              aria-label={pausado ? "Reanudar animación" : "Pausar animación"}
            >
              {pausado ? <Play size={12} /> : <Pause size={12} />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
