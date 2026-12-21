import { useState } from "react";
import { Moon, Sparkles, Sun, X } from "lucide-react";

/**
 * Adorno navideño interactivo (CSS puro, cero dependencias):
 * - Letrero superior "Feliz Navidad a toda nuestra comunidad"
 * - Botón "Apagar luz / Encender luz" que oscurece la página con un velo nocturno
 *   suave (sin bloquear clics) y potencia el resplandor de las luces navideñas.
 * - Guirnalda física dividida en 4 tramos catenarios anclados en sus extremos:
 *   la brisa viaja de izquierda a derecha meciendo la panza del cable sin despegar
 *   los ganchos superiores, y cada ampolleta cuelga exactamente del cable con un
 *   oscilar amortiguado por gravedad (sin efecto metrónomo).
 */

type FocoBase = {
  xLocal: number;
  color: string;
  grupo: 1 | 2 | 3 | 4;
};

const TRAMO_ANCHO = 360;
const SAG_CONTROL = 34; // Punto de control Q(180, 34) => flecha máxima = 17px en t = 0.5

// 5 focos por cada tramo de 360px (20 focos en total a lo largo de 1440px)
const PATRON_TRAMO: FocoBase[] = [
  { xLocal: 44, color: "#8FD5A6", grupo: 1 },
  { xLocal: 112, color: "#6AA8F8", grupo: 2 },
  { xLocal: 180, color: "#EE3B3B", grupo: 3 },
  { xLocal: 248, color: "#F6C956", grupo: 4 },
  { xLocal: 316, color: "#8FD5A6", grupo: 1 },
];

const COLORES: { color: string; grupo: 1 | 2 | 3 | 4 }[] = [
  { color: "#8FD5A6", grupo: 1 },
  { color: "#6AA8F8", grupo: 2 },
  { color: "#EE3B3B", grupo: 3 },
  { color: "#F6C956", grupo: 4 },
];

// Posición exacta sobre la curva cuadrática M 0 0 Q 180 SAG_CONTROL 360 0:
// x(t) = 360*t  =>  t = x / 360,  y(t) = 2*(1-t)*t*SAG_CONTROL
function yEnCable(xLocal: number): number {
  const t = xLocal / TRAMO_ANCHO;
  return Number((2 * (1 - t) * t * SAG_CONTROL).toFixed(2));
}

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
}

/* Cada tramo catenario está clavado en y=0 (sus dos ganchos).
   Al aplicar skewX y scaleY con origen en (0, 0), cualquier punto con y=0
   permanece inmóvil al 100 %, mientras la panza del cable se mece con la brisa. */
.bk-tramo-onda {
  transform-box: view-box;
  transform-origin: 0px 0px;
  animation: bk-brisa-cable var(--cable-dur, 9.2s) ease-in-out var(--cable-del, 0s) infinite;
  will-change: transform;
}

/* Cada ampolleta pivota exactamente en (0, 0), su punto de unión al cable,
   con oscilación asimétrica amortiguada por gravedad (reposo vertical natural). */
.bk-luz-pendulo {
  transform-box: view-box;
  transform-origin: 0px 0px;
  animation: bk-brisa-foco var(--sway-dur, 8.4s) ease-in-out var(--sway-del, 0s) infinite;
  will-change: transform;
}

.bk-luz-foco {
  animation: bk-nav-twinkle 2.8s ease-in-out var(--tw-del, 0s) infinite;
}
.bk-luz-halo {
  animation: bk-nav-halo 2.8s ease-in-out var(--tw-del, 0s) infinite;
}
.bk-navidad-wrap[data-noche="true"] .bk-luz-halo {
  animation-name: bk-nav-halo-noche;
}

