import { useState } from "react";
import { X } from "lucide-react";

// Medianoche del 25 al 26 de diciembre de 2026, hora de Chile (UTC-3).
const FIN_NAVIDAD = Date.UTC(2026, 11, 26, 3);

const CSS = `
.bk-navidad {
  --adorno: 210px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 76px;
  padding: 6px calc(var(--adorno) + 44px);
  background: radial-gradient(ellipse at center, #6E0A20 0%, #3D0311 85%);
  box-shadow: inset 0 -1px 0 rgba(253, 230, 138, 0.45);
  color: #FFFDF7;
  font: 600 15px/1.35 'Instrument Sans', system-ui, sans-serif;
  text-align: center;
}
/* Ramas de la foto en cada extremo; el centro queda libre para el saludo. */
.bk-navidad::before,
.bk-navidad::after {
  content: "";
  position: absolute;
  inset: 0 auto 1px 0;
  width: var(--adorno);
  background: url("/images/navidad-franja.webp") 0 62% / auto 136px no-repeat;
  -webkit-mask-image: linear-gradient(to right, #000 72%, transparent);
  mask-image: linear-gradient(to right, #000 72%, transparent);
  pointer-events: none;
}
.bk-navidad::after {
  inset: 0 0 1px auto;
  background-position: 100% 62%;
  -webkit-mask-image: linear-gradient(to left, #000 72%, transparent);
  mask-image: linear-gradient(to left, #000 72%, transparent);
}
.bk-navidad strong {
  display: block;
  font: 600 25px/1.15 'Newsreader', Georgia, serif;
  color: #FDE68A;
}
.bk-navidad button {
  position: absolute;
  z-index: 1;
  right: var(--adorno);
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.bk-navidad button:hover { background: rgba(255, 255, 255, 0.16); }
@media (max-width: 640px) {
  .bk-navidad { --adorno: 76px; min-height: 60px; padding-inline: calc(var(--adorno) + 4px); font-size: 13px; }
  .bk-navidad::before, .bk-navidad::after { background-size: auto 92px; }
  .bk-navidad strong { font-size: 20px; }
  .bk-navidad button { right: 46px; background: rgba(46, 2, 12, 0.82); }
}
`;

/** Franja navideña con ramas fotográficas en los extremos: se puede cerrar y desaparece sola después del 25. */
export function AdornoNavidad() {
  const [oculto, setOculto] = useState(() => Date.now() >= FIN_NAVIDAD);
  if (oculto) return null;

  return (
    <div className="bk-navidad" role="region" aria-label="Saludo de Navidad">
      <style>{CSS}</style>
      <span><strong>Feliz Navidad</strong> A toda nuestra comunidad</span>
      <button type="button" onClick={() => setOculto(true)} aria-label="Ocultar saludo navideño">
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
