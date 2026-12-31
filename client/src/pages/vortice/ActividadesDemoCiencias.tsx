import { useState } from "react";
import type { recorridoCiencias } from "@/data/recorridoCiencias";

type Actividad = (typeof recorridoCiencias)[keyof typeof recorridoCiencias]["practicar"];

export function ActividadDemo({ actividad, comprobacion, lograr, seguir, revisar }: {
  actividad: Actividad; comprobacion: boolean; lograr: () => void; seguir: () => void; revisar: () => void;
}) {
  const [respuesta, elegir] = useState<number | null>(null);
  const [resultado, corregir] = useState<boolean | null>(null);
  return (
    <form className="vx-aula-card space-y-4" onSubmit={e => {
      e.preventDefault();
      if (respuesta === null) return;
      corregir(respuesta === actividad.correcta);
      if (respuesta === actividad.correcta) lograr();
    }}>
      <fieldset className="space-y-2">
        <legend className="mb-3 text-lg font-semibold">{actividad.pregunta}</legend>
        {actividad.opciones.map((opcion, i) => (
          <label key={opcion} className="vx-aula-opcion flex cursor-pointer gap-3">
            <input type="radio" name="respuesta" checked={respuesta === i} onChange={() => { elegir(i); corregir(null); }} />
            {opcion}
          </label>
        ))}
      </fieldset>
      {resultado !== null && <p role="status">
        <strong>{resultado ? (comprobacion ? "Contenido logrado. " : "Bien resuelto. ") : "Inténtalo otra vez. "}</strong>
        {resultado ? actividad.explicacion : "Revisa la guía y vuelve a la pregunta cuando estés listo."}
      </p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={respuesta === null} className="vx-aula-btn-primario">Revisar mi respuesta</button>
        {resultado === false && <button type="button" className="vx-aula-btn-suave" onClick={revisar}>Repasar en la guía</button>}
        {resultado && !comprobacion && <button type="button" className="vx-aula-btn-suave" onClick={seguir}>Ir a Compruebo</button>}
      </div>
    </form>
  );
}
