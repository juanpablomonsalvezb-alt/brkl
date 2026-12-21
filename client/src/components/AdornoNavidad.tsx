import { useState } from "react";
import { Moon, Sparkles, Sun, X } from "lucide-react";

/**
 * Adorno navideño interactivo (CSS puro, cero dependencias):
 * - Letrero superior "Feliz Navidad a toda nuestra comunidad"
 * - Botón "Apagar luz / Encender luz" que oscurece la página con un velo nocturno
 *   suave (sin bloquear clics) y potencia el resplandor de las luces navideñas.
 * - Guirnalda colgante justo debajo del letrero con cable verde oscuro y ampolletas
 *   con balanceo y encendido/apagado alternado.
 */

const LUCES = [
  { x: 45, y: 12, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.95)", grupo: 1, rot: 7 },
  { x: 115, y: 20, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -5 },
  { x: 185, y: 24, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.98)", grupo: 3, rot: 4 },
  { x: 255, y: 21, color: "#F6C956", glow: "rgba(246, 201, 86, 0.98)", grupo: 4, rot: -6 },
  { x: 325, y: 12, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.95)", grupo: 1, rot: 5 },
  { x: 395, y: 14, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -4 },
  { x: 465, y: 22, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.98)", grupo: 3, rot: 6 },
  { x: 535, y: 24, color: "#F6C956", glow: "rgba(246, 201, 86, 0.98)", grupo: 4, rot: -5 },
  { x: 605, y: 19, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.95)", grupo: 1, rot: 4 },
  { x: 675, y: 11, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -6 },
  { x: 745, y: 16, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.98)", grupo: 3, rot: 5 },
  { x: 815, y: 23, color: "#F6C956", glow: "rgba(246, 201, 86, 0.98)", grupo: 4, rot: -4 },
  { x: 885, y: 23, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.95)", grupo: 1, rot: 6 },
  { x: 955, y: 17, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -5 },
  { x: 1025, y: 10, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.98)", grupo: 3, rot: 4 },
  { x: 1095, y: 17, color: "#F6C956", glow: "rgba(246, 201, 86, 0.98)", grupo: 4, rot: -6 },
  { x: 1165, y: 23, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.95)", grupo: 1, rot: 5 },
  { x: 1235, y: 23, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -4 },
  { x: 1305, y: 17, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.98)", grupo: 3, rot: 6 },
  { x: 1375, y: 11, color: "#F6C956", glow: "rgba(246, 201, 86, 0.98)", grupo: 4, rot: -5 },
];

