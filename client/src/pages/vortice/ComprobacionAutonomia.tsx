import { useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { EstadoAutonomia } from "@shared/aulaAutonomia";
import type { EjercicioSimplePublico, LeccionUniversalPiloto, OaLeccionId } from "@shared/aulaUniversal";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";

interface Props {
  oaId: OaLeccionId;
  lecciones: readonly LeccionUniversalPiloto[];
  tituloUnidad?: string;
  onContinuar: (oaId: OaLeccionId) => void;
  onRepasar: () => void;
  lectura: (pregunta: EjercicioSimplePublico) => ReactNode;
}

export default function ComprobacionAutonomia({ oaId, lecciones, tituloUnidad, onContinuar, onRepasar, lectura }: Props) {
  const ruta = `/api/vortice/aula/lecciones/${encodeURIComponent(oaId)}/autonomia`;
  const queryKey = ["aula-autonomia", oaId];
  const queryClient = useQueryClient();
  const estadoQuery = useQuery<EstadoAutonomia>({
    queryKey,
    queryFn: async () => (await apiRequest("GET", ruta)).json(),
    retry: false,
  });
  const [envioId, setEnvioId] = useState<string | null>(null);
  const [indice, setIndice] = useState(0);
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const enviar = useMutation({
    mutationFn: async (intento: { envioId: string; respuestas: Record<string, string> }) =>
      (await apiRequest("POST", ruta, intento)).json() as Promise<EstadoAutonomia>,
    onSuccess: (dato) => {
      void queryClient.invalidateQueries({ queryKey: ["aula-autonomia"], refetchType: "none" });
      queryClient.setQueryData(queryKey, dato);
      setEnvioId(null);
    },
  });

  const estado = estadoQuery.data;
  const resultado = estado?.resultado;
  const pregunta = envioId ? estado?.preguntas[indice] : undefined;
  const listoParaEnviar = estado?.preguntas.every((p) => respuestas[p.id]);
  const siguiente = estado?.siguientes ?? [];
  const comenzar = () => {
    enviar.reset();
    setIndice(0);
    setRespuestas({});
    setEnvioId(crypto.randomUUID());
  };

  return (
    <section className="vx-paper rounded-2xl border border-[#E6E2D8] p-5 sm:p-6 space-y-4" aria-labelledby="aula-autonomia-titulo">
      <h2 id="aula-autonomia-titulo" className="vx-serif font-medium text-xl">
        Comprobación de autonomía
      </h2>
      {estadoQuery.isPending && <p role="status">Cargando comprobación…</p>}
      {estadoQuery.isError && (
        <div className="space-y-2">
          <p role="alert">No pudimos cargar la comprobación de autonomía.</p>
          <Button type="button" variant="outline" onClick={() => estadoQuery.refetch()}>Reintentar</Button>
        </div>
      )}
      {estado && envioId && pregunta && (
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (listoParaEnviar && !enviar.isPending) enviar.mutate({ envioId, respuestas });
          }}
        >
          <div className="flex flex-wrap justify-between items-center gap-2">
            <p aria-live="polite" className="text-sm text-[#5E5D59]">Ejercicio {indice + 1} de {estado.preguntas.length}</p>
            {lectura(pregunta)}
          </div>
          <fieldset className="space-y-2" disabled={enviar.isPending || enviar.isError}>
            <legend className="mb-3 font-medium">{pregunta.enunciado}</legend>
            {pregunta.alternativas.map((alternativa) => (
              <label key={alternativa.id} className="vx-option-card flex items-center gap-3">
                <input
                  type="radio"
                  name={pregunta.id}
                  checked={respuestas[pregunta.id] === alternativa.id}
                  onChange={() => setRespuestas((prev) => ({ ...prev, [pregunta.id]: alternativa.id }))}
                />
                {alternativa.texto}
              </label>
            ))}
          </fieldset>
          {enviar.isError && <p role="alert">No se pudo confirmar el guardado. Puedes reenviar las mismas respuestas.</p>}
          <div className="flex flex-wrap justify-between gap-2">
            <Button type="button" variant="outline" onClick={() => setIndice(indice - 1)}
              disabled={indice === 0 || enviar.isPending || enviar.isError}>
              Anterior
            </Button>
            {indice + 1 < estado.preguntas.length ? (
              <Button type="button" disabled={!respuestas[pregunta.id]} onClick={() => setIndice(indice + 1)}>Siguiente</Button>
            ) : (
              <Button type="submit" disabled={!listoParaEnviar || enviar.isPending}>
                {enviar.isPending ? "Guardando…" : enviar.isError ? "Reenviar respuestas" : "Ver resultado"}
              </Button>
            )}
          </div>
        </form>
      )}
      {estado && !envioId && (
        <>
          {resultado ? (
            <div role="status" className="space-y-1">
              <p className="font-semibold">{resultado.aprobado ? "Aprobado" : "Aprobación pendiente"}</p>
              <p>{resultado.aciertos} de {estado.preguntas.length} aciertos · Umbral: {resultado.minimo}</p>
              {estado.unidadTerminada && (
                <p>{tituloUnidad ? `Terminaste la unidad ${tituloUnidad}.` : "Terminaste todos los temas de esta unidad."}</p>
              )}
              {!resultado.aprobado && <p>Repasa el tema antes de volver a comprobar.</p>}
            </div>
          ) : (
            <p>Responde {estado.preguntas.length} ejercicios. Para aprobar necesitas {estado.minimo} aciertos.</p>
          )}
          <div className="flex flex-wrap gap-2">
            {resultado && !resultado.aprobado && <Button type="button" variant="outline" onClick={onRepasar}>Repasar el tema</Button>}
            {!resultado?.aprobado && (
              <Button type="button" onClick={comenzar}>{resultado ? "Volver a comprobar" : "Empezar comprobación"}</Button>
            )}
            {resultado?.aprobado && lecciones.filter((leccion) => siguiente.includes(leccion.oaId)).map((leccion) => (
              <Button key={leccion.oaId} type="button" onClick={() => onContinuar(leccion.oaId)}>
                Continuar con {leccion.codigo}
              </Button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
