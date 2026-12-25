// «Repaso de hoy»: hasta cinco preguntas de días anteriores al entrar. Sin puntos, rachas ni nota.
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import EjercicioInteractivo from "./EjercicioInteractivo";
import type { RespuestaInteractiva } from "@shared/ejerciciosInteractivos";
import type { PreguntaRepaso, RepasoHoy as Datos } from "@shared/aprendizaje";

const RUTA = "/api/vortice/repaso-hoy";
const MOTIVO: Record<PreguntaRepaso["motivo"], string> = {
  error: "Esto te costó", retencion: "Para no olvidarlo", anterior: "De un tema anterior",
};
interface Correccion { correcta: boolean; explicacion: string | null; nota: string | null }

export const respondida = (r: RespuestaInteractiva | undefined) => (Array.isArray(r) ? r.length >= 2 : !!r?.trim());

export default function RepasoHoy() {
  const cache = useQueryClient();
  const [abierto, setAbierto] = useState(false);
  const [indice, setIndice] = useState(0);
  const [respuesta, setRespuesta] = useState<RespuestaInteractiva>();
  // Sin caché: al volver al inicio no deben aparecer preguntas ya respondidas.
  const repaso = useQuery<Datos>({
    queryKey: [RUTA], retry: false, gcTime: 0, staleTime: Infinity, refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await fetch(RUTA, { credentials: "include" });
      if (!res.ok) throw new Error();
      return res.json();
    },
  });
  const corregir = useMutation({
    mutationFn: async (v: { preguntaId: string; respuesta: RespuestaInteractiva }): Promise<Correccion> => {
      const res = await fetch(`${RUTA}/responder`, {
        method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v),
      });
      if (!res.ok) throw new Error();
      return res.json();
    },
    onSuccess: () => cache.invalidateQueries({ queryKey: ["/api/vortice/conocimiento/mapa"] }),
  });

  const datos = repaso.data;
  if (!datos) return null; // el inicio funciona igual si el repaso no carga
  const actual = datos.preguntas[indice];
  const siguiente = async () => {
    const quedan = indice + 1 < datos.preguntas.length;
    if (!quedan) await repaso.refetch();
    setIndice(quedan ? indice + 1 : 0);
    setRespuesta(undefined);
    corregir.reset();
    if (!quedan) setAbierto(false);
  };
  const r = corregir.data;

  return (
    <section className="ini-panel ini-repaso" aria-labelledby="ini-repaso">
      <div className="ini-fila">
        <div>
          <h2 id="ini-repaso">Repaso de hoy</h2>
          <p>
            {!datos.conHistorial ? "Mañana encontrarás aquí preguntas cortas sobre lo que estudies hoy."
              : actual ? abierto ? `Pregunta ${indice + 1} de ${datos.preguntas.length}`
                : `${datos.preguntas.length === 1 ? "Una pregunta" : `${datos.preguntas.length} preguntas`} de lo que ya estudiaste, para que no se te olvide.`
              : datos.hechas ? "Listo por hoy. Mañana habrá otras preguntas." : "Hoy no tienes temas por repasar."}
          </p>
        </div>
        {actual && !abierto && <button type="button" className="ini-boton" onClick={() => setAbierto(true)}>{datos.hechas ? "Continuar" : "Empezar"}</button>}
      </div>
      {actual && abierto && (
        <div className="ini-pregunta">
          <p className="ini-motivo">{MOTIVO[actual.motivo]}: {actual.tema}, {actual.asignatura}</p>
          <p className="ini-enunciado">{actual.pregunta.enunciado}</p>
          <EjercicioInteractivo ejercicio={actual.pregunta} valor={respuesta} onChange={setRespuesta} disabled={corregir.isPending || !!r} />
          <div aria-live="polite">
            {corregir.isError && <p className="ini-correccion" data-ok="false">No pudimos corregir tu respuesta. Inténtalo otra vez.</p>}
            {r && (
              <div className="ini-correccion" data-ok={r.correcta}>
                <b>{r.correcta ? "Bien, lo recuerdas." : "Todavía no. Volverá en otro repaso."}</b>
                {r.nota && <p>{r.nota}</p>}
                {r.explicacion && <p>{r.explicacion}</p>}
              </div>
            )}
          </div>
          {r
            ? <button type="button" className="ini-boton" onClick={siguiente}>{indice + 1 < datos.preguntas.length ? "Siguiente pregunta" : "Terminar"}</button>
            : <button type="button" className="ini-boton" disabled={!respondida(respuesta) || corregir.isPending}
                onClick={() => corregir.mutate({ preguntaId: actual.pregunta.id, respuesta: respuesta! })}>{corregir.isPending ? "Corrigiendo" : "Corregir"}</button>}
        </div>
      )}
    </section>
  );
}
