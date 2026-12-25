import { BannerModulo } from "@/components/vortice/BannerModulo";
import { etapasLogradas } from "@/components/vortice/etapasLogradas";
import { InicioContenido, RutaContenido, TramosContenido, type EtapaContenido, type PaginasContenido, type TramoContenido } from "@/components/vortice/RutaContenido";
// Aula Universal Limpia de Vórtice (arquitectura Khan Academy + Coursera):
// - Índice lateral plegable con selector de asignatura y lista de capítulos por unidad.
// - Escenario central enfocado en 3 pasos claros: 1. Estudiar · 2. Practicar · 3. Comprobar.
// - Dentro de "1. Estudiar", panorama completo UDL situado: Libro Editorial (activo por defecto),
//   Video, Presentación, Infografía y Audio (mostrando recurso real cuando existe o tarjeta limpia en producción).
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { youtubeVideoId } from "@/lib/youtubeVideo";
import { mediosPilotoMatematica5b } from "@/data/mediosPilotoMatematica5b";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Film,
  Headphones,
  Image as ImageIcon,
  Lightbulb,
  Lock,
  Maximize2,
  Moon,
  PanelLeft,
  Pencil,
  Presentation,
  Sun,
  Type,
  Unlock,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  pistaPorNivel,
  type GuardarProgresoLeccionInput,
  type LeccionUniversalPiloto,
  type PasoLeccion,
  type PuertaAprendizaje,
} from "@shared/aulaUniversal";
import { VorticeNavegacionMovil } from "@/components/vortice/VorticeShell";
import GuiaEstudioModulo from "@/components/vortice/GuiaEstudioModulo";
import BorradorDigital from "@/components/vortice/BorradorDigital";
import ActividadesModulo from "@/components/vortice/ActividadesModulo";
import DiagnosticoBase from "@/components/vortice/DiagnosticoBase";
import ExplicaModulo from "@/components/vortice/ExplicaModulo";
import { esAsignaturaExcluidaActividades, obtenerActividadesModulo } from "@/data/actividades-modulo/registro";
import { generarActividades, juegosDisponibles } from "@/data/actividades-modulo/generar";
import type { EstadoJuegos, JuegoId } from "@shared/juegos";
import { obtenerLibroMineducParaOa } from "@/data/libros-mineduc/registroMineduc";

const VisorLibro = lazy(() => import("@/components/vortice/VisorLibro"));
import "./vortice.css";
import {
  agruparPorModulo, mezclarAlternativas, UMBRAL_PRUEBA_MODULO,
  type EstadoModulos, type PreguntaPruebaModulo, type ResultadoPruebaModulo,
} from "@shared/pruebaModulo";
import "./aula-limpia.css";

interface ProgresoLeccionDTO extends GuardarProgresoLeccionInput {
  oaId: string;
  completadaPorYaLoSe: boolean;
  practicaLograda: boolean;
  updatedAt: string;
}

interface AsignaturaResumen {
  levelSubjectId: string;
  levelId: string;
  nivel: string;
  asignatura: string;
  slug: string;
  dominioId: string | null;
  totalLecciones: number;
  evaluacionHref: string | null;
}

interface PilotoResponse {
  lecciones: LeccionUniversalPiloto[];
  progreso: Record<string, ProgresoLeccionDTO>;
  asignatura?: AsignaturaResumen | null;
  asignaturasDisponibles?: AsignaturaResumen[];
}

interface ComprobacionResult {
  estado: "logrado" | "sigue_practicando";
  detalle: Record<string, boolean>;
  explicaciones?: Record<string, string>;
  notas?: Record<string, string>;
  progreso: ProgresoLeccionDTO | null;
}

interface PracticaRespuestaEstado {
  opcionId: string;
  correcta: boolean;
  explicacion: string | null;
  nota?: string | null;
}

const ORDEN_NIVELES = ["1b", "2b", "3b", "4b", "5b", "6b", "7b", "8b", "1m", "2m", "3m", "4m"];

function indiceOrdenNivel(levelId: string): number {
  const idx = ORDEN_NIVELES.indexOf(levelId.toLowerCase());
  return idx >= 0 ? idx : 99;
}

type PasoSimple = EtapaContenido;
type FormatoEstudio = "libro" | "libro_mineduc" | "video" | "presentacion" | "infografia" | "audio";

function pasoDbASimple(p: PasoLeccion): PasoSimple {
  if (p === "me_ubico") return "ubicar";
  if (p === "intentalo") return "practicar";
  if (p === "comprueba") return "comprobar";
  return "estudiar";
}

function pasoSimpleADb(p: PasoSimple): PasoLeccion {
  if (p === "ubicar") return "me_ubico";
  if (p === "practicar") return "intentalo";
  if (p === "comprobar") return "comprueba";
  return "aprende";
}

