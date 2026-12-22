import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { animarGuirnalda } from "./guirnaldaViva";

// Medianoche del 25 al 26 de diciembre de 2026, hora de Chile (UTC-3).
const FIN_NAVIDAD = Date.UTC(2026, 11, 26, 3);

const CSS = `
.bk-navidad {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 124px;
  padding-bottom: 9px;
  overflow: hidden;
  background: radial-gradient(ellipse 60% 120% at 50% 100%, #7A0D26 0%, #3D0311 100%);
  box-shadow: inset 0 -1px 0 rgba(253, 230, 138, 0.45);
  color: #FFFDF7;
  font: 600 15px/1.3 'Instrument Sans', system-ui, sans-serif;
  text-align: center;
}
.bk-navidad canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.bk-navidad > span, .bk-navidad button { z-index: 1; }
.bk-navidad > span { position: relative; text-shadow: 0 1px 6px rgba(40, 2, 10, 0.9); }
.bk-navidad strong {
  display: block;
  font: 600 27px/1.1 'Newsreader', Georgia, serif;
  color: #FDE68A;
}
.bk-navidad button {
  position: absolute;
  right: 10px;
  bottom: 8px;
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 999px;
  background: rgba(46, 2, 12, 0.82);
  color: inherit;
  cursor: pointer;
}
.bk-navidad button:hover { background: #2E020C; }
@media (max-width: 640px) {
  .bk-navidad { height: 98px; padding-bottom: 7px; font-size: 13px; }
  .bk-navidad strong { font-size: 22px; }
}
`;

/** Franja navideña con guirnalda animada: se puede cerrar y desaparece sola después del 25. */
export function AdornoNavidad() {
  const [oculto, setOculto] = useState(() => Date.now() >= FIN_NAVIDAD);
  const lienzo = useRef<HTMLCanvasElement>(null);
  useEffect(() => (lienzo.current ? animarGuirnalda(lienzo.current) : undefined), [oculto]);
  if (oculto) return null;

  return (
    <div className="bk-navidad" role="region" aria-label="Saludo de Navidad">
      <style>{CSS}</style>
      <canvas ref={lienzo} aria-hidden="true" />
      <span><strong>Feliz Navidad</strong> A toda nuestra comunidad</span>
      <button type="button" onClick={() => setOculto(true)} aria-label="Ocultar saludo navideño">
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
