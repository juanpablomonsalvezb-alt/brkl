// Centro de Preparación para Exámenes Libres MINEDUC (Puntos 1, 2, 5 y 6):
// - Simulador de Examen Libre con marcador de dudas, borrador digital y Ruta de rescate automática.
// - Modo "Repasar mis errores" (Wrong Answer Mode).
// - Diagnóstico puente entre cursos (cápsulas de nivelación).
// - Laboratorios SVG interactivos y borrador digital.
import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Flag, PenTool, RotateCcw, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BorradorDigital from "@/components/vortice/BorradorDigital";
import DiagnosticoPuentePanel from "@/components/vortice/DiagnosticoPuentePanel";
import EjercicioInteractivo from "@/components/vortice/EjercicioInteractivo";
import LaboratorioVisualSvg from "@/components/vortice/LaboratorioVisualSvg";
import RepasarErroresPanel from "@/components/vortice/RepasarErroresPanel";
import StateBlock from "@/components/vortice/StateBlock";
import { VorticeShell } from "@/components/vortice/VorticeShell";
import type { RespuestaInteractiva } from "@shared/ejerciciosInteractivos";
import type {
  EnsayoDisponibleDTO,
  NivelPreparacionExamen,
  ResultadoSimuladorDTO,
  SesionSimuladorDTO,
} from "@shared/simuladorExamen";
import { SinSesion } from "./SinSesion";
import { useInicioDatos } from "./useInicioDatos";
import "./vortice.css";

const ETIQUETA_PREPARACION: Record<NivelPreparacionExamen, string> = {
  listo: "Listo para rendir",
  en_camino: "En camino",
  inicial: "Etapa inicial",
};