function useLecturaVoz() {
  const soporta = typeof window !== "undefined" && "speechSynthesis" in window;
  const [hablando, setHablando] = useState(false);

  useEffect(() => {
    return () => {
      if (soporta) window.speechSynthesis.cancel();
    };
  }, [soporta]);

  const detener = () => {
    if (!soporta) return;
    window.speechSynthesis.cancel();
    setHablando(false);
  };

  const alternar = (texto: string) => {
    if (!soporta) return;
    if (hablando) {
      detener();
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "es-CL";
    u.rate = 0.96;
    u.onend = () => setHablando(false);
    u.onerror = () => setHablando(false);
    setHablando(true);
    window.speechSynthesis.speak(u);
  };

  return { soporta, hablando, alternar, detener };
}

export default function VorticeAula() {
  const [, params] = useRoute("/vortice/aula/:oaId");
  const [location, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const voz = useLecturaVoz();

  const leerLevelSubjectDesdeUrl = () => {
    if (typeof window === "undefined") return null;
    const sp = new URLSearchParams(window.location.search);
    return sp.get("levelSubjectId") ?? sp.get("asignatura");
  };

  const [levelSubjectSeleccionado, setLevelSubjectSeleccionado] = useState<string | null>(leerLevelSubjectDesdeUrl);
  const [oaElegido, setOaElegido] = useState<string | null>(params?.oaId ?? null);
  const [sidebarAbierto, setSidebarAbierto] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 900 : true,
  );
  const [confortAbierto, setConfortAbierto] = useState(false);
  const [temaLectura, setTemaLectura] = useState<"dia" | "sepia" | "noche">(() => {
    if (typeof window === "undefined") return "dia";
    try {
      const raw = localStorage.getItem("vortice_confort_lectura_v1");
      if (!raw) return "dia";
      const parsed = JSON.parse(raw) as { tema?: string };
      if (parsed.tema === "sepia" || parsed.tema === "noche") return parsed.tema;
    } catch {
      // ignorar storage inválido
    }
    return "dia";
  });
  const [escalaTexto, setEscalaTexto] = useState<"normal" | "grande" | "muy-grande">(() => {
    if (typeof window === "undefined") return "normal";
    try {
      const raw = localStorage.getItem("vortice_confort_lectura_v1");
      if (!raw) return "normal";
      const parsed = JSON.parse(raw) as { escala?: string };
      if (parsed.escala === "grande" || parsed.escala === "muy-grande") return parsed.escala;
    } catch {
      // ignorar storage inválido
    }
    return "normal";
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "vortice_confort_lectura_v1",
        JSON.stringify({ tema: temaLectura, escala: escalaTexto }),
      );
    } catch {
      // ignorar storage lleno
    }
  }, [temaLectura, escalaTexto]);

  useEffect(() => {
    const desdeUrl = leerLevelSubjectDesdeUrl();
    if (desdeUrl && desdeUrl !== levelSubjectSeleccionado) {
      setLevelSubjectSeleccionado(desdeUrl);
      setOaElegido(null);
    }
  }, [location]);

  useEffect(() => {
    if (params?.oaId) setOaElegido(params.oaId);
  }, [params?.oaId]);

  const pilotoQueryKey = levelSubjectSeleccionado
    ? ["/api/vortice/aula/piloto", levelSubjectSeleccionado]
    : oaElegido
      ? ["/api/vortice/aula/piloto", "oa", oaElegido]
      : ["/api/vortice/aula/piloto"];

  const pilotoQuery = useQuery<PilotoResponse>({
    queryKey: pilotoQueryKey,
    queryFn: async () => {
      const qs = levelSubjectSeleccionado
        ? `?levelSubjectId=${encodeURIComponent(levelSubjectSeleccionado)}`
        : oaElegido
          ? `?oaId=${encodeURIComponent(oaElegido)}`
          : "";
      const res = await fetch(`/api/vortice/aula/piloto${qs}`, { credentials: "include" });
      if (res.status === 401) throw new Error("UNAUTHORIZED");
      if (res.status === 403) throw new Error("FORBIDDEN");
      if (!res.ok) throw new Error("Error cargando Aula Universal");
      return res.json();
    },
    // Igual que el estado de los módulos: un módulo recién abierto necesita su contenido.
    staleTime: 30_000,
    retry: false,
  });

  const lecciones = pilotoQuery.data?.lecciones ?? [];
  const asignaturaActiva = pilotoQuery.data?.asignatura ?? null;
  const asignaturasDisponibles = pilotoQuery.data?.asignaturasDisponibles ?? [];
  const mapaProgreso = pilotoQuery.data?.progreso ?? {};

  const cursosDisponibles = useMemo(() => {
    const mapa = new Map<string, { levelId: string; nivel: string; asignaturas: AsignaturaResumen[] }>();
    for (const asig of asignaturasDisponibles) {
      const clave = asig.levelId.toLowerCase();
      const grupo = mapa.get(clave) ?? { levelId: asig.levelId, nivel: asig.nivel, asignaturas: [] };
      grupo.asignaturas.push(asig);
      mapa.set(clave, grupo);
    }
    return Array.from(mapa.values()).sort((a, b) => indiceOrdenNivel(a.levelId) - indiceOrdenNivel(b.levelId));
  }, [asignaturasDisponibles]);

  const cursoActivoId = useMemo(() => {
    const activo = asignaturaActiva?.levelId?.toLowerCase();
    if (activo && cursosDisponibles.some((c) => c.levelId.toLowerCase() === activo)) {
      return activo;
    }
    return cursosDisponibles[0]?.levelId.toLowerCase() ?? "";
  }, [asignaturaActiva?.levelId, cursosDisponibles]);

  const asignaturasDelCursoActivo = useMemo(() => {
    const grupo = cursosDisponibles.find((c) => c.levelId.toLowerCase() === cursoActivoId);
    return grupo ? grupo.asignaturas : asignaturasDisponibles;
  }, [cursosDisponibles, cursoActivoId, asignaturasDisponibles]);

  const oaReciente = Object.values(mapaProgreso)
    .filter((p) => lecciones.some((l) => l.oaId === p.oaId))
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))[0]?.oaId;

  const oaSeleccionado = oaElegido ?? oaReciente ?? lecciones[0]?.oaId ?? "oa7";
  const leccion = lecciones.find((l) => l.oaId === oaSeleccionado) ?? lecciones[0] ?? null;
  const indiceActual = leccion ? lecciones.findIndex((l) => l.oaId === leccion.oaId) : -1;
  const siguienteLeccion = indiceActual >= 0 && indiceActual + 1 < lecciones.length ? lecciones[indiceActual + 1] : null;
  const progresoActual = leccion ? mapaProgreso[leccion.oaId] ?? null : null;

  const [pasoSimple, setPasoSimple] = useState<PasoSimple>("ubicar");
  const [formatoEstudio, setFormatoEstudio] = useState<FormatoEstudio>("libro");
  const [rangoLibro, setRangoLibro] = useState<PaginasContenido | null>(null);
  const [videoActivoIdx, setVideoActivoIdx] = useState(0);
  const [infografiaActivaIdx, setInfografiaActivaIdx] = useState(0);
  useEffect(() => {
    setRangoLibro(null);
    setVideoActivoIdx(0);
    setInfografiaActivaIdx(0);
  }, [leccion?.oaId]);
  const libroMineduc = useMemo(() => {
    const resuelto = obtenerLibroMineducParaOa(leccion?.oaId);
    return resuelto?.pdfUrlEfectiva ? resuelto : null;
  }, [leccion?.oaId]);
  useEffect(() => {
    if (formatoEstudio === "libro_mineduc" && !libroMineduc) {
      setFormatoEstudio("libro");
    }
  }, [formatoEstudio, libroMineduc]);

  const modoVisorMineduc = pasoSimple === "estudiar" && formatoEstudio === "libro_mineduc" && Boolean(libroMineduc);
  const [etapasCerradas, setEtapasCerradas] = useState<ReadonlySet<EtapaContenido>>(new Set());
  const [idxPractica, setIdxPractica] = useState(0);
  const [respPractica, setRespPractica] = useState<Record<string, PracticaRespuestaEstado>>({});
  const [nivelPistaPorEj, setNivelPistaPorEj] = useState<Record<string, 1 | 2 | 3>>({});
  const [respComprueba, setRespComprueba] = useState<Record<string, string>>({});
  const [resComprueba, setResComprueba] = useState<ComprobacionResult | null>(null);
  const [verBorrador, setVerBorrador] = useState(false);
  const [errorAccion, setErrorAccion] = useState<string | null>(null);
  const [avisoBloqueo, setAvisoBloqueo] = useState<string | null>(null);
  const [actividadesModuloIdx, setActividadesModuloIdx] = useState<number | null>(null);
  const [pruebaModuloIdx, setPruebaModuloIdx] = useState<number | null>(null);
  // Cambia el orden de las alternativas en cada visita y en cada intento de la prueba final.
  const [semilla, setSemilla] = useState(() => String(Math.random()));
  const [respPruebaMod, setRespPruebaMod] = useState<Record<string, string>>({});
  const [resPruebaMod, setResPruebaMod] = useState<ResultadoPruebaModulo | null>(null);
  const modulosEstadoQuery = useQuery<EstadoModulos>({
    queryKey: ["/api/vortice/aula/modulos-estado"],
    queryFn: async () => {
      const res = await fetch("/api/vortice/aula/modulos-estado", { credentials: "include" });
      if (!res.ok) throw new Error("No pudimos cargar el estado de tus módulos.");
      return res.json();
    },
    staleTime: 30_000,
  });
  const umbralPrueba = modulosEstadoQuery.data?.umbral ?? UMBRAL_PRUEBA_MODULO.regular;
  const hidratacionRef = useRef<string | null>(null);

  useEffect(() => {
    if (!leccion) return;
    if (hidratacionRef.current === leccion.oaId) return;
    hidratacionRef.current = leccion.oaId;
    voz.detener();
    setFormatoEstudio("libro");
    setEtapasCerradas(new Set());
    setIdxPractica(0);
    setRespPractica({});
    setNivelPistaPorEj({});
    setRespComprueba({});
    setResComprueba(null);
    setActividadesModuloIdx(null);
    setErrorAccion(null);
    setPasoSimple(progresoActual ? pasoDbASimple(progresoActual.pasoActual) : "ubicar");
  }, [leccion, progresoActual]);

  const guardarProgresoMutation = useMutation({
    mutationFn: async (input: GuardarProgresoLeccionInput) => {
      if (!leccion) throw new Error("Lección no cargada");
      const res = await fetch(`/api/vortice/aula/lecciones/${encodeURIComponent(leccion.oaId)}/progreso`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(input),
      });
      if (!res.ok) throw new Error("No pudimos guardar tu avance.");
      return res.json() as Promise<ProgresoLeccionDTO>;
    },
    onSuccess: (updated) => {
      queryClient.setQueryData<PilotoResponse>(pilotoQueryKey, (prev) =>
        prev ? { ...prev, progreso: { ...prev.progreso, [updated.oaId]: updated } } : prev,
      );
    },
  });

  const registrarPracticaMutation = useMutation({
    mutationFn: async (payload: {
      oaId: string;
      preguntaId: string;
      opcionId: string;
      usoPista: boolean;
      clientSubmissionId: string;
    }) => {
      const res = await fetch(`/api/vortice/aula/lecciones/${encodeURIComponent(payload.oaId)}/practica`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          preguntaId: payload.preguntaId,
          opcionId: payload.opcionId,
          usoPista: payload.usoPista,
          clientSubmissionId: payload.clientSubmissionId,
        }),
      });
      if (!res.ok) throw new Error("No pudimos corregir tu respuesta en este momento.");
      return res.json() as Promise<{ correcta: boolean; explicacion: string | null; nota: string | null }>;
    },
    onSuccess: (data, variables) => {
      setErrorAccion(null);
      setRespPractica((prev) => ({
        ...prev,
        [variables.preguntaId]: {
          opcionId: variables.opcionId,
          correcta: data.correcta,
          explicacion: data.explicacion,
          nota: data.nota,
        },
      }));
      queryClient.invalidateQueries({ queryKey: ["/api/vortice/conocimiento/mapa"] });
    },
    onError: (err) => setErrorAccion((err as Error).message),
  });

  const comprobarMutation = useMutation({
    mutationFn: async (payload: { respuestas: Record<string, string>; origen: "normal" | "ya_lo_se" }) => {
      if (!leccion) throw new Error("Lección no cargada");
      const res = await fetch(`/api/vortice/aula/lecciones/${encodeURIComponent(leccion.oaId)}/comprobar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("No pudimos registrar tu comprobación en este momento.");
      return res.json() as Promise<ComprobacionResult>;
    },
    onSuccess: (data) => {
      setErrorAccion(null);
      setResComprueba(data);
      if (data.progreso) {
        queryClient.setQueryData<PilotoResponse>(pilotoQueryKey, (prev) =>
          prev ? { ...prev, progreso: { ...prev.progreso, [data.progreso!.oaId]: data.progreso! } } : prev,
        );
      }
      queryClient.invalidateQueries({ queryKey: ["/api/vortice/conocimiento/mapa"] });
    },
    onError: (err) => setErrorAccion((err as Error).message),
  });

  const cambiarPaso = (nuevo: PasoSimple) => {
    setPasoSimple(nuevo);
    setErrorAccion(null);
    if (!leccion) return;
    const puerta: PuertaAprendizaje = leccion.puertaSugerida ?? "explorar";
    guardarProgresoMutation.mutate({
      pasoActual: pasoSimpleADb(nuevo),
      tramoActual: 0,
      puertaPreferida: puerta,
      pasoEjemploVisto: 0,
    });
  };

  const navegarAOa = (nuevoOaId: string, nuevoLs?: string | null) => {
    setActividadesModuloIdx(null);
    hidratacionRef.current = null;
    setOaElegido(nuevoOaId);
    const lsEfectivo = nuevoLs !== undefined ? nuevoLs : levelSubjectSeleccionado;
    const qs = lsEfectivo ? `?levelSubjectId=${encodeURIComponent(lsEfectivo)}` : "";
    setLocation(`/vortice/aula/${encodeURIComponent(nuevoOaId)}${qs}`);
  };

  const claveModulo = (idxMod: number) => `${asignaturaActiva?.levelSubjectId ?? "default"}::m${idxMod + 1}`;
  const estadoModulo = (idxMod: number) => modulosEstadoQuery.data?.modulos[claveModulo(idxMod)];
  // El servidor decide; el Módulo 1 siempre está abierto.
  const estaModuloDesbloqueado = (idxMod: number): boolean => idxMod === 0 || !!estadoModulo(idxMod)?.abierto;

  const leccionesAgrupadas = useMemo(() => agruparPorModulo(lecciones), [lecciones]);

  const indiceModuloDeLeccion = useMemo(() => {
    if (!leccion) return 0;
    const idx = leccionesAgrupadas.findIndex(([, items]) => items.some((it) => it.oaId === leccion.oaId));
    return idx >= 0 ? idx : 0;
  }, [leccion, leccionesAgrupadas]);

  const leccionActualBloqueada = !estaModuloDesbloqueado(indiceModuloDeLeccion);
  const nombreAsignaturaActual = asignaturaActiva?.asignatura ?? leccion?.asignatura ?? "";
  const juegosLs = esAsignaturaExcluidaActividades(nombreAsignaturaActual) ? null : asignaturaActiva?.levelSubjectId ?? null;
  const juegosQuery = useQuery<EstadoJuegos>({
    queryKey: ["/api/vortice/aula/juegos", juegosLs],
    enabled: juegosLs !== null,
    queryFn: async () => {
      const res = await fetch(`/api/vortice/aula/juegos/${encodeURIComponent(juegosLs!)}`, { credentials: "include" });
      if (!res.ok) throw new Error("No pudimos cargar tus juegos.");
      return res.json();
    },
  });
  const basesLs = asignaturaActiva?.levelSubjectId ?? null;
  const basesQuery = useQuery<{ lecciones: string[] }>({
    queryKey: ["/api/vortice/aula/bases", basesLs],
    enabled: basesLs !== null,
    staleTime: 300_000,
    queryFn: async () => {
      const res = await fetch(`/api/vortice/aula/bases/${encodeURIComponent(basesLs!)}`, { credentials: "include" });
      if (!res.ok) throw new Error("No pudimos cargar las bases.");
      return res.json();
    },
  });
  const tieneBases = !!leccion && !!basesQuery.data?.lecciones.includes(leccion.oaId);
  // Si el estado no carga, los juegos se arman igual con las palabras de las lecciones.
  const juegos = juegosQuery.data;
  const palabrasPorRepasar = (idxMod: number) =>
    [...new Set((juegos?.terminados ?? []).filter((t) => t.moduleIndex === idxMod).flatMap((t) => t.falladas))];
  const paquetesActividadesPorModulo = useMemo(() => {
    if (!juegosLs) return leccionesAgrupadas.map(() => null);
    const modulos = leccionesAgrupadas.map(([nombre, items]) => ({
      nombre, oaIds: items.map((l) => l.oaId),
      palabras: items.flatMap((l) => [...(juegos?.palabras[l.oaId] ?? []), ...l.vocabulario]),
    }));
    return modulos.map((m, i) => {
      // Un módulo con juegos escritos a mano los conserva hasta que se carguen palabras propias.
      const escrito = m.oaIds.some((id) => juegos?.palabras[id]) ? null : obtenerActividadesModulo(nombreAsignaturaActual, m.oaIds);
      return escrito ?? generarActividades(modulos, i, asignaturaActiva?.nivel ?? "", nombreAsignaturaActual, palabrasPorRepasar(i));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leccionesAgrupadas, nombreAsignaturaActual, juegosLs, juegos]);
  const guardarJuego = async (moduleIndex: number, juego: JuegoId, falladas: string[]) => {
    const res = await fetch("/api/vortice/aula/juegos", {
      method: "POST", credentials: "include", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ levelSubjectId: juegosLs, moduleIndex, juego, falladas }),
    });
    if (!res.ok) throw new Error();
    await queryClient.invalidateQueries({ queryKey: ["/api/vortice/aula/juegos", juegosLs] });
  };
  const paqueteActividadesActivo =
    actividadesModuloIdx !== null && estaModuloDesbloqueado(actividadesModuloIdx)
      ? (paquetesActividadesPorModulo[actividadesModuloIdx] ?? null)
      : null;
  const repasoActivo = paqueteActividadesActivo !== null;
  const paqueteActividadesLeccion =
    estaModuloDesbloqueado(indiceModuloDeLeccion)
      ? (paquetesActividadesPorModulo[indiceModuloDeLeccion] ?? null)
      : null;

  function abrirActividadesModulo(indice: number) {
    voz.detener();
    setAvisoBloqueo(null);
    setPruebaModuloIdx(null);
    setActividadesModuloIdx(indice);
  }

  function abrirPruebaModulo(indice: number) {
    setAvisoBloqueo(null);
    setActividadesModuloIdx(null);
    setErrorAccion(null);
    setRespPruebaMod({});
    setResPruebaMod(null);
    setSemilla(String(Math.random()));
    setPruebaModuloIdx(indice);
  }

  const lsPrueba = asignaturaActiva?.levelSubjectId;
  const pruebaModuloQuery = useQuery<{ preguntas: PreguntaPruebaModulo[] }>({
    queryKey: ["/api/vortice/aula/modulos/prueba", lsPrueba, pruebaModuloIdx],
    enabled: !!lsPrueba && pruebaModuloIdx !== null,
    queryFn: async () => {
      const q = new URLSearchParams({ levelSubjectId: lsPrueba!, moduleIndex: String(pruebaModuloIdx) });
      const res = await fetch(`/api/vortice/aula/modulos/prueba?${q}`, { credentials: "include" });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message ?? "No pudimos cargar la prueba final.");
      return data;
    },
    // Las preguntas no cambian mientras se responde; al volver a entrar se piden de nuevo.
    staleTime: Infinity,
    gcTime: 0,
  });

  const evaluarPruebaModuloMutation = useMutation({
    mutationFn: async (payload: { levelSubjectId: string; moduleIndex: number; respuestas: Record<string, string> }) => {
      const res = await fetch("/api/vortice/aula/modulos/evaluar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.message ?? "No pudimos evaluar la prueba final del módulo.");
      return res.json() as Promise<ResultadoPruebaModulo>;
    },
    onSuccess: async (data) => {
      setErrorAccion(null);
      setResPruebaMod(data);
      // Primero llega el contenido del módulo que se abre y después (onSettled) se quita su candado.
      if (data.aprobado) await queryClient.invalidateQueries({ queryKey: ["/api/vortice/aula/piloto"] });
    },
    onError: (err) => setErrorAccion((err as Error).message),
    // También tras un error: si la respuesta se perdió, el intento igual quedó registrado.
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["/api/vortice/aula/modulos-estado"] }),
  });

  const evaluarPruebaModulo = (idxMod: number) => {
    const lsId = asignaturaActiva?.levelSubjectId;
    if (!lsId) return;
    evaluarPruebaModuloMutation.mutate({
      levelSubjectId: lsId,
      moduleIndex: idxMod,
      respuestas: respPruebaMod,
    });
  };

  const totalLogradas = lecciones.filter((l) => mapaProgreso[l.oaId]?.practicaLograda).length;
  const pctAvance = lecciones.length > 0 ? Math.round((totalLogradas / lecciones.length) * 100) : 0;

  if (pilotoQuery.isLoading) {
    return (
      <div className="vx-aula-shell">
        <div className="vx-aula-cargando-wrap" role="status" aria-live="polite" aria-busy="true">
          <div className="vx-aula-cargando-card">
            <div className="vx-aula-orbita" aria-hidden="true">
              <span className="vx-aula-orbita-halo" />
              <span className="vx-aula-orbita-aro vx-aula-orbita-aro-ext" />
              <span className="vx-aula-orbita-aro vx-aula-orbita-aro-int" />
              <span className="vx-aula-orbita-nucleo">
                <img src="/logos/barkley_sello_navy.svg" alt="" width={28} height={28} />
              </span>
            </div>
            <h2 className="vx-aula-cargando-titulo">Preparando tu Aula de Estudio</h2>
            <p className="vx-aula-cargando-sub">Organizando tus módulos, libros y progreso...</p>
            <div className="vx-aula-cargando-barra" aria-hidden="true">
              <span className="vx-aula-cargando-barra-luz" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pilotoQuery.isError) {
    const msg = (pilotoQuery.error as Error)?.message;
    return (
      <div className="vx-aula-shell">
        <div className="vx-aula-main">
          <div className="vx-aula-card">
            <h2 className="vx-aula-h1">{msg === "UNAUTHORIZED" ? "Inicia sesión para entrar al Aula" : "No pudimos abrir el Aula"}</h2>
            <p className="vx-aula-objetivo" style={{ marginBottom: 16 }}>
              {msg === "UNAUTHORIZED"
                ? "Tu sesión no está activa. Vuelve a Vórtice para ingresar con tu cuenta."
                : "Revisa tu conexión o vuelve al inicio de Vórtice."}
            </p>
            <Link href="/vortice" className="vx-aula-btn-primario">
              Volver a Vórtice
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!leccion) {
    return (
      <div className="vx-aula-shell">
        <div className="vx-aula-main">
          <div className="vx-aula-card">
            <h2 className="vx-aula-h1">Aún no hay capítulos cargados en esta asignatura</h2>
            <Link href="/vortice" className="vx-aula-btn-primario">
              Volver a Vórtice
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const mediosPiloto = mediosPilotoMatematica5b.get(leccion.oaId);
  const videoUrl = leccion.puertas.video?.mediaUrl ?? (mediosPiloto ? `https://youtu.be/${mediosPiloto.videoId}` : null);
  const videosLista =
    leccion.puertas.video?.videos && leccion.puertas.video.videos.length > 0
      ? leccion.puertas.video.videos
      : videoUrl
        ? [
            {
              titulo: leccion.titulo,
              url: videoUrl,
              orientacion: leccion.puertas.video?.orientacion ?? (/\/shorts\//i.test(videoUrl) ? "vertical" : "horizontal"),
            },
          ]
        : [];
  const videoActivo = videosLista[videoActivoIdx] ?? videosLista[0] ?? null;
  const youtubeId = videoActivo ? youtubeVideoId(videoActivo.url) : null;
  const videoEsVertical = Boolean(
    videoActivo && (videoActivo.orientacion === "vertical" || /\/shorts\//i.test(videoActivo.url)),
  );
  const presentacionUrl = leccion.puertas.presentacion?.mediaUrl ?? null;
  const audioUrl = leccion.puertas.podcast?.mediaUrl ?? (mediosPiloto ? `https://youtu.be/${mediosPiloto.podcastId}` : null);
  const podcastYoutubeId = audioUrl ? youtubeVideoId(audioUrl) : null;
  const infografiaUrl = leccion.apoyos.infografiaUrl ?? mediosPiloto?.infografia;
  const infografiasLista =
    leccion.apoyos.infografias && leccion.apoyos.infografias.length > 0
      ? leccion.apoyos.infografias
      : infografiaUrl
        ? [{ titulo: leccion.titulo, url: infografiaUrl }]
        : [];
  const infografiaActiva = infografiasLista[infografiaActivaIdx] ?? infografiasLista[0] ?? null;
  function comenzarEstudio(formato: FormatoEstudio) {
    setRangoLibro(null);
    setFormatoEstudio(formato);
    setVideoActivoIdx(0);
    cambiarPaso("estudiar");
  }
  const cerrarEtapa = (etapa: EtapaContenido) => setEtapasCerradas((previas) => new Set(previas).add(etapa));
  function terminarEstudio() {
    cerrarEtapa("estudiar");
    cambiarPaso("practicar");
  }
  // `practicaLograda` del servidor solo se activa al lograr la comprobación.
  const logradas = etapasLogradas({
    cerradas: etapasCerradas,
    ejercicios: leccion.ejerciciosPractica.map((ej) => ej.id),
    correctos: new Set(Object.keys(respPractica).filter((id) => respPractica[id].correcta)),
    comprobado: Boolean(progresoActual?.practicaLograda),
  });
  const fuente = leccion.apoyos.fuenteMultimediaMineduc;
  const tramos: TramoContenido[] = ([1, 2] as const).flatMap((parte) => {
    const paginas = fuente?.paginas?.[`video${parte}`];
    if (!paginas || !videosLista[parte - 1]) return [];
    const recursos: TramoContenido["recursos"][number][] = [
      { titulo: `Video ${parte}`, abrir: () => { setVideoActivoIdx(parte - 1); setFormatoEstudio("video"); } },
    ];
    if (libroMineduc?.libro.codigoMineduc === fuente?.codigo && paginas[0] >= libroMineduc.rango.desde && paginas[1] <= libroMineduc.rango.hasta) {
      recursos.push({ titulo: "Leer en el MINEDUC", abrir: () => { setRangoLibro(paginas); setFormatoEstudio("libro_mineduc"); } });
    }
    const paginasInfografia = fuente?.paginas?.[`infografia${parte}`];
    if (infografiasLista[parte - 1] && paginasInfografia?.[0] === paginas[0] && paginasInfografia[1] === paginas[1]) {
      recursos.push({ titulo: `Infografía ${parte}`, abrir: () => { setInfografiaActivaIdx(parte - 1); setFormatoEstudio("infografia"); } });
    }
    return [{ titulo: `Tramo ${parte}`, paginas, recursos }];
  });
  const ejercicioActual = leccion.ejerciciosPractica[idxPractica] ?? leccion.ejerciciosPractica[0];
  const respActual = ejercicioActual ? respPractica[ejercicioActual.id] : undefined;
  const nivelPistaActual = ejercicioActual ? nivelPistaPorEj[ejercicioActual.id] : undefined;

  return (
    <div
      className="vx-editorial vx-aula-shell"
      data-tema-lectura={temaLectura}
      data-escala-texto={escalaTexto}
    >
        <header className="vx-aula-topbar">
          <div className="vx-aula-topbar-izq">
            <Link href="/vortice" className="vx-aula-btn-suave">
              <ArrowLeft size={15} />
              Vórtice
            </Link>
            <button
              type="button"
              className="vx-aula-btn-suave"
              onClick={() => setSidebarAbierto((v) => !v)}
              aria-expanded={sidebarAbierto}
            >
              <PanelLeft size={15} />
              {sidebarAbierto ? "Ocultar índice" : "Índice"}
            </button>
            <span className="vx-aula-titulo-top">
              {asignaturaActiva?.asignatura ?? leccion.asignatura ?? "Aula"} · {asignaturaActiva?.nivel ?? leccion.curso ?? "5.º Básico"}
            </span>
          </div>

          <div className="vx-aula-topbar-der">
            <div className="vx-confort-wrap">
              <button
                type="button"
                className="vx-aula-btn-suave"
                onClick={() => setConfortAbierto((v) => !v)}
                aria-expanded={confortAbierto}
                aria-label="Confort de lectura"
              >
                {temaLectura === "noche" ? <Moon size={14} /> : temaLectura === "sepia" ? <Type size={14} /> : <Sun size={14} />}
                Confort
              </button>
              {confortAbierto && (
                <div className="vx-confort-popover" role="dialog" aria-label="Opciones de confort de lectura">
                  <div>
                    <p className="vx-confort-grupo-titulo">Tema visual</p>
                    <div className="vx-confort-opciones">
                      <button
                        type="button"
                        className={`vx-confort-opt ${temaLectura === "dia" ? "activa" : ""}`}
                        onClick={() => setTemaLectura("dia")}
                      >
                        <Sun size={13} />
                        Día
                      </button>
                      <button
                        type="button"
                        className={`vx-confort-opt ${temaLectura === "sepia" ? "activa" : ""}`}
                        onClick={() => setTemaLectura("sepia")}
                      >
                        Sepia
                      </button>
                      <button
                        type="button"
                        className={`vx-confort-opt ${temaLectura === "noche" ? "activa" : ""}`}
                        onClick={() => setTemaLectura("noche")}
                      >
                        <Moon size={13} />
                        Noche
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="vx-confort-grupo-titulo">Tamaño de letra</p>
                    <div className="vx-confort-opciones">
                      <button
                        type="button"
                        className={`vx-confort-opt ${escalaTexto === "normal" ? "activa" : ""}`}
                        onClick={() => setEscalaTexto("normal")}
                      >
                        A
                      </button>
                      <button
                        type="button"
                        className={`vx-confort-opt ${escalaTexto === "grande" ? "activa" : ""}`}
                        onClick={() => setEscalaTexto("grande")}
                      >
                        A+
                      </button>
                      <button
                        type="button"
                        className={`vx-confort-opt ${escalaTexto === "muy-grande" ? "activa" : ""}`}
                        onClick={() => setEscalaTexto("muy-grande")}
                      >
                        A++
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`vx-confort-enfoque-btn ${!sidebarAbierto ? "activa" : ""}`}
                    onClick={() => {
                      setSidebarAbierto((v) => !v);
                      setConfortAbierto(false);
                    }}
                  >
                    <Maximize2 size={13} />
                    {sidebarAbierto ? "Activar Modo Enfoque" : "Salir de Modo Enfoque"}
                  </button>
                </div>
              )}
            </div>
            <Link href="/vortice/mallas" className="vx-aula-btn-suave">
              <Calendar size={14} />
              Malla anual
            </Link>
          </div>
        </header>

        <div className={`vx-aula-body ${sidebarAbierto ? "" : "sin-sidebar"}`}>
          {sidebarAbierto && (
            <aside className="vx-aula-sidebar" aria-label="Índice de capítulos">
              {cursosDisponibles.length > 1 && (
                <>
                  <label htmlFor="vx-aula-curso-select" className="vx-aula-sidebar-label">
                    Curso
                  </label>
                  <select
                    id="vx-aula-curso-select"
                    className="vx-aula-asig-select"
                    style={{ marginBottom: 10 }}
                    value={cursoActivoId}
                    onChange={(e) => {
                      const nuevoCurso = e.target.value;
                      const grupo = cursosDisponibles.find((c) => c.levelId.toLowerCase() === nuevoCurso);
                      const primera = grupo?.asignaturas[0];
                      if (!primera) return;
                      setLevelSubjectSeleccionado(primera.levelSubjectId);
                      setOaElegido(null);
                      setPruebaModuloIdx(null);
                      hidratacionRef.current = null;
                      setLocation(`/vortice/aula?levelSubjectId=${encodeURIComponent(primera.levelSubjectId)}`);
                    }}
                  >
                    {cursosDisponibles.map((curso) => (
                      <option key={curso.levelId} value={curso.levelId.toLowerCase()}>
                        {curso.nivel} ({curso.asignaturas.length} asig.)
                      </option>
                    ))}
                  </select>
                </>
              )}

              {asignaturasDelCursoActivo.length > 1 && (
                <>
                  <label htmlFor="vx-aula-asig-select" className="vx-aula-sidebar-label">
                    Asignatura
                  </label>
                  <select
                    id="vx-aula-asig-select"
                    className="vx-aula-asig-select"
                    value={asignaturaActiva?.levelSubjectId ?? levelSubjectSeleccionado ?? ""}
                    onChange={(e) => {
                      const nuevoLs = e.target.value;
                      setLevelSubjectSeleccionado(nuevoLs);
                      setOaElegido(null);
                      setPruebaModuloIdx(null);
                      hidratacionRef.current = null;
                      setLocation(`/vortice/aula?levelSubjectId=${encodeURIComponent(nuevoLs)}`);
                    }}
                  >
                    {asignaturasDelCursoActivo.map((asig) => (
                      <option key={asig.levelSubjectId} value={asig.levelSubjectId}>
                        {asig.asignatura} ({asig.totalLecciones})
                      </option>
                    ))}
                  </select>
                </>
              )}

              <div className="vx-aula-progreso-box">
                <div className="vx-aula-progreso-meta">
                  <span>Avance de la asignatura</span>
                  <strong>
                    {totalLogradas}/{lecciones.length}
                  </strong>
                </div>
                <div className="vx-aula-progreso-track">
                  <div className="vx-aula-progreso-fill" style={{ width: `${pctAvance}%` }} />
                </div>
              </div>

              <p className="vx-aula-sidebar-label">Módulos y contenidos</p>
              {leccionesAgrupadas.map(([nombreModulo, items], idxMod) => {
                const desbloqueado = estaModuloDesbloqueado(idxMod);
                const estadoMod = estadoModulo(idxMod);
                return (
                  <div key={nombreModulo} className="vx-aula-grupo" style={{ opacity: desbloqueado ? 1 : 0.72 }}>
                    <div
                      className="vx-aula-grupo-titulo"
                      style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                        {desbloqueado ? (
                          <Unlock size={12} style={{ color: "#235446" }} />
                        ) : (
                          <Lock size={12} style={{ color: "#B8531E" }} />
                        )}
                        {/^m[oó]dulo\s+\d+/i.test(nombreModulo) ? nombreModulo : `Módulo ${idxMod + 1} · ${nombreModulo}`}
                      </span>
                      <span style={{ fontSize: 10.5, fontWeight: 700, color: desbloqueado ? "#235446" : "#687471" }}>
                        {estadoMod?.aprobado ? `${estadoMod.pct}%` : desbloqueado ? "Abierto" : "Bloqueado"}
                      </span>
                    </div>
                    {items.map((item, idxItem) => {
                      const activo = item.oaId === leccion.oaId && pruebaModuloIdx === null && !repasoActivo;
                      const lograda = Boolean(mapaProgreso[item.oaId]?.practicaLograda);
                      return (
                        <button
                          key={item.oaId}
                          type="button"
                          className={`vx-aula-item-oa ${activo ? "activo" : ""}`}
                          onClick={() => {
                            if (!desbloqueado) {
                              setAvisoBloqueo(
                                `El Módulo ${idxMod + 1} está bloqueado. Aprueba la prueba final del Módulo ${idxMod} con ${umbralPrueba} % o más para desbloquearlo.`,
                              );
                              return;
                            }
                            setAvisoBloqueo(null);
                            setPruebaModuloIdx(null);
                            navegarAOa(item.oaId);
                          }}
                          style={{ cursor: desbloqueado ? "pointer" : "not-allowed" }}
                        >
                          {!desbloqueado ? (
                            <Lock size={14} style={{ color: "#879893", flexShrink: 0, marginTop: 2 }} />
                          ) : lograda ? (
                            <CheckCircle2 size={16} style={{ color: "var(--vx-primary, #235446)", flexShrink: 0, marginTop: 2 }} />
                          ) : (
                            <Circle size={15} style={{ color: "#97A3A0", flexShrink: 0, marginTop: 2 }} />
                          )}
                          <span>
                            <span className="vx-aula-item-titulo">
                              <strong className="vx-aula-item-num">Contenido {idxItem + 1}:</strong> {item.titulo}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                    {desbloqueado && paquetesActividadesPorModulo[idxMod] && (
                      <button
                        type="button"
                        className={`vx-aula-item-oa vx-aula-repaso-acceso ${actividadesModuloIdx === idxMod && repasoActivo ? "activo" : ""}`}
                        aria-current={actividadesModuloIdx === idxMod && repasoActivo ? "page" : undefined}
                        onClick={() => abrirActividadesModulo(idxMod)}
                      >
                        <span>Actividades didácticas</span>
                        <span className="vx-aula-repaso-chip">{((n) => `${n} ${n === 1 ? "juego" : "juegos"}`)(juegosDisponibles(paquetesActividadesPorModulo[idxMod]!).length)}</span>
                      </button>
                    )}
                    {desbloqueado && (
                      <button
                        type="button"
                        onClick={() => abrirPruebaModulo(idxMod)}
                        style={{
                          width: "100%",
                          marginTop: 6,
                          padding: "8px 10px",
                          borderRadius: 10,
                          border: "1px dashed #235446",
                          background: pruebaModuloIdx === idxMod ? "#E6F4F0" : "#FAF8F5",
                          color: "#235446",
                          fontSize: 12,
                          fontWeight: 700,
                          textAlign: "left",
                          cursor: "pointer",
                        }}
                      >
                        Prueba final Módulo {idxMod + 1} (≥ {umbralPrueba} %)
                      </button>
                    )}
                  </div>
                );
              })}
            </aside>
          )}

          <main className={`vx-aula-main ${modoVisorMineduc && !repasoActivo ? "modo-lector-mineduc" : ""}`}>
            {avisoBloqueo && (
              <div
                className="vx-aula-card"
                style={{
                  borderColor: "#E5A07E",
                  background: "#FFF6F2",
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 14,
                }}
              >
                <Lock size={18} style={{ color: "#B8531E", flexShrink: 0 }} />
                <span>{avisoBloqueo}</span>
              </div>
            )}

            {paqueteActividadesActivo && actividadesModuloIdx !== null ? (
              <ActividadesModulo
                key={paqueteActividadesActivo.id}
                paquete={paqueteActividadesActivo}
                terminados={(juegos?.terminados ?? []).filter((t) => t.moduleIndex === actividadesModuloIdx).map((t) => t.juego)}
                porRepasar={palabrasPorRepasar(actividadesModuloIdx)}
                guardar={(juego, falladas) => guardarJuego(actividadesModuloIdx, juego, falladas)}
                volver={() => setActividadesModuloIdx(null)}
                abrirPrueba={() => abrirPruebaModulo(actividadesModuloIdx)}
              />
            ) : pruebaModuloIdx !== null ? (
              (() => {
                const preguntas = pruebaModuloQuery.data?.preguntas ?? [];
                const haySiguiente = pruebaModuloIdx + 1 < leccionesAgrupadas.length;
                const yaRendida = !resPruebaMod && !evaluarPruebaModuloMutation.isPending && !!estadoModulo(pruebaModuloIdx)?.rendidaHoy;
                return (
                  <div className="vx-aula-card">
                    <p className="vx-aula-kicker">Evaluación de cierre · Requiere {umbralPrueba} % o más · Un intento por día</p>
                    <h1 className="vx-aula-h1">Prueba final · Módulo {pruebaModuloIdx + 1}</h1>
                    <p className="vx-aula-objetivo" style={{ marginBottom: 20 }}>
                      Aprueba esta evaluación integradora con un <strong>{umbralPrueba} % o más</strong>
                      {haySiguiente ? ` para desbloquear el Módulo ${pruebaModuloIdx + 2}.` : " para cerrar la asignatura."}
                    </p>
                    {asignaturaActiva && <ExplicaModulo key={pruebaModuloIdx} levelSubjectId={asignaturaActiva.levelSubjectId} modulo={pruebaModuloIdx + 1} />}
                    {yaRendida && (
                      <p role="status" className="vx-aula-objetivo">
                        Ya rendiste esta prueba hoy. {estadoModulo(pruebaModuloIdx)?.aprobado
                          ? "El módulo está aprobado."
                          : "Repasa los contenidos y vuelve a rendirla mañana."}
                      </p>
                    )}
                    {!yaRendida && pruebaModuloQuery.isPending && <p role="status" className="vx-aula-objetivo">Cargando preguntas…</p>}
                    {!yaRendida && pruebaModuloQuery.isError && (
                      <div role="alert" className="vx-aula-objetivo">
                        <p>{pruebaModuloQuery.error.message}</p>
                        <button type="button" className="vx-aula-btn-suave" onClick={() => void pruebaModuloQuery.refetch()}>Reintentar</button>
                      </div>
                    )}
                    {!yaRendida && preguntas.map((ej, idx) => (
                      <div key={ej.id} style={{ marginBottom: 18, paddingBottom: 14, borderBottom: "1px solid #F1ECE3" }}>
                        <p style={{ fontSize: 12, fontWeight: 700, color: "#B8531E", marginBottom: 4 }}>{ej.tema}</p>
                        <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 10 }}>
                          {idx + 1}. {ej.enunciado}
                        </p>
                        {mezclarAlternativas(ej.alternativas, semilla + ej.id).map((alt, i) => (
                          <button
                            key={alt.id}
                            type="button"
                            className={`vx-aula-opcion ${respPruebaMod[ej.id] === alt.id ? "elegida" : ""}`}
                            disabled={!!resPruebaMod}
                            onClick={() => setRespPruebaMod((prev) => ({ ...prev, [ej.id]: alt.id }))}
                          >
                            <strong style={{ color: "var(--vx-primary, #235446)" }}>{"ABCD"[i]}.</strong>
                            <span>{alt.texto}</span>
                          </button>
                        ))}
                      </div>
                    ))}

                    {resPruebaMod && (
                      <div
                        style={{
                          padding: "14px 16px",
                          borderRadius: 12,
                          background: resPruebaMod.aprobado ? "#E6F4F0" : "#FFF3EE",
                          border: `1px solid ${resPruebaMod.aprobado ? "#A5DDCD" : "#F3C3B2"}`,
                          marginBottom: 16,
                        }}
                      >
                        <strong>
                          Resultado: {resPruebaMod.pct} % ·{" "}
                          {resPruebaMod.aprobado
                            ? `Módulo ${pruebaModuloIdx + 1} aprobado.${haySiguiente ? ` Ya desbloqueaste el Módulo ${pruebaModuloIdx + 2}.` : ""}`
                            : `Aún no alcanzas el ${resPruebaMod.umbral} %. Repasa y vuelve a rendirla mañana.`}
                        </strong>
                        {resPruebaMod.temasPorRepasar.length > 0 && (
                          <p style={{ margin: "8px 0 0" }}>Para repasar: {resPruebaMod.temasPorRepasar.join(" · ")}</p>
                        )}
                      </div>
                    )}

                    {errorAccion && <p role="alert" className="vx-aula-objetivo" style={{ color: "#B8531E" }}>{errorAccion}</p>}

                    <div className="vx-aula-footer-nav">
                      <button type="button" className="vx-aula-btn-suave" onClick={() => setPruebaModuloIdx(null)}>
                        <ArrowLeft size={15} />
                        Volver al contenido
                      </button>
                      {!yaRendida && !resPruebaMod && (
                        <button
                          type="button"
                          className="vx-aula-btn-primario"
                          disabled={preguntas.length === 0 || Object.keys(respPruebaMod).length < preguntas.length || evaluarPruebaModuloMutation.isPending}
                          onClick={() => evaluarPruebaModulo(pruebaModuloIdx)}
                        >
                          Enviar prueba final
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()
            ) : leccionActualBloqueada ? (
              <div className="vx-aula-card vx-aula-placeholder">
                <Lock size={40} style={{ color: "#B8531E", margin: "0 auto" }} />
                <h3>Módulo {indiceModuloDeLeccion + 1} bloqueado</h3>
                <p>
                  Para abrir <strong>{leccion.titulo}</strong>, primero debes aprobar con un <strong>{umbralPrueba} % o más</strong> la prueba final del Módulo {indiceModuloDeLeccion}.
                </p>
                <button
                  type="button"
                  className="vx-aula-btn-primario"
                  onClick={() => {
                    const primeroAbierto = leccionesAgrupadas[0]?.[1]?.[0];
                    if (primeroAbierto) navegarAOa(primeroAbierto.oaId);
                  }}
                >
                  Ir al Módulo 1 abierto
                </button>
              </div>
            ) : (
              <>
                {!modoVisorMineduc && (
                  <BannerModulo modulo={leccion.modulo || "Módulo de estudio"}
                    asignatura={asignaturaActiva?.asignatura ?? leccion.asignatura ?? "Aula"}
                    curso={asignaturaActiva?.nivel ?? leccion.curso}
                    slug={asignaturaActiva?.slug} media={asignaturaActiva?.levelId.endsWith("m")} />
                )}
                {(() => {
                  const contenidosDelModulo = lecciones.filter((l) => (l.modulo || "Unidad 1") === (leccion.modulo || "Unidad 1"));
                  const posEnModulo = contenidosDelModulo.findIndex((l) => l.oaId === leccion.oaId);
                  const siguienteEnModulo = posEnModulo >= 0 && posEnModulo + 1 < contenidosDelModulo.length
                    ? contenidosDelModulo[posEnModulo + 1]
                    : null;
                  const modoLibroFoco =
                    pasoSimple === "estudiar" && (formatoEstudio === "libro" || formatoEstudio === "libro_mineduc");
                  if (modoVisorMineduc) return null;
                  return (
                    <div className={`vx-aula-cabecera ${modoLibroFoco ? "compacta" : ""}`}>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 10,
                          marginBottom: modoLibroFoco ? 0 : 6,
                        }}
                      >
                        <p className="vx-aula-kicker" style={{ margin: 0 }}>
                          Contenido {posEnModulo >= 0 ? posEnModulo + 1 : 1}: {leccion.titulo}
                        </p>
                        {siguienteEnModulo ? (
                          <button
                            type="button"
                            onClick={() => navegarAOa(siguienteEnModulo.oaId)}
                            style={{
                              border: "none",
                              background: "transparent",
                              color: "var(--vx-muted, #4F5D59)",
                              padding: "2px 0",
                              fontSize: 12.5,
                              fontWeight: 600,
                              cursor: "pointer",
                            }}
                          >
                            Siguiente: Contenido {posEnModulo + 2}: {siguienteEnModulo.titulo} →
                          </button>
                        ) : (
                          <span style={{ fontSize: 12, fontWeight: 600, color: "#B8531E" }}>
                            Último contenido del módulo
                          </span>
                        )}
                      </div>
                      {!modoLibroFoco && (
                        <>
                          <h1 className="vx-aula-h1">{leccion.titulo}</h1>
                          {pasoSimple !== "ubicar" && <p className="vx-aula-objetivo">{leccion.objetivo}</p>}
                        </>
                      )}
                    </div>
                  );
                })()}

                <RutaContenido etapa={pasoSimple} logradas={logradas} cambiar={cambiarPaso} />
                {pasoSimple === "ubicar" && (
                  <InicioContenido objetivo={leccion.objetivo} inicioEnVideo={videosLista.length > 0 && !/^[1-4]b$/i.test(asignaturaActiva?.levelId ?? "")}
                    empezar={() => { cerrarEtapa("ubicar"); comenzarEstudio(videosLista.length && !/^[1-4]b$/i.test(asignaturaActiva?.levelId ?? "") ? "video" : "libro"); }}
                    leer={() => { cerrarEtapa("ubicar"); comenzarEstudio("libro"); }} />
                )}

                {errorAccion && (
                  <div className="vx-aula-card" style={{ borderColor: "#C85A32", background: "#FFF6F2", padding: "14px 18px" }}>
                    <strong>Aviso:</strong> {errorAccion}
                  </div>
                )}

                {pasoSimple === "estudiar" && (
                  <>
                    {!modoVisorMineduc && <TramosContenido tramos={tramos} />}
                    {!modoVisorMineduc && <p className="mb-2 text-sm">Elige cómo estudiar este contenido. Puedes cambiar de recurso cuando lo necesites.</p>}
                    <div className="vx-aula-formatos" role="tablist" aria-label="Formatos de estudio del capítulo">
                      {libroMineduc && (
                        <button
                          type="button"
                          role="tab"
                          aria-selected={formatoEstudio === "libro_mineduc"}
                          className={`vx-aula-formato-btn vx-aula-formato-mineduc ${formatoEstudio === "libro_mineduc" ? "activo" : ""}`}
                          onClick={() => { setRangoLibro(null); setFormatoEstudio("libro_mineduc"); }}
                        >
                          <img
                            src="/logos/mineduc-emblema.png"
                            alt=""
                            aria-hidden="true"
                            className="vx-aula-logo-mineduc"
                          />
                          Libro MINEDUC
                          <span className="vx-aula-formato-tag">
                            pp. {libroMineduc.rango.desde}-{libroMineduc.rango.hasta}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        role="tab"
                        aria-selected={formatoEstudio === "libro"}
                        className={`vx-aula-formato-btn ${formatoEstudio === "libro" ? "activo" : ""}`}
                        onClick={() => setFormatoEstudio("libro")}
                      >
                        <BookOpen size={15} />
                        Guía
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={formatoEstudio === "video"}
                        className={`vx-aula-formato-btn ${formatoEstudio === "video" ? "activo" : ""}`}
                        onClick={() => setFormatoEstudio("video")}
                      >
                        <Film size={15} />
                        Videos
                        {videosLista.length > 1 ? (
                          <span className="vx-aula-formato-tag">{videosLista.length}</span>
                        ) : videosLista.length === 0 ? (
                          <span className="vx-aula-formato-tag">Próximamente</span>
                        ) : null}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={formatoEstudio === "audio"}
                        className={`vx-aula-formato-btn ${formatoEstudio === "audio" ? "activo" : ""}`}
                        onClick={() => setFormatoEstudio("audio")}
                      >
                        <Headphones size={15} />
                        Podcast
                        {!audioUrl && <span className="vx-aula-formato-tag">Voz guía</span>}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={formatoEstudio === "infografia"}
                        className={`vx-aula-formato-btn ${formatoEstudio === "infografia" ? "activo" : ""}`}
                        onClick={() => setFormatoEstudio("infografia")}
                      >
                        <ImageIcon size={15} />
                        Infografías
                        {infografiasLista.length > 1 && (
                          <span className="vx-aula-formato-tag">{infografiasLista.length}</span>
                        )}
                      </button>
                      {presentacionUrl && (
                        <button
                          type="button"
                          role="tab"
                          aria-selected={formatoEstudio === "presentacion"}
                          className={`vx-aula-formato-btn ${formatoEstudio === "presentacion" ? "activo" : ""}`}
                          onClick={() => setFormatoEstudio("presentacion")}
                        >
                          <Presentation size={15} />
                          Presentación
                        </button>
                      )}
                    </div>

                    {formatoEstudio === "libro" && (
                      <GuiaEstudioModulo
                        embebidoEnAula
                        curso={asignaturaActiva?.nivel ?? leccion.curso ?? "5.º Básico"}
                        asignatura={asignaturaActiva?.asignatura ?? leccion.asignatura ?? "Matemática"}
                        modulo={leccion.modulo}
                        lecciones={lecciones}
                        oaActualId={leccion.oaId}
                        onVolverAula={() => cambiarPaso("practicar")}
                        onIrAlAula={(oaIdDestino, pasoDestino) => {
                          if (oaIdDestino !== leccion.oaId) {
                            navegarAOa(oaIdDestino);
                          } else if (pasoDestino === "intentalo") {
                            terminarEstudio();
                          } else {
                            cambiarPaso(pasoDbASimple(pasoDestino));
                          }
                        }}
                      />
                    )}

                    {formatoEstudio === "libro_mineduc" && libroMineduc && libroMineduc.pdfUrlEfectiva && (
                      <Suspense
                        fallback={
                          <div className="vx-visor-cargando" role="status" aria-live="polite">
                            <span className="vx-visor-spinner" aria-hidden="true" />
                            <p className="vx-visor-cargando-titulo">Cargando libro MINEDUC...</p>
                            <p className="vx-visor-cargando-desc">
                              Preparando la página {libroMineduc.rango.desde} de tu lección.
                            </p>
                          </div>
                        }
                      >
                        <VisorLibro
                          pdfUrl={libroMineduc.pdfUrlEfectiva}
                          titulo={libroMineduc.libro.titulo}
                          subtituloLibro={libroMineduc.libro.editorial}
                          unidadActual={libroMineduc.rango.unidad}
                          leccionActual={libroMineduc.rango.leccion}
                          paginaInicial={rangoLibro?.[0] ?? libroMineduc.rango.desde}
                          paginaFinal={rangoLibro?.[1] ?? libroMineduc.rango.hasta}
                          paginasImpresas={libroMineduc.libro.paginasImpresas}
                          desfase={libroMineduc.libro.desfase}
                          subtemas={libroMineduc.rango.subtemas?.filter(s => !rangoLibro || (s.pagina >= rangoLibro[0] && s.pagina <= rangoLibro[1]))}
                          unidades={libroMineduc.libro.unidades}
                          onCerrar={() => setFormatoEstudio("libro")}
                        />
                      </Suspense>
                    )}

                    {formatoEstudio === "video" && (
                      <div className="vx-aula-card">
                        {videoActivo ? (
                          <>
                            {videosLista.length > 1 && (
                              <div className="vx-media-selector" role="tablist" aria-label="Videos del contenido">
                                {videosLista.map((v, idx) => (
                                  <button
                                    key={`${v.url}-${idx}`}
                                    type="button"
                                    role="tab"
                                    aria-selected={idx === videoActivoIdx}
                                    className={`vx-media-pill ${idx === videoActivoIdx ? "activo" : ""}`}
                                    onClick={() => setVideoActivoIdx(idx)}
                                  >
                                    Video {idx + 1}: {v.titulo}
                                  </button>
                                ))}
                              </div>
                            )}
                            <div className={videoEsVertical ? "vx-video-vertical-wrap" : "vx-video-horizontal-wrap"}>
                              {youtubeId ? (
                                <iframe
                                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?playsinline=1`}
                                  title={`Video: ${videoActivo.titulo}`}
                                  allow="encrypted-media; picture-in-picture"
                                  allowFullScreen
                                  referrerPolicy="strict-origin-when-cross-origin"
                                  className={videoEsVertical ? "vx-video-frame-vertical" : "vx-video-frame-horizontal"}
                                />
                              ) : (
                                <video
                                  key={videoActivo.url}
                                  controls
                                  playsInline
                                  src={videoActivo.url}
                                  className={videoEsVertical ? "vx-video-frame-vertical" : "vx-video-frame-horizontal"}
                                />
                              )}
                            </div>
                            {youtubeId && (
                              <p style={{ marginTop: 10, textAlign: videoEsVertical ? "center" : "left" }}>
                                <a href={`https://www.youtube.com/watch?v=${youtubeId}`} target="_blank" rel="noopener noreferrer">
                                  Ver en YouTube
                                </a>
                              </p>
                            )}
                          </>
                        ) : (
                          <div className="vx-aula-placeholder">
                            <Film size={36} style={{ color: "var(--vx-primary, #235446)", margin: "0 auto" }} />
                            <h3>Videos explicativos en producción</h3>
                            <p>
                              Aquí se mostrarán los videos de <strong>{leccion.titulo}</strong>. Mientras tanto, puedes estudiar en el Libro MINEDUC o la Guía.
                            </p>
                            <button type="button" className="vx-aula-btn-primario" onClick={() => setFormatoEstudio("libro")}>
                              Volver a la Guía
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {formatoEstudio === "presentacion" && (
                      <div className="vx-aula-card">
                        {presentacionUrl ? (
                          <>
                            <iframe
                              src={presentacionUrl}
                              title={`Presentación ${leccion.titulo}`}
                              style={{ width: "100%", height: 520, border: "none", borderRadius: 12 }}
                            />
                            <p><a href={presentacionUrl} target="_blank" rel="noopener noreferrer">Abrir presentación PDF</a></p>
                          </>
                        ) : (
                          <div className="vx-aula-placeholder">
                            <Presentation size={36} style={{ color: "var(--vx-accent, #B8531E)", margin: "0 auto" }} />
                            <h3>Presentación visual en producción</h3>
                            <p>
                              Aquí quedará disponible la presentación interactiva por diapositivas de <strong>{leccion.titulo}</strong>. Mientras tanto puedes estudiar el contenido completo en la Guía.
                            </p>
                            <button type="button" className="vx-aula-btn-primario" onClick={() => setFormatoEstudio("libro")}>
                              Volver a la Guía
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {formatoEstudio === "infografia" && (
                      <div className="vx-aula-card">
                        <h2 style={{ fontFamily: "Newsreader, Georgia, serif", fontSize: 22, marginTop: 0 }}>
                          Síntesis visual · {leccion.titulo}
                        </h2>
                        {infografiasLista.length > 1 && (
                          <div className="vx-media-selector" role="tablist" aria-label="Infografías del contenido">
                            {infografiasLista.map((inf, idx) => (
                              <button
                                key={`${inf.url}-${idx}`}
                                type="button"
                                role="tab"
                                aria-selected={idx === infografiaActivaIdx}
                                className={`vx-media-pill ${idx === infografiaActivaIdx ? "activo" : ""}`}
                                onClick={() => setInfografiaActivaIdx(idx)}
                              >
                                Infografía {idx + 1}: {inf.titulo}
                              </button>
                            ))}
                          </div>
                        )}
                        {infografiaActiva && (
                          <div style={{ marginBottom: 18 }}>
                            <a
                              href={infografiaActiva.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Abrir ${infografiaActiva.titulo} en tamaño completo`}
                            >
                              <img
                                src={infografiaActiva.url}
                                alt={`Infografía: ${infografiaActiva.titulo}`}
                                loading="lazy"
                                style={{ width: "100%", borderRadius: 12, display: "block" }}
                              />
                            </a>
                          </div>
                        )}
                        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginBottom: 18 }}>
                          {leccion.apoyos.mapaMental.map((m) => (
                            <div key={m.nodo} style={{ padding: 14, borderRadius: 12, background: "#FAF8F5", border: "1px solid var(--vx-line, #E6E0D6)" }}>
                              <strong style={{ display: "block", color: "var(--vx-primary, #235446)", marginBottom: 4 }}>{m.nodo}</strong>
                              <span style={{ fontSize: 13.5, lineHeight: 1.5, color: "#2D3835" }}>{m.detalle}</span>
                            </div>
                          ))}
                        </div>
                        {leccion.apoyos.infografiaResumen.length > 0 && (
                          <ul style={{ paddingLeft: 20, margin: 0, fontSize: 14.5, lineHeight: 1.65 }}>
                            {leccion.apoyos.infografiaResumen.map((linea, i) => (
                              <li key={i}>{linea}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {formatoEstudio === "audio" && (
                      <div className="vx-aula-card">
                        {podcastYoutubeId ? (
                          <>
                            <iframe
                              src={`https://www.youtube-nocookie.com/embed/${podcastYoutubeId}?playsinline=1`}
                              title={`Podcast: ${leccion.titulo}`}
                              allow="encrypted-media; picture-in-picture"
                              allowFullScreen
                              referrerPolicy="strict-origin-when-cross-origin"
                              style={{ display: "block", width: "100%", aspectRatio: "16 / 9", border: 0, borderRadius: 12 }}
                            />
                            <p><a href={`https://www.youtube.com/watch?v=${podcastYoutubeId}`} target="_blank" rel="noopener noreferrer">Ver en YouTube</a></p>
                          </>
                        ) : audioUrl ? (
                          <audio controls src={audioUrl} style={{ width: "100%" }} />
                        ) : (
                          <div className="vx-aula-placeholder">
                            <Headphones size={36} style={{ color: "var(--vx-primary, #235446)", margin: "0 auto" }} />
                            <h3>Podcast resumen del capítulo</h3>
                            <p>
                              El podcast narrado de estudio está en producción. Mientras tanto, puedes escuchar el resumen guiado en voz alta ahora mismo.
                            </p>
                            {voz.soporta && (
                              <button
                                type="button"
                                className="vx-aula-btn-primario"
                                onClick={() => voz.alternar(`${leccion.codigo}. ${leccion.titulo}. ${leccion.objetivo}. ${leccion.ejemploResuelto.pasos.join(". ")}`)}
                              >
                                {voz.hablando ? <VolumeX size={16} /> : <Volume2 size={16} />}
                                {voz.hablando ? "Detener lectura" : "Escuchar resumen en voz alta"}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="vx-aula-footer-nav">
                      <span style={{ fontSize: 13, color: "var(--vx-muted, #576561)" }}>
                        Cuando termines de revisar el capítulo, pasa a practicar.
                      </span>
                      <button type="button" className="vx-aula-btn-primario" onClick={terminarEstudio}>
                        Terminé de estudiar, ir a Practico
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </>
                )}

                {pasoSimple === "practicar" && ejercicioActual && (
                  <div className="vx-aula-card">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }}>
                      <span style={{ fontSize: 12.5, fontWeight: 700, color: "var(--vx-primary, #235446)" }}>
                        Ejercicio {idxPractica + 1} de {leccion.ejerciciosPractica.length}
                      </span>
                      <button type="button" className="vx-aula-btn-suave" onClick={() => setVerBorrador((v) => !v)}>
                        <Pencil size={14} />
                        {verBorrador ? "Ocultar borrador" : "Borrador digital"}
                      </button>
                    </div>

                    <p style={{ fontSize: 16.5, fontWeight: 600, lineHeight: 1.5, marginBottom: 16 }}>
                      {ejercicioActual.enunciado}
                    </p>

                    <div>
                      {mezclarAlternativas(ejercicioActual.alternativas, semilla + ejercicioActual.id, "pistas" in ejercicioActual ? ejercicioActual.pistas : undefined).map((alt, i) => {
                        const elegida = respActual?.opcionId === alt.id;
                        return (
                          <button
                            key={alt.id}
                            type="button"
                            className={`vx-aula-opcion ${elegida ? "elegida" : ""}`}
                            disabled={registrarPracticaMutation.isPending}
                            onClick={() =>
                              registrarPracticaMutation.mutate({
                                oaId: leccion.oaId,
                                preguntaId: ejercicioActual.id,
                                opcionId: alt.id,
                                usoPista: Boolean(nivelPistaActual),
                                clientSubmissionId: `${leccion.oaId}-${ejercicioActual.id}-${Date.now()}`,
                              })
                            }
                          >
                            <strong style={{ color: "var(--vx-primary, #235446)" }}>{"ABCD"[i]}.</strong>
                            <span>{alt.texto}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {([1, 2, 3] as const).map((n) => (
                        <button
                          key={n}
                          type="button"
                          className="vx-aula-btn-suave"
                          onClick={() => setNivelPistaPorEj((prev) => ({ ...prev, [ejercicioActual.id]: n }))}
                        >
                          <Lightbulb size={14} />
                          Pista {n}
                        </button>
                      ))}
                    </div>

                    {nivelPistaActual && (
                      <div style={{ marginTop: 12, padding: "12px 14px", borderRadius: 12, background: "#FDF6EC", border: "1px solid #F0D9B5", fontSize: 14 }}>
                        <strong>Pista {nivelPistaActual}:</strong> {pistaPorNivel(ejercicioActual, nivelPistaActual)}
                      </div>
                    )}

                    {respActual && (
                      <div
                        style={{
                          marginTop: 14,
                          padding: "12px 16px",
                          borderRadius: 12,
                          background: respActual.correcta ? "#E6F4F0" : "#FFF3EE",
                          border: `1px solid ${respActual.correcta ? "#A5DDCD" : "#F3C3B2"}`,
                          fontSize: 14,
                        }}
                      >
                        <strong>{respActual.correcta ? "Bien resuelto." : "Casi, revisa la pista e inténtalo de nuevo."}</strong>
                        {respActual.nota && <p style={{ margin: "6px 0 0" }}>{respActual.nota}</p>}
                        {respActual.explicacion && <p style={{ margin: "6px 0 0" }}>{respActual.explicacion}</p>}
                      </div>
                    )}

                    {respActual && !respActual.correcta && tieneBases && <DiagnosticoBase key={leccion.oaId} oaId={leccion.oaId} abrirLeccion={navegarAOa} />}

                    {verBorrador && (
                      <div style={{ marginTop: 18 }}>
                        <BorradorDigital titulo="Borrador de práctica" />
                      </div>
                    )}

                    <div className="vx-aula-footer-nav">
                      <button
                        type="button"
                        className="vx-aula-btn-suave"
                        onClick={() => (idxPractica > 0 ? setIdxPractica((i) => i - 1) : cambiarPaso("estudiar"))}
                      >
                        <ArrowLeft size={15} />
                        {idxPractica > 0 ? "Ejercicio anterior" : "Volver a Estudiar"}
                      </button>
                      {idxPractica + 1 < leccion.ejerciciosPractica.length ? (
                        <button type="button" className="vx-aula-btn-primario" onClick={() => setIdxPractica((i) => i + 1)}>
                          Siguiente ejercicio
                          <ArrowRight size={16} />
                        </button>
                      ) : (
                        <button type="button" className="vx-aula-btn-primario" onClick={() => cambiarPaso("comprobar")}>
                          Ir a Comprobar
                          <ArrowRight size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {pasoSimple === "comprobar" && (
                  <div className="vx-aula-card">
                    <h2 style={{ fontFamily: "Newsreader, Georgia, serif", fontSize: 22, marginTop: 0 }}>
                      Comprobación · {leccion.titulo}
                    </h2>
                    <p style={{ fontSize: 14.5, color: "var(--vx-muted, #4F5D59)", marginBottom: 20 }}>
                      Responde estas 3 preguntas sin reloj para confirmar tu dominio antes de pasar al siguiente capítulo.
                    </p>

                    {leccion.ejerciciosComprobacion.map((ej, idx) => (
                      <div key={ej.id} style={{ marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid #F1ECE3" }}>
                        <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 10 }}>
                          {idx + 1}. {ej.enunciado}
                        </p>
                        {mezclarAlternativas(ej.alternativas, semilla + ej.id).map((alt, i) => {
                          const elegida = respComprueba[ej.id] === alt.id;
                          return (
                            <button
                              key={alt.id}
                              type="button"
                              className={`vx-aula-opcion ${elegida ? "elegida" : ""}`}
                              onClick={() => setRespComprueba((prev) => ({ ...prev, [ej.id]: alt.id }))}
                            >
                              <strong style={{ color: "var(--vx-primary, #235446)" }}>{"ABCD"[i]}.</strong>
                              <span>{alt.texto}</span>
                            </button>
                          );
                        })}
                        {resComprueba && (
                          <p style={{ fontSize: 13.5, marginTop: 6, color: resComprueba.detalle[ej.id] ? "var(--vx-primary, #235446)" : "#B8531E" }}>
                            {resComprueba.detalle[ej.id] ? "Respuesta lograda." : "Conviene repasar esta pregunta en la Guía."}
                            {resComprueba.notas?.[ej.id] ? ` ${resComprueba.notas[ej.id]}` : ""}
                            {resComprueba.explicaciones?.[ej.id] ? ` ${resComprueba.explicaciones[ej.id]}` : ""}
                          </p>
                        )}
                      </div>
                    ))}

                    {resComprueba && (
                      <div
                        style={{
                          padding: "14px 16px",
                          borderRadius: 12,
                          background: resComprueba.estado === "logrado" ? "#E6F4F0" : "#FDF6EC",
                          border: `1px solid ${resComprueba.estado === "logrado" ? "#A5DDCD" : "#F0D9B5"}`,
                          marginBottom: 16,
                        }}
                      >
                        <strong>
                          {resComprueba.estado === "logrado"
                            ? "Capítulo logrado. Ya puedes avanzar al siguiente tema."
                            : "Buen intento. Revisa la Guía y vuelve a comprobar cuando te sientas listo."}
                        </strong>
                        {resComprueba.estado !== "logrado" && (
                          <button type="button" className="vx-aula-btn-suave ml-2" onClick={() => comenzarEstudio("libro")}>Repasar en la guía</button>
                        )}
                      </div>
                    )}

                    {resComprueba && resComprueba.estado !== "logrado" && tieneBases && <DiagnosticoBase key={leccion.oaId} oaId={leccion.oaId} abrirLeccion={navegarAOa} />}

                    {paqueteActividadesLeccion && (
                      <button
                        className="vx-aula-btn-suave"
                        type="button"
                        onClick={() => abrirActividadesModulo(indiceModuloDeLeccion)}
                      >
                        Abrir actividades didácticas del módulo
                      </button>
                    )}
                    <div className="vx-aula-footer-nav">
                      <button type="button" className="vx-aula-btn-suave" onClick={() => cambiarPaso("practicar")}>
                        <ArrowLeft size={15} />
                        Volver a Practicar
                      </button>
                      <div style={{ display: "flex", gap: 10 }}>
                        <button
                          type="button"
                          className="vx-aula-btn-primario"
                          disabled={
                            comprobarMutation.isPending ||
                            Object.keys(respComprueba).length < leccion.ejerciciosComprobacion.length
                          }
                          onClick={() => comprobarMutation.mutate({ respuestas: respComprueba, origen: "normal" })}
                        >
                          {comprobarMutation.isPending ? "Revisando..." : "Enviar comprobación"}
                        </button>
                        {siguienteLeccion && (
                          <button
                            type="button"
                            className="vx-aula-btn-suave"
                            onClick={() => navegarAOa(siguienteLeccion.oaId)}
                          >
                            Siguiente capítulo
                            <ArrowRight size={15} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>

        <VorticeNavegacionMovil variante="estudiante" activo="/vortice/aula" />
      </div>
      );
}
