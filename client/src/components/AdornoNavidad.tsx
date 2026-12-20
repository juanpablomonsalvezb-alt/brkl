import { Sparkles, X } from "lucide-react";

/**
 * Adorno navideño ligero (CSS puro, sin dependencias ni impacto en Core Web Vitals):
 * - CintaNavidad: letrero elegante en el borde superior ("Feliz Navidad a toda nuestra comunidad").
 * - GuirnaldaNavidad: cable verde oscuro en ondas suaves con ampolletas (menta, azul, rojo, dorado)
 *   que se balancean suavemente y se encienden/apagan con resplandor alternado.
 */

const LUCES = [
  { x: 45, y: 12, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.9)", grupo: 1, rot: 7 },
  { x: 115, y: 20, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -5 },
  { x: 185, y: 24, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.95)", grupo: 3, rot: 4 },
  { x: 255, y: 21, color: "#F6C956", glow: "rgba(246, 201, 86, 0.95)", grupo: 4, rot: -6 },
  { x: 325, y: 12, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.9)", grupo: 1, rot: 5 },
  { x: 395, y: 14, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -4 },
  { x: 465, y: 22, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.95)", grupo: 3, rot: 6 },
  { x: 535, y: 24, color: "#F6C956", glow: "rgba(246, 201, 86, 0.95)", grupo: 4, rot: -5 },
  { x: 605, y: 19, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.9)", grupo: 1, rot: 4 },
  { x: 675, y: 11, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -6 },
  { x: 745, y: 16, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.95)", grupo: 3, rot: 5 },
  { x: 815, y: 23, color: "#F6C956", glow: "rgba(246, 201, 86, 0.95)", grupo: 4, rot: -4 },
  { x: 885, y: 23, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.9)", grupo: 1, rot: 6 },
  { x: 955, y: 17, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -5 },
  { x: 1025, y: 10, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.95)", grupo: 3, rot: 4 },
  { x: 1095, y: 17, color: "#F6C956", glow: "rgba(246, 201, 86, 0.95)", grupo: 4, rot: -6 },
  { x: 1165, y: 23, color: "#8FD5A6", glow: "rgba(143, 213, 166, 0.9)", grupo: 1, rot: 5 },
  { x: 1235, y: 23, color: "#6AA8F8", glow: "rgba(106, 168, 248, 0.95)", grupo: 2, rot: -4 },
  { x: 1305, y: 17, color: "#EE3B3B", glow: "rgba(238, 59, 59, 0.95)", grupo: 3, rot: 6 },
  { x: 1375, y: 11, color: "#F6C956", glow: "rgba(246, 201, 86, 0.95)", grupo: 4, rot: -5 },
];

const CSS = `
.bk-navidad-cinta {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 40px 9px;
  background: linear-gradient(90deg, #071326 0%, #102B50 50%, #071326 100%);
  color: #FFFFFF;
  font-family: 'Instrument Sans', system-ui, sans-serif;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-align: center;
  border-bottom: 1px solid rgba(246, 201, 86, 0.32);
}
.bk-navidad-cinta strong {
  color: #FDE68A;
  font-weight: 700;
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
  position: relative;
  width: 100%;
  height: 52px;
  margin-top: -2px;
  margin-bottom: -50px;
  pointer-events: none;
  overflow: hidden;
  z-index: 22;
}
.bk-navidad-svg {
  width: 100%;
  min-width: 720px;
  height: 52px;
  display: block;
}
.bk-luz-grupo {
  transform-box: fill-box;
  transform-origin: 50% 0%;
  animation: bk-nav-sway var(--sway-dur, 4.2s) ease-in-out var(--sway-del, 0s) infinite alternate;
}
.bk-luz-foco {
  animation: bk-nav-twinkle 2.6s ease-in-out var(--tw-del, 0s) infinite;
}
.bk-luz-halo {
  animation: bk-nav-halo 2.6s ease-in-out var(--tw-del, 0s) infinite;
}
@keyframes bk-nav-sway {
  0% { transform: rotate(calc(var(--rot, 5deg) * -1)); }
  100% { transform: rotate(var(--rot, 5deg)); }
}
@keyframes bk-nav-twinkle {
  0%, 100% { opacity: 1; filter: brightness(1.18); }
  45%, 60% { opacity: 0.34; filter: brightness(0.75); }
}
@keyframes bk-nav-halo {
  0%, 100% { opacity: 0.82; transform: scale(1.08); }
  45%, 60% { opacity: 0.05; transform: scale(0.72); }
}
@media (max-width: 640px) {
  .bk-navidad-cinta {
    font-size: 12px;
    padding: 7px 34px 8px 12px;
  }
  .bk-navidad-guirnalda {
    height: 44px;
    margin-bottom: -42px;
  }
  .bk-navidad-svg {
    height: 44px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .bk-luz-grupo, .bk-luz-foco, .bk-luz-halo { animation: none; }
}
`;

export function CintaNavidad({ onCerrar }: { onCerrar: () => void }) {
  return (
    <div className="bk-navidad-cinta" role="region" aria-label="Saludo de Navidad">
      <style>{CSS}</style>
      <Sparkles size={14} color="#F6C956" aria-hidden="true" style={{ flexShrink: 0 }} />
      <span>
        <strong>Feliz Navidad</strong> a toda nuestra comunidad
      </span>
      <Sparkles size={14} color="#F6C956" aria-hidden="true" style={{ flexShrink: 0 }} />
      <button
        type="button"
        className="bk-navidad-cerrar"
        onClick={onCerrar}
        aria-label="Ocultar saludo navideño"
      >
        <X size={13} />
      </button>
    </div>
  );
}

export function GuirnaldaNavidad() {
  return (
    <div className="bk-navidad-guirnalda" aria-hidden="true">
      <svg
        className="bk-navidad-svg"
        viewBox="0 0 1440 54"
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
          const twDelay = `${((luz.grupo - 1) * 0.65).toFixed(2)}s`;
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
                  r="15"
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
                  fill="rgba(255,255,255,0.55)"
                  transform="rotate(-10 -2 13)"
                />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
