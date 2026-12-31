// Componente reutilizable para renderizar los 4 tipos de ejercicios de Vórtice (Punto 3):
// alternativas A-D, respuesta numérica (con atajos de fracción/signo), respuesta corta y ordenar pasos.
import { ArrowDown, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EjercicioInteractivoPublico, RespuestaInteractiva } from "@shared/ejerciciosInteractivos";

interface Props {
  ejercicio: EjercicioInteractivoPublico;
  valor: RespuestaInteractiva | undefined;
  onChange: (valor: RespuestaInteractiva) => void;
  disabled?: boolean;
}

export default function EjercicioInteractivo({ ejercicio, valor, onChange, disabled = false }: Props) {
  if (ejercicio.tipo === "alternativas") {
    const elegida = typeof valor === "string" ? valor : "";
    return (
      <div role="radiogroup" aria-label="Alternativas" className="space-y-2">
        {(ejercicio.alternativas ?? []).map((alt, i) => {
          const marcada = elegida === alt.id;
          return (
            <button
              key={alt.id}
              type="button"
              role="radio"
              aria-checked={marcada}
              disabled={disabled}
              onClick={() => onChange(alt.id)}
              className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-sm transition flex items-start gap-2.5 ${
                marcada
                  ? "border-(--vx-primary) bg-(--vx-acento-soft) text-(--vx-ink) font-medium"
                  : "border-(--vx-line) bg-(--vx-card) text-(--vx-ink) hover:border-(--vx-primary)"
              }`}
            >
              <span className="font-mono text-xs font-semibold text-(--vx-primary) mt-0.5">{String.fromCharCode(65 + i)}.</span>
              <span>{alt.texto}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (ejercicio.tipo === "numerica") {
    const texto = typeof valor === "string" ? valor : "";
    const insertar = (simbolo: string) => {
      if (disabled) return;
      onChange(`${texto}${simbolo}`);
    };
    return (
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            disabled={disabled}
            value={texto}
            onChange={(e) => onChange(e.target.value)}
            placeholder={ejercicio.placeholder ?? "Ej: 3/4, -2,5 o 12"}
            aria-label="Respuesta numérica"
            className="flex-1 min-w-[180px] rounded-xl border border-(--vx-line-strong) bg-(--vx-card) px-3.5 py-2 text-sm text-(--vx-ink) font-mono focus:outline-none focus:border-(--vx-primary)"
          />
          {ejercicio.unidad && (
            <span className="text-sm font-medium text-(--vx-ink-soft)">{ejercicio.unidad}</span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-(--vx-ink-soft)">
          <span>Atajos:</span>
          {["-", "/", ","].map((s) => (
            <button
              key={s}
              type="button"
              disabled={disabled}
              onClick={() => insertar(s)}
              className="px-2.5 py-1 rounded-lg border border-(--vx-line) bg-(--vx-surface) font-mono text-(--vx-ink) hover:border-(--vx-primary)"
            >
              {s}
            </button>
          ))}
          <span className="ml-1">Acepta fracciones equivalentes y decimales.</span>
        </div>
      </div>
    );
  }

  if (ejercicio.tipo === "respuesta_corta") {
    const texto = typeof valor === "string" ? valor : "";
    return (
      <div className="space-y-1.5">
        <input
          type="text"
          disabled={disabled}
          value={texto}
          onChange={(e) => onChange(e.target.value)}
          placeholder={ejercicio.placeholder ?? "Escribe tu respuesta breve…"}
          aria-label="Respuesta corta"
          maxLength={200}
          className="w-full rounded-xl border border-(--vx-line-strong) bg-(--vx-card) px-3.5 py-2 text-sm text-(--vx-ink) focus:outline-none focus:border-(--vx-primary)"
        />
        <p className="text-xs text-(--vx-ink-soft)">No distingue mayúsculas ni tildes.</p>
      </div>
    );
  }

  // ordenar_pasos
  const pasosBase = ejercicio.pasosDesordenados ?? [];
  const ordenActual = Array.isArray(valor) && valor.length === pasosBase.length
    ? valor
    : pasosBase.map((p) => p.id);
  const porId = new Map(pasosBase.map((p) => [p.id, p]));

  const mover = (idx: number, delta: -1 | 1) => {
    if (disabled) return;
    const destino = idx + delta;
    if (destino < 0 || destino >= ordenActual.length) return;
    const copia = [...ordenActual];
    [copia[idx], copia[destino]] = [copia[destino], copia[idx]];
    onChange(copia);
  };

  return (
    <div className="space-y-2" role="list" aria-label="Ordena los pasos del procedimiento">
      <p className="text-xs text-(--vx-ink-soft)">Usa las flechas para ordenar los pasos del primero al último.</p>
      {ordenActual.map((id, idx) => {
        const paso = porId.get(id);
        if (!paso) return null;
        return (
          <div
            key={id}
            role="listitem"
            className="flex items-center justify-between gap-2 rounded-xl border border-(--vx-line) bg-(--vx-card) px-3.5 py-2.5 text-sm text-(--vx-ink)"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-(--vx-primary)">{idx + 1}.</span>
              <span>{paso.texto}</span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled || idx === 0}
                aria-label={`Subir paso ${idx + 1}`}
                onClick={() => mover(idx, -1)}
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled || idx === ordenActual.length - 1}
                aria-label={`Bajar paso ${idx + 1}`}
                onClick={() => mover(idx, 1)}
              >
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
