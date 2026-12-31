// Vista «Mis conocimientos» (M3): constelación conectada de los contenidos del piloto
// + alternativa accesible en lista + sugerencia determinista («Te sugerimos…», sin IA ni candados).
// Nunca mezcla lentes: completar un video/lectura no enciende una estrella; solo practicar y comprobar sin pistas.
import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useInicioDatos } from "./useInicioDatos";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Lock,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import StateBlock from "@/components/vortice/StateBlock";
import StatusTag from "@/components/vortice/StatusTag";
import { VorticeShell } from "@/components/vortice/VorticeShell";
import type {
  AristaMapa,
  EstadoVisualMapa,
  NodoMapa,
  RecomendacionMapa,
  ResumenMapaConocimiento,
} from "@shared/mapaConocimiento";
import type { ResumenEvaluacionMapa } from "@shared/cruceEvaluacionMapa";
import type { ItemRetencionProgramado } from "@shared/retencionMapa";
import "./vortice.css";

interface PreguntaRetencionItem {
  preguntaVersionId: string;
  preguntaId: string;
  enunciado: string;
  opciones: Array<{ id: string; texto: string }>;
}

interface ItemRetencionConPregunta extends ItemRetencionProgramado {
  pregunta: PreguntaRetencionItem | null;
}

interface MapaConocimientoResponse {
  disponible: boolean;
  dominioId: string;
  dominioNombre: string | null;
  politicaActiva: boolean;
  tieneEvidencia: boolean;
  nodos: NodoMapa[];
  aristas: AristaMapa[];
  recomendacion: RecomendacionMapa | null;
  resumen: ResumenMapaConocimiento;
  retencion: {
    hoy: string;
    pendientesCount: number;
    pendientes: ItemRetencionConPregunta[];
    proximas: ItemRetencionProgramado[];
  };
  evaluacion: ResumenEvaluacionMapa | null;
}

// «mat-8b-oa1» se muestra como «OA1»: la asignatura ya está en pantalla.
const codigoCorto = (oaId: string) => (/oa\d+$/i.exec(oaId)?.[0] ?? oaId).toUpperCase();

