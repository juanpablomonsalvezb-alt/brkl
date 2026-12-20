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
  padding: 10px 44px 11px 16px;
  background-color: #6B1422;
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='44' viewBox='0 0 120 44'%3E%3Cg fill='none' stroke='%23FDE68A' stroke-opacity='0.18' stroke-width='1'%3E%3Cpath d='M18 10v10M13 15h10M14.5 11.5l7 7M21.5 11.5l-7 7'/%3E%3Cpath d='M84 22v8M80 26h8M81.2 23.2l5.6 5.6M86.8 23.2l-5.6 5.6'/%3E%3C/g%3E%3Cg fill='%23FDE68A' fill-opacity='0.28'%3E%3Ccircle cx='52' cy='11' r='1.3'/%3E%3Ccircle cx='106' cy='14' r='1.1'/%3E%3Ccircle cx='36' cy='33' r='1.2'/%3E%3Ccircle cx='68' cy='34' r='1'/%3E%3C/g%3E%3C/svg%3E"),
    linear-gradient(90deg, #2D0910 0%, #6E1423 24%, #8B1C2D 50%, #6E1423 76%, #2D0910 100%);
  color: #FFF9EC;
  font-family: 'Instrument Sans', system-ui, sans-serif;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-align: center;
  border-top: 2px solid rgba(246, 201, 86, 0.55);
  box-shadow: inset 0 -10px 18px rgba(20, 4, 8, 0.25);
}
.bk-navidad-saludo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.bk-navidad-cinta strong {
  font-family: 'Newsreader', Georgia, serif;
  font-size: 16.5px;
  font-weight: 600;
  color: #FDE68A;
  letter-spacing: 0.01em;
}
.bk-navidad-pino {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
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
  top: 50%;
  transform: translateY(-50%);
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
  top: 100%;
  height: 76px;
  background: transparent;
  pointer-events: none;
  overflow: visible;
  z-index: 66;
}
.bk-navidad-svg {
  width: 100%;
  height: 76px;
  display: block;
  background: transparent;
  overflow: visible;
}
.bk-luz-grupo {
  transform-box: fill-box;
  transform-origin: 50% 0%;
  animation: bk-nav-sway var(--sway-dur, 4.2s) ease-in-out var(--sway-del, 0s) infinite alternate;
}
.bk-luz-foco {
  animation: bk-nav-twinkle 2.5s ease-in-out var(--tw-del, 0s) infinite;
}
.bk-luz-halo {
  animation: bk-nav-halo 2.5s ease-in-out var(--tw-del, 0s) infinite;
}
.bk-navidad-wrap[data-noche="true"] .bk-luz-foco {
  filter: brightness(1.35) saturate(1.2);
}
.bk-navidad-wrap[data-noche="true"] .bk-luz-halo {
  animation-name: bk-nav-halo-noche;
}
@keyframes bk-nav-sway {
  0% { transform: rotate(calc(var(--rot, 5deg) * -1)); }
  100% { transform: rotate(var(--rot, 5deg)); }
}
@keyframes bk-nav-twinkle {
  0%, 100% { opacity: 1; filter: brightness(1.2); }
  45%, 60% { opacity: 0.32; filter: brightness(0.7); }
}
@keyframes bk-nav-halo {
  0%, 100% { opacity: 0.8; transform: scale(1.1); }
  45%, 60% { opacity: 0.04; transform: scale(0.7); }
}
@keyframes bk-nav-halo-noche {
  0%, 100% { opacity: 1; transform: scale(1.65); }
  45%, 60% { opacity: 0.08; transform: scale(0.75); }
}
@media (max-width: 640px) {
  .bk-navidad-cinta {
    font-size: 12px;
    padding: 7px 36px 8px 12px;
    gap: 6px 8px;
  }
  .bk-navidad-btn-luz {
    font-size: 11.5px;
    padding: 3px 9px;
  }
  .bk-navidad-guirnalda,
  .bk-navidad-svg {
    height: 62px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .bk-luz-grupo, .bk-luz-foco, .bk-luz-halo { animation: none; }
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
            <span className="bk-navidad-pino" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L14 7H10L12 2Z" fill="#F6C956" />
                <path d="M12 5L17 12H7L12 5Z" fill="#2E7D52" />
                <path d="M12 10L18.5 18H5.5L12 10Z" fill="#226341" />
                <rect x="10.5" y="18" width="3" height="3.5" rx="0.8" fill="#92400E" />
                <circle cx="10.5" cy="13.5" r="1.1" fill="#FDE68A" />
                <circle cx="14" cy="15.5" r="1.1" fill="#EF4444" />
              </svg>
            </span>
            <span>
              <strong>Feliz Navidad</strong> a toda nuestra comunidad
            </span>
            <Sparkles size={14} color="#FDE68A" aria-hidden="true" style={{ flexShrink: 0 }} />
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
                      r="16"
                      fill={luz.glow}
                      className="bk-luz-halo"
                      style={
                        {
                          "--tw-del": twDelay,
                          transformOrigin: "0px 17px",
                          filter: "blur(6px)",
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
