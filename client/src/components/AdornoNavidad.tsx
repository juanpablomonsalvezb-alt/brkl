import { useState } from "react";
import { X } from "lucide-react";

// Medianoche del 25 al 26 de diciembre de 2026, hora de Chile (UTC-3).
const FIN_NAVIDAD = Date.UTC(2026, 11, 26, 3);

const CSS = `
.bk-navidad {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 4px 48px;
  background: #5C0F1D;
  color: #FFFDF7;
  font: 600 14px/1.4 'Instrument Sans', system-ui, sans-serif;
  text-align: center;
}
.bk-navidad strong {
  font: 600 17px/1.2 'Newsreader', Georgia, serif;
  color: #FDE68A;
}
.bk-navidad button {
  position: absolute;
  right: 8px;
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
`;

/** Franja navideña sobria: se puede cerrar y desaparece sola después del 25. */
export function AdornoNavidad() {
  const [oculto, setOculto] = useState(() => Date.now() >= FIN_NAVIDAD);
  if (oculto) return null;

  return (
    <div className="bk-navidad" role="region" aria-label="Saludo de Navidad">
      <style>{CSS}</style>
      <span><strong>Feliz Navidad</strong> a toda nuestra comunidad</span>
      <button type="button" onClick={() => setOculto(true)} aria-label="Ocultar saludo navideño">
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
