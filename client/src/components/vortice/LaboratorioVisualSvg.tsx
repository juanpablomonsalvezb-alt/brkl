// Laboratorios SVG interactivos manipulables (Punto 6):
// 1) Fracciones y decimales  2) Recta numérica  3) Función lineal y = mx + b  4) Gráfico de barras
// 100 % determinista, accesible por teclado/deslizadores y estilizado con tokens --vx-*.
import { useState } from "react";
import { Button } from "@/components/ui/button";

export type ModoLaboratorioSvg = "fracciones" | "recta" | "lineal" | "barras";

interface Props {
  modoInicial?: ModoLaboratorioSvg;
}

export default function LaboratorioVisualSvg({ modoInicial = "fracciones" }: Props) {
  const [modo, setModo] = useState<ModoLaboratorioSvg>(modoInicial);

  // Fracciones
  const [num, setNum] = useState(3);
  const [den, setDen] = useState(4);

  // Recta numérica
  const [puntoA, setPuntoA] = useState(-3);
  const [puntoB, setPuntoB] = useState(4);

  // Función lineal y = m x + b
  const [pendiente, setPendiente] = useState(1);
  const [intercepto, setIntercepto] = useState(1);

  // Gráfico de barras
  const [barras, setBarras] = useState([4, 7, 5, 8]);

  const decimal = (num / den).toLocaleString("es-CL", { maximumFractionDigits: 3 });
  const porcentaje = Math.round((num / den) * 100);

  const mapX = (x: number) => 160 + x * 24;
  const mapY = (y: number) => 110 - y * 18;
  const x1 = -5;
  const x2 = 5;
  const y1 = pendiente * x1 + intercepto;
  const y2 = pendiente * x2 + intercepto;

  const totalBarras = barras.reduce((a, b) => a + b, 0);
  const promedioBarras = (totalBarras / barras.length).toLocaleString("es-CL", { maximumFractionDigits: 2 });

  return (
    <section className="rounded-2xl border border-(--vx-line) bg-(--vx-card) p-4 space-y-4" aria-label="Laboratorio visual interactivo">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-(--vx-ink)">Laboratorio visual interactivo</p>
          <p className="text-xs text-(--vx-ink-soft)">Mueve los controles para ver cómo cambian las representaciones en vivo.</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {([
            ["fracciones", "Fracciones"],
            ["recta", "Recta numérica"],
            ["lineal", "Recta y = mx + b"],
            ["barras", "Gráfico de barras"],
          ] as const).map(([id, label]) => (
            <Button
              key={id}
              type="button"
              size="sm"
              variant={modo === id ? "default" : "outline"}
              onClick={() => setModo(id)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {modo === "fracciones" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <label className="space-y-1">
              <span className="text-xs text-(--vx-ink-soft)">Numerador: <strong className="text-(--vx-ink)">{num}</strong></span>
              <input type="range" min={0} max={den} value={Math.min(num, den)} onChange={(e) => setNum(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <span className="text-xs text-(--vx-ink-soft)">Denominador: <strong className="text-(--vx-ink)">{den}</strong></span>
              <input
                type="range"
                min={1}
                max={12}
                value={den}
                onChange={(e) => {
                  const nextDen = Number(e.target.value);
                  setDen(nextDen);
                  if (num > nextDen) setNum(nextDen);
                }}
                className="w-full"
              />
            </label>
          </div>
          <svg viewBox="0 0 360 72" className="w-full h-auto rounded-xl bg-(--vx-surface) p-2" role="img" aria-label={`Barra dividida en ${den} partes con ${num} sombreadas`}>
            {Array.from({ length: den }, (_, i) => {
              const w = 320 / den;
              const llena = i < num;
              return (
                <rect
                  key={i}
                  x={20 + i * w}
                  y={16}
                  width={Math.max(4, w - 3)}
                  height={40}
                  rx={6}
                  fill={llena ? "var(--vx-primary)" : "var(--vx-card)"}
                  stroke="var(--vx-line-strong)"
                  strokeWidth={1.5}
                />
              );
            })}
          </svg>
          <p className="text-xs font-mono text-(--vx-ink)">
            Fracción: {num}/{den} · Decimal: {decimal} · Porcentaje aproximado: {porcentaje} %
          </p>
        </div>
      )}

      {modo === "recta" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <label className="space-y-1">
              <span className="text-xs text-(--vx-ink-soft)">Punto A: <strong className="text-(--vx-ink)">{puntoA}</strong></span>
              <input type="range" min={-8} max={8} value={puntoA} onChange={(e) => setPuntoA(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <span className="text-xs text-(--vx-ink-soft)">Punto B: <strong className="text-(--vx-ink)">{puntoB}</strong></span>
              <input type="range" min={-8} max={8} value={puntoB} onChange={(e) => setPuntoB(Number(e.target.value))} className="w-full" />
            </label>
          </div>
          <svg viewBox="0 0 380 84" className="w-full h-auto rounded-xl bg-(--vx-surface)" role="img" aria-label={`Recta numérica con A en ${puntoA} y B en ${puntoB}`}>
            <line x1={20} y1={48} x2={360} y2={48} stroke="var(--vx-ink)" strokeWidth={2} />
            {Array.from({ length: 17 }, (_, i) => {
              const v = i - 8;
              const x = 190 + v * 20;
              return (
                <g key={v}>
                  <line x1={x} y1={42} x2={x} y2={54} stroke="var(--vx-ink-soft)" strokeWidth={v === 0 ? 2 : 1} />
                  {v % 2 === 0 && (
                    <text x={x} y={70} textAnchor="middle" fontSize="10" fill="var(--vx-ink-soft)">{v}</text>
                  )}
                </g>
              );
            })}
            <circle cx={190 + puntoA * 20} cy={48} r={7} fill="var(--vx-primary)" />
            <text x={190 + puntoA * 20} y={26} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--vx-primary)">A ({puntoA})</text>
            <circle cx={190 + puntoB * 20} cy={48} r={7} fill="var(--vx-naranja-text)" />
            <text x={190 + puntoB * 20} y={26} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--vx-naranja-text)">B ({puntoB})</text>
          </svg>
          <p className="text-xs font-mono text-(--vx-ink)">
            Distancia |B - A| = {Math.abs(puntoB - puntoA)} · Diferencia B - A = {puntoB - puntoA} · Comparación: {puntoA < puntoB ? "A < B" : puntoA > puntoB ? "A > B" : "A = B"}
          </p>
        </div>
      )}

      {modo === "lineal" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <label className="space-y-1">
              <span className="text-xs text-(--vx-ink-soft)">Pendiente (m): <strong className="text-(--vx-ink)">{pendiente}</strong></span>
              <input type="range" min={-3} max={3} step={0.5} value={pendiente} onChange={(e) => setPendiente(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <span className="text-xs text-(--vx-ink-soft)">Coeficiente de posición (b): <strong className="text-(--vx-ink)">{intercepto}</strong></span>
              <input type="range" min={-4} max={4} step={1} value={intercepto} onChange={(e) => setIntercepto(Number(e.target.value))} className="w-full" />
            </label>
          </div>
          <svg viewBox="0 0 320 220" className="w-full max-w-md h-auto rounded-xl bg-(--vx-surface)" role="img" aria-label={`Gráfico de la recta y = ${pendiente}x + ${intercepto}`}>
            <line x1={20} y1={110} x2={300} y2={110} stroke="var(--vx-line-strong)" strokeWidth={1.5} />
            <line x1={160} y1={15} x2={160} y2={205} stroke="var(--vx-line-strong)" strokeWidth={1.5} />
            <line x1={mapX(x1)} y1={mapY(y1)} x2={mapX(x2)} y2={mapY(y2)} stroke="var(--vx-primary)" strokeWidth={2.5} />
            <circle cx={mapX(0)} cy={mapY(intercepto)} r={5} fill="var(--vx-naranja-text)" />
            <text x={mapX(0) + 8} y={mapY(intercepto) - 6} fontSize="11" fill="var(--vx-ink)">(0, {intercepto})</text>
          </svg>
          <p className="text-xs font-mono text-(--vx-ink)">
            Ecuación: y = {pendiente}x {intercepto >= 0 ? `+ ${intercepto}` : `- ${Math.abs(intercepto)}`} · {pendiente > 0 ? "Creciente" : pendiente < 0 ? "Decreciente" : "Constante"}
          </p>
        </div>
      )}

      {modo === "barras" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {barras.map((val, idx) => (
              <label key={idx} className="space-y-1">
                <span className="text-(--vx-ink-soft)">Dato {idx + 1}: <strong className="text-(--vx-ink)">{val}</strong></span>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={val}
                  onChange={(e) => setBarras((prev) => prev.map((v, i) => (i === idx ? Number(e.target.value) : v)))}
                  className="w-full"
                />
              </label>
            ))}
          </div>
          <svg viewBox="0 0 320 150" className="w-full max-w-md h-auto rounded-xl bg-(--vx-surface)" role="img" aria-label="Gráfico de barras interactivo">
            <line x1={25} y1={125} x2={300} y2={125} stroke="var(--vx-ink-soft)" strokeWidth={1.5} />
            {barras.map((val, idx) => {
              const h = val * 10;
              const x = 45 + idx * 65;
              return (
                <g key={idx}>
                  <rect x={x} y={125 - h} width={38} height={h} rx={5} fill="var(--vx-primary)" />
                  <text x={x + 19} y={120 - h} textAnchor="middle" fontSize="11" fill="var(--vx-ink)">{val}</text>
                  <text x={x + 19} y={142} textAnchor="middle" fontSize="11" fill="var(--vx-ink-soft)">D{idx + 1}</text>
                </g>
              );
            })}
          </svg>
          <p className="text-xs font-mono text-(--vx-ink)">
            Total: {totalBarras} · Promedio (media): {promedioBarras} · Máximo: {Math.max(...barras)}
          </p>
        </div>
      )}
    </section>
  );
}