const CSS = `
.bk-navidad-velo {
  position: fixed;
  inset: 0;
  background: rgba(3, 9, 20, 0.76);
  pointer-events: none;
  z-index: 60;
  opacity: 0;
  transition: opacity 420ms ease;
}
.bk-navidad-velo[data-noche="true"] {
  opacity: 1;
}
.bk-navidad-wrap {
  position: relative;
  z-index: 66;
  width: 100%;
  background: transparent;
  overflow: visible;
}
.bk-navidad-cinta {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  min-height: 98px;
  padding: 14px 46px 58px 16px;
  background-color: #5C0F1D;
  background-image:
    linear-gradient(90deg, rgba(20, 4, 8, 0.22) 0%, rgba(45, 7, 15, 0.45) 30%, rgba(45, 7, 15, 0.45) 70%, rgba(20, 4, 8, 0.22) 100%),
    url("/images/navidad-franja.webp");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: #FFFDF7;
  font-family: 'Instrument Sans', system-ui, sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-align: center;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.55);
  border-top: 2px solid rgba(246, 201, 86, 0.6);
  box-shadow: inset 0 -10px 18px rgba(15, 3, 6, 0.3);
}
.bk-navidad-saludo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.bk-navidad-cinta strong {
  font-family: 'Newsreader', Georgia, serif;
  font-size: 18px;
  font-weight: 600;
  color: #FDE68A;
  letter-spacing: 0.01em;
}
.bk-navidad-btn-luz {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid rgba(246, 201, 86, 0.45);
  background: rgba(246, 201, 86, 0.14);
  color: #FDE68A;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: background 180ms ease, transform 150ms ease, border-color 180ms ease;
}
.bk-navidad-btn-luz:hover {
  background: rgba(246, 201, 86, 0.26);
  transform: translateY(-1px);
}
.bk-navidad-btn-luz[aria-pressed="true"] {
  background: #F6C956;
  border-color: #F6C956;
  color: #0A192F;
  box-shadow: 0 0 16px rgba(246, 201, 86, 0.48);
}
.bk-navidad-cerrar {
  position: absolute;
  right: 10px;
  top: 14px;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  border: 0;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.78);
  display: grid;
  place-items: center;
  cursor: pointer;
}
.bk-navidad-cerrar:hover {
  background: rgba(255, 255, 255, 0.18);
  color: #FFFFFF;
}
.bk-navidad-guirnalda {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -14px;
  height: 72px;
  background: transparent;
  pointer-events: none;
  overflow: visible;
  z-index: 66;
}
.bk-navidad-svg {
  width: 100%;
  height: 72px;
  display: block;
  background: transparent;
  overflow: visible;
  transform-origin: 50% 0%;
  animation: bk-nav-guirnalda 5.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate;
  will-change: transform;
}
.bk-luz-grupo {
  transform-box: fill-box;
  transform-origin: 50% 0%;
  animation: bk-nav-sway var(--sway-dur, 3.8s) cubic-bezier(0.45, 0.05, 0.55, 0.95) var(--sway-del, 0s) infinite alternate;
}
.bk-luz-foco {
  animation: bk-nav-twinkle 2.5s ease-in-out var(--tw-del, 0s) infinite;
}
.bk-luz-halo {
  animation: bk-nav-halo 2.5s ease-in-out var(--tw-del, 0s) infinite;
}
.bk-navidad-wrap[data-noche="true"] .bk-luz-halo {
  animation-name: bk-nav-halo-noche;
}
@keyframes bk-nav-guirnalda {
  0% { transform: translate3d(-4px, 0, 0) scaleY(0.96) rotate(-0.35deg); }
  50% { transform: translate3d(0px, 2px, 0) scaleY(1.04) rotate(0deg); }
  100% { transform: translate3d(4px, 0, 0) scaleY(0.97) rotate(0.35deg); }
}
@keyframes bk-nav-sway {
  0% { transform: rotate(calc(var(--rot, 8deg) * -1.45)); }
  100% { transform: rotate(calc(var(--rot, 8deg) * 1.45)); }
}
@keyframes bk-nav-twinkle {
  0%, 100% { opacity: 1; }
  45%, 60% { opacity: 0.36; }
}
@keyframes bk-nav-halo {
  0%, 100% { opacity: 0.78; transform: scale(1.06); }
  45%, 60% { opacity: 0.04; transform: scale(0.75); }
}
@keyframes bk-nav-halo-noche {
  0%, 100% { opacity: 1; transform: scale(1.45); }
  45%, 60% { opacity: 0.08; transform: scale(0.8); }
}
@media (max-width: 640px) {
  .bk-navidad-cinta {
    font-size: 12px;
    min-height: 88px;
    padding: 10px 36px 50px 12px;
    gap: 6px 8px;
  }
  .bk-navidad-cerrar {
    top: 10px;
  }
  .bk-navidad-btn-luz {
    font-size: 11.5px;
    padding: 3px 9px;
  }
  .bk-navidad-guirnalda {
    bottom: -12px;
    height: 58px;
  }
  .bk-navidad-svg {
    height: 58px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .bk-navidad-svg, .bk-luz-grupo, .bk-luz-foco, .bk-luz-halo { animation: none; }
}
`;

