// «Explícalo con tus palabras»: recomendado antes de la prueba final, nunca obligatorio. Lo corrige el tutor.
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ExplicacionModulo } from "@shared/aprendizaje";

const RUTA = "/api/vortice/aula/explicacion";
const MINIMO = 40;

export default function ExplicaModulo({ levelSubjectId, modulo }: { levelSubjectId: string; modulo: number }) {
  const cache = useQueryClient();
  const clave = [RUTA, levelSubjectId, modulo];
  const [borrador, setBorrador] = useState<string | null>(null);
  const consulta = useQuery<ExplicacionModulo>({
    queryKey: clave, retry: false,
    queryFn: async () => {
      const res = await fetch(`${RUTA}/${encodeURIComponent(levelSubjectId)}/${modulo}`, { credentials: "include" });
      if (!res.ok) throw new Error();
      return res.json();
    },
  });
  const enviar = useMutation({
    mutationFn: async (texto: string) => {
      const res = await fetch(RUTA, {
        method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ levelSubjectId, modulo, texto }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.message ?? "No pudimos enviar tu explicación. Tu texto sigue aquí.");
    },
    onSuccess: async () => {
      await cache.invalidateQueries({ queryKey: clave });
      setBorrador(null);
    },
  });
  const d = consulta.data;
  if (!d) return null; // la prueba se rinde igual
  const texto = borrador ?? d.entrega?.texto ?? "";
  const esperando = d.entrega?.enviada && !d.entrega.correccion;
  const igual = !!d.entrega?.enviada && texto.trim() === d.entrega.texto.trim();
  const id = `explica-${modulo}`;

  return (
    <details className="vx-aula-apoyo" open={!d.entrega?.enviada || !!d.entrega.correccion}>
      <summary>Antes de la prueba: explícalo con tus palabras{esperando ? " (enviado, tu tutor lo revisará)" : d.entrega?.correccion ? " (corregido)" : ""}</summary>
      <div className="space-y-3">
        <p>Es voluntario y no lleva nota. Explicar un tema ayuda a descubrir qué falta entender.</p>
        {d.entrega?.correccion && <p className="vx-aula-correccion"><strong>Tu tutor te respondió:</strong> {d.entrega.correccion}</p>}
        <label htmlFor={id}><strong>{d.pregunta}</strong></label>
        <textarea id={id} rows={7} maxLength={5000} value={texto} onChange={(e) => setBorrador(e.target.value)} aria-describedby={`${id}-pauta`} />
        <div id={`${id}-pauta`}>
          <p>Tu tutor se fijará en esto:</p>
          <ul>{d.pauta.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        {enviar.isError && <p role="alert">{(enviar.error as Error).message}</p>}
        {texto.trim().length > 0 && texto.trim().length < MINIMO && <p>Desarrolla un poco más tu idea para poder enviarla.</p>}
        <button type="button" className="vx-aula-btn-primario" disabled={enviar.isPending || igual || texto.trim().length < MINIMO} onClick={() => enviar.mutate(texto.trim())}>
          {enviar.isPending ? "Enviando" : igual ? "Enviado a tu tutor" : d.entrega?.enviada ? "Enviar versión mejorada" : "Enviar a mi tutor"}
        </button>
      </div>
    </details>
  );
}
