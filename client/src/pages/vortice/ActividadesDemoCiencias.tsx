import { useState } from "react";

export const recorridoCiencias = {
  "cie-8b-oa5": {
    inicio: "¿Por qué respiras más rápido cuando corres?",
    objetivo: "Explica cómo colaboran el sistema respiratorio y el circulatorio para abastecer a los músculos.",
    practicar: {
      pregunta: "¿Qué recorrido sigue el oxígeno para llegar al músculo?",
      opciones: ["Pulmones → sangre → músculo", "Estómago → sangre → músculo", "Músculo → pulmones → sangre"],
      correcta: 0,
      explicacion: "El oxígeno pasa de los pulmones a la sangre, que lo transporta hasta el músculo.",
    },
    comprobar: {
      pregunta: "Si los pulmones reciben aire, ¿por qué el músculo también necesita que el corazón bombee sangre?",
      opciones: ["Porque el corazón fabrica oxígeno.", "Porque la sangre lleva al músculo el oxígeno que entra por los pulmones.", "Porque el músculo recibe aire directamente del corazón."],
      correcta: 1,
      explicacion: "Los pulmones incorporan el oxígeno a la sangre. El corazón impulsa esa sangre hasta los tejidos.",
    },
  },
  "cie-8b-oa2": {
    inicio: "¿Por qué una célula muscular y una célula de la piel tienen estructuras diferentes?",
    objetivo: "Relaciona los organelos y otras estructuras celulares con la función de una célula especializada.",
    practicar: {
      pregunta: "¿Qué estructura ayuda a controlar el intercambio de sustancias entre la célula y su entorno?",
      opciones: ["El núcleo", "La membrana plasmática", "La mitocondria"],
      correcta: 1,
      explicacion: "La membrana regula el paso de sustancias entre el interior de la célula y su entorno.",
    },
    comprobar: {
      pregunta: "Una célula muscular se contrae repetidamente. ¿Qué ventaja tiene contar con muchas mitocondrias?",
      opciones: ["Fabrican la membrana para que el músculo crezca.", "Controlan qué sustancias ingresan a la célula.", "Ayudan a producir ATP para sostener las contracciones."],
      correcta: 2,
      explicacion: "Las mitocondrias ayudan a producir ATP, que aporta energía para la contracción muscular.",
    },
  },
};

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
