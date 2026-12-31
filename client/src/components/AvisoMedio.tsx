import { useEffect, useRef, useState, type ReactNode } from "react";

const ESPERA_LENTA = 8000;

/** Envuelve un <video> o <audio>: avisa si no carga o si la conexión está lenta, y deja reintentar. */
export function AvisoMedio({ className, children }: { className?: string; children: ReactNode }) {
  const caja = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState<"bien" | "espera" | "lento" | "error">("bien");

  useEffect(() => {
    if (estado !== "espera") return;
    const reloj = setTimeout(() => setEstado("lento"), ESPERA_LENTA);
    return () => clearTimeout(reloj);
  }, [estado]);

  const reintentar = () => {
    const medio = caja.current?.querySelector<HTMLMediaElement>("video, audio");
    if (!medio) return;
    setEstado("espera");
    medio.load();
    medio.play().catch(() => {}); // si vuelve a fallar, avisa onError
    medio.focus({ preventScroll: true });
  };

  return (
    <div
      ref={caja} className={className}
      // Los eventos de medios no burbujean, pero sí pasan por la fase de captura.
      onErrorCapture={(e) => { if (e.target instanceof HTMLMediaElement) setEstado("error"); }}
      onWaitingCapture={() => setEstado((previo) => (previo === "lento" ? previo : "espera"))}
      onPlayingCapture={() => setEstado("bien")}
      onPauseCapture={() => setEstado((previo) => (previo === "error" ? previo : "bien"))}
    >
      {children}
      <div role="status">
        {(estado === "error" || estado === "lento") && (
          <p className="aviso-medio" style={{ margin: 0, padding: "12px 16px", background: "#FFF4E1", color: "#14241F", fontSize: 16, lineHeight: 1.5 }}>
            {estado === "error"
              ? "No se pudo cargar. Revisa tu conexión y vuelve a intentarlo. Mientras tanto, puedes seguir con la clase. "
              : "Tu conexión está lenta. Puedes esperar o seguir con la clase mientras carga. "}
            {estado === "error" && (
              <button type="button" onClick={reintentar} style={{ minHeight: 44, padding: "0 4px", border: 0, background: "none", color: "#1F5345", font: "inherit", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 4, cursor: "pointer" }}>
                Reintentar
              </button>
            )}
          </p>
        )}
      </div>
    </div>
  );
}
