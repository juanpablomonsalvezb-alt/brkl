// Portal Familia (solo lectura): vista del apoderado con ritmo cualitativo, bloques semanales y orientación.
// Nunca muestra porcentajes ni notas de evaluación E2.
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, CalendarDays, Compass } from "lucide-react";
import { CONFIG_INTENSIDAD } from "@shared/brujula";
import type { EstadoRitmoApoderado, ResumenBrujulaApoderado } from "@shared/brujulaPanel";
import StateBlock from "@/components/vortice/StateBlock";
import InformeFamiliaImprimible from "@/components/vortice/InformeFamiliaImprimible";
import { VorticeShell } from "@/components/vortice/VorticeShell";
import "./vortice.css";
import "./brujula.css";

interface Usuario { firstName: string | null; name: string | null }
interface EstudianteVinculado { studentUserId: string; name: string | null }
interface ResumenFamilia {
  student: EstudianteVinculado;
  overview: { level: { id: string; name: string } | null };
  month: string;
  studyDays: number;
  acompanamiento?: { leccionesIniciadas: number; leccionesLogradas: number };
  evaluationsInReview: { title: string; subjectName: string; completedAt: string | null }[];
  brujula: ResumenBrujulaApoderado;
  notas?: { mes: string; texto: string }[];
}

async function getJson<T>(url: string): Promise<T | null> {
  const res = await fetch(url, { credentials: "include" });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
}

const RITMO_CLASE: Record<EstadoRitmoApoderado, string> = {
  al_dia: "ok",
  adelantado: "ok",
  a_su_ritmo: "ok",
  por_recuperar: "atraso",
  sin_datos: "nada",
};

