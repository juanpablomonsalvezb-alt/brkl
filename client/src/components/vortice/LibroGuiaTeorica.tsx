// Vista previa directa del capítulo modelo Modo Libro (Matemática 5.º Básico · Cap. 8 · OA 7).
// Reutiliza exactamente el componente oficial GuiaEstudioModulo para evitar duplicación.
import { useLocation } from "wouter";
import GuiaEstudioModulo from "@/components/vortice/GuiaEstudioModulo";
import type { LeccionUniversalPiloto } from "@shared/aulaUniversal";

const LECCION_DEMO_OA7 = {
  oaId: "oa7",
  codigo: "OA 7",
  titulo: "Fracciones equivalentes",
  modulo: "Unidad 2 · Números y fracciones",
  prioridad: "nucleo_examen",
  objetivo: "Demostrar comprensión de las fracciones propias equivalentes y su comparación.",
  tiempoEstimadoMin: 12,
  vocabulario: [],
  microTramos: [],
  ejemploResuelto: { titulo: "", pasos: [], errorFrecuente: "" },
  puertaSugerida: "explorar",
  puertas: {} as LeccionUniversalPiloto["puertas"],
  apoyos: { mapaMental: [], infografiaResumen: [], tarjetas: [] },
  preguntaDiagnostico: { id: "demo", enunciado: "", alternativas: [] },
  ejerciciosPractica: [] as unknown as LeccionUniversalPiloto["ejerciciosPractica"],
  ejerciciosComprobacion: [] as unknown as LeccionUniversalPiloto["ejerciciosComprobacion"],
} as LeccionUniversalPiloto;

export default function LibroGuiaTeorica() {
  const [, navigate] = useLocation();
  return (
    <GuiaEstudioModulo
      curso="5.º Básico"
      asignatura="Matemática"
      modulo="Unidad 2 · Números y fracciones"
      lecciones={[LECCION_DEMO_OA7]}
      oaActualId="oa7"
      onVolverAula={() => navigate("/vortice/aula")}
      onIrAlAula={() => navigate("/vortice/aula/oa7")}
    />
  );
}