/* Brisa orgánica: calma -> ráfaga suave -> retorno amortiguado -> micro-soplo -> reposo */
@keyframes bk-brisa-cable {
  0%, 100% { transform: skewX(0deg) scaleY(1); }
  22%      { transform: skewX(9.2deg) scaleY(0.925); }
  45%      { transform: skewX(-3.8deg) scaleY(1.045); }
  66%      { transform: skewX(4.8deg) scaleY(0.96); }
  84%      { transform: skewX(-1.4deg) scaleY(1.015); }
}

@keyframes bk-brisa-foco {
  0%, 100% { transform: rotate(0.5deg); }
  24%      { transform: rotate(7.2deg); }
  47%      { transform: rotate(-4.1deg); }
  68%      { transform: rotate(3.4deg); }
  85%      { transform: rotate(-1.2deg); }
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
  .bk-tramo-onda, .bk-luz-pendulo, .bk-luz-foco, .bk-luz-halo { animation: none; }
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

        {/* Guirnalda física en 4 catenarias ancladas */}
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

            {[0, 1, 2, 3].map((tramo) => {
              const cableDur = `${(9.0 + (tramo % 2) * 0.7).toFixed(2)}s`;
              const cableDel = `${(-tramo * 1.45).toFixed(2)}s`;
              return (
                <g key={tramo} transform={`translate(${tramo * TRAMO_ANCHO}, 7)`}>
                  <g
                    className="bk-tramo-onda"
                    style={
                      {
                        "--cable-dur": cableDur,
                        "--cable-del": cableDel,
                      } as React.CSSProperties
                    }
                  >
                    {/* Cable catenario del tramo */}
                    <path
                      d={`M 0 0 Q ${TRAMO_ANCHO / 2} ${SAG_CONTROL} ${TRAMO_ANCHO} 0`}
                      fill="none"
                      stroke="#1E4D36"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />

                    {/* 5 ampolletas ancladas exactamente sobre la curva del cable */}
                    {PATRON_TRAMO.map((base, j) => {
                      const idxGlobal = tramo * 5 + j;
                      const { color, grupo } = COLORES[idxGlobal % 4];
                      const yLocal = yEnCable(base.xLocal);
                      const twDelay = `${((grupo - 1) * 0.68).toFixed(2)}s`;
                      const swayDur = `${(8.2 + (idxGlobal % 3) * 0.65).toFixed(2)}s`;
                      // Retardo progresivo de izquierda a derecha para simular el paso real del aire
                      const swayDel = `${(-tramo * 1.45 - j * 0.28).toFixed(2)}s`;

                      return (
                        <g key={base.xLocal} transform={`translate(${base.xLocal}, ${yLocal})`}>
                          <g
                            className="bk-luz-pendulo"
                            style={
                              {
                                "--sway-dur": swayDur,
                                "--sway-del": swayDel,
                              } as React.CSSProperties
                            }
                          >
                            <circle
                              cx="0"
                              cy="17"
                              r="24"
                              fill={`url(#nav-g-${grupo})`}
                              className="bk-luz-halo"
                              style={
                                {
                                  "--tw-del": twDelay,
                                  transformOrigin: "0px 17px",
                                } as React.CSSProperties
                              }
                            />
                            {/* Casquillo unido exactamente a (0, 0) sobre el cable */}
                            <rect x="-3.4" y="-1" width="6.8" height="6.2" rx="1.4" fill="#374151" />
                            <path
                              d="M -3.5 5.0 C -6.5 9.3, -7.8 16.3, -5.8 21.3 C -4.2 24.8, 4.2 24.8, 5.8 21.3 C 7.8 16.3, 6.5 9.3, 3.5 5.0 Z"
                              fill={color}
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
                  </g>
                </g>
              );
            })}

            {/* Broches/ganchos fijos de sujeción en cada unión de catenaria */}
            {[0, 360, 720, 1080, 1440].map((gx) => (
              <circle
                key={gx}
                cx={gx}
                cy="7"
                r="2.6"
                fill="#D4AF37"
                stroke="#163A28"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>
      </div>
    </>
  );
}