const truncPct = (n: number) =>
  (Math.floor(n * 100) / 100).toLocaleString("es-CL", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

const POSICION_NODO_PILOTO: Record<string, { x: number; y: number; textoDebajo: boolean }> = {
  oa7: { x: 80, y: 120, textoDebajo: false },
  oa8: { x: 215, y: 55, textoDebajo: false },
  oa10: { x: 215, y: 185, textoDebajo: true },
  oa11: { x: 350, y: 185, textoDebajo: true },
  oa13: { x: 470, y: 120, textoDebajo: false },
};

interface DominioDisponibleItem {
  dominioId: string;
  nombre: string;
  levelSubjectId: string;
  levelId: string | null;
  nivel: string | null;
  asignatura: string | null;
}

function calcularLayoutGrafo(
  nodos: readonly NodoMapa[],
  aristas: readonly AristaMapa[],
): {
  posiciones: Map<string, { x: number; y: number; textoDebajo: boolean }>;
  width: number;
  height: number;
} {
  const posiciones = new Map<string, { x: number; y: number; textoDebajo: boolean }>();
  if (nodos.length === 0) return { posiciones, width: 550, height: 245 };

  // Conserva el trazado clásico del piloto de 5 OAs cuando todos los nodos pertenecen al conjunto piloto.
  const esPilotoClasico = nodos.length <= 5 && nodos.every((n) => Object.hasOwn(POSICION_NODO_PILOTO, n.oaId));
  if (esPilotoClasico) {
    for (const n of nodos) {
      posiciones.set(n.itemId, POSICION_NODO_PILOTO[n.oaId]);
    }
    return { posiciones, width: 550, height: 245 };
  }

  // Layout topológico dinámico por capas de prerrequisitos para cualquier dominio multi-curso (1 a N OAs).
  const prereqsDe = new Map<string, string[]>();
  const hijosDe = new Map<string, string[]>();
  const idsValidos = new Set(nodos.map((n) => n.itemId));
  for (const n of nodos) {
    prereqsDe.set(n.itemId, []);
    hijosDe.set(n.itemId, []);
  }
  for (const a of aristas) {
    if (!idsValidos.has(a.itemId) || !idsValidos.has(a.prerequisiteItemId)) continue;
    prereqsDe.get(a.itemId)!.push(a.prerequisiteItemId);
    hijosDe.get(a.prerequisiteItemId)!.push(a.itemId);
  }

  const capa = new Map<string, number>();
  const grado = new Map<string, number>();
  const cola: string[] = [];
  for (const n of nodos) {
    const g = prereqsDe.get(n.itemId)!.length;
    grado.set(n.itemId, g);
    if (g === 0) {
      capa.set(n.itemId, 0);
      cola.push(n.itemId);
    }
  }
  while (cola.length > 0) {
    const actual = cola.shift()!;
    const cActual = capa.get(actual) ?? 0;
    for (const hijo of hijosDe.get(actual) ?? []) {
      capa.set(hijo, Math.max(capa.get(hijo) ?? 0, cActual + 1));
      const nextG = (grado.get(hijo) ?? 1) - 1;
      grado.set(hijo, nextG);
      if (nextG === 0) cola.push(hijo);
    }
  }
  for (const n of nodos) {
    if (!capa.has(n.itemId)) capa.set(n.itemId, 0);
  }

  const columnas = new Map<number, NodoMapa[]>();
  for (const n of nodos) {
    const c = capa.get(n.itemId) ?? 0;
    const lista = columnas.get(c) ?? [];
    lista.push(n);
    columnas.set(c, lista);
  }

  const numCols = Math.max(1, ...Array.from(columnas.keys()).map((k) => k + 1));
  const maxPorCol = Math.max(1, ...Array.from(columnas.values()).map((arr) => arr.length));
  const stepX = 145;
  const stepY = 92;
  const padX = 80;
  const padY = 64;
  const width = Math.max(550, padX * 2 + Math.max(0, numCols - 1) * stepX);
  const height = Math.max(245, padY * 2 + Math.max(0, maxPorCol - 1) * stepY);

  for (const [colIdx, grupo] of Array.from(columnas.entries())) {
    const x = numCols === 1 ? width / 2 : padX + colIdx * ((width - padX * 2) / (numCols - 1));
    const totalAltoGrupo = (grupo.length - 1) * stepY;
    const startY = height / 2 - totalAltoGrupo / 2;
    grupo.forEach((nodo, idx) => {
      posiciones.set(nodo.itemId, {
        x,
        y: startY + idx * stepY,
        textoDebajo: idx >= grupo.length / 2 && grupo.length > 1,
      });
    });
  }

  return { posiciones, width, height };
}

const ESTILO_ESTADO: Record<
  EstadoVisualMapa,
  { fill: string; stroke: string; badgeClass: string; simbolo: string }
> = {
  dominado: {
    fill: "var(--vx-dorado)",
    stroke: "var(--vx-dorado-text)",
    badgeClass: "bg-(--vx-dorado-soft) text-(--vx-dorado-text) border-(--vx-dorado)/30",
    simbolo: "★",
  },
  por_comprobar: {
    fill: "var(--vx-naranja-soft)",
    stroke: "var(--vx-naranja-text)",
    badgeClass: "bg-(--vx-naranja-soft) text-(--vx-naranja-text) border-(--vx-naranja)/40",
    simbolo: "✦",
  },
  incierto: {
    fill: "var(--vx-violeta-soft)",
    stroke: "var(--vx-violeta)",
    badgeClass: "bg-(--vx-violeta-soft) text-(--vx-violeta) border-(--vx-violeta)/35",
    simbolo: "◐",
  },
  no_dominado: {
    fill: "var(--vx-naranja-soft)",
    stroke: "var(--vx-naranja-text)",
    badgeClass: "bg-(--vx-naranja-soft) text-(--vx-naranja-text) border-(--vx-rojo)/40",
    simbolo: "↺",
  },
  listo: {
    fill: "var(--vx-card)",
    stroke: "var(--vx-primary)",
    badgeClass: "bg-(--vx-card) text-(--vx-primary) border-(--vx-primary)/40",
    simbolo: "◎",
  },
  bloqueado: {
    fill: "var(--vx-surface)",
    stroke: "var(--vx-line-strong)",
    badgeClass: "bg-(--vx-surface) text-(--vx-ink-soft) border-(--vx-line)",
    simbolo: "·",
  },
};

function IconoEstado({ estadoVisual }: { estadoVisual: EstadoVisualMapa }) {
  if (estadoVisual === "dominado") return <CheckCircle2 className="w-4 h-4 text-(--vx-dorado-text) shrink-0" />;
  if (estadoVisual === "por_comprobar") return <Sparkles className="w-4 h-4 text-(--vx-naranja-text) shrink-0" />;
  if (estadoVisual === "no_dominado") return <RotateCcw className="w-4 h-4 text-(--vx-rojo) shrink-0" />;
  if (estadoVisual === "bloqueado") return <Lock className="w-4 h-4 text-(--vx-muted) shrink-0" />;
  return <Star className="w-4 h-4 text-(--vx-violeta) shrink-0" />;
}

export default function VorticeMapa() {
  const queryClient = useQueryClient();
  const inicio = useInicioDatos();
  const [dominioSeleccionado, setDominioSeleccionado] = useState<string | null>(
    () => (typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("dominio") : null),
  );

  const dominiosQuery = useQuery<{ dominios: DominioDisponibleItem[] }>({
    queryKey: ["/api/vortice/conocimiento/dominios"],
    queryFn: async () => {
      const res = await fetch("/api/vortice/conocimiento/dominios", { credentials: "include" });
      if (!res.ok) return { dominios: [] };
      return res.json();
    },
    retry: false,
  });

  const mapaQueryKey = dominioSeleccionado
    ? ["/api/vortice/conocimiento/mapa", dominioSeleccionado]
    : ["/api/vortice/conocimiento/mapa"];

  const mapaQuery = useQuery<MapaConocimientoResponse>({
    queryKey: mapaQueryKey,
    queryFn: async () => {
      const qs = dominioSeleccionado ? `?dominio=${encodeURIComponent(dominioSeleccionado)}` : "";
      const res = await fetch(`/api/vortice/conocimiento/mapa${qs}`, { credentials: "include" });
      if (res.status === 401) throw new Error("UNAUTHORIZED");
      if (!res.ok) throw new Error("No pudimos cargar el mapa");
      return res.json();
    },
    retry: false,
  });

  const data = mapaQuery.data;
  const nodos = data?.nodos ?? [];
  const dominiosDisponibles = dominiosQuery.data?.dominios ?? [];
  const layoutGrafo = useMemo(() => calcularLayoutGrafo(nodos, data?.aristas ?? []), [nodos, data?.aristas]);
  const [seleccionadoId, setSeleccionadoId] = useState<string | null>(null);
  // Solo bajo 1024 px: en escritorio el grafo se ve siempre (CSS).
  const [verGrafo, setVerGrafo] = useState(false);
  const [retencionIdx, setRetencionIdx] = useState(0);
  const [retencionOpcion, setRetencionOpcion] = useState<string | null>(null);
  const [retencionFeedback, setRetencionFeedback] = useState<{
    correcta: boolean;
    explicacion: string | null;
    nombre: string;
  } | null>(null);
  const [retencionError, setRetencionError] = useState<string | null>(null);

  const retencionMutation = useMutation({
    mutationFn: async (vars: {
      dominioId: string;
      oaId: string;
      preguntaId: string;
      opcionId: string;
      nombre: string;
    }) => {
      const res = await fetch("/api/vortice/conocimiento/retencion", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dominioId: vars.dominioId,
          oaId: vars.oaId,
          preguntaId: vars.preguntaId,
          opcionId: vars.opcionId,
          clientSubmissionId: crypto.randomUUID(),
        }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.message ?? "No pudimos registrar tu repaso");
      return {
        correcta: Boolean(json?.correcta),
        explicacion: typeof json?.explicacion === "string" ? json.explicacion : null,
        nombre: vars.nombre,
      };
    },
    onSuccess: async (res) => {
      setRetencionError(null);
      setRetencionFeedback(res);
      setRetencionOpcion(null);
      setRetencionIdx(0);
      await queryClient.invalidateQueries({ queryKey: ["/api/vortice/conocimiento/mapa"] });
    },
    onError: (err) => {
      setRetencionError((err as Error).message);
    },
  });

  useEffect(() => {
    if (!nodos.length) return;
    if (seleccionadoId && nodos.some((n) => n.itemId === seleccionadoId)) return;
    const pref =
      nodos.find((n) => n.itemId === data?.recomendacion?.itemId) ??
      nodos.find((n) => n.estadoVisual === "listo") ??
      nodos[0];
    setSeleccionadoId(pref?.itemId ?? null);
  }, [nodos, seleccionadoId, data?.recomendacion?.itemId]);

  if (mapaQuery.isError && (mapaQuery.error as Error).message === "UNAUTHORIZED") {
    return (
      <div className="vx-editorial min-h-screen flex items-center justify-center p-6">
        <Card className="vx-paper max-w-md w-full border-(--vx-line) shadow-none">
          <CardHeader>
            <span className="vx-kicker">Sesión requerida</span>
            <h1 className="vx-titulo">Lo que sé</h1>
            <CardDescription className="text-(--vx-ink-soft)">
              Necesitas entrar con tu cuenta para consultar tu mapa real de dominio.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/vortice" className="vx-btn-primary">
              Ir a Vórtice
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const nodoPorId = new Map(nodos.map((n) => [n.itemId, n]));
  const seleccionado = (seleccionadoId && nodoPorId.get(seleccionadoId)) || nodos[0] || null;
  const nodoRecomendado = nodos.find(
    (n) => n.itemId === data?.recomendacion?.itemId || n.oaId === data?.recomendacion?.oaId,
  );
  const destinoAula = seleccionado
    ? seleccionado.estadoVisual === "bloqueado" && seleccionado.faltantes[0]
      ? `/vortice/aula/${encodeURIComponent(seleccionado.faltantes[0].oaId)}`
      : `/vortice/aula/${encodeURIComponent(seleccionado.oaId)}`
    : "/vortice/aula";

  const nombreUsuario = inicio.usuario.data?.firstName || inicio.usuario.data?.name?.split(" ")[0] || null;
  const nivelUsuario = inicio.overview.data?.level?.name ?? "Lo que sé";

  return (
    <VorticeShell
      variante="estudiante"
      activo="saber"
      nombre={nombreUsuario}
      detalle={nivelUsuario}
      tramo={inicio.overview.data?.track}
      salirHref={inicio.salir}
      claseRaiz="vx vx-editorial"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="space-y-1">
          <h1 className="vx-titulo">Lo que sé</h1>
          <p className="text-[14.5px] leading-relaxed text-(--vx-ink-soft) max-w-[68ch] pt-1">
            Completar lecturas o videos ordena tu camino, pero <strong className="text-(--vx-ink) font-medium">no enciende estrellas</strong>. Las estrellas
            se confirman cuando practicas y compruebas sin pistas en dos ejercicios distintos.
            {!data?.tieneEvidencia && " Tu mapa se irá encendiendo desde tu primera práctica o comprobación."}
          </p>
        </div>
        {dominiosDisponibles.length > 1 && (
          <div className="flex flex-wrap items-center gap-2" role="navigation" aria-label="Elegir asignatura en el mapa">
            {dominiosDisponibles.map((dom) => {
              const activoDom = (dominioSeleccionado ?? data?.dominioId) === dom.dominioId;
              return (
                <button
                  key={dom.dominioId}
                  type="button"
                  onClick={() => {
                    setDominioSeleccionado(dom.dominioId);
                    setSeleccionadoId(null);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                    activoDom
                      ? "bg-(--vx-primary) text-white border-(--vx-primary)"
                      : "bg-(--vx-card) text-(--vx-ink) border-(--vx-line) hover:border-(--vx-primary)"
                  }`}
                >
                  {dom.nivel && dom.asignatura ? `${dom.nivel} · ${dom.asignatura}` : dom.nombre}
                </button>
              );
            })}
          </div>
        )}
        <div className="vx-pagina-acciones">
          <span className="vx-kicker">{data?.dominioNombre ?? "Mapa de conocimientos"}</span>
          <Link href="/vortice/aula" className="vx-btn-ghost">
            Ir al Aula
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {mapaQuery.isLoading ? (
          <StateBlock tipo="cargando" filas={4} />
        ) : mapaQuery.isError ? (
          <StateBlock tipo="error" texto="No pudimos cargar el mapa." onReintentar={() => mapaQuery.refetch()} />
        ) : !data?.disponible || nodos.length === 0 ? (
          <Card className="vx-paper border-(--vx-line) shadow-none">
            <CardContent className="py-4">
              <Empty className="border border-dashed border-(--vx-line) bg-(--vx-bg)/80 py-8 px-4">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Compass className="text-(--vx-primary)" />
                  </EmptyMedia>
                  <EmptyTitle className="vx-serif font-medium text-xl text-(--vx-ink)">
                    Mapa aún no disponible
                  </EmptyTitle>
                  <EmptyDescription>
                    Tu asignatura todavía no tiene mapa. Mientras tanto, sigue con tus lecciones en el Aula.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Link href="/vortice/aula" className="vx-btn-primary">
                    Ir a estudiar en el Aula
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </EmptyContent>
              </Empty>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Sugerencia determinista de siguiente paso */}
            {data.recomendacion && (
              <Card className="vx-paper">
                <CardContent className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="vx-kicker">Siguiente paso sugerido</div>
                    <p className="vx-serif font-medium text-lg sm:text-xl text-(--vx-ink) leading-snug">
                      {data.recomendacion.motivo}
                    </p>
                    <div className="vx-recomendacion-nombre">
                      <span>{nodoRecomendado?.nombre ?? codigoCorto(data.recomendacion.oaId)}</span>
                      <small>{codigoCorto(data.recomendacion.oaId)}</small>
                    </div>
                  </div>
                  <Link href={`/vortice/aula/${encodeURIComponent(data.recomendacion.oaId)}`} className="vx-btn-primary">
                    Continuar
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* Resumen de estados sin porcentajes ni notas */}
            <div className="flex flex-wrap gap-2" aria-label="Resumen de tu mapa">
              <StatusTag tono="confirmada">
                {data.resumen.dominados} {data.resumen.dominados === 1 ? "dominado" : "dominados"}
              </StatusTag>
              <StatusTag tono="practica">
                {data.resumen.enPractica + data.resumen.porReforzar + data.resumen.porComprobar} en práctica
              </StatusTag>
              <StatusTag tono="neutro">
                {data.resumen.listos === 1 ? "1 listo para aprender" : `${data.resumen.listos} listos para aprender`}
              </StatusTag>
              <StatusTag tono="neutro">{data.resumen.bloqueados} esperando su base</StatusTag>
            </div>

            {/* Comprobaciones de retención espaciada (M4, sin reloj ni castigo por ausencia) */}
            {(data.retencion?.pendientes?.length > 0 || data.retencion?.proximas?.length > 0 || retencionFeedback) && (
              <Card className="vx-paper border-(--vx-line) shadow-none">
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="vx-serif font-medium text-xl">Repaso breve para mantener tus estrellas</CardTitle>
                    <Badge variant="outline" className="rounded-full bg-(--vx-bg) text-(--vx-primary) border-(--vx-line) font-normal">
                      Sin cronómetro · sin castigo por días sin entrar
                    </Badge>
                  </div>
                  <CardDescription className="text-(--vx-ink-soft)">
                    Una pregunta del banco de práctica para confirmar que lo aprendido sigue firme.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {retencionFeedback && (
                    <Alert
                      className={
                        retencionFeedback.correcta
                          ? "rounded-xl border-(--vx-primary)/35 bg-(--vx-acento-soft) text-(--vx-ink)"
                          : "rounded-xl border-(--vx-naranja)/45 bg-(--vx-naranja-soft) text-(--vx-ink)"
                      }
                    >
                      <AlertDescription className="text-sm space-y-1">
                        <div className="font-semibold">
                          {retencionFeedback.correcta
                            ? `Confirmado: ${retencionFeedback.nombre} sigue firme en tu mapa.`
                            : `Guardado en ${retencionFeedback.nombre}: lo dejaremos por comprobar para repasarlo pronto.`}
                        </div>
                        {retencionFeedback.explicacion && <p>{retencionFeedback.explicacion}</p>}
                      </AlertDescription>
                    </Alert>
                  )}

                  {data.retencion.pendientes.length > 0 ? (() => {
                    const pendientes = data.retencion.pendientes;
                    const activoRet = pendientes[retencionIdx] ?? pendientes[0];
                    const preg = activoRet?.pregunta;
                    return (
                      <div className="space-y-3">
                        {pendientes.length > 1 && (
                          <div className="flex flex-wrap gap-2">
                            {pendientes.map((item, idx) => (
                              <Button
                                key={item.itemId}
                                type="button"
                                size="sm"
                                variant={idx === (retencionIdx < pendientes.length ? retencionIdx : 0) ? "default" : "outline"}
                                className={
                                  idx === (retencionIdx < pendientes.length ? retencionIdx : 0)
                                    ? "rounded-full bg-(--vx-primary) hover:bg-(--vx-primary-hover) text-white"
                                    : "rounded-full border-(--vx-line) text-(--vx-ink)"
                                }
                                onClick={() => {
                                  setRetencionIdx(idx);
                                  setRetencionOpcion(null);
                                  setRetencionError(null);
                                }}
                              >
                                <span>{item.nombre}</span>
                                <small className="vx-code-meta">{codigoCorto(item.oaId)}</small>
                              </Button>
                            ))}
                          </div>
                        )}

                        {activoRet && preg ? (
                          <div className="p-4 sm:p-5 rounded-2xl bg-(--vx-bg) border border-(--vx-line) space-y-3.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-(--vx-ink-soft)">
                              <span className="font-medium text-(--vx-primary)">
                                {activoRet.nombre} <small className="vx-code-meta">{codigoCorto(activoRet.oaId)}</small>
                              </span>
                              <span>Intervalo actual: cada {activoRet.intervaloDias} días</span>
                            </div>
                            <p className="font-medium text-[15.5px] text-(--vx-ink) leading-snug">{preg.enunciado}</p>
                            <div role="radiogroup" aria-label={`Pregunta de repaso ${activoRet.oaId}`} className="grid gap-2">
                              {preg.opciones.map((opt, i) => {
                                const elegida = retencionOpcion === opt.id;
                                return (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={elegida}
                                    onClick={() => setRetencionOpcion(opt.id)}
                                    className={`vx-option-card text-sm flex items-center gap-3 ${
                                      elegida
                                        ? "!border-(--vx-primary) !bg-(--vx-acento-soft) font-medium"
                                        : ""
                                    }`}
                                  >
                                    <span className="vx-code-meta">{String.fromCharCode(65 + i)}</span>
                                    <span>{opt.texto}</span>
                                  </button>
                                );
                              })}
                            </div>
                            {retencionError && (
                              <p role="alert" className="text-[13px] text-(--vx-rojo) font-medium">
                                {retencionError}
                              </p>
                            )}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                              <span className="text-[13px] text-(--vx-ink-soft)">
                                {data.retencion.pendientesCount > pendientes.length
                                  ? `Mostrando ${pendientes.length} de ${data.retencion.pendientesCount} comprobaciones para no recargarte.`
                                  : "Responde sin prisa cuando te sientas listo."}
                              </span>
                              <Button
                                type="button"
                                className="rounded-full px-5 bg-(--vx-primary) hover:bg-(--vx-primary-hover) text-white"
                                disabled={!retencionOpcion || retencionMutation.isPending}
                                onClick={() => {
                                  if (!retencionOpcion) return;
                                  retencionMutation.mutate({
                                    dominioId: data.dominioId,
                                    oaId: activoRet.oaId,
                                    preguntaId: preg.preguntaId,
                                    opcionId: retencionOpcion,
                                    nombre: activoRet.nombre,
                                  });
                                }}
                              >
                                {retencionMutation.isPending ? "Comprobando…" : "Comprobar"}
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-(--vx-ink-soft)">
                            No encontramos otra pregunta disponible en este momento para este repaso.
                          </p>
                        )}
                      </div>
                    );
                  })() : (
                    data.retencion.proximas.length > 0 && (
                      <p className="text-sm text-(--vx-ink-soft)">
                        Tus estrellas están al día. Próxima comprobación sugerida el{" "}
                        <strong className="text-(--vx-ink) font-medium">{data.retencion.proximas[0].proximoDia}</strong> (sin castigo si
                        entras otro día).
                      </p>
                    )
                  )}
                </CardContent>
              </Card>
            )}

            {/* Cruce evaluación del módulo (M5 / M6) respetando embargo P19-E1 y P21 v2 */}
            {data.evaluacion && data.evaluacion.estadoProceso !== "sin_iniciar" && (
              <Card className="vx-paper border-(--vx-line) shadow-none">
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="vx-serif font-medium text-xl">Evaluación del módulo</CardTitle>
                    <Badge
                      variant="outline"
                      className={`rounded-full font-normal ${
                        data.evaluacion.estadoProceso === "aprobado"
                          ? "bg-(--vx-acento-soft) text-(--vx-primary) border-(--vx-primary)/30"
                          : data.evaluacion.estadoProceso === "reprobado"
                            ? "bg-(--vx-rojo-soft) text-(--vx-rojo) border-(--vx-rojo)/40"
                            : "bg-(--vx-violeta-soft) text-(--vx-violeta) border-(--vx-violeta)/35"
                      }`}
                    >
                      {data.evaluacion.estadoProceso === "aprobado"
                        ? "Aprobado"
                        : data.evaluacion.estadoProceso === "reprobado"
                          ? "Reprobado"
                          : "En curso"}
                    </Badge>
                  </div>
                  <CardDescription className="text-(--vx-ink-soft)">
                    El puntaje de la evaluación es un canal independiente y nunca enciende estrellas por sí solo.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {data.evaluacion.publicada ? (
                    <>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        {data.evaluacion.mejorScorePct != null && (
                          <span>
                            Mejor porcentaje: <strong className="text-(--vx-ink) font-medium">{truncPct(data.evaluacion.mejorScorePct)} %</strong>
                            {data.evaluacion.umbral != null ? ` (umbral ${data.evaluacion.umbral} %)` : ""}
                          </span>
                        )}
                        <span className="text-(--vx-ink-soft)">
                          {data.evaluacion.moduloSiguienteAbierto
                            ? "Módulo siguiente abierto."
                            : "Módulo siguiente pendiente de cierre."}
                        </span>
                      </div>

                      {data.evaluacion.contenidosAReforzar.length > 0 ? (
                        <div className="space-y-2.5 pt-1">
                          <p className="vx-kicker !text-(--vx-naranja-text)">
                            Temas sugeridos para reforzar desde esta evaluación
                          </p>
                          <ItemGroup className="gap-2">
                            {data.evaluacion.contenidosAReforzar.map((ref) => (
                              <Item
                                key={ref.itemId}
                                variant="outline"
                                size="sm"
                                className="rounded-xl bg-(--vx-rojo-soft)/70 border-(--vx-rojo)/30"
                              >
                                <ItemContent>
                                  <ItemTitle className="text-(--vx-ink)">
                                    <span>{ref.nombre}</span>
                                    <span className="vx-code-meta">{codigoCorto(ref.oaId)}</span>
                                  </ItemTitle>
                                  <ItemDescription className="text-[13px] text-(--vx-ink-soft)">{ref.motivo}</ItemDescription>
                                </ItemContent>
                                <ItemActions>
                                  <Link href={`/vortice/aula/${encodeURIComponent(ref.oaId)}`}>
                                    <Button type="button" size="sm" variant="outline" className="rounded-full border-(--vx-line) bg-(--vx-card)">
                                      Reforzar en el Aula
                                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                                    </Button>
                                  </Link>
                                </ItemActions>
                              </Item>
                            ))}
                          </ItemGroup>
                        </div>
                      ) : (
                        <p className="text-sm text-(--vx-primary)">
                          No quedaron temas pendientes por reforzar en la revisión de esta evaluación.
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-(--vx-ink-soft)">
                      Tu proceso está en estado{" "}
                      <strong className="text-(--vx-ink) font-medium">
                        {data.evaluacion.estadoProceso === "aprobado"
                          ? "Aprobado"
                          : data.evaluacion.estadoProceso === "reprobado"
                            ? "Reprobado"
                            : "En curso"}
                      </strong>
                      . {data.evaluacion.moduloSiguienteAbierto ? "El módulo siguiente ya está abierto. " : ""}
                      El detalle por tema se mostrará cuando concluya tu evaluación y se cumpla la ventana de revisión.
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            <div className={data.aristas.length ? "vx-mapa-layout" : "space-y-6"}>
              {/* Constelación SVG de prerrequisitos: sin dependencias cargadas no hay nada que conectar */}
            <div className="vx-mapa-constelacion" data-abierto={verGrafo} hidden={!data.aristas.length}>
              <button type="button" className="vx-mapa-toggle" aria-expanded={verGrafo} onClick={() => setVerGrafo(!verGrafo)}>
                {verGrafo ? "Ocultar constelación" : "Ver como constelación"}
              </button>
              <Card className="vx-paper vx-mapa-grafo border-(--vx-line) shadow-none overflow-hidden">
                <CardHeader className="pb-3">
                  <CardTitle className="vx-serif font-medium text-xl">Cómo se conectan</CardTitle>
                  <CardDescription className="text-(--vx-ink-soft)">
                    Las líneas muestran qué contenido sirve de base para abrir los siguientes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="vx-mapa-svg-scroll rounded-2xl bg-(--vx-surface) p-3.5 border border-(--vx-line)">
                    <svg
                      viewBox={`0 0 ${layoutGrafo.width} ${layoutGrafo.height}`}
                      className="w-full h-auto block"
                      role="img"
                      aria-label="Constelación de contenidos del módulo conectados por prerrequisitos"
                    >
                      <defs>
                        <radialGradient id="vx-sky-glow" cx="50%" cy="50%" r="65%">
                          <stop offset="0%" stopColor="var(--vx-surface)" stopOpacity="0.9" />
                          <stop offset="100%" stopColor="var(--vx-bg)" stopOpacity="0" />
                        </radialGradient>
                        <marker id="vx-edge-arrow" viewBox="0 0 10 10" refX="27" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--vx-primary)" opacity="0.65" />
                        </marker>
                      </defs>
                      <rect x="0" y="0" width={layoutGrafo.width} height={layoutGrafo.height} rx="12" fill="url(#vx-sky-glow)" />

                      {data.aristas.map((arista) => {
                        const dest = nodoPorId.get(arista.itemId);
                        const orig = nodoPorId.get(arista.prerequisiteItemId);
                        if (!dest || !orig) return null;
                        const pOrig = layoutGrafo.posiciones.get(orig.itemId) ?? { x: 80, y: 120, textoDebajo: false };
                        const pDest = layoutGrafo.posiciones.get(dest.itemId) ?? { x: 470, y: 120, textoDebajo: false };
                        const punteada = dest.estadoVisual === "bloqueado";
                        const mx = (pOrig.x + pDest.x) / 2;
                        const my = (pOrig.y + pDest.y) / 2;
                        const dx = pDest.x - pOrig.x;
                        const dy = pDest.y - pOrig.y;
                        const offset = Math.abs(dy) < 12 ? 0 : dy > 0 ? -12 : 12;
                        const d = `M ${pOrig.x} ${pOrig.y} Q ${mx} ${my + offset} ${pDest.x} ${pDest.y}`;
                        void dx;
                        return (
                          <path
                            key={`${orig.itemId}-${dest.itemId}`}
                            d={d}
                            fill="none"
                            stroke={punteada ? "var(--vx-line-strong)" : "var(--vx-primary)"}
                            strokeOpacity={punteada ? 0.85 : 0.65}
                            strokeWidth={1.85}
                            strokeDasharray={punteada ? "4 5" : undefined}
                            markerEnd={punteada ? undefined : "url(#vx-edge-arrow)"}
                          />
                        );
                      })}

                      {nodos.map((n, idx) => {
                        const pos = layoutGrafo.posiciones.get(n.itemId) ?? { x: 90 + idx * 95, y: 120, textoDebajo: false };
                        const est = ESTILO_ESTADO[n.estadoVisual];
                        const activo = seleccionado?.itemId === n.itemId;
                        const textoDebajo = pos.textoDebajo;
                        return (
                          <g
                            key={n.itemId}
                            tabIndex={0}
                            role="button"
                            aria-label={`${codigoCorto(n.oaId)} ${n.nombre}: ${n.etiqueta}`}
                            onClick={() => setSeleccionadoId(n.itemId)}
                            onKeyDown={(ev) => {
                              if (ev.key === "Enter" || ev.key === " ") {
                                ev.preventDefault();
                                setSeleccionadoId(n.itemId);
                              }
                            }}
                            style={{ cursor: "pointer" }}
                          >
                            {activo && (
                              <>
                                <circle
                                  cx={pos.x}
                                  cy={pos.y}
                                  r={28}
                                  fill="var(--vx-primary)"
                                  fillOpacity={0.1}
                                />
                                <circle
                                  cx={pos.x}
                                  cy={pos.y}
                                  r={24}
                                  fill="none"
                                  stroke="var(--vx-primary)"
                                  strokeWidth={1.75}
                                />
                              </>
                            )}
                            <circle
                              cx={pos.x}
                              cy={pos.y}
                              r={19}
                              fill={est.fill}
                              stroke={est.stroke}
                              strokeWidth={2}
                              strokeDasharray={n.estadoVisual === "bloqueado" ? "4 3" : undefined}
                            />
                            <text
                              x={pos.x}
                              y={pos.y + 5}
                              textAnchor="middle"
                              fontSize="13.5"
                              fontWeight="600"
                              fill={n.estadoVisual === "bloqueado" ? "var(--vx-muted)" : "var(--vx-ink)"}
                            >
                              {est.simbolo}
                            </text>
                            <text
                              x={pos.x}
                              y={pos.y + (textoDebajo ? 34 : -26)}
                              textAnchor="middle"
                              fontSize="13"
                              fontWeight="600"
                              fontFamily="var(--vx-sans)"
                              fill="var(--vx-ink)"
                            >
                              {codigoCorto(n.oaId)}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-(--vx-ink-soft) px-1">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-(--vx-dorado) border border-(--vx-dorado-text)" />
                      Dominado
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-(--vx-violeta-soft) border border-(--vx-violeta)" />
                      En práctica / incierto
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-(--vx-card) border border-(--vx-primary)" />
                      Listo
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-(--vx-surface) border border-(--vx-line-strong)" />
                      Esperando base
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

              {/* Panel de detalle del nodo seleccionado */}
              {seleccionado && (
                <Card className="vx-paper vx-mapa-detalle border-(--vx-line) shadow-none">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className={`rounded-full font-normal ${ESTILO_ESTADO[seleccionado.estadoVisual].badgeClass}`}>
                        {seleccionado.etiqueta}
                      </Badge>
                    </div>
                    <CardTitle className="vx-serif font-medium text-xl pt-2">{seleccionado.nombre}</CardTitle>
                    <small className="vx-code-meta">{codigoCorto(seleccionado.oaId)}</small>
                    <CardDescription className="text-(--vx-ink-soft) leading-relaxed">
                      {seleccionado.definicion}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Separator className="bg-(--vx-line)" />
                    {seleccionado.inconsistencia && (
                      <Alert className="rounded-xl border-(--vx-naranja)/45 bg-(--vx-naranja-soft) text-(--vx-ink)">
                        <AlertDescription className="text-[13px]">
                          Este contenido figura dominado antes de completar su base. Puedes seguir sin perder tu avance.
                        </AlertDescription>
                      </Alert>
                    )}

                    {seleccionado.faltantes.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-(--vx-bg) border border-(--vx-line) text-[13px] space-y-1.5">
                        <div className="font-medium text-(--vx-ink)">Conviene dominar primero:</div>
                        <ul className="list-disc pl-4 space-y-1 text-(--vx-ink-soft)">
                          {seleccionado.faltantes.map((f) => (
                            <li key={f.itemId}>
                              <button
                                type="button"
                                className="underline text-(--vx-primary) font-medium hover:text-(--vx-primary-hover)"
                                onClick={() => setSeleccionadoId(f.itemId)}
                              >
                                {f.nombre} <small className="vx-code-meta">{codigoCorto(f.oaId)}</small>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {seleccionado.desbloquea.length > 0 && (
                      <div className="text-[13px] text-(--vx-ink-soft)">
                        Abre el camino hacia:{" "}
                        <span className="font-medium text-(--vx-ink)">
                          {seleccionado.desbloquea
                            .map((id) => nodoPorId.get(id))
                            .filter((n): n is NodoMapa => Boolean(n))
                            .map((n) => (
                              <span key={n.itemId} className="vx-mapa-camino-item">
                                {n.nombre} <small className="vx-code-meta">{codigoCorto(n.oaId)}</small>
                              </span>
                            ))}
                        </span>
                        .
                      </div>
                    )}

                    <Link href={destinoAula} className="vx-btn-primary w-full">
                      {seleccionado.accion}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </CardContent>
                </Card>
              )}
            {/* Alternativa accesible en lista (navegable por teclado y lector de pantalla) */}
            <Card className="vx-paper vx-mapa-lista border-(--vx-line) shadow-none">
              <CardHeader className="pb-3">
                <CardTitle className="vx-serif font-medium text-xl">Contenidos</CardTitle>
              </CardHeader>
              <CardContent>
                <ItemGroup className="gap-2" aria-label="Lista de contenidos por estado">
                  {nodos.map((n) => {
                    const activo = seleccionado?.itemId === n.itemId;
                    return (
                      <Item
                        key={n.itemId}
                        variant="outline"
                        size="sm"
                        asChild
                        className={`rounded-xl transition ${
                          activo
                            ? "border-(--vx-primary) bg-(--vx-acento-soft)/60 shadow-[inset_0_0_0_1px_var(--vx-primary)]"
                            : "border-(--vx-line) bg-(--vx-card) hover:border-(--vx-primary-2) hover:bg-(--vx-bg)/60"
                        }`}
                      >
                        <button
                          type="button"
                          aria-pressed={activo}
                          onClick={() => setSeleccionadoId(n.itemId)}
                          className="w-full text-left"
                        >
                          <ItemMedia variant="icon" className="rounded-lg border-(--vx-line) bg-(--vx-bg)">
                            <IconoEstado estadoVisual={n.estadoVisual} />
                          </ItemMedia>
                          <ItemContent>
                            <ItemTitle className="text-(--vx-ink)">
                              <span>{n.nombre}</span>
                              <span className="vx-code-meta">{codigoCorto(n.oaId)}</span>
                            </ItemTitle>
                            <ItemDescription className="text-[13px] text-(--vx-ink-soft) line-clamp-1">
                              {n.definicion}
                            </ItemDescription>
                          </ItemContent>
                          <ItemActions>
                            <Badge variant="outline" className={`rounded-full font-normal ${ESTILO_ESTADO[n.estadoVisual].badgeClass}`}>
                              {n.etiqueta}
                            </Badge>
                          </ItemActions>
                        </button>
                      </Item>
                    );
                  })}
                </ItemGroup>
              </CardContent>
            </Card>
            </div>
          </>
        )}
      </div>
    </VorticeShell>
  );
}
