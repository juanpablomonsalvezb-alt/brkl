import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, BookOpen, Calendar, CheckCircle2, Clock, Download } from "lucide-react";
import {
  MALLAS_CURRICULARES,
  type MallaNivelAnual,
  type NivelIdMalla,
  type SemestreMalla,
} from "@/data/mallas/mallasCurriculares";
import "./vortice/vortice-editorial.css";

function leerNivelInicial(): NivelIdMalla {
  if (typeof window === "undefined") return "5b";
  const sp = new URLSearchParams(window.location.search);
  const q = sp.get("nivel")?.toLowerCase();
  const valido = MALLAS_CURRICULARES.find((m) => m.nivelId === q);
  return valido ? valido.nivelId : "5b";
}

export default function MallasCurriculares() {
  const [nivelId, setNivelId] = useState<NivelIdMalla>(leerNivelInicial);
  const [semestreFiltro, setSemestreFiltro] = useState<"todos" | SemestreMalla>("todos");
  const [asignaturaFiltro, setAsignaturaFiltro] = useState<string>("todas");

  useEffect(() => {
    document.title = "Mallas curriculares 2027 en PDF, todos los cursos | Barkley";
    const desc = "Descarga la malla curricular 2027 de cada curso, de 1.º básico a 4.º medio, con asignaturas y unidades alineadas al temario de Exámenes Libres.";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", desc);
    let canon = document.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement("link");
      canon.setAttribute("rel", "canonical");
      document.head.appendChild(canon);
    }
    canon.setAttribute("href", "https://www.barkleyinstituto.cl/mallas");
  }, []);

  const mallaActual: MallaNivelAnual = useMemo(
    () => MALLAS_CURRICULARES.find((m) => m.nivelId === nivelId) ?? MALLAS_CURRICULARES[4],
    [nivelId],
  );

  const resumen = useMemo(() => {
    const todosOas = mallaActual.asignaturas.flatMap((a) => a.oas);
    const listos = todosOas.filter((o) => o.estado === "listo").length;
    const s1 = todosOas.filter((o) => o.semestre === "S1").length;
    const s2 = todosOas.filter((o) => o.semestre === "S2").length;
    return { total: todosOas.length, listos, s1, s2 };
  }, [mallaActual]);

  const asignaturasVisibles = useMemo(() => {
    return mallaActual.asignaturas
      .filter((a) => asignaturaFiltro === "todas" || a.slug === asignaturaFiltro)
      .map((a) => ({
        ...a,
        oas: a.oas.filter((o) => semestreFiltro === "todos" || o.semestre === semestreFiltro),
      }))
      .filter((a) => a.oas.length > 0);
  }, [mallaActual, asignaturaFiltro, semestreFiltro]);

  return (
    <div className="vx-editorial min-h-screen bg-[#FAF8F5] text-[#14171F]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-3">
            <Link
              href="/vortice"
              className="inline-flex items-center gap-2 rounded-full border border-[#DDD7CC] bg-white px-4 py-2 text-sm font-medium text-[#1F2430] transition hover:bg-[#F3EFE8]"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver a Vórtice
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-[#525A6B] underline-offset-4 hover:underline"
            >
              Inicio Barkley
            </Link>
          </div>
          <a
            href={`/mallas-pdf/malla-${nivelId.replace("b", "-basico").replace("m", "-medio")}.pdf`}
            download
            className="inline-flex items-center gap-2 rounded-full border border-[#DDD7CC] bg-white px-4 py-2 text-sm font-medium text-[#1F2430] transition hover:bg-[#F3EFE8]"
          >
            <Download className="h-4 w-4" />
            Descargar PDF
          </a>
        </div>

        <header className="mb-8 rounded-3xl border border-[#E6E0D6] bg-white p-6 shadow-sm sm:p-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#B8531E]">
            Planificación anual · Barkley 2027
          </p>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#14171F] sm:text-4xl">
            Mallas curriculares 2027, de 1.º básico a 4.º medio
          </h1>
          <p className="mt-3 max-w-3xl text-justify text-base leading-relaxed text-[#464E5F]">
            Todas las asignaturas desarrollan contenidos de marzo a agosto. El repaso comienza el 1 de septiembre y termina el 15 de octubre, excepto en 4.º medio, que cierra el 15 de septiembre.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 print:hidden" role="tablist" aria-label="Seleccionar curso">
            {MALLAS_CURRICULARES.map((m) => {
              const activo = m.nivelId === nivelId;
              return (
                <button
                  key={m.nivelId}
                  type="button"
                  role="tab"
                  aria-selected={activo}
                  onClick={() => {
                    setNivelId(m.nivelId);
                    setAsignaturaFiltro("todas");
                    setSemestreFiltro("todos");
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    activo
                      ? "bg-[#1A4B8C] text-white shadow-sm"
                      : "border border-[#E2DCD2] bg-[#FAF8F5] text-[#2F3644] hover:bg-[#EFEAE0]"
                  }`}
                >
                  {m.nombre}
                  {m.estadoMalla === "completa" ? " · Completa" : ""}
                </button>
              );
            })}
          </div>
        </header>

        <section className="mb-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E6E0D6] bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A4B8C]">
              <Calendar className="h-4 w-4" />
              Rendición Exámenes Libres
            </div>
            <p className="mt-2 text-base font-semibold text-[#14171F]">{mallaActual.periodoExamen}</p>
            <p className="mt-1 text-xs text-[#5A6273]">Inscripción: {mallaActual.inscripcionExamen}</p>
          </div>
          <div className="rounded-2xl border border-[#E6E0D6] bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8531E]">
              <Clock className="h-4 w-4" />
              Resultados y formato
            </div>
            <p className="mt-2 text-base font-semibold text-[#14171F]">Resultados: {mallaActual.resultadosExamen}</p>
            <p className="mt-1 text-xs text-[#5A6273]">{mallaActual.reglasPrueba}</p>
          </div>
          <div className="rounded-2xl border border-[#E6E0D6] bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A4B8C]">
              <BookOpen className="h-4 w-4" />
              Avance en Modo Libro ({mallaActual.nombre})
            </div>
            {mallaActual.estadoMalla === "completa" ? (
              <>
                <p className="mt-2 text-base font-semibold text-[#14171F]">
                  {resumen.listos} de {resumen.total} capítulos publicados
                </p>
                <p className="mt-1 text-xs text-[#5A6273]">
                  Semestre 1: {resumen.s1} OAs · Semestre 2: {resumen.s2} OAs
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 text-base font-semibold text-[#14171F]">Calendario oficial cargado</p>
                <p className="mt-1 text-xs text-[#5A6273]">
                  Detalle de OAs por semestre en proceso de publicación desde los temarios UCE MINEDUC 2026.
                </p>
              </>
            )}
          </div>
        </section>

        <section className="mb-8 rounded-3xl border border-[#E6E0D6] bg-white p-6">
          <h2 className="font-serif text-xl font-semibold text-[#14171F]">
            Calendario Macro · {mallaActual.nombre}
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6E0D6] text-xs uppercase tracking-wider text-[#5A6273]">
                  <th className="py-2.5 pr-4">Período</th>
                  <th className="py-2.5 pr-4">Fechas</th>
                  <th className="py-2.5 pr-4">Duración</th>
                  <th className="py-2.5">Foco pedagógico</th>
                </tr>
              </thead>
              <tbody>
                {mallaActual.calendario.map((b) => (
                  <tr key={b.etiqueta} className="border-b border-[#F1ECE3] last:border-b-0">
                    <td className="py-3 pr-4 font-semibold text-[#14171F]">{b.etiqueta}</td>
                    <td className="py-3 pr-4 text-[#2F3644]">{b.fechas}</td>
                    <td className="py-3 pr-4 text-[#5A6273]">{b.duracion}</td>
                    <td className="py-3 text-[#464E5F]">{b.foco}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {mallaActual.estadoMalla === "completa" ? (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
              <div className="flex flex-wrap gap-2">
                {(["todos", "S1", "S2"] as const).map((sem) => (
                  <button
                    key={sem}
                    type="button"
                    onClick={() => setSemestreFiltro(sem)}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                      semestreFiltro === sem
                        ? "bg-[#14171F] text-white"
                        : "border border-[#DDD7CC] bg-white text-[#2F3644] hover:bg-[#F3EFE8]"
                    }`}
                  >
                    {sem === "todos" ? "Año completo" : sem === "S1" ? "Semestre 1 (mar–jun)" : "Semestre 2 (jul–sep)"}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setAsignaturaFiltro("todas")}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    asignaturaFiltro === "todas"
                      ? "bg-[#B8531E] text-white"
                      : "border border-[#DDD7CC] bg-white text-[#2F3644] hover:bg-[#F3EFE8]"
                  }`}
                >
                  Todas las asignaturas
                </button>
                {mallaActual.asignaturas.map((a) => (
                  <button
                    key={a.slug}
                    type="button"
                    onClick={() => setAsignaturaFiltro(a.slug)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      asignaturaFiltro === a.slug
                        ? "bg-[#B8531E] text-white"
                        : "border border-[#DDD7CC] bg-white text-[#2F3644] hover:bg-[#F3EFE8]"
                    }`}
                  >
                    {a.nombre}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {asignaturasVisibles.map((asig) => (
                <section key={asig.slug} className="rounded-3xl border border-[#E6E0D6] bg-white p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold text-[#14171F]">{asig.nombre}</h3>
                    <span className="text-xs font-medium text-[#5A6273]">
                      {asig.oas.filter((o) => o.estado === "listo").length} / {asig.oas.length} en Modo Libro
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#E6E0D6] text-xs uppercase tracking-wider text-[#5A6273]">
                          <th className="py-2 pr-3">Sem.</th>
                          <th className="py-2 pr-3">Módulo y período</th>
                          <th className="py-2 pr-3">OA</th>
                          <th className="py-2 pr-3">Capítulo / Objetivo</th>
                          <th className="py-2 text-right">Estado en Vórtice</th>
                        </tr>
                      </thead>
                      <tbody>
                        {asig.oas.map((oa) => (
                          <tr key={`${asig.slug}-${oa.oaCodigo}`} className="border-b border-[#F1ECE3] last:border-b-0">
                            <td className="py-3 pr-3 font-semibold text-[#1A4B8C]">{oa.semestre}</td>
                            <td className="py-3 pr-3 text-[#464E5F]">
                              {oa.unidad} · {oa.periodo}
                            </td>
                            <td className="py-3 pr-3 font-mono text-xs font-semibold text-[#14171F]">{oa.oaCodigo}</td>
                            <td className="py-3 pr-3 text-[#1F2430]">
                              {oa.titulo}
                              {!oa.nucleoExamen && (
                                <span className="ml-2 rounded bg-[#F3EFE8] px-1.5 py-0.5 text-[11px] text-[#5A6273]">
                                  Complementario
                                </span>
                              )}
                            </td>
                            <td className="py-3 text-right">
                              {oa.estado === "listo" ? (
                                <Link
                                  href={oa.oaId ? `/vortice/aula/${encodeURIComponent(oa.oaId)}` : "/vortice/aula"}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF2FB] px-3 py-1 text-xs font-semibold text-[#1A4B8C] transition hover:bg-[#DCE8F8]"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Abrir en Aula
                                </Link>
                              ) : (
                                <span className="inline-flex items-center rounded-full bg-[#F5F2EC] px-3 py-1 text-xs font-medium text-[#6B7280]">
                                  Planificado
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            </div>
          </>
        ) : (
          <section className="rounded-3xl border border-[#E6E0D6] bg-white p-8 text-center">
            <h3 className="font-serif text-xl font-semibold text-[#14171F]">
              Malla detallada de {mallaActual.nombre} en preparación
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#5A6273]">
              El calendario de estudio se indica arriba. El desglose por OA y las Guías de estudio se publicarán progresivamente siguiendo el modelo de 5.º Básico.
            </p>
          </section>
        )}

        <nav className="mt-10 rounded-3xl border border-[#E6E0D6] bg-white p-6 sm:p-8 print:hidden" aria-label="Mallas y temarios por curso">
          <h2 className="font-serif text-2xl font-semibold text-[#14171F]">Malla y temario de cada curso</h2>
          <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {MALLAS_CURRICULARES.map((m) => {
              const curso = `${m.nivelId.slice(0, -1)}-${m.nivelId.endsWith("b") ? "basico" : "medio"}`;
              return (
                <li key={m.nivelId} className="flex flex-wrap items-baseline gap-x-4 text-base text-[#464E5F]">
                  <strong className="min-w-24 text-[#14171F]">{m.nombre}</strong>
                  <a className="text-[#1A4B8C] underline underline-offset-4" href={`/mallas-pdf/malla-${curso}.pdf`} aria-label={`Malla de ${m.nombre} en PDF`}>Malla en PDF</a>
                  <a className="text-[#1A4B8C] underline underline-offset-4" href={`/examenes-libres-${curso}/`} aria-label={`Temario de ${m.nombre}`}>Temario</a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
