import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

export type PilarMetodoId = "asincrono" | "brujula" | "together" | "vortice" | "umbral";

const SUBTITULOS: Record<PilarMetodoId, string> = {
  asincrono: "Estudia a tu hora · Mañana, tarde o noche",
  brujula: "Dirección clara cada semana",
  together: "Acompañado · En silencio y foco",
  vortice: "Todos los recursos en un solo centro",
  umbral: "70 % de dominio abre el siguiente paso",
};

/* ─── 01 · ASINCRÓNICO: Arco del día (mañana → tarde → noche) ─── */
function IconoAsincrono({ animar }: { animar: boolean }) {
  return (
    <svg className="bka-svg" viewBox="0 0 320 210" aria-hidden="true">
      <defs>
        <linearGradient id="g-arco" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="1" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id="g-sol" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Horizonte */}
      <line x1="28" y1="162" x2="292" y2="162" stroke="rgba(186,230,253,0.22)" strokeWidth="1.5" />

      {/* Arco guía */}
      <path
        d="M 46 162 A 114 114 0 0 1 274 162"
        fill="none"
        stroke="rgba(186,230,253,0.14)"
        strokeWidth="2.5"
        strokeDasharray="4 6"
      />

      {/* Arco luminoso que se traza */}
      <motion.path
        d="M 46 162 A 114 114 0 0 1 274 162"
        fill="none"
        stroke="url(#g-arco)"
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ pathLength: 0.15 }}
        animate={animar ? { pathLength: [0.15, 0.52, 0.96, 0.15] } : { pathLength: 0.72 }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 3 momentos elegibles del día */}
      {[
        { cx: 74, cy: 96, t: "AM" },
        { cx: 160, cy: 48, t: "PM" },
        { cx: 246, cy: 96, t: "TARDE" },
      ].map((p, i) => (
        <g key={p.t}>
          <motion.circle
            cx={p.cx}
            cy={p.cy}
            r="16"
            fill="rgba(56,189,248,0.14)"
            animate={animar ? { scale: [0.85, 1.25, 0.85], opacity: [0.25, 0.75, 0.25] } : undefined}
            transition={{ duration: 3.5, delay: i * 1.1, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${p.cx}px ${p.cy}px` }}
          />
          <circle cx={p.cx} cy={p.cy} r="5.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
        </g>
      ))}

      {/* Orbe de luz que recorre el día */}
      <motion.g
        animate={animar ? { rotate: [-62, 0, 62, -62] } : { rotate: 0 }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "160px 162px" }}
      >
        <circle cx="160" cy="48" r="22" fill="url(#g-sol)" opacity="0.7" />
        <circle cx="160" cy="48" r="6.5" fill="#FFFFFF" />
      </motion.g>
    </svg>
  );
}

/* ─── 02 · BRÚJULA™: Aguja magnética encontrando el norte ─── */
function IconoBrujula({ animar }: { animar: boolean }) {
  return (
    <svg className="bka-svg" viewBox="0 0 260 220" aria-hidden="true">
      <defs>
        <linearGradient id="g-aguja" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      {/* Halo exterior respirando */}
      <motion.circle
        cx="130"
        cy="110"
        r="86"
        fill="none"
        stroke="rgba(56,189,248,0.22)"
        strokeWidth="1.5"
        animate={animar ? { scale: [0.96, 1.04, 0.96], opacity: [0.25, 0.65, 0.25] } : undefined}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "130px 110px" }}
      />

      {/* Dial de precisión */}
      <circle cx="130" cy="110" r="72" fill="rgba(15,35,66,0.72)" stroke="rgba(186,230,253,0.3)" strokeWidth="1.8" />
      <circle cx="130" cy="110" r="56" fill="none" stroke="rgba(186,230,253,0.14)" strokeWidth="1" strokeDasharray="3 5" />

      {/* Puntos cardinales limpios */}
      <circle cx="130" cy="46" r="3.5" fill="#38BDF8" />
      <circle cx="130" cy="174" r="2" fill="rgba(186,230,253,0.4)" />
      <circle cx="66" cy="110" r="2" fill="rgba(186,230,253,0.4)" />
      <circle cx="194" cy="110" r="2" fill="rgba(186,230,253,0.4)" />

      {/* Aguja magnética: oscila suavemente y fija el rumbo al Norte */}
      <motion.g
        animate={animar ? { rotate: [-42, 16, -6, 0, 0, 28, -42] } : { rotate: 0 }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "130px 110px" }}
      >
        <polygon points="130,54 139,110 130,104 121,110" fill="url(#g-aguja)" />
        <polygon points="130,166 138,110 130,116 122,110" fill="rgba(203,213,225,0.35)" />
        <circle cx="130" cy="110" r="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
      </motion.g>
    </svg>
  );
}

/* ─── 03 · TOGETHER™: Presencias serenas en armonía ─── */
function IconoTogether({ animar }: { animar: boolean }) {
  const nodos = [
    { x: 130, y: 42 },
    { x: 196, y: 84 },
    { x: 172, y: 160 },
    { x: 88, y: 160 },
    { x: 64, y: 84 },
  ];

  return (
    <svg className="bka-svg" viewBox="0 0 260 210" aria-hidden="true">
      {/* Anillo de conexión serena */}
      <circle cx="130" cy="108" r="66" fill="none" stroke="rgba(186,230,253,0.16)" strokeWidth="1.5" />

      {/* Ondas de foco desde el centro */}
      {[0, 1].map((i) => (
        <motion.circle
          key={i}
          cx="130"
          cy="108"
          r="24"
          fill="none"
          stroke="rgba(56,189,248,0.42)"
          strokeWidth="1.5"
          animate={animar ? { scale: [0.8, 2.7], opacity: [0.65, 0] } : undefined}
          transition={{ duration: 4.2, delay: i * 2.1, repeat: Infinity, ease: "easeOut" }}
          style={{ transformOrigin: "130px 108px" }}
        />
      ))}

      {/* Líneas sutiles hacia el centro */}
      {nodos.map((n, i) => (
        <line key={`l-${i}`} x1="130" y1="108" x2={n.x} y2={n.y} stroke="rgba(125,211,252,0.18)" strokeWidth="1.2" />
      ))}

      {/* Centro compartido */}
      <circle cx="130" cy="108" r="14" fill="rgba(2,132,199,0.32)" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="130" cy="108" r="5" fill="#FFFFFF" />

      {/* 5 estudiantes estudiando en calma y sincronía */}
      {nodos.map((n, i) => (
        <motion.g
          key={i}
          animate={animar ? { y: [0, i % 2 === 0 ? -5 : 5, 0] } : undefined}
          transition={{ duration: 3.4 + i * 0.25, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx={n.x} cy={n.y} r="13" fill="rgba(15,35,66,0.85)" stroke="rgba(56,189,248,0.65)" strokeWidth="1.8" />
          <circle cx={n.x} cy={n.y} r="4.5" fill="#BAE6FD" />
        </motion.g>
      ))}
    </svg>
  );
}

/* ─── 04 · VÓRTICE™: Órbitas luminosas convergiendo en un solo núcleo ─── */
function IconoVortice({ animar }: { animar: boolean }) {
  return (
    <svg className="bka-svg" viewBox="0 0 260 220" aria-hidden="true">
      <defs>
        <radialGradient id="g-nucleo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 3 anillos orbitales girando con fluidez */}
      <motion.g
        animate={animar ? { rotate: 360 } : undefined}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "130px 110px" }}
      >
        <ellipse cx="130" cy="110" rx="84" ry="38" fill="none" stroke="rgba(56,189,248,0.45)" strokeWidth="1.8" transform="rotate(-24 130 110)" />
        <circle cx="206" cy="76" r="4.5" fill="#BAE6FD" />
      </motion.g>

      <motion.g
        animate={animar ? { rotate: -360 } : undefined}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "130px 110px" }}
      >
        <ellipse cx="130" cy="110" rx="76" ry="32" fill="none" stroke="rgba(2,132,199,0.75)" strokeWidth="2" transform="rotate(32 130 110)" />
        <circle cx="64" cy="70" r="5" fill="#38BDF8" />
      </motion.g>

      <motion.g
        animate={animar ? { rotate: 360 } : undefined}
        transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "130px 110px" }}
      >
        <ellipse cx="130" cy="110" rx="58" ry="58" fill="none" stroke="rgba(186,230,253,0.22)" strokeWidth="1.4" strokeDasharray="6 8" />
        <circle cx="130" cy="52" r="4" fill="#FFFFFF" />
      </motion.g>

      {/* Núcleo central radiante */}
      <motion.circle
        cx="130"
        cy="110"
        r="34"
        fill="url(#g-nucleo)"
        animate={animar ? { scale: [0.9, 1.15, 0.9], opacity: [0.7, 1, 0.7] } : undefined}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "130px 110px" }}
      />
      <circle cx="130" cy="110" r="10" fill="#FFFFFF" />
    </svg>
  );
}

/* ─── 05 · UMBRAL™: Compuerta de luz que se abre al alcanzar el 70 % ─── */
function IconoUmbral({ animar }: { animar: boolean }) {
  return (
    <svg className="bka-svg" viewBox="0 0 280 210" aria-hidden="true">
      <defs>
        <linearGradient id="g-luz" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Haz de luz interior que se ilumina cuando el portal se abre */}
      <motion.polygon
        points="112,38 168,38 206,184 74,184"
        fill="url(#g-luz)"
        animate={animar ? { opacity: [0.12, 0.12, 0.85, 0.85, 0.12] } : { opacity: 0.75 }}
        transition={{ duration: 5.5, times: [0, 0.35, 0.55, 0.85, 1], repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Marco arquitectónico del umbral */}
      <path d="M 96 184 L 96 38 L 184 38 L 184 184" fill="none" stroke="rgba(186,230,253,0.45)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Hoja izquierda y derecha que se deslizan al superar el 70 % */}
      <motion.rect
        x="98"
        y="40"
        width="41"
        height="142"
        rx="2"
        fill="rgba(15,35,66,0.92)"
        stroke="rgba(56,189,248,0.35)"
        strokeWidth="1.2"
        animate={animar ? { x: [0, 0, -34, -34, 0] } : { x: -30 }}
        transition={{ duration: 5.5, times: [0, 0.35, 0.58, 0.85, 1], repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        x="141"
        y="40"
        width="41"
        height="142"
        rx="2"
        fill="rgba(15,35,66,0.92)"
        stroke="rgba(56,189,248,0.35)"
        strokeWidth="1.2"
        animate={animar ? { x: [0, 0, 34, 34, 0] } : { x: 30 }}
        transition={{ duration: 5.5, times: [0, 0.35, 0.58, 0.85, 1], repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Barra inferior de dominio que sube hasta abrir el umbral */}
      <rect x="64" y="194" width="152" height="5" rx="99" fill="rgba(255,255,255,0.14)" />
      <motion.rect
        x="64"
        y="194"
        height="5"
        rx="99"
        fill="#38BDF8"
        animate={animar ? { width: [26, 112, 140, 140, 26] } : { width: 134 }}
        transition={{ duration: 5.5, times: [0, 0.35, 0.58, 0.85, 1], repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Marca del 70 % */}
      <line x1="170" y1="190" x2="170" y2="203" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function EscenaAnimadaMetodo({ id, activo }: { id: PilarMetodoId; activo: boolean }) {
  const reducir = !!useReducedMotion();
  const [pausado, setPausado] = useState(false);
  const animar = !reducir && !pausado;

  return (
    <div className="bka-canvas" data-activo={activo ? "true" : undefined}>
      <div className="bka-aurora-1" aria-hidden="true" />
      <div className="bka-aurora-2" aria-hidden="true" />

      <div className="bka-body">
        {id === "asincrono" && <IconoAsincrono animar={animar} />}
        {id === "brujula" && <IconoBrujula animar={animar} />}
        {id === "together" && <IconoTogether animar={animar} />}
        {id === "vortice" && <IconoVortice animar={animar} />}
        {id === "umbral" && <IconoUmbral animar={animar} />}
      </div>

      <div className="bka-footer">
        <span className="bka-fase-label">{SUBTITULOS[id]}</span>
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
  );
}
