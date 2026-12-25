// Panel "Repasar mis errores" (Wrong Answer Mode · Punto 2).
// Muestra variantes nuevas de temas donde el estudiante cometió errores recientes, hasta superarlos 2 veces.
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import EjercicioInteractivo from "./EjercicioInteractivo";
import type { EjercicioInteractivoPublico, RespuestaInteractiva } from "@shared/ejerciciosInteractivos";

interface ErrorPendienteItem {
  itemId: string;
  dominioId: string;
  oaId: string;
  oaCodigo: string;
  oaTitulo: string;
  fallosRecientes: number;
  aciertosRecuperacion: number;
  metaRecuperacion: number;
  errorFrecuente: string | null;
  pregunta: EjercicioInteractivoPublico;
}

interface ResumenErrores {
  totalPendientes: number;
  items: ErrorPendienteItem[];
}

export default function RepasarErroresPanel({ dominioId }: { dominioId?: string }) {
  const queryClient = useQueryClient();
  const [indice, setIndice] = useState(0);
  const [respuesta, setRespuesta] = useState<RespuestaInteractiva | undefined>(undefined);
  const [feedback, setFeedback] = useState<{ correcta: boolean; explicacion: string | null; nota?: string | null } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const queryKey = dominioId ? ["/api/vortice/errores-pendientes", dominioId] : ["/api/vortice/errores-pendientes"];
  const erroresQuery = useQuery<ResumenErrores>({
    queryKey,
    queryFn: async () => {
      const qs = dominioId ? `?dominio=${encodeURIComponent(dominioId)}` : "";
      const res = await fetch(`/api/vortice/errores-pendientes${qs}`, { credentials: "include" });
      if (!res.ok) throw new Error("No pudimos cargar tus errores pendientes.");
      return res.json();
    },
    retry: false,
  });

  const responderMutation = useMutation({
    mutationFn: async (vars: { item: ErrorPendienteItem; resp: RespuestaInteractiva }) => {
      const res = await fetch("/api/vortice/errores-pendientes/responder", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dominioId: vars.item.dominioId,
          oaId: vars.item.oaId,
          preguntaId: vars.item.pregunta.id,
          respuesta: vars.resp,
          clientSubmissionId: crypto.randomUUID(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.message ?? "No pudimos corregir tu respuesta.");
      return json as { correcta: boolean; explicacion: string | null; nota: string | null };
    },
    onSuccess: async (data) => {
      setErrorMsg(null);
      setFeedback(data);
      await queryClient.invalidateQueries({ queryKey: ["/api/vortice/errores-pendientes"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/vortice/conocimiento/mapa"] });
    },
    onError: (err) => setErrorMsg((err as Error).message),
  });

  if (erroresQuery.isLoading) {
    return <p className="text-sm text-(--vx-ink-soft)" role="status">Buscando errores recientes por reforzar…</p>;
  }
  if (erroresQuery.isError) {
    return (
      <div className="space-y-2" role="alert">
        <p className="text-sm text-(--vx-ink-soft)">No pudimos cargar el modo Repasar mis errores.</p>
        <Button type="button" variant="outline" size="sm" onClick={() => erroresQuery.refetch()}>Reintentar</Button>
      </div>
    );
  }

  const items = erroresQuery.data?.items ?? [];
  if (items.length === 0) {
    return (
      <div className="flex items-center gap-2.5 text-sm text-(--vx-ink-soft)">
        <CheckCircle2 className="w-4 h-4 text-(--vx-primary) shrink-0" aria-hidden="true" />
        <span>No tienes errores pendientes por superar. Cada vez que falles un ejercicio de práctica aparecerá aquí una variante para dominarlo.</span>
      </div>
    );
  }

  const actual = items[indice % items.length];
  const tieneRespuesta = Array.isArray(respuesta)
    ? respuesta.length >= 2
    : typeof respuesta === "string" && respuesta.trim().length > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-mono text-(--vx-primary)">
            {actual.oaCodigo} · Recuperación {actual.aciertosRecuperacion} de {actual.metaRecuperacion}
          </p>
          <p className="text-sm font-medium text-(--vx-ink)">{actual.oaTitulo}</p>
        </div>
        <span className="text-xs text-(--vx-ink-soft)">{items.length} tema(s) por reforzar</span>
      </div>

      {actual.errorFrecuente && (
        <p className="rounded-xl border border-(--vx-line) bg-(--vx-surface) px-3 py-2 text-xs text-(--vx-ink-soft)">
          <strong className="text-(--vx-ink)">Ojo con este error típico:</strong> {actual.errorFrecuente}
        </p>
      )}

      <div className="space-y-3">
        <p className="text-sm font-medium text-(--vx-ink)">{actual.pregunta.enunciado}</p>
        <EjercicioInteractivo
          ejercicio={actual.pregunta}
          valor={respuesta}
          onChange={setRespuesta}
          disabled={responderMutation.isPending}
        />
      </div>

      {errorMsg && <p role="alert" className="text-xs font-medium text-(--vx-rojo)">{errorMsg}</p>}

      {feedback && (
        <div
          role="status"
          className={`rounded-xl border px-3.5 py-2.5 text-sm ${
            feedback.correcta
              ? "border-(--vx-primary) bg-(--vx-acento-soft) text-(--vx-ink)"
              : "border-(--vx-rojo) bg-(--vx-naranja-soft) text-(--vx-ink)"
          }`}
        >
          <p className="font-medium">
            {feedback.correcta ? "¡Superaste esta variante!" : "Todavía conviene revisarlo."}
          </p>
          {feedback.nota && <p className="text-xs mt-1">{feedback.nota}</p>}
          {feedback.explicacion && <p className="text-xs mt-1">{feedback.explicacion}</p>}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          disabled={!tieneRespuesta || responderMutation.isPending}
          onClick={() => tieneRespuesta && respuesta && responderMutation.mutate({ item: actual, resp: respuesta })}
        >
          <RotateCcw className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
          {responderMutation.isPending ? "Revisando…" : "Comprobar variante"}
        </Button>
        {items.length > 1 && (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setIndice((i) => (i + 1) % items.length);
              setRespuesta(undefined);
              setFeedback(null);
            }}
          >
            Siguiente tema
          </Button>
        )}
      </div>
    </div>
  );
}
