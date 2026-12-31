// Inicio del estudiante, maqueta A «Panorámica» (elegida por el sostenedor, 2026-11-27).
// Solo presentación: los datos y los enlaces los decide VorticeInicio.
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, Check, Lock, Play } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import StateBlock from "@/components/vortice/StateBlock";
import RepasoHoy from "@/components/vortice/RepasoHoy";
import { MALLAS_CURRICULARES } from "@/data/mallas/mallasCurriculares";
import type { VorticeOverview } from "@shared/vortice";
import { UMBRAL_PRUEBA_MODULO, type EstadoModulos } from "@shared/pruebaModulo";
import type { useInicioDatos } from "./useInicioDatos";
import { saludoEstudiante } from "./saludo";
import "./inicio.css";

type Asignatura = VorticeOverview["subjects"][number];

interface Props {
  datos?: ReturnType<typeof useInicioDatos>;
  muestra?: VorticeOverview;
  nombre: string | null;
  linkSiguiente: string;
  aEvaluacion: boolean;
  repasosTotal: number;
  hrefAsignatura: (asignatura: Asignatura) => string;
  miniatura: (slug: string, nombre: string, tramo: string | null | undefined) => string | null;
}

const TINTES: [RegExp, string][] = [
  [/matemat/, "azul"], [/lengua/, "violeta"], [/histor|geograf/, "naranja"], [/cienc/, "turquesa"],
];
const ORDEN = ["azul", "violeta", "naranja", "turquesa"];
const tinte = (nombre: string, i: number) => {
  const n = nombre.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  return TINTES.find(([r]) => r.test(n))?.[1] ?? ORDEN[i % ORDEN.length];
};

