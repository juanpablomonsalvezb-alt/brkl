// Panel de Diagnóstico puente entre cursos (Diagnostic Placement · Punto 5).
// Detecta lagunas de cursos anteriores y entrega cápsulas de nivelación rápidas sin penalizar.
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import EjercicioInteractivo from "./EjercicioInteractivo";
import type { DiagnosticoPuenteDTO, ResultadoDiagnosticoPuenteDTO } from "@shared/diagnosticoPuente";
import type { RespuestaInteractiva } from "@shared/ejerciciosInteractivos";

export default function DiagnosticoPuentePanel({ levelId }: { levelId?: string }) {
  const [asignatura, setAsignatura] = useState<"matematica" | "lenguaje">("matematica");
  const [respuestas, setRespuestas] = useState<Record<string, RespuestaInteractiva>>({});
  const [resultado, setResultado] = useState<ResultadoDiagnosticoPuenteDTO | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const levelEfectivo = levelId || "1m";

  const puenteQuery = useQuery<DiagnosticoPuenteDTO>({
    queryKey: ["/api/vortice/diagnostico-puente", levelEfectivo, asignatura],
    queryFn: async () => {
      const qs = `?levelId=${encodeURIComponent(levelEfectivo)}&asignatura=${encodeURIComponent(asignatura)}`;
      const res = await fetch(`/api/vortice/diagnostico-puente${qs}`, { credentials: "include" });
      if (!res.ok) throw new Error("No pudimos cargar el diagnóstico puente.");
      return res.json();
    },
    retry: false,
  });

  const respuestasLimpias = Object.fromEntries(
    Object.entries(respuestas).filter(([, val]) =>
      Array.isArray(val) ? val.length >= 2 : typeof val === "string" && val.trim().length > 0,
    ),
  ) as Record<string, RespuestaInteractiva>;

  const evaluarMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/vortice/diagnostico-puente/evaluar", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ levelId: levelEfectivo, asignaturaSlug: asignatura, respuestas: respuestasLimpias }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.message ?? "No pudimos evaluar tu diagnóstico.");
      return json as ResultadoDiagnosticoPuenteDTO;
    },
    onSuccess: (data) => {
      setErrorMsg(null);
      setResultado(data);
    },
    onError: (err) => setErrorMsg((err as Error).message),
  });

  const data = puenteQuery.data;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-(--vx-ink)">Diagnóstico puente de bases previas</p>
          <p className="text-xs text-(--vx-ink-soft)">
            {data?.descripcion ?? "Detecta lagunas de cursos anteriores para reforzarlas en 5 minutos."}
          </p>
        </div>
        <div className="flex gap-1.5">
          <Button
            type="button"
            size="sm"
            variant={asignatura === "matematica" ? "default" : "outline"}
            onClick={() => { setAsignatura("matematica"); setRespuestas({}); setResultado(null); }}
          >
            Matemática
          </Button>
          <Button
            type="button"
            size="sm"
            variant={asignatura === "lenguaje" ? "default" : "outline"}
            onClick={() => { setAsignatura("lenguaje"); setRespuestas({}); setResultado(null); }}
          >
            Lenguaje
          </Button>
        </div>
      </div>

      {puenteQuery.isLoading ? (
        <p className="text-sm text-(--vx-ink-soft)" role="status">Preparando diagnóstico puente…</p>
      ) : puenteQuery.isError ? (
        <p className="text-sm text-(--vx-rojo)" role="alert">No pudimos cargar el diagnóstico puente.</p>
      ) : resultado ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-(--vx-line) bg-(--vx-surface) p-4 space-y-1">
            <p className="text-sm font-semibold text-(--vx-ink) flex items-center gap-1.5">
              {resultado.listoSinLagunas ? (
                <><CheckCircle2 className="w-4 h-4 text-(--vx-primary)" aria-hidden="true" /> Bases sólidas para avanzar</>
              ) : (
                <><Sparkles className="w-4 h-4 text-(--vx-primary)" aria-hidden="true" /> Detectamos {resultado.capsulasRecomendadas.length} cápsula(s) puente recomendadas</>
              )}
            </p>
            <p className="text-xs text-(--vx-ink-soft)">
              Resultado orientador: {resultado.correctas} de {resultado.total} (no afecta tus notas ni bloquea tu curso).
            </p>
          </div>

          {resultado.capsulasRecomendadas.map((cap) => (
            <article key={cap.id} className="rounded-xl border border-(--vx-line) bg-(--vx-card) p-4 space-y-2">
              <p className="text-xs font-mono text-(--vx-primary)">Base de {cap.cursoOrigen}</p>
              <h3 className="text-sm font-semibold text-(--vx-ink)">{cap.tema}</h3>
              <p className="text-sm text-(--vx-ink-soft)">{cap.resumen}</p>
              <p className="rounded-lg bg-(--vx-surface) px-3 py-2 text-xs font-mono text-(--vx-ink)">
                Ejemplo clave: {cap.ejemploClave}
              </p>
              <Link href={cap.oaRelacionadoHref} className="inline-flex items-center gap-1 text-xs font-medium text-(--vx-primary) underline">
                Ir a reforzar este tema <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}

          <Button type="button" variant="outline" size="sm" onClick={() => { setRespuestas({}); setResultado(null); }}>
            Volver a realizar diagnóstico
          </Button>
        </div>
      ) : data ? (
        <div className="space-y-4">
          {data.preguntas.map((p, idx) => (
            <div key={p.id} className="rounded-xl border border-(--vx-line) bg-(--vx-bg) p-4 space-y-2.5">
              <p className="text-xs font-mono text-(--vx-ink-soft)">
                {idx + 1}. Base de {p.cursoOrigen} · {p.tema}
              </p>
              <p className="text-sm font-medium text-(--vx-ink)">{p.ejercicio.enunciado}</p>
              <EjercicioInteractivo
                ejercicio={p.ejercicio}
                valor={respuestas[p.id]}
                onChange={(val) =>
                  setRespuestas((prev) => {
                    if (typeof val === "string" && val.trim() === "") {
                      const { [p.id]: _, ...rest } = prev;
                      return rest;
                    }
                    return { ...prev, [p.id]: val };
                  })
                }
              />
            </div>
          ))}
          {errorMsg && <p role="alert" className="text-xs font-medium text-(--vx-rojo)">{errorMsg}</p>}
          <Button
            type="button"
            disabled={evaluarMutation.isPending || Object.keys(respuestasLimpias).length === 0}
            onClick={() => evaluarMutation.mutate()}
          >
            {evaluarMutation.isPending ? "Analizando bases…" : "Ver cápsulas recomendadas"}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
