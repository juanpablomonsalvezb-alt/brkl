// Resumen semanal accionable + Informe PDF imprimible para Portal Familia (Puntos 4 y 7).
// Respeta el modo observador cualitativo de Barkley (sin exponer notas numéricas ni respuestas).
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, Mail, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DigestSemanal {
  studentUserId: string;
  studentName: string;
  curso: string;
  mes: string;
  diasEstudioMes: number;
  estadoRitmo: string;
  bloquesCompletados: number;
  bloquesPlanificados: number;
  proximaEvaluacion: { titulo: string; asignatura: string; dias: number } | null;
  accionSugerida: {
    tipo: "felicitar" | "acompanar" | "recordar";
    titulo: string;
    detalle: string;
  };
  mensajeCompartible: string;
  correoSemanalActivo: boolean;
}

interface Props {
  studentUserId: string;
  asignaturas: Array<{
    subjectName: string;
    etiquetaEstado: string;
  }>;
  orientacion: string[];
}

export default function InformeFamiliaImprimible({ studentUserId, asignaturas, orientacion }: Props) {
  const queryClient = useQueryClient();
  const [copiado, setCopiado] = useState(false);

  const digestQuery = useQuery<DigestSemanal>({
    queryKey: ["/api/familia/estudiantes/digest", studentUserId],
    queryFn: async () => {
      const res = await fetch(`/api/familia/estudiantes/${encodeURIComponent(studentUserId)}/digest-semanal`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("No pudimos cargar el resumen semanal.");
      return res.json();
    },
    retry: false,
  });

  const optInMutation = useMutation({
    mutationFn: async (activo: boolean) => {
      const res = await fetch(`/api/familia/estudiantes/${encodeURIComponent(studentUserId)}/resumen-semanal`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activo }),
      });
      if (!res.ok) throw new Error("No pudimos guardar tu preferencia.");
      return res.json() as Promise<{ ok: true; correoSemanalActivo: boolean }>;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["/api/familia/estudiantes/digest", studentUserId] });
    },
  });

  const digest = digestQuery.data;
  if (!digest) return null;

  const copiarResumen = async () => {
    try {
      await navigator.clipboard.writeText(digest.mensajeCompartible);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  };

  return (
    <section className="vx-card space-y-4" style={{ marginTop: 16 }} aria-labelledby="vx-familia-digest">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="vx-kicker" style={{ display: "block", marginBottom: 4 }}>
            Resumen semanal e informe PDF
          </span>
          <h2 id="vx-familia-digest">Acción sugerida para esta semana</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <Button type="button" variant="outline" size="sm" onClick={() => void copiarResumen()}>
            <Copy className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
            {copiado ? "Copiado" : "Copiar para WhatsApp"}
          </Button>
          <Button type="button" size="sm" onClick={() => window.print()}>
            <Printer className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
            Imprimir / Guardar PDF
          </Button>
        </div>
      </header>

      <div className="rounded-xl border border-(--vx-line) bg-(--vx-surface) p-4 space-y-1.5">
        <p className="text-sm font-semibold text-(--vx-ink)">{digest.accionSugerida.titulo}</p>
        <p className="text-sm text-(--vx-ink-soft)">{digest.accionSugerida.detalle}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--vx-line) bg-(--vx-bg) px-4 py-3 print:hidden">
        <div className="flex items-center gap-2 text-sm text-(--vx-ink)">
          <Mail className="w-4 h-4 text-(--vx-primary)" aria-hidden="true" />
          <span>
            Correo semanal automático al apoderado:{" "}
            <strong>{digest.correoSemanalActivo ? "Activado" : "Desactivado"}</strong>
          </span>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={optInMutation.isPending}
          onClick={() => optInMutation.mutate(!digest.correoSemanalActivo)}
        >
          {digest.correoSemanalActivo ? "Desactivar correo semanal" : "Activar correo semanal"}
        </Button>
      </div>

      {/* Bloque formal de cobertura curricular listo para impresión / exportación PDF */}
      <div className="rounded-xl border border-(--vx-line) bg-(--vx-card) p-4 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-(--vx-line) pb-2">
          <div>
            <p className="text-xs font-mono text-(--vx-primary)">BARKLEY, COLEGIO ONLINE · INFORME DE COBERTURA CURRICULAR</p>
            <h3 className="text-base font-semibold text-(--vx-ink)">
              {digest.studentName} · {digest.curso}
            </h3>
          </div>
          <span className="text-xs text-(--vx-ink-soft)">
            Emitido el {new Date().toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" })}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="rounded-lg bg-(--vx-surface) p-2.5">
            <span className="text-(--vx-ink-soft) block">Ritmo semanal</span>
            <strong className="text-(--vx-ink)">{digest.estadoRitmo}</strong>
          </div>
          <div className="rounded-lg bg-(--vx-surface) p-2.5">
            <span className="text-(--vx-ink-soft) block">Bloques de la semana</span>
            <strong className="text-(--vx-ink)">{digest.bloquesCompletados} de {digest.bloquesPlanificados}</strong>
          </div>
          <div className="rounded-lg bg-(--vx-surface) p-2.5">
            <span className="text-(--vx-ink-soft) block">Días de estudio ({digest.mes})</span>
            <strong className="text-(--vx-ink)">{digest.diasEstudioMes} día(s)</strong>
          </div>
        </div>

        {asignaturas.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-(--vx-ink)">Cobertura por asignatura (Temario Exámenes Libres MINEDUC)</p>
            <ul className="space-y-1 text-xs text-(--vx-ink-soft)">
              {asignaturas.map((a) => (
                <li key={a.subjectName} className="flex flex-wrap justify-between gap-2 border-b border-(--vx-line) py-1 last:border-0">
                  <span className="font-medium text-(--vx-ink)">{a.subjectName}</span>
                  <span>{a.etiquetaEstado}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {orientacion.length > 0 && (
          <div className="space-y-1 text-xs text-(--vx-ink-soft)">
            <p className="font-semibold text-(--vx-ink)">Orientación pedagógica de acompañamiento</p>
            {orientacion.map((linea, idx) => (
              <p key={idx}>• {linea}</p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
