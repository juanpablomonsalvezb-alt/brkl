// Tutor virtual IA integrado dentro de Vórtice (modo tutor socrático acotado, sin resolver evaluaciones).
// Consume GET /api/vortice/tutor-ia/estado y POST /api/academic-copilot/chat con contexto curricular resuelto en servidor.
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { MessageCircle, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RobotTutor } from "@/pages/vortice/RobotTutor";

interface EstadoTutorIa {
  habilitado: boolean;
  contexto: {
    oaId: string;
    curso: string | null;
    asignatura: string | null;
    oaCodigo: string | null;
    oaTitulo: string | null;
  } | null;
}

interface MensajeTurno {
  role: "user" | "model";
  parts: string;
  notice?: "risk" | "evaluation";
}

interface Props {
  oaId?: string | null;
  pasoActual?: string | null;
  compacto?: boolean;
}

export default function TutorVirtualPanel({ oaId, pasoActual, compacto = false }: Props) {
  const [mensajes, setMensajes] = useState<MensajeTurno[]>([]);
  const [entrada, setEntrada] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const estadoQuery = useQuery<EstadoTutorIa>({
    queryKey: ["/api/vortice/tutor-ia/estado", oaId ?? ""],
    queryFn: async () => {
      const qs = oaId ? `?oaId=${encodeURIComponent(oaId)}` : "";
      const res = await fetch(`/api/vortice/tutor-ia/estado${qs}`, { credentials: "include" });
      if (!res.ok) throw new Error("No pudimos comprobar el estado del tutor virtual.");
      return res.json();
    },
    retry: false,
  });

  const enviarMutation = useMutation({
    mutationFn: async (texto: string) => {
      const res = await fetch("/api/academic-copilot/chat", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: texto,
          conversationHistory: mensajes.map(({ role, parts }) => ({ role, parts })),
          oaId: oaId ?? estadoQuery.data?.contexto?.oaId ?? undefined,
          pasoActual: pasoActual ?? undefined,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.message ?? "No pudimos enviar tu pregunta al tutor virtual.");
      }
      return json as { response: string; notice?: "risk" | "evaluation" };
    },
    onSuccess: (data, textoEnviado) => {
      setErrorMsg(null);
      setMensajes((prev) => [
        ...prev,
        { role: "user", parts: textoEnviado },
        { role: "model", parts: data.response, notice: data.notice },
      ]);
      setEntrada("");
    },
    onError: (err) => {
      setErrorMsg((err as Error).message || "Ocurrió un problema al consultar el tutor virtual.");
    },
  });

  if (estadoQuery.isLoading) {
    return <p className="text-sm text-(--vx-ink-soft)" role="status">Cargando tutor virtual…</p>;
  }

  if (estadoQuery.isError) {
    return (
      <div className="space-y-2" role="alert">
        <p className="text-sm text-(--vx-ink-soft)">No pudimos conectar con el tutor virtual en este momento.</p>
        <Button type="button" variant="outline" size="sm" onClick={() => estadoQuery.refetch()}>
          Reintentar
        </Button>
      </div>
    );
  }

  const habilitado = Boolean(estadoQuery.data?.habilitado);
  const ctx = estadoQuery.data?.contexto ?? null;

  if (!habilitado) {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-(--vx-line) bg-(--vx-surface) p-4">
        <RobotTutor className="vx-help-robot-sm shrink-0" />
        <div className="space-y-1 text-sm">
          <p className="font-medium text-(--vx-ink)">Tutor virtual en pausa en este entorno</p>
          <p className="text-(--vx-ink-soft)">
            Mientras el colegio mantiene el modo piloto, puedes usar las pistas paso a paso del Aula o escribirle directamente a tu tutor humano.
          </p>
        </div>
      </div>
    );
  }

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const limpio = entrada.trim();
    if (!limpio || enviarMutation.isPending) return;
    enviarMutation.mutate(limpio);
  };

  return (
    <div className={`space-y-3 ${compacto ? "rounded-2xl border border-(--vx-line) bg-(--vx-card) p-4" : ""}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <RobotTutor className="vx-help-robot-sm shrink-0" />
          <div>
            <p className="text-sm font-medium text-(--vx-ink) flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-(--vx-primary)" aria-hidden="true" />
              IA Barkley · Modo tutor
            </p>
            <p className="text-xs text-(--vx-ink-soft)">
              {ctx?.oaTitulo
                ? `Enfocado en ${[ctx.curso, ctx.asignatura, ctx.oaCodigo].filter(Boolean).join(" · ")}: ${ctx.oaTitulo}`
                : "Te acompaño con preguntas y pistas paso a paso (no doy la respuesta final)."}
            </p>
          </div>
        </div>
        {mensajes.length > 0 && (
          <Button type="button" variant="ghost" size="sm" onClick={() => { setMensajes([]); setErrorMsg(null); }}>
            Nueva consulta
          </Button>
        )}
      </div>

      {mensajes.length > 0 && (
        <div
          className="space-y-2.5 max-h-72 overflow-y-auto rounded-xl border border-(--vx-line) bg-(--vx-surface) p-3"
          aria-live="polite"
        >
          {mensajes.map((m, idx) => (
            <div
              key={idx}
              className={`rounded-xl px-3.5 py-2.5 text-sm whitespace-pre-line ${
                m.role === "user"
                  ? "ml-6 bg-(--vx-primary) text-white"
                  : "mr-6 border border-(--vx-line) bg-(--vx-card) text-(--vx-ink)"
              }`}
            >
              <p className="text-[11px] font-medium opacity-75 mb-0.5">
                {m.role === "user" ? "Tú" : "IA Barkley"}
              </p>
              <p>{m.parts}</p>
            </div>
          ))}
        </div>
      )}

      {errorMsg && (
        <p role="alert" className="text-xs font-medium text-(--vx-rojo)">
          {errorMsg}
        </p>
      )}

      <form onSubmit={enviar} className="flex items-end gap-2">
        <label className="sr-only" htmlFor="vx-tutor-ia-input">
          Escribe tu duda para el tutor virtual
        </label>
        <textarea
          id="vx-tutor-ia-input"
          value={entrada}
          onChange={(e) => setEntrada(e.target.value)}
          rows={compacto ? 2 : 3}
          maxLength={1500}
          placeholder="Cuéntame en qué paso te trabaste o qué intentaste hasta ahora…"
          className="flex-1 rounded-xl border border-(--vx-line) bg-(--vx-card) px-3 py-2 text-sm text-(--vx-ink) placeholder:text-(--vx-muted) focus:outline-none focus:border-(--vx-primary)"
        />
        <Button
          type="submit"
          disabled={!entrada.trim() || enviarMutation.isPending}
          className="rounded-xl bg-(--vx-primary) hover:bg-(--vx-primary-hover) text-white shrink-0"
        >
          {enviarMutation.isPending ? (
            <MessageCircle className="w-4 h-4 animate-pulse" aria-hidden="true" />
          ) : (
            <Send className="w-4 h-4" aria-hidden="true" />
          )}
          <span className="ml-1.5">{enviarMutation.isPending ? "Pensando…" : "Preguntar"}</span>
        </Button>
      </form>
    </div>
  );
}