export default function FamiliaVista() {
  const [selectedId, setSelectedId] = useState<string>("");
  const usuario = useQuery({ queryKey: ["/api/auth/user"], queryFn: () => getJson<Usuario>("/api/auth/user"), retry: false });
  const sesion = !!usuario.data;
  const estudiantes = useQuery({
    queryKey: ["/api/familia/estudiantes"],
    queryFn: () => getJson<EstudianteVinculado[]>("/api/familia/estudiantes"),
    enabled: sesion,
  });

  useEffect(() => {
    const lista = estudiantes.data ?? [];
    if (lista.length > 0 && !lista.some((e) => e.studentUserId === selectedId)) {
      setSelectedId(lista[0].studentUserId);
    }
  }, [estudiantes.data, selectedId]);

  const resumen = useQuery({
    queryKey: ["/api/familia/estudiantes", selectedId, "resumen"],
    queryFn: () => getJson<ResumenFamilia>(`/api/familia/estudiantes/${encodeURIComponent(selectedId)}/resumen`),
    enabled: sesion && !!selectedId,
  });

  const enPreview = typeof window !== "undefined" && window.location.hostname.endsWith(".vercel.app");
  const salir = enPreview ? "/api/preview/salir" : "/api/logout";

  if (usuario.isLoading) return <div className="vx-state" aria-busy="true"><div className="vx-skeleton" /></div>;
  if (!usuario.data) {
    return (
      <div className="vx" style={{ display: "block" }}>
        <div className="vx-state">
          <h1>Portal Familia</h1>
          <p>Inicia sesión con tu cuenta de apoderado para ver el ritmo de estudio y la orientación semanal.</p>
          <a className="vx-cta" href="/api/portal/familia">Iniciar sesión</a>
        </div>
      </div>
    );
  }

  const lista = estudiantes.data ?? [];
  const data = resumen.data;
  const b = data?.brujula;
  const nombreApoderado = usuario.data.firstName || usuario.data.name?.split(" ")[0] || "Apoderado";
  const formatoMesLegible = (ym: string) => {
    const m = /^(\d{4})-(\d{2})$/.exec(ym.trim());
    if (!m) return ym;
    return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, 15)).toLocaleDateString("es-CL", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  return (
    <VorticeShell variante="familia" activo="resumen" nombre={nombreApoderado} detalle="Solo lectura" salirHref={salir}>
        <section className="vx-card" id="resumen" style={{ marginBottom: 16 }}>
          <header>
            <div>
              <span className="vx-kicker" style={{ display: "block", marginBottom: 4 }}>
                Portal familia · solo lectura
              </span>
              <h2><Compass aria-hidden="true" />Acompañamiento semanal</h2>
            </div>
            {lista.length > 1 && (
              <select
                aria-label="Seleccionar estudiante"
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                style={{
                  padding: "7px 12px",
                  borderRadius: 999,
                  border: "1px solid var(--vx-line-strong)",
                  background: "var(--vx-card)",
                  fontFamily: "var(--vx-sans)",
                  fontSize: 13.5,
                }}
              >
                {lista.map((est) => (
                  <option key={est.studentUserId} value={est.studentUserId}>
                    {est.name ?? "Estudiante"}
                  </option>
                ))}
              </select>
            )}
          </header>

          {estudiantes.isLoading ? (
            <StateBlock tipo="cargando" />
          ) : estudiantes.isError ? (
            <StateBlock tipo="error" texto="No pudimos cargar tus estudiantes." onReintentar={() => estudiantes.refetch()} />
          ) : lista.length === 0 ? (
            <StateBlock tipo="vacio" texto="Aún no tienes estudiantes vinculados en Portal Familia." />
          ) : resumen.isLoading ? (
            <StateBlock tipo="cargando" />
          ) : !data || !b ? (
            <StateBlock tipo="error" texto="No pudimos cargar el resumen de tu estudiante." onReintentar={() => resumen.refetch()} />
          ) : (
            <>
              <div className="vb-fila" style={{ marginBottom: 14, alignItems: "flex-end" }}>
                <div>
                  <h3 style={{ fontSize: 25, lineHeight: 1.15, marginBottom: 4 }}>
                    {data.student.name ?? "Estudiante"}
                  </h3>
                  <div style={{ color: "var(--vx-ink-soft)", fontSize: 13.5 }}>
                    {data.overview.level?.name ?? "Curso escolar"} · {data.studyDays} {data.studyDays === 1 ? "día" : "días"} de estudio en {formatoMesLegible(data.month)}
                  </div>
                </div>
                <span className="vb-chip" data-ritmo={RITMO_CLASE[b.estadoGeneral]}>{b.etiquetaEstado}</span>
              </div>

              <div className="vb-prefs" style={{ marginBottom: 14 }}>
                <div className="vb-fila">
                  <span>Intensidad semanal: <b>{CONFIG_INTENSIDAD[b.intensidad].label}</b></span>
                  <span>Bloques esta semana: <b>{b.bloquesCompletados} de {b.bloquesPlanificados}</b></span>
                </div>
              </div>

              {b.proximaEvaluacion && (
                <p className="vb-proxima">
                  <span>Próxima evaluación</span>
                  <b>{b.proximaEvaluacion.dias === 0 ? "Hoy" : `En ${b.proximaEvaluacion.dias} ${b.proximaEvaluacion.dias === 1 ? "día" : "días"}`}</b>
                  <em>«{b.proximaEvaluacion.titulo}» · {b.proximaEvaluacion.subjectName}</em>
                </p>
              )}

              <ul className="vb-notas" aria-label="Orientación para acompañar">
                {b.orientacionSinProximaEvaluacion.map((texto, i) => (
                  <li key={i} data-tono={b.estadoGeneral === "por_recuperar" ? "aviso" : "ok"}>
                    <span className="vb-aguja" aria-hidden="true" />
                    <div><small>Orientación</small><p>{texto}</p></div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        {data && (
          <section className="vx-card" id="nota-tutor" style={{ marginBottom: 14 }}>
            <header><h2>Nota del tutor</h2></header>
            {!data.notas?.length ? (
              <p className="vx-empty">El tutor escribe una nota cada mes. La primera aparecerá aquí.</p>
            ) : (
              data.notas.map((n) => (
                <article key={n.mes} style={{ padding: "8px 0", borderTop: "1px solid var(--vx-line)" }}>
                  <b>{new Date(`${n.mes}-15T12:00:00Z`).toLocaleDateString("es-CL", { month: "long", year: "numeric", timeZone: "UTC" })}</b>
                  <p style={{ whiteSpace: "pre-wrap" }}>{n.texto}</p>
                </article>
              ))
            )}
          </section>
        )}

        {b && (
          <section className="vx-card" id="asignaturas" style={{ marginBottom: 14 }}>
            <header><h2><BookOpen aria-hidden="true" />Ritmo por asignatura</h2></header>
            {b.asignaturas.length === 0 ? (
              <p className="vx-empty">Aún no hay asignaturas matriculadas.</p>
            ) : (
              <ul className="vb-ritmo">
                {b.asignaturas.map((a) => (
                  <li key={a.subjectName} className="vb-fila" style={{ padding: "8px 0", borderTop: "1px solid var(--vx-line)" }}>
                    <b>{a.subjectName}</b>
                    <span className="vb-chip" data-ritmo={RITMO_CLASE[a.estado]}>{a.etiquetaEstado}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {data?.acompanamiento && (
          <section className="vx-card mb-4">
            <header><h2><BookOpen aria-hidden="true" />Actividad y aprendizaje</h2></header>
            <p>Contenidos iniciados <strong>{data.acompanamiento.leccionesIniciadas}</strong></p>
            <p>Contenidos con comprobación lograda <strong>{data.acompanamiento.leccionesLogradas}</strong></p>
          </section>
        )}

        {data && (
          <section className="vx-card" id="evaluaciones">
            <header><h2><CalendarDays aria-hidden="true" />Evaluaciones por completar</h2></header>
            {data.evaluationsInReview.length === 0 ? (
              <p className="vx-empty">No hay evaluaciones pendientes de aprobación en este momento.</p>
            ) : (
              <ul className="vx-agenda">
                {data.evaluationsInReview.map((ev, i) => (
                  <li key={`${ev.subjectName}-${ev.title}-${i}`}>
                    <i style={{ background: "var(--vx-amber)" }} />
                    <span><b>{ev.subjectName}:</b> {ev.title}</span>
                    {ev.completedAt && (
                      <small>{new Date(ev.completedAt).toLocaleDateString("es-CL")}</small>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
        {data && b && (
          <InformeFamiliaImprimible
            studentUserId={data.student.studentUserId}
            asignaturas={b.asignaturas.map((a) => ({
              subjectName: a.subjectName,
              etiquetaEstado: a.etiquetaEstado,
            }))}
            orientacion={b.orientacionSinProximaEvaluacion}
          />
        )}
    </VorticeShell>
  );
}