export function AdornoNavidad() {
  const [oculto, setOculto] = useState(false);
  const [luzApagada, setLuzApagada] = useState(false);

  if (oculto) return null;

  return (
    <>
      <style>{CSS}</style>
      <div className="bk-navidad-velo" data-noche={luzApagada ? "true" : undefined} aria-hidden="true" />
      <div className="bk-navidad-wrap" data-noche={luzApagada ? "true" : undefined} role="region" aria-label="Saludo de Navidad">
        <div className="bk-navidad-cinta">
          <span className="bk-navidad-saludo">
            <Sparkles size={15} color="#FDE68A" aria-hidden="true" style={{ flexShrink: 0 }} />
            <span>
              <strong>Feliz Navidad</strong> a toda nuestra comunidad
            </span>
            <Sparkles size={15} color="#FDE68A" aria-hidden="true" style={{ flexShrink: 0 }} />
          </span>

          <button
            type="button"
            className="bk-navidad-btn-luz"
            aria-pressed={luzApagada}
            onClick={() => setLuzApagada((v) => !v)}
          >
            {luzApagada ? <Sun size={13} aria-hidden="true" /> : <Moon size={13} aria-hidden="true" />}
            {luzApagada ? "Encender luz" : "Apagar luz"}
          </button>

          <button
            type="button"
            className="bk-navidad-cerrar"
            onClick={() => {
              setLuzApagada(false);
              setOculto(true);
            }}
            aria-label="Ocultar saludo navideño"
          >
            <X size={13} />
          </button>
        </div>

        {/* Guirnalda colgante justo debajo de "Feliz Navidad" */}
        <div className="bk-navidad-guirnalda" aria-hidden="true">
          <svg
            className="bk-navidad-svg"
            viewBox="0 0 1440 76"
            preserveAspectRatio="xMidYMin slice"
          >
            <defs>
              <radialGradient id="nav-g-1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8FD5A6" stopOpacity="0.92" />
                <stop offset="50%" stopColor="#8FD5A6" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#8FD5A6" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="nav-g-2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#6AA8F8" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#6AA8F8" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#6AA8F8" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="nav-g-3" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EE3B3B" stopOpacity="0.96" />
                <stop offset="50%" stopColor="#EE3B3B" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#EE3B3B" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="nav-g-4" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F6C956" stopOpacity="0.96" />
                <stop offset="50%" stopColor="#F6C956" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#F6C956" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M 0 6 Q 180 32 360 8 Q 540 32 720 8 Q 900 32 1080 8 Q 1260 32 1440 8"
              fill="none"
              stroke="#1E4D36"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {LUCES.map((luz, idx) => {
              const twDelay = `${((luz.grupo - 1) * 0.62).toFixed(2)}s`;
              const swayDur = `${(3.6 + (idx % 4) * 0.45).toFixed(2)}s`;
              const swayDel = `${((idx % 5) * -0.5).toFixed(2)}s`;
              return (
                <g key={luz.x} transform={`translate(${luz.x}, ${luz.y})`}>
                  <g
                    className="bk-luz-grupo"
                    style={
                      {
                        "--rot": `${luz.rot}deg`,
                        "--sway-dur": swayDur,
                        "--sway-del": swayDel,
                      } as React.CSSProperties
                    }
                  >
                    <circle
                      cx="0"
                      cy="17"
                      r="24"
                      fill={`url(#nav-g-${luz.grupo})`}
                      className="bk-luz-halo"
                      style={
                        {
                          "--tw-del": twDelay,
                          transformOrigin: "0px 17px",
                        } as React.CSSProperties
                      }
                    />
                    <rect x="-3.4" y="0" width="6.8" height="5.5" rx="1.4" fill="#374151" />
                    <path
                      d="M -3.5 5.2 C -6.5 9.5, -7.8 16.5, -5.8 21.5 C -4.2 25, 4.2 25, 5.8 21.5 C 7.8 16.5, 6.5 9.5, 3.5 5.2 Z"
                      fill={luz.color}
                      className="bk-luz-foco"
                      style={{ "--tw-del": twDelay } as React.CSSProperties}
                    />
                    <ellipse
                      cx="-2"
                      cy="13"
                      rx="1.4"
                      ry="3.4"
                      fill="rgba(255,255,255,0.65)"
                      transform="rotate(-10 -2 13)"
                    />
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </>
  );
}
