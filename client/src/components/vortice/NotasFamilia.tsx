// Bandeja del tutor: nota mensual a cada familia.
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { EstudianteNota } from "../../../../server/notasFamilia";

async function enviar(url: string, method: string, body: unknown) {
  const res = await fetch(url, { method, credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message ?? "No se pudo guardar");
  return json;
}

function Tarjeta({ e }: { e: EstudianteNota }) {
  const qc = useQueryClient();
  const [texto, setTexto] = useState(e.nota ?? "");
  const [correo, setCorreo] = useState("");
  const refrescar = () => qc.invalidateQueries({ queryKey: ["/api/tutoria/notas"] });
  const guardar = useMutation({ mutationFn: () => enviar(`/api/tutoria/notas/${encodeURIComponent(e.studentId)}`, "PUT", { texto }), onSuccess: refrescar });
  const vincular = useMutation({ mutationFn: () => enviar("/api/tutoria/apoderados", "POST", { studentId: e.studentId, correo }), onSuccess: () => { setCorreo(""); return refrescar(); } });

  return (
    <li className="vx-card p-4 space-y-2">
      <p><strong>{e.estudiante}</strong> · {e.cursos.join(", ")}</p>
      <p className="text-sm text-(--vx-ink-soft)">
        {e.diasEstudio} {e.diasEstudio === 1 ? "día" : "días"} de estudio este mes · {e.leccionesLogradas} contenidos logrados ·{" "}
        {e.apoderados ? "con apoderado vinculado" : "sin apoderado vinculado"} · {e.nota ? "nota del mes escrita" : "falta la nota del mes"}
      </p>
      <textarea className="w-full rounded-lg border border-(--vx-line-strong) bg-(--vx-card) p-3 text-[15px]" rows={4} maxLength={2000}
        aria-label={`Nota del mes para la familia de ${e.estudiante}`} value={texto} onChange={(ev) => setTexto(ev.target.value)}
        placeholder="Qué avanzó, qué le cuesta y en qué puede acompañarle la familia" />
      <button type="button" className="vx-btn-ghost !min-h-0 h-9 px-4 text-sm" disabled={texto.trim().length < 20 || guardar.isPending} onClick={() => guardar.mutate()}>
        {e.nota ? "Corregir nota" : "Enviar nota"}
      </button>
      {guardar.isSuccess && <p role="status" className="text-sm">Guardada{guardar.data.avisados ? " y aviso enviado a la familia" : ""}.</p>}
      {guardar.isError && <p role="alert" className="vx-tutor-error">{guardar.error.message}</p>}
      {!e.apoderados && (
        <div className="flex flex-wrap gap-2 items-center">
          <input type="email" className="rounded-lg border border-(--vx-line-strong) bg-(--vx-card) px-3 h-9 text-sm min-w-0 flex-1"
            aria-label={`Correo del apoderado de ${e.estudiante}`} placeholder="Correo del apoderado" value={correo} onChange={(ev) => setCorreo(ev.target.value)} />
          <button type="button" className="vx-btn-ghost !min-h-0 h-9 px-4 text-sm" disabled={!correo.includes("@") || vincular.isPending} onClick={() => vincular.mutate()}>Vincular</button>
        </div>
      )}
      {vincular.isError && <p role="alert" className="vx-tutor-error">{vincular.error.message}</p>}
    </li>
  );
}

export default function NotasFamilia() {
  const q = useQuery<EstudianteNota[]>({
    queryKey: ["/api/tutoria/notas"],
    queryFn: async () => {
      const res = await fetch("/api/tutoria/notas", { credentials: "include" });
      if (!res.ok) throw new Error("No pudimos cargar las notas");
      return res.json();
    },
    retry: false,
  });
  const faltan = q.data?.filter((e) => !e.nota).length ?? 0;
  return (
    <section className="vx-tutor-section">
      <h2 className="vx-tutor-section-title">Notas del mes a las familias (faltan {faltan})</h2>
      {q.isError ? <p role="alert" className="vx-tutor-error">No pudimos cargar las notas.</p>
        : q.data && q.data.length === 0 ? <p className="vx-tutor-empty">Todavía no hay estudiantes matriculados.</p>
        : <ul className="vx-tutor-list">{q.data?.map((e) => <Tarjeta key={e.studentId} e={e} />)}</ul>}
    </section>
  );
}