function formatoReloj(seg: number): string {
  const s = Math.max(0, Math.floor(seg));
  const min = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(min).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export default function VorticeSimulador() {
  const datos = useInicioDatos();
  const [pestana, setPestana] = useState<"simulador" | "errores" | "puente" | "laboratorio">("simulador");
  const [cantidad, setCantidad] = useState<10 | 15 | 25>(15);
  const [sesion, setSesion] = useState<SesionSimuladorDTO | null>(null);
  const [indice, setIndice] = useState(0);
  const [respuestas, setRespuestas] = useState<Record<string, RespuestaInteractiva>>({});
  const [marcadas, setMarcadas] = useState<Record<string, boolean>>({});
  const [verBorrador, setVerBorrador] = useState(false);
  const [segundosRestantes, setSegundosRestantes] = useState<number | null>(null);
  const [resultado, setResultado] = useState<ResultadoSimuladorDTO | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const ensayosQuery = useQuery<{ ensayos: EnsayoDisponibleDTO[] }>({
    queryKey: ["/api/vortice/simulador/disponibles"],
    queryFn: async () => {
      const res = await fetch("/api/vortice/simulador/disponibles", { credentials: "include" });
      if (!res.ok) throw new Error("No pudimos cargar los ensayos disponibles.");
      return res.json();
    },
    enabled: datos.sesion,
    retry: false,
  });

  const iniciarMutation = useMutation({
    mutationFn: async (dominioId: string) => {
      const res = await fetch("/api/vortice/simulador/iniciar", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dominioId, cantidad }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.message ?? "No pudimos iniciar el ensayo.");
      return json as SesionSimuladorDTO;
    },
    onSuccess: (s) => {
      setErrorMsg(null);
      setSesion(s);
      setResultado(null);
      setIndice(0);
      setRespuestas({});
      setMarcadas({});
      setSegundosRestantes(s.modoCalmo ? null : s.duracionSugeridaMin * 60);
    },
    onError: (err) => setErrorMsg((err as Error).message),
  });

  const corregirMutation = useMutation({
    mutationFn: async () => {
      if (!sesion) throw new Error("No hay ensayo activo.");
      const respuestasLimpias = Object.fromEntries(
        Object.entries(respuestas).filter(([, val]) =>
          Array.isArray(val) ? val.length >= 2 : typeof val === "string" && val.trim().length > 0,
        ),
      ) as Record<string, RespuestaInteractiva>;
      const res = await fetch("/api/vortice/simulador/corregir", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dominioId: sesion.dominioId,
          preguntaIds: sesion.preguntas.map((p) => p.preguntaId),
          respuestas: respuestasLimpias,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.message ?? "No pudimos corregir tu ensayo.");
      return json as ResultadoSimuladorDTO;
    },
    onSuccess: (res) => {
      setErrorMsg(null);
      setResultado(res);
      setSesion(null);
      setSegundosRestantes(null);
    },
    onError: (err) => setErrorMsg((err as Error).message),
  });

  useEffect(() => {
    if (segundosRestantes === null || !sesion) return;
    if (segundosRestantes <= 0) return;
    const t = setInterval(() => {
      setSegundosRestantes((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [segundosRestantes, sesion]);

  if (!datos.sesion) return <SinSesion cargando={datos.usuario.isLoading} />;

  const nombre = datos.usuario.data?.firstName || datos.usuario.data?.name?.split(" ")[0] || null;
  const ov = datos.overview.data;
  const nivel = ov?.level;
  const ensayos = ensayosQuery.data?.ensayos ?? [];
  const actual = sesion?.preguntas[indice] ?? null;

  return (
    <VorticeShell
      variante="estudiante"
      activo="simulador"
      nombre={nombre}
      detalle={nivel?.name ?? "Sin curso asignado"}
      tramo={ov?.track}
      salirHref={datos.salir}
    >
      <div className="vx-pagina space-y-5">
        <div>
          <h1 className="vx-titulo">Ensayos y refuerzo</h1>
          <p className="text-sm text-(--vx-ink-soft) mt-1">
            Practica en formato Examen Libre MINEDUC, repasa tus errores recientes, nivela bases de años anteriores y experimenta en el laboratorio visual.
          </p>
        </div>

        <Tabs value={pestana} onValueChange={(v) => setPestana(v as typeof pestana)}>
          <TabsList className="grid h-auto w-full grid-cols-2 sm:grid-cols-4 rounded-xl bg-(--vx-surface) border border-(--vx-line) p-1 gap-1">
            <TabsTrigger value="simulador" className="rounded-lg py-1.5 text-sm">Ensayo MINEDUC</TabsTrigger>
            <TabsTrigger value="errores" className="rounded-lg py-1.5 text-sm">Repasar errores</TabsTrigger>
            <TabsTrigger value="puente" className="rounded-lg py-1.5 text-sm">Diagnóstico puente</TabsTrigger>
            <TabsTrigger value="laboratorio" className="rounded-lg py-1.5 text-sm">Laboratorio visual</TabsTrigger>
          </TabsList>

          <TabsContent value="simulador" className="mt-4 space-y-4">
            {errorMsg && (
              <p role="alert" className="rounded-xl border border-(--vx-rojo) bg-(--vx-naranja-soft) px-4 py-2.5 text-sm text-(--vx-ink)">
                {errorMsg}
              </p>
            )}

            {sesion && actual ? (
              <section className="vx-card space-y-4" aria-label="Ensayo en curso">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono text-(--vx-primary)">{sesion.nombre}</p>
                    <h2 className="text-base font-semibold text-(--vx-ink)">
                      Pregunta {indice + 1} de {sesion.preguntas.length} · {actual.oaCodigo}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {!sesion.modoCalmo && segundosRestantes !== null && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-(--vx-line) bg-(--vx-surface) px-3 py-1 text-xs font-mono text-(--vx-ink)">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {formatoReloj(segundosRestantes)}
                      </span>
                    )}
                    <Button
                      type="button"
                      size="sm"
                      variant={marcadas[actual.preguntaId] ? "default" : "outline"}
                      onClick={() => setMarcadas((prev) => ({ ...prev, [actual.preguntaId]: !prev[actual.preguntaId] }))}
                    >
                      <Flag className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                      {marcadas[actual.preguntaId] ? "Marcada" : "Marcar duda"}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={verBorrador ? "default" : "outline"}
                      onClick={() => setVerBorrador((v) => !v)}
                    >
                      <PenTool className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                      Borrador
                    </Button>
                  </div>
                </div>

                {/* Navegador rápido de preguntas */}
                <div className="flex flex-wrap gap-1.5" role="navigation" aria-label="Navegar preguntas del ensayo">
                  {sesion.preguntas.map((q, k) => {
                    const respondida = respuestas[q.preguntaId] !== undefined;
                    const marcada = Boolean(marcadas[q.preguntaId]);
                    return (
                      <button
                        key={q.preguntaId}
                        type="button"
                        onClick={() => setIndice(k)}
                        aria-current={k === indice ? "step" : undefined}
                        className={`w-8 h-8 rounded-lg text-xs font-mono border transition ${
                          k === indice
                            ? "border-(--vx-primary) bg-(--vx-primary) text-white font-semibold"
                            : marcada
                              ? "border-(--vx-naranja) bg-(--vx-naranja-soft) text-(--vx-ink)"
                              : respondida
                                ? "border-(--vx-primary) bg-(--vx-acento-soft) text-(--vx-primary)"
                                : "border-(--vx-line) bg-(--vx-bg) text-(--vx-ink-soft)"
                        }`}
                      >
                        {k + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-(--vx-line) bg-(--vx-bg) p-4 space-y-3">
                  <p className="text-sm font-medium text-(--vx-ink)">{actual.ejercicio.enunciado}</p>
                  <EjercicioInteractivo
                    ejercicio={actual.ejercicio}
                    valor={respuestas[actual.preguntaId]}
                    onChange={(val) =>
                      setRespuestas((prev) => {
                        if (typeof val === "string" && val.trim() === "") {
                          const { [actual.preguntaId]: _, ...rest } = prev;
                          return rest;
                        }
                        return { ...prev, [actual.preguntaId]: val };
                      })
                    }
                  />
                </div>

                {verBorrador && <BorradorDigital titulo="Hoja de borrador del ensayo" />}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <Button type="button" variant="outline" disabled={indice === 0} onClick={() => setIndice((i) => i - 1)}>
                    <ArrowLeft className="w-4 h-4 mr-1" aria-hidden="true" /> Anterior
                  </Button>
                  <div className="flex items-center gap-2">
                    {indice < sesion.preguntas.length - 1 ? (
                      <Button type="button" onClick={() => setIndice((i) => i + 1)}>
                        Siguiente <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        disabled={corregirMutation.isPending}
                        onClick={() => corregirMutation.mutate()}
                      >
                        <CheckCircle2 className="w-4 h-4 mr-1.5" aria-hidden="true" />
                        {corregirMutation.isPending ? "Corrigiendo ensayo…" : "Entregar y ver Ruta de rescate"}
                      </Button>
                    )}
                  </div>
                </div>
              </section>
            ) : resultado ? (
              <section className="vx-card space-y-4" aria-label="Resultado del ensayo y Ruta de rescate">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-(--vx-primary)">{resultado.nombre}</p>
                    <h2 className="text-xl font-semibold text-(--vx-ink)">
                      Nota estimada: {resultado.nota.toLocaleString("es-CL", { minimumFractionDigits: 1 })}
                    </h2>
                    <p className="text-sm text-(--vx-ink)">
                      {resultado.correctas} de {resultado.total} correctas ({resultado.porcentaje} %). Escala de 1 a 7 con 60 % de exigencia; es una referencia, no la nota oficial.
                    </p>
                    <p className="text-xs text-(--vx-ink-soft)">
                      Umbral de referencia: {resultado.umbralAprobacion} % · Estado: {ETIQUETA_PREPARACION[resultado.nivelPreparacion]}
                    </p>
                  </div>
                  <Button type="button" variant="outline" onClick={() => setResultado(null)}>
                    <RotateCcw className="w-4 h-4 mr-1.5" aria-hidden="true" /> Hacer otro ensayo
                  </Button>
                </div>

                {resultado.rutaRescate.length === 0 ? (
                  <div className="rounded-xl border border-(--vx-primary) bg-(--vx-acento-soft) p-4 text-sm text-(--vx-ink)">
                    Excelente resultado: no aparecieron temas pendientes en este ensayo.
                  </div>
                ) : (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-(--vx-ink) flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-(--vx-primary)" aria-hidden="true" />
                      Tu Ruta de rescate personalizada ({resultado.rutaRescate.length} tema(s) a reforzar)
                    </h3>
                    {resultado.rutaRescate.map((item) => (
                      <article
                        key={item.itemId}
                        className="rounded-xl border border-(--vx-line) bg-(--vx-bg) p-4 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <p className="text-xs font-mono text-(--vx-primary)">
                            {item.oaCodigo} · Prioridad {item.prioridad} · {item.correctas}/{item.total} correctas
                          </p>
                          <p className="text-sm font-medium text-(--vx-ink)">{item.oaTitulo}</p>
                          {item.errorFrecuente && (
                            <p className="text-xs text-(--vx-ink-soft)">Revisa especialmente: {item.errorFrecuente}</p>
                          )}
                        </div>
                        <Link href={item.aulaHref} className="vx-btn-ghost">
                          Reforzar en el Aula <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            ) : (
              <section className="vx-card space-y-4" aria-label="Seleccionar ensayo">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-semibold text-(--vx-ink)">Simulador de Examen Libre MINEDUC</h2>
                    <p className="text-xs text-(--vx-ink-soft)">
                      Elige el largo del ensayo y la asignatura. Al terminar verás tu nivel de preparación y tu Ruta de rescate automática.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-(--vx-ink-soft)">Preguntas:</span>
                    {([10, 15, 25] as const).map((n) => (
                      <Button key={n} type="button" size="sm" variant={cantidad === n ? "default" : "outline"} onClick={() => setCantidad(n)}>
                        {n}
                      </Button>
                    ))}
                  </div>
                </div>

                {ensayosQuery.isLoading ? (
                  <StateBlock tipo="cargando" filas={2} />
                ) : ensayosQuery.isError ? (
                  <StateBlock tipo="error" texto="No pudimos cargar los ensayos disponibles." onReintentar={() => ensayosQuery.refetch()} />
                ) : ensayos.length === 0 ? (
                  <StateBlock
                    tipo="vacio"
                    texto="Aún no hay bancos de preguntas publicados para tus asignaturas. En cuanto se carguen aparecerán aquí tus ensayos."
                  />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {ensayos.map((e) => (
                      <article key={e.dominioId} className="rounded-xl border border-(--vx-line) bg-(--vx-bg) p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-mono text-(--vx-primary)">
                              {[e.nivel, e.asignatura].filter(Boolean).join(" · ") || "Ensayo oficial"}
                            </p>
                            <h3 className="text-sm font-semibold text-(--vx-ink)">{e.nombre}</h3>
                          </div>
                          <span className="rounded-full border border-(--vx-line) bg-(--vx-surface) px-2.5 py-0.5 text-xs font-medium text-(--vx-ink)">
                            {ETIQUETA_PREPARACION[e.nivelPreparacion]}
                          </span>
                        </div>
                        <p className="text-xs text-(--vx-ink-soft)">
                          Preparación actual: <strong className="text-(--vx-ink)">{e.porcentajePreparacion} %</strong> ({e.oasDominados} de {e.totalOas} OAs dominados · {e.totalPreguntasDisponibles} preguntas en banco).
                        </p>
                        <Button
                          type="button"
                          size="sm"
                          disabled={iniciarMutation.isPending}
                          onClick={() => iniciarMutation.mutate(e.dominioId)}
                        >
                          {iniciarMutation.isPending ? "Preparando ensayo…" : "Comenzar ensayo"}
                        </Button>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}
          </TabsContent>

          <TabsContent value="errores" className="mt-4">
            <section className="vx-card space-y-3">
              <header><h2>Repasar mis errores</h2></header>
              <RepasarErroresPanel />
            </section>
          </TabsContent>

          <TabsContent value="puente" className="mt-4">
            <section className="vx-card space-y-3">
              <header><h2>Diagnóstico puente entre cursos</h2></header>
              <DiagnosticoPuentePanel levelId={nivel?.id} />
            </section>
          </TabsContent>

          <TabsContent value="laboratorio" className="mt-4 space-y-4">
            <LaboratorioVisualSvg />
            <BorradorDigital titulo="Pizarrón y borrador de práctica" />
          </TabsContent>
        </Tabs>
      </div>
    </VorticeShell>
  );
}
