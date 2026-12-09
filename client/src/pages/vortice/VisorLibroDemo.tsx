import { Suspense, lazy, useState } from "react";
import { obtenerLibroMineducParaOa } from "@/data/libros-mineduc/registroMineduc";

const VisorLibro = lazy(() => import("@/components/vortice/VisorLibro"));

const LECCIONES_DEMO = [
  { oaId: "mat-7b-oa1", label: "Módulo 1 · Números enteros (pp. 8-24)" },
  { oaId: "mat-7b-oa3", label: "Módulo 1 · Fracciones y decimales (pp. 25-39)" },
  { oaId: "mat-7b-oa4", label: "Módulo 1 · Porcentajes (pp. 40-47)" },
  { oaId: "mat-7b-oa6", label: "Módulo 2 · Lenguaje algebraico (pp. 52-57)" },
  { oaId: "mat-7b-oa8", label: "Módulo 2 · Relaciones proporcionales (pp. 58-71)" },
  { oaId: "mat-7b-oa14", label: "Módulo 3 · Posición y desplazamiento (pp. 76-82)" },
  { oaId: "mat-7b-oa11", label: "Módulo 3 · Círculo y circunferencia (pp. 83-93)" },
  { oaId: "mat-7b-oa16", label: "Módulo 4 · Datos y gráficos (pp. 118-129)" },
  { oaId: "mat-7b-oa18", label: "Módulo 4 · Probabilidad (pp. 130-137)" },
];

export default function VisorLibroDemo() {
  const [oaId, setOaId] = useState("mat-7b-oa1");
  const resuelto = obtenerLibroMineducParaOa(oaId);

  return (
    <div style={{ minHeight: "100vh", background: "#FAF8F5", padding: "18px 20px", fontFamily: '"Instrument Sans", system-ui, sans-serif' }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            background: "#FFFFFF",
            border: "1px solid #DDD7CC",
            borderRadius: 14,
            padding: "12px 16px",
          }}
        >
          <div>
            <p style={{ margin: 0, fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#B8531E" }}>
              Prototipo local · Solo desarrollo (PDF no incluido en el repositorio)
            </p>
            <h1 style={{ margin: "2px 0 0", fontFamily: '"Newsreader", Georgia, serif', fontSize: 20, color: "#14171F" }}>
              Visor de Libro Escolar · Matemática 7.º Básico (Opción C)
            </h1>
          </div>
          <label htmlFor="vl-demo-leccion" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: "#1F2430" }}>
            Lección activa:
            <select
              id="vl-demo-leccion"
              name="leccionActiva"
              value={oaId}
              onChange={(e) => setOaId(e.target.value)}
              style={{
                padding: "7px 12px",
                borderRadius: 10,
                border: "1px solid #CFC8BA",
                background: "#FAF8F5",
                color: "#14171F",
                fontSize: 13,
                fontWeight: 600,
                maxWidth: "100%",
              }}
            >
              {LECCIONES_DEMO.map((l) => (
                <option key={l.oaId} value={l.oaId}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {resuelto && (
          <Suspense fallback={<div style={{ padding: 24 }}>Cargando visor...</div>}>
            <VisorLibro
              pdfUrl={resuelto.pdfUrlEfectiva}
              enlaceOficial={resuelto.libro.enlaceOficial}
              titulo={resuelto.libro.titulo}
              subtituloLibro={resuelto.libro.editorial}
              unidadActual={resuelto.rango.unidad}
              leccionActual={resuelto.rango.leccion}
              paginaInicial={resuelto.rango.desde}
              paginaFinal={resuelto.rango.hasta}
              paginasImpresas={resuelto.libro.paginasImpresas}
              desfase={resuelto.libro.desfase}
              subtemas={resuelto.rango.subtemas}
              unidades={resuelto.libro.unidades}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
}
