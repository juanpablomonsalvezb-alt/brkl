// Si un contenido cuesta, busca qué base falta, aunque sea de un curso anterior, y la refuerza aquí mismo.
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import EjercicioInteractivo from "./EjercicioInteractivo";
import { respondida } from "./RepasoHoy";
import type { RespuestaInteractiva } from "@shared/ejerciciosInteractivos";
import type { PasoDiagnosticoBase, RespuestaBase } from "@shared/aprendizaje";

export default function DiagnosticoBase({ oaId, abrirLeccion }: { oaId: string; abrirLeccion: (oaId: string) => void }) {
  const [dadas, setDadas] = useState<RespuestaBase[]>([]);
  const [respuesta, setRespuesta] = useState<RespuestaInteractiva>();
  const buscar = useMutation({
    mutationFn: async (respuestas: RespuestaBase[]): Promise<PasoDiagnosticoBase> => {
      const res = await fetch("/api/vortice/aula/diagnostico-base", {
        method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ oaId, respuestas }),
      });
      if (!res.ok) throw new Error();
      return res.json();
    },
    onSuccess: (_paso, respuestas) => { setDadas(respuestas); setRespuesta(undefined); },
  });
  const paso = buscar.data;
  const ultima = buscar.variables ?? dadas;

  return (
    <section className="vx-aula-apoyo" aria-label="Buscar la base que falta">
      {buscar.isError && (
        <p role="alert">No pudimos seguir la búsqueda. <button type="button" className="vx-aula-btn-suave" onClick={() => buscar.mutate(ultima)}>Reintentar</button></p>
      )}
      {!paso && !buscar.isError && (
        <>
          <p><strong>¿Te está costando?</strong> A veces falta algo de antes. Con unas pocas preguntas buscamos qué reforzar. No lleva nota.</p>
          <button type="button" className="vx-aula-btn-suave" disabled={buscar.isPending} onClick={() => buscar.mutate([])}>
            {buscar.isPending ? "Buscando" : "Buscar qué me falta"}
          </button>
        </>
      )}
      <div aria-live="polite">
        {paso?.estado === "pregunta" && (
          <div className="space-y-3">
            <p>Pregunta {paso.numero}</p>
            <p><strong>{paso.pregunta.enunciado}</strong></p>
            <EjercicioInteractivo ejercicio={paso.pregunta} valor={respuesta} onChange={setRespuesta} disabled={buscar.isPending} />
            <button type="button" className="vx-aula-btn-primario" disabled={!respondida(respuesta) || buscar.isPending}
              onClick={() => buscar.mutate([...dadas, { preguntaId: paso.pregunta.id, respuesta: respuesta! }])}>Seguir</button>
          </div>
        )}
        {(paso?.estado === "bases_firmes" || paso?.estado === "sin_bases") && (
          <p><strong>Tus bases están firmes.</strong> Vuelve a Aprendo, mira el ejemplo resuelto y practica otra vez.</p>
        )}
        {paso?.estado === "base_debil" && (
          <div className="space-y-3">
            <p><strong>Parte por aquí: {paso.base.titulo}</strong></p>
            <p>{paso.base.asignatura}, {paso.base.curso}. {paso.base.motivo}</p>
            <p>{paso.base.objetivo}</p>
            {paso.base.ideas.length > 0 && (
              <dl>{paso.base.ideas.map((i) => <div key={i.termino}><dt>{i.termino}</dt><dd>{i.definicion}</dd></div>)}</dl>
            )}
            {paso.base.ejemplo && (
              <>
                <p><strong>{paso.base.ejemplo.titulo}</strong></p>
                <ol>{paso.base.ejemplo.pasos.map((p) => <li key={p}>{p}</li>)}</ol>
                {paso.base.ejemplo.errorFrecuente && <p><strong>Error frecuente:</strong> {paso.base.ejemplo.errorFrecuente}</p>}
              </>
            )}
            {paso.base.mismoCurso && <button type="button" className="vx-aula-btn-primario" onClick={() => abrirLeccion(paso.base.oaId)}>Abrir esa lección</button>}
          </div>
        )}
      </div>
    </section>
  );
}
