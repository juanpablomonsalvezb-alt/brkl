// Hoja de borrador digital táctil/mouse + apuntes rápidos para Matemática y Ciencias (Punto 6).
import { useEffect, useRef, useState } from "react";
import { Eraser, PenTool, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  titulo?: string;
}

export default function BorradorDigital({ titulo = "Hoja de borrador" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dibujandoRef = useRef(false);
  const [modo, setModo] = useState<"lapiz" | "goma">("lapiz");
  const [notas, setNotas] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const puntoDeEvento = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const iniciar = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    dibujandoRef.current = true;
    const { x, y } = puntoDeEvento(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const mover = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dibujandoRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const { x, y } = puntoDeEvento(e);
    const styles = getComputedStyle(document.documentElement);
    const ink = styles.getPropertyValue("--vx-ink").trim() || "currentColor";
    ctx.globalCompositeOperation = modo === "goma" ? "destination-out" : "source-over";
    ctx.strokeStyle = ink;
    ctx.lineWidth = modo === "goma" ? 18 : 2.5;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const terminar = () => {
    dibujandoRef.current = false;
  };

  const limpiar = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setNotas("");
  };

  return (
    <section className="rounded-2xl border border-(--vx-line) bg-(--vx-card) p-4 space-y-3" aria-label={titulo}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-(--vx-ink)">{titulo}</p>
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            size="sm"
            variant={modo === "lapiz" ? "default" : "outline"}
            onClick={() => setModo("lapiz")}
          >
            <PenTool className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
            Lápiz
          </Button>
          <Button
            type="button"
            size="sm"
            variant={modo === "goma" ? "default" : "outline"}
            onClick={() => setModo("goma")}
          >
            <Eraser className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
            Goma
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={limpiar}>
            <Trash2 className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
            Limpiar
          </Button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={640}
        height={220}
        onPointerDown={iniciar}
        onPointerMove={mover}
        onPointerUp={terminar}
        onPointerLeave={terminar}
        className="w-full h-44 rounded-xl border border-dashed border-(--vx-line-strong) bg-(--vx-bg) touch-none cursor-crosshair"
        aria-label="Área de dibujo libre para cálculos y esquemas"
      />

      <textarea
        value={notas}
        onChange={(e) => setNotas(e.target.value)}
        rows={2}
        placeholder="Apuntes rápidos o cálculos en texto (no se envían al profesor)…"
        aria-label="Apuntes rápidos del borrador"
        className="w-full rounded-xl border border-(--vx-line) bg-(--vx-bg) px-3 py-2 text-xs font-mono text-(--vx-ink) placeholder:text-(--vx-muted)"
      />
    </section>
  );
}
