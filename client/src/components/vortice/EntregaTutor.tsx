// Envío de un texto del portafolio a corrección del tutor, y su segunda versión.
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Evidencia } from "@/pages/vortice/useInicioDatos";

async function llamar(url: string, method: "POST" | "PUT", body?: unknown) {
  const res = await fetch(url, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error((await res.json().catch(() => null))?.message ?? "No pudimos completar la acción. Intenta de nuevo.");
}

export function EntregaTutor({ evidencia: e }: { evidencia: Evidencia }) {
  const queryClient = useQueryClient();
  const [borrador, setBorrador] = useState<string | null>(null);
  const url = `/api/vortice/portafolio/${encodeURIComponent(e.id)}`;
  const alTerminar = () => queryClient.invalidateQueries({ queryKey: ["/api/vortice/portafolio"] });

  const entregar = useMutation({ mutationFn: () => llamar(`${url}/entregar`, "POST"), onSuccess: alTerminar });
  const mejorar = useMutation({
    mutationFn: (content: string) => llamar(url, "PUT", {
      kind: "texto", learningObjectiveId: e.learningObjectiveId, title: e.title,
      reflection: e.reflection ?? "", visibility: e.visibility, content,
    }),
    onSuccess: async () => { setBorrador(null); await alTerminar(); },
  });

  const enviada = e.entregas.some((x) => x.version === e.version);
  const error = entregar.error ?? mejorar.error;
  const sinCambios = !borrador?.trim() || borrador.trim() === e.content;

  return (
    <div className="space-y-3 border-t border-(--vx-line) pt-3">
      {e.entregas.map((x) => (
        <div key={x.version} className="rounded-xl bg-(--vx-surface) px-3 py-2.5">
          <p className="text-xs font-semibold text-(--vx-ink-soft)">
            Versión {x.version} · {x.response ? "Corregida por tu tutor" : "Esperando corrección"}
          </p>
          {x.response && <p className="mt-1 whitespace-pre-line">{x.response}</p>}
        </div>
      ))}

      {borrador !== null && (
        <label className="block space-y-1">
          <span className="font-medium">Versión {e.version + 1}</span>
          <textarea
            rows={8}
            maxLength={5000}
            value={borrador}
            onChange={(ev) => setBorrador(ev.target.value)}
            className="w-full rounded-xl border border-(--vx-line) bg-white px-3 py-2 text-(--vx-ink)"
          />
        </label>
      )}

      {error && <p role="alert" className="text-xs font-medium text-(--vx-rojo)">{error.message}</p>}

      <div className="flex flex-wrap gap-2">
        {borrador !== null ? (
          <>
            <Button type="button" size="sm" disabled={sinCambios || mejorar.isPending} onClick={() => mejorar.mutate(borrador.trim())}>
              {mejorar.isPending ? "Guardando…" : "Guardar nueva versión"}
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setBorrador(null)}>Cancelar</Button>
          </>
        ) : (
          <>
            {!enviada && (
              <Button type="button" size="sm" disabled={entregar.isPending} onClick={() => entregar.mutate()}>
                <Send className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                {entregar.isPending ? "Enviando…" : e.version > 1 ? `Enviar versión ${e.version} a mi tutor` : "Enviar a mi tutor para corrección"}
              </Button>
            )}
            <Button type="button" size="sm" variant="outline" onClick={() => setBorrador(e.content ?? "")}>
              {e.entregas[0]?.response ? "Escribir una versión mejorada" : "Editar texto"}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