export function InicioPanoramico({ datos, muestra, nombre, linkSiguiente, aEvaluacion, repasosTotal, hrefAsignatura, miniatura }: Props) {
  const ov = muestra ?? datos?.overview.data;
  const siguiente = ov?.nextStep;
  const [asigRutaId, setAsigRutaId] = useState<string | null>(null);
  const modulosEstadoQuery = useQuery<EstadoModulos>({
    queryKey: ["/api/vortice/aula/modulos-estado"],
    queryFn: async () => {
      const res = await fetch("/api/vortice/aula/modulos-estado", { credentials: "include" });
      if (!res.ok) throw new Error("No pudimos cargar el estado de tus módulos.");
      return res.json();
    },
    enabled: !muestra,
    staleTime: 30_000,
  });
  const umbralPrueba = modulosEstadoQuery.data?.umbral ?? UMBRAL_PRUEBA_MODULO.regular;
  const estadoModulos = muestra ? undefined : modulosEstadoQuery.data?.modulos;

  const asigRutaActiva = useMemo(() => {
    const lista = ov?.subjects ?? [];
    if (!lista.length) return null;
    return lista.find((s) => s.levelSubjectId === asigRutaId) ?? lista[0];
  }, [ov?.subjects, asigRutaId]);

  const modulosRuta = useMemo(() => {
    if (!ov?.level?.id || !asigRutaActiva) return [];
    const mallaNivel = MALLAS_CURRICULARES.find((m) => m.nivelId === ov.level!.id.toLowerCase());
    if (!mallaNivel) return [];
    const slug = asigRutaActiva.subjectSlug.toLowerCase();
    const asigMalla = mallaNivel.asignaturas.find(
      (a) => a.slug === slug || a.slug.startsWith(`${slug}-`) || slug.startsWith(`${a.slug}-`),
    );
    if (!asigMalla) return [];
    const mapa = new Map<string, typeof asigMalla.oas[number][]>();
    for (const oa of asigMalla.oas) {
      const arr = mapa.get(oa.unidad) ?? [];
      arr.push(oa);
      mapa.set(oa.unidad, arr);
    }
    return Array.from(mapa.entries()).map(([nombreMod, contenidos], idx) => {
      const estado = estadoModulos?.[`${asigRutaActiva.levelSubjectId}::m${idx + 1}`];
      return { numero: idx + 1, nombreMod, contenidos, desbloqueado: idx === 0 || !!estado?.abierto, aprobado: !!estado?.aprobado, pctPropio: estado?.pct ?? 0 };
    });
  }, [ov?.level, asigRutaActiva, estadoModulos]);
  // La menos avanzada primero, igual que el siguiente paso del servidor.
  const asignaturaAula = ov?.subjects
    .filter((s) => s.deliveryMode === "aula_universal" && (s.aulaProgreso?.total ?? 0) > 0)
    .sort((a, b) => (a.percent ?? 0) - (b.percent ?? 0))[0];
  const tieneAsignaturas = !!ov?.subjects.length;
  const inicioVacio = datos?.overview.isSuccess && !tieneAsignaturas && !siguiente;
  const escena = ov?.track ?? "basica-5-8";
  const mapa = datos?.mapa.data?.disponible ? datos?.mapa.data.resumen : null;
  const bloques = datos?.bloques.data?.bloques ?? [];
  const hechos = bloques.filter((b) => b.completado).length;
  const examen = datos?.panel.data?.proximaEvaluacion;
  const enPractica = mapa ? mapa.enPractica + mapa.porReforzar + mapa.porComprobar : 0;

  return (
    <div className="ini" data-vacio={inicioVacio}>
      <section className="ini-hero" aria-labelledby="ini-saludo">
        {(ov?.track || inicioVacio) && (
          <img
            className="ini-escena" data-tramo={escena}
            src={`/images/vortice/heroes/${escena}-1600.webp`}
            srcSet={`/images/vortice/heroes/${escena}-640.webp 640w, /images/vortice/heroes/${escena}-1024.webp 1024w, /images/vortice/heroes/${escena}-1600.webp 1600w`}
            sizes="100vw" width={1600} height={686} alt="" aria-hidden="true" decoding="async" fetchPriority="high"
          />
        )}
        <div className="ini-saludo">
          <h1 id="ini-saludo" className="ini-hola">{saludoEstudiante(new Date().getHours(), nombre)}{inicioVacio ? "" : ". Tu siguiente paso"}</h1>
          {datos?.overview.isLoading ? (
            <div aria-busy="true"><Skeleton className="h-32 w-80 max-w-full rounded-2xl bg-white/20" /></div>
          ) : datos?.overview.isError ? (
            <StateBlock tipo="error" texto="No pudimos cargar tu siguiente paso." onReintentar={() => datos?.overview.refetch()} />
          ) : siguiente ? (
            <>
              <h2 id="ini-paso" className="ini-titulo">{siguiente.subjectName}</h2>
              <p className="ini-item">{siguiente.itemTitle}</p>
              <Link className="ini-cta" href={linkSiguiente}><Play aria-hidden="true" />{aEvaluacion ? "Rendir mi evaluación" : `Continuar en ${siguiente.subjectName}`}</Link>
            </>
          ) : asignaturaAula ? (
            <>
              <h2 id="ini-paso" className="ini-titulo">{asignaturaAula.subjectName}</h2>
              <p className="ini-item">Elige una lección o retoma donde quedaste.</p>
              <Link className="ini-cta" href={hrefAsignatura(asignaturaAula)}><Play aria-hidden="true" />Abrir Aula Universal</Link>
            </>
          ) : tieneAsignaturas ? (
            <>
              <h2 id="ini-paso" className="ini-titulo ini-titulo-largo">Elige qué estudiar</h2>
              <p className="ini-item">Abre una asignatura para revisar su contenido y tu avance.</p>
              <a className="ini-cta" href="#asignaturas">Ver mis asignaturas</a>
            </>
          ) : (
            <>
              <h2 id="ini-paso" className="ini-titulo ini-titulo-largo">Tu espacio de estudio</h2>
              <p className="ini-item">Aún no tienes asignaturas. Tu tutor puede ayudarte a revisar tu curso.</p>
              <Link className="ini-cta" href="/vortice/apoyo">Consultar a mi tutor <ArrowRight aria-hidden="true" /></Link>
            </>
          )}
        </div>
      </section>

      <div className="ini-cuerpo">
        {!muestra && tieneAsignaturas && <RepasoHoy />}
        {!inicioVacio && <section id="asignaturas" aria-labelledby="ini-asignaturas">
          <h2 id="ini-asignaturas" className="ini-seccion">Mis asignaturas</h2>
          {datos?.overview.isLoading ? (
            <div className="ini-grid" aria-busy="true">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="aspect-[3/4] w-full rounded-[26px] bg-white" />)}</div>
          ) : datos?.overview.isError ? (
            <div className="ini-panel"><StateBlock tipo="error" texto="No pudimos cargar tus asignaturas." onReintentar={() => datos?.overview.refetch()} /></div>
          ) : !ov?.subjects.length ? (
            <div className="ini-panel"><p>Tus cursos aparecerán aquí apenas queden asignados a tu nivel.</p></div>
          ) : (
            <ul className="ini-grid" data-una={ov.subjects.length === 1}>
              {ov.subjects.map((s, i) => {
                const arte = miniatura(s.subjectSlug, s.subjectName, ov.track);
                return (
                  <li key={s.levelSubjectId}>
                    <Link className="ini-card" data-tinte={tinte(s.subjectName, i)} href={hrefAsignatura(s)}>
                      <span className="ini-arte">
                        {arte ? (
                          <img src={`/images/vortice/asignaturas/${arte}-400.webp`} srcSet={`/images/vortice/asignaturas/${arte}-400.webp 400w, /images/vortice/asignaturas/${arte}-800.webp 800w`}
                            sizes="(max-width: 540px) 45vw, 290px" width={400} height={300} alt="" decoding="async" loading="lazy" />
                        ) : <span className="ini-letras" aria-hidden="true">{s.subjectName.slice(0, 2)}</span>}
                      </span>
                      <span className="ini-pie">
                        <b>{s.subjectName}</b>
                      </span>
                      <span className="ini-avance">
                        {s.percent === null ? <small>Sin contenido aún</small> : (
                          <>
                            <span className="ini-barra" aria-hidden="true"><i style={{ width: `${s.percent}%` }} /></span>
                            <small className="ini-pct">{s.percent}% <span className="sr-only">de avance</span></small>
                          </>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>}

        {asigRutaActiva && modulosRuta.length > 0 && (
          <section aria-labelledby="ini-ruta-modulos" style={{ marginTop: 28 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
              <h2 id="ini-ruta-modulos" className="ini-seccion" style={{ margin: 0 }}>
                Módulos y contenidos de tu curso
              </h2>
              <span style={{ fontSize: 14, color: "#475551" }}>
                Módulo 1 abierto · Aprueba cada prueba final con {umbralPrueba} % o más para desbloquear el siguiente
              </span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
              {(ov?.subjects ?? []).map((s) => {
                const activa = s.levelSubjectId === asigRutaActiva.levelSubjectId;
                return (
                  <button
                    key={s.levelSubjectId}
                    type="button"
                    onClick={() => setAsigRutaId(s.levelSubjectId)}
                    style={{
                      padding: "7px 14px",
                      borderRadius: 999,
                      border: `1px solid ${activa ? "#235446" : "#DDD7CC"}`,
                      background: activa ? "#235446" : "#FFFFFF",
                      color: activa ? "#FFFFFF" : "#1D2623",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {s.subjectName}
                  </button>
                );
              })}
            </div>

            <ol className="ini-camino">
              {modulosRuta.map((mod) => {
                const { aprobado } = mod;
                const estado = aprobado ? "aprobado" : mod.desbloqueado ? "abierto" : "bloqueado";
                return (
                  <li key={mod.nombreMod} data-estado={estado}>
                    <span className="ini-nodo" aria-hidden="true">
                      {aprobado ? <Check size={20} strokeWidth={3} /> : mod.desbloqueado ? mod.numero : <Lock size={17} />}
                    </span>
                    <div className="ini-tramo">
                      <div className="ini-tramo-cabeza">
                        <h3>{/^m[oó]dulo\s+\d+/i.test(mod.nombreMod) ? mod.nombreMod : `Módulo ${mod.numero} · ${mod.nombreMod}`}</h3>
                        <span>{aprobado ? `Aprobado (${mod.pctPropio}%)` : mod.desbloqueado ? "Abierto" : "Con candado"}</span>
                      </div>
                      <ul>
                        {mod.contenidos.map((c) => <li key={c.oaCodigo}>{c.tituloCorto ?? c.titulo}</li>)}
                      </ul>
                      {mod.desbloqueado ? (
                        <Link className="ini-entrar" href={hrefAsignatura(asigRutaActiva)}>
                          Entrar al Módulo {mod.numero}<ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      ) : (
                        <p className="ini-candado">Aprueba la prueba final del Módulo {mod.numero - 1} con {umbralPrueba} % o más</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {!muestra && <div className="ini-dos">
          <section className="ini-panel ini-oscuro" aria-labelledby="ini-se">
            <h2 id="ini-se">Lo que sé</h2>
            {datos?.mapa.isLoading ? (
              <Skeleton className="h-16 w-full rounded-xl bg-white/20" />
            ) : (
              <ul className="ini-cifras">
                {mapa && <li data-tono="dorado"><b>{mapa.dominados}</b>{mapa.dominados === 1 ? "confirmada" : "confirmadas"}</li>}
                {mapa && <li data-tono="violeta"><b>{enPractica}</b>en práctica</li>}
                <li data-tono="naranja">{inicioVacio && !repasosTotal ? "Sin repasos pendientes" : <><b>{repasosTotal}</b>{repasosTotal === 1 ? "repaso" : "repasos"}</>}</li>
              </ul>
            )}
            <Link className="ini-enlace" href="/vortice/conocimientos">Ver mi mapa<ArrowRight aria-hidden="true" /></Link>
          </section>

          <section className="ini-panel" aria-labelledby="ini-voy">
            <div className="ini-fila">
              <h2 id="ini-voy">Cómo voy</h2>
              {ov?.totals.percent != null && <p className="ini-grande"><b>{ov.totals.percent}%</b><span>de avance en actividades</span></p>}
            </div>
            <div className="ini-fila">
              {bloques.length > 0 && <ol className="ini-puntos" aria-hidden="true">{bloques.map((b, i) => <li key={b.id} data-hecho={b.completado}>{i + 1}</li>)}</ol>}
              <p>{datos?.bloques.isLoading ? "Cargando bloques" : datos?.bloques.isError ? "No pudimos cargar tus bloques" : bloques.length ? `${hechos} de ${bloques.length} bloques de la semana` : "Sin bloques esta semana"}</p>
            </div>
            {examen && (
              <p className="ini-examen">
                {examen.dias === 0 ? `Evaluación de ${examen.subjectName} hoy` : `Evaluación de ${examen.subjectName} en ${examen.dias} ${examen.dias === 1 ? "día" : "días"}`}
              </p>
            )}
            <div className="ini-enlaces">
              <Link className="ini-enlace" href="/vortice/semana">Ver mi semana<ArrowRight aria-hidden="true" /></Link>
              {!inicioVacio && <Link className="ini-enlace" href="/vortice/apoyo">Pedir ayuda a mi tutor</Link>}
            </div>
          </section>
        </div>}
      </div>
    </div>
  );
}
