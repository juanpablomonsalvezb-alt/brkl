// Panel administrativo de Carta Gantt Anual, Estándar Medible de Módulos, Desglose Operativo
// por Módulo/Contenido y Cobertura de los 12 cursos de Barkley Instituto (1.º Básico a 4.º Medio).
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { BookOpen, Calendar, ExternalLink, Film, Headphones, Image as ImageIcon, Layers, Presentation } from "lucide-react";
import { MALLAS_CURRICULARES } from "@/data/mallas/mallasCurriculares";

interface FilaCursoGantt {
  nivelId: string;
  curso: string;
  ciclo: string;
  oasUce: number;
  modulosEstimados: number;
  guiasListas: number;
  ilustracionesListas: number;
  rendicion: string;
  estado: "Semestre 1 listo" | "Catálogo cargado";
}

const COBERTURA_12_CURSOS: readonly FilaCursoGantt[] = [
  { nivelId: "1b", curso: "1.º Básico", ciclo: "1.º Ciclo", oasUce: 27, modulosEstimados: 8, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "2b", curso: "2.º Básico", ciclo: "1.º Ciclo", oasUce: 33, modulosEstimados: 9, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "3b", curso: "3.º Básico", ciclo: "1.º Ciclo", oasUce: 29, modulosEstimados: 8, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "4b", curso: "4.º Básico", ciclo: "1.º Ciclo", oasUce: 33, modulosEstimados: 9, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "5b", curso: "5.º Básico", ciclo: "2.º Ciclo", oasUce: 47, modulosEstimados: 12, guiasListas: 25, ilustracionesListas: 6, rendicion: "19–30 oct", estado: "Semestre 1 listo" },
  { nivelId: "6b", curso: "6.º Básico", ciclo: "2.º Ciclo", oasUce: 47, modulosEstimados: 12, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "7b", curso: "7.º Básico", ciclo: "2.º Ciclo", oasUce: 43, modulosEstimados: 11, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "8b", curso: "8.º Básico", ciclo: "2.º Ciclo", oasUce: 44, modulosEstimados: 11, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "1m", curso: "1.º Medio", ciclo: "Media", oasUce: 28, modulosEstimados: 8, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "2m", curso: "2.º Medio", ciclo: "Media", oasUce: 24, modulosEstimados: 8, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "3m", curso: "3.º Medio", ciclo: "Media", oasUce: 29, modulosEstimados: 8, guiasListas: 0, ilustracionesListas: 0, rendicion: "19–30 oct", estado: "Catálogo cargado" },
  { nivelId: "4m", curso: "4.º Medio", ciclo: "Media", oasUce: 20, modulosEstimados: 6, guiasListas: 0, ilustracionesListas: 0, rendicion: "21 sep–2 oct", estado: "Catálogo cargado" },
];

const MESES = ["Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov"] as const;

interface BarraGantt {
  etiqueta: string;
  sub: string;
  inicioPct: number;
  anchoPct: number;
  color: string;
}

const GANTT_REGULAR: readonly BarraGantt[] = [
  { etiqueta: "Semestre 1 (U1–U2)", sub: "1 mar – 19 jun · 15 sem.", inicioPct: 0, anchoPct: 40, color: "#1A4B8C" },
  { etiqueta: "Receso / Rescate", sub: "22 jun – 3 jul · 2 sem.", inicioPct: 40, anchoPct: 5.5, color: "#8C95A6" },
  { etiqueta: "Semestre 2 (U3–U4)", sub: "6 jul – 25 sep · 12 sem.", inicioPct: 45.5, anchoPct: 30, color: "#2C66B8" },
  { etiqueta: "Simulacros", sub: "28 sep – 16 oct", inicioPct: 75.5, anchoPct: 7.5, color: "#D47A2A" },
  { etiqueta: "Examen Libre", sub: "19 – 30 oct", inicioPct: 83, anchoPct: 5, color: "#B8531E" },
  { etiqueta: "Resultados", sub: "20 nov", inicioPct: 92, anchoPct: 6, color: "#464E5F" },
];

const GANTT_4M_NEE: readonly BarraGantt[] = [
  { etiqueta: "Semestre 1 (U1–U2)", sub: "1 mar – 29 may · 13 sem.", inicioPct: 0, anchoPct: 33, color: "#1A4B8C" },
  { etiqueta: "Semestre 2 (U3–U4)", sub: "1 jun – 28 ago · 12 sem.", inicioPct: 33, anchoPct: 33, color: "#2C66B8" },
  { etiqueta: "Simulacros", sub: "31 ago – 18 sep", inicioPct: 66, anchoPct: 7.5, color: "#D47A2A" },
  { etiqueta: "Examen Libre", sub: "21 sep – 2 oct", inicioPct: 73.5, anchoPct: 5, color: "#B8531E" },
  { etiqueta: "Resultados / PAES", sub: "27 oct · PAES dic", inicioPct: 82, anchoPct: 14, color: "#464E5F" },
];

const ESTANDAR_MODULOS = [
  { recurso: "Guía (Modo Libro)", icono: BookOpen, b14: "3–4 págs", b56: "4–6 págs", b78: "5–7 págs", m14: "6–8 págs", criterio: "120–220 palabras/pág, alineación justificada" },
  { recurso: "Video explicativo", icono: Film, b14: "2–4 min", b56: "3–5 min", b78: "4–6 min", m14: "5–8 min", criterio: "Caída de retención tras 6 min (MIT/edX)" },
  { recurso: "Podcast / Audio", icono: Headphones, b14: "2–4 min", b56: "3–5 min", b78: "4–6 min", m14: "5–7 min", criterio: "Repaso auditivo sin fórmulas densas" },
  { recurso: "Presentación", icono: Presentation, b14: "5–7 slides", b56: "6–10 slides", b78: "8–12 slides", m14: "10–14 slides", criterio: "1 idea por lámina, 30–50 palabras (Mayer)" },
  { recurso: "Infografía", icono: ImageIcon, b14: "1 lámina", b56: "1 lámina", b78: "1 lámina", m14: "1 lámina", criterio: "Escaneable en < 60 segundos (4–6 nodos)" },
  { recurso: "Práctica + Comprob.", icono: Layers, b14: "3–4 + 3", b56: "4–6 + 3–5", b78: "5–7 + 5", m14: "5–8 + 5", criterio: "Ciclo corto de dominio con pistas" },
] as const;

const OAS_DENSOS = new Set([
  "OA 4", "OA 6", "OA 7", "OA 13", "OA 22", // Matemática densos
  "OA 1", "OA 5", "OA 10", // Ciencias densos
  "OA 2", "OA 6", "OA 9", // Historia densos
]);

export default function AdminPlanificacionGantt() {
  const [nivelDetalle, setNivelDetalle] = useState<string>("5b");
  const [asignaturaDetalle, setAsignaturaDetalle] = useState<string>("matematica");

  const mallaSeleccionada = useMemo(
    () => MALLAS_CURRICULARES.find((m) => m.nivelId === nivelDetalle) ?? MALLAS_CURRICULARES[4],
    [nivelDetalle],
  );
  const asigSeleccionada = useMemo(
    () => mallaSeleccionada.asignaturas.find((a) => a.slug === asignaturaDetalle) ?? mallaSeleccionada.asignaturas[0],
    [mallaSeleccionada, asignaturaDetalle],
  );

  const coberturaDinamica = useMemo(() => {
    return MALLAS_CURRICULARES.map((m) => {
      const todos = m.asignaturas.flatMap((a) => a.oas);
      const modulosSet = new Set(m.asignaturas.flatMap((a) => a.oas.map((o) => `${a.slug}-${o.unidad}`)));
      const guiasListas = todos.filter((o) => o.estado === "listo").length;
      return {
        nivelId: m.nivelId,
        curso: m.nombre,
        ciclo: m.ciclo === "Educación Media" ? "Media" : Number(m.nivelId[0]) <= 4 ? "1.º Ciclo" : "2.º Ciclo",
        asignaturas: m.asignaturas.length,
        oasUce: todos.length,
        modulosEstimados: modulosSet.size,
        guiasListas,
        ilustracionesListas: m.nivelId === "5b" ? 6 : 0,
        rendicion: m.nivelId === "4m" ? "21 sep–2 oct" : "19–30 oct",
        estado: guiasListas > 0 ? "Semestre 1 listo" : "Malla completa",
      };
    });
  }, []);

  const modulosDetalle = useMemo(() => {
    if (!asigSeleccionada) return [];
    const mapa = new Map<string, { nombre: string; semestre: string; contenidos: typeof asigSeleccionada.oas[number][] }>();
    for (const item of asigSeleccionada.oas) {
      const clave = `${item.semestre} · ${item.unidad}`;
      const actual = mapa.get(clave) ?? { nombre: item.unidad, semestre: item.semestre, contenidos: [] };
      actual.contenidos.push(item);
      mapa.set(clave, actual);
    }
    return Array.from(mapa.values()).map((mod, idx) => {
      const videos = mod.contenidos.reduce((s, c) => s + (OAS_DENSOS.has(c.oaCodigo) ? 2 : 1), 0);
      const presentaciones = mod.contenidos.length;
      const infografias = mod.contenidos.length;
      const podcasts = mod.contenidos.length;
      return {
        numero: idx + 1,
        ...mod,
        videos,
        presentaciones,
        infografias,
        podcasts,
      };
    });
  }, [asigSeleccionada]);

  const totalOas = coberturaDinamica.reduce((s, c) => s + c.oasUce, 0);
  const totalModulos = coberturaDinamica.reduce((s, c) => s + c.modulosEstimados, 0);
  const totalGuias = coberturaDinamica.reduce((s, c) => s + c.guiasListas, 0);
  const totalIlustraciones = coberturaDinamica.reduce((s, c) => s + c.ilustracionesListas, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <section className="vxa-card" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
        <div>
          <p style={{ margin: 0, fontSize: 12, color: "var(--vx-muted)" }}>Alcance total (12 cursos UCE)</p>
          <p style={{ margin: "4px 0 0", fontSize: 26, fontWeight: 700, color: "var(--vx-ink)" }}>{totalOas} capítulos</p>
          <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--vx-muted)" }}>{totalModulos} módulos anuales estimados</p>
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 12, color: "var(--vx-muted)" }}>Guías Modo Libro publicadas</p>
          <p style={{ margin: "4px 0 0", fontSize: 26, fontWeight: 700, color: "#1A4B8C" }}>{totalGuias} / {totalOas}</p>
          <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--vx-muted)" }}>5.º Básico Semestre 1 al 100 %</p>
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 12, color: "var(--vx-muted)" }}>Ilustraciones editoriales HD</p>
          <p style={{ margin: "4px 0 0", fontSize: 26, fontWeight: 700, color: "#B8531E" }}>{totalIlustraciones} láminas</p>
          <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--vx-muted)" }}>Con pines interactivos en Aula</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 8 }}>
          <Link
            href="/vortice/mallas"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "9px 14px",
              borderRadius: 999,
              background: "#1A4B8C",
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            <Calendar size={14} />
            Ver módulo de Mallas ({MALLAS_CURRICULARES.length})
            <ExternalLink size={13} />
          </Link>
        </div>
      </section>

      <section className="vxa-card">
        <h2 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 600 }}>Carta Gantt Anual · Calendario Exámenes Libres MINEDUC 2026</h2>
        <p style={{ margin: "0 0 18px", fontSize: 13.5, color: "var(--vx-muted)" }}>
          Inscripción oficial 2.º y 3.º Período: 12 de mayo al 17 de julio de 2026 (Ayuda Mineduc con ClaveÚnica). 1.º Período adelantado: rendición 8 al 19 de junio.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(9, 1fr)", fontSize: 11.5, fontWeight: 700, color: "var(--vx-muted)", borderBottom: "1px solid var(--vx-line)", paddingBottom: 6, marginBottom: 14 }}>
          {MESES.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>

        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, color: "var(--vx-ink)" }}>
            Track A · 1.º Básico a 3.º Medio regular (Rendición 19 al 30 de octubre)
          </p>
          <div style={{ position: "relative", height: 42, background: "#F3EFE8", borderRadius: 10, overflow: "hidden" }}>
            {GANTT_REGULAR.map((b) => (
              <div
                key={b.etiqueta}
                title={`${b.etiqueta}: ${b.sub}`}
                style={{
                  position: "absolute",
                  left: `${b.inicioPct}%`,
                  width: `${b.anchoPct}%`,
                  top: 4,
                  bottom: 4,
                  background: b.color,
                  color: "#FFFFFF",
                  borderRadius: 6,
                  padding: "0 8px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 11,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  borderRight: "2px solid #FAF8F5",
                }}
              >
                {b.etiqueta}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 8, fontSize: 12, color: "var(--vx-muted)" }}>
            {GANTT_REGULAR.map((b) => (
              <span key={b.etiqueta}>
                <strong style={{ color: b.color }}>●</strong> {b.etiqueta} ({b.sub})
              </span>
            ))}
          </div>
        </div>

        <div>
          <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, color: "var(--vx-ink)" }}>
            Track B · 4.º Medio y estudiantes NEE (Rendición 21 de septiembre al 2 de octubre)
          </p>
          <div style={{ position: "relative", height: 42, background: "#F3EFE8", borderRadius: 10, overflow: "hidden" }}>
            {GANTT_4M_NEE.map((b) => (
              <div
                key={b.etiqueta}
                title={`${b.etiqueta}: ${b.sub}`}
                style={{
                  position: "absolute",
                  left: `${b.inicioPct}%`,
                  width: `${b.anchoPct}%`,
                  top: 4,
                  bottom: 4,
                  background: b.color,
                  color: "#FFFFFF",
                  borderRadius: 6,
                  padding: "0 8px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 11,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  borderRight: "2px solid #FAF8F5",
                }}
              >
                {b.etiqueta}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 8, fontSize: 12, color: "var(--vx-muted)" }}>
            {GANTT_4M_NEE.map((b) => (
              <span key={b.etiqueta}>
                <strong style={{ color: b.color }}>●</strong> {b.etiqueta} ({b.sub})
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="vxa-card">
        <h2 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 600 }}>Estándar Medible por Módulo y Formato (UDL)</h2>
        <p style={{ margin: "0 0 14px", fontSize: 13.5, color: "var(--vx-muted)" }}>
          Inicio oficial del año escolar: <strong>1 de marzo</strong>. La cantidad de videos, podcasts, presentaciones e infografías depende de la densidad de cada módulo: cuando un contenido es denso o complejo, se divide en <strong>2 o más recursos cortos</strong> por subtema en lugar de sobrecargar una sola pieza.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--vx-line)", textAlign: "left", fontSize: 12, color: "var(--vx-muted)" }}>
                <th style={{ padding: "8px 10px" }}>Recurso</th>
                <th style={{ padding: "8px 10px" }}>1.º–4.ºB</th>
                <th style={{ padding: "8px 10px" }}>5.º–6.ºB</th>
                <th style={{ padding: "8px 10px" }}>7.º–8.ºB</th>
                <th style={{ padding: "8px 10px" }}>1.º–4.ºM</th>
                <th style={{ padding: "8px 10px" }}>Parámetro pedagógico</th>
              </tr>
            </thead>
            <tbody>
              {ESTANDAR_MODULOS.map((e) => {
                const Icono = e.icono;
                return (
                  <tr key={e.recurso} style={{ borderBottom: "1px solid #F1ECE3" }}>
                    <td style={{ padding: "10px", fontWeight: 600 }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                        <Icono size={15} style={{ color: "#1A4B8C" }} />
                        {e.recurso}
                      </span>
                    </td>
                    <td style={{ padding: "10px" }}>{e.b14}</td>
                    <td style={{ padding: "10px", fontWeight: 600, color: "#1A4B8C" }}>{e.b56}</td>
                    <td style={{ padding: "10px" }}>{e.b78}</td>
                    <td style={{ padding: "10px" }}>{e.m14}</td>
                    <td style={{ padding: "10px", color: "var(--vx-muted)" }}>{e.criterio}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="vxa-card">
        <h2 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 600 }}>
          Desglose Operativo por Curso, Módulo y Recursos ({mallaSeleccionada.nombre})
        </h2>
        <p style={{ margin: "0 0 14px", fontSize: 13.5, color: "var(--vx-muted)" }}>
          Elige cualquier curso de 1.º Básico a 4.º Medio y su asignatura para ver los módulos, contenidos exactos y la cantidad de videos, presentaciones, podcasts e infografías a producir.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
          {MALLAS_CURRICULARES.map((m) => {
            const activo = m.nivelId === mallaSeleccionada.nivelId;
            return (
              <button
                key={m.nivelId}
                type="button"
                onClick={() => {
                  setNivelDetalle(m.nivelId);
                  setAsignaturaDetalle(m.asignaturas[0]?.slug ?? "matematica");
                }}
                style={{
                  padding: "6px 12px",
                  borderRadius: 999,
                  border: `1px solid ${activo ? "#B8531E" : "var(--vx-line)"}`,
                  background: activo ? "#B8531E" : "#FAF8F5",
                  color: activo ? "#FFFFFF" : "var(--vx-ink)",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {m.nombre}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
          {mallaSeleccionada.asignaturas.map((a) => {
            const activa = a.slug === asigSeleccionada?.slug;
            return (
              <button
                key={a.slug}
                type="button"
                onClick={() => setAsignaturaDetalle(a.slug)}
                style={{
                  padding: "7px 14px",
                  borderRadius: 999,
                  border: `1px solid ${activa ? "#1A4B8C" : "var(--vx-line)"}`,
                  background: activa ? "#1A4B8C" : "#FFFFFF",
                  color: activa ? "#FFFFFF" : "var(--vx-ink)",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {a.nombre} ({a.oas.length} contenidos)
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {modulosDetalle.map((mod) => (
            <div
              key={`${asigSeleccionada.slug}-${mod.numero}`}
              style={{
                border: "1px solid var(--vx-line)",
                borderRadius: 14,
                padding: "16px 18px",
                background: "#FAF8F5",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: "#B8531E", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {mod.semestre === "S1" ? "Semestre 1" : "Semestre 2"} · Módulo {mod.numero} ({mod.nombre})
                  </span>
                  <h3 style={{ margin: "2px 0 0", fontSize: 16, fontWeight: 700, color: "var(--vx-ink)" }}>
                    {mod.contenidos.length} contenido(s) en este módulo
                  </h3>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontSize: 12, fontWeight: 600 }}>
                  <span style={{ padding: "4px 10px", borderRadius: 999, background: "#EBF2FB", color: "#1A4B8C" }}>
                    {mod.videos} videos
                  </span>
                  <span style={{ padding: "4px 10px", borderRadius: 999, background: "#FFFFFF", border: "1px solid var(--vx-line)", color: "var(--vx-ink)" }}>
                    {mod.presentaciones} presentaciones
                  </span>
                  <span style={{ padding: "4px 10px", borderRadius: 999, background: "#FFFFFF", border: "1px solid var(--vx-line)", color: "var(--vx-ink)" }}>
                    {mod.podcasts} podcasts
                  </span>
                  <span style={{ padding: "4px 10px", borderRadius: 999, background: "#FFFFFF", border: "1px solid var(--vx-line)", color: "var(--vx-ink)" }}>
                    {mod.infografias} infografías
                  </span>
                </div>
              </div>

              <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, fontSize: 13.5 }}>
                {mod.contenidos.map((c) => {
                  const esDenso = OAS_DENSOS.has(c.oaCodigo);
                  return (
                    <li key={c.oaCodigo} style={{ color: "var(--vx-ink)" }}>
                      <strong>{c.titulo}</strong>{" "}
                      <span style={{ color: "var(--vx-muted)", fontSize: 12 }}>
                        (ref. interna {c.oaCodigo} · {c.semanas})
                      </span>
                      {esDenso && (
                        <span style={{ marginLeft: 8, padding: "1px 7px", borderRadius: 999, background: "#FFF3EE", color: "#B8531E", fontSize: 11, fontWeight: 700 }}>
                          Contenido denso · 2 videos cortos
                        </span>
                      )}
                      {c.estado === "listo" && (
                        <span style={{ marginLeft: 8, padding: "1px 7px", borderRadius: 999, background: "#EBF2FB", color: "#1A4B8C", fontSize: 11, fontWeight: 700 }}>
                          Guía Libro lista
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="vxa-card">
        <h2 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 600 }}>Cobertura de Contenidos por Curso (1.º Básico a 4.º Medio)</h2>
        <p style={{ margin: "0 0 14px", fontSize: 13.5, color: "var(--vx-muted)" }}>
          Conteo oficial desde los 12 Temarios UCE MINEDUC 2026. Para publicar videos/audios/presentaciones descargados de NotebookLM: <code>npx tsx script/publicar-media.ts</code> (Cloudflare R2 + Turso).
        </p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--vx-line)", textAlign: "left", fontSize: 12, color: "var(--vx-muted)" }}>
                <th style={{ padding: "8px 10px" }}>Curso</th>
                <th style={{ padding: "8px 10px" }}>Ciclo</th>
                <th style={{ padding: "8px 10px" }}>Capítulos UCE</th>
                <th style={{ padding: "8px 10px" }}>Módulos</th>
                <th style={{ padding: "8px 10px" }}>Guías Libro</th>
                <th style={{ padding: "8px 10px" }}>Láminas HD</th>
                <th style={{ padding: "8px 10px" }}>Rendición</th>
                <th style={{ padding: "8px 10px" }}>Estado</th>
                <th style={{ padding: "8px 10px", textAlign: "right" }}>Malla</th>
              </tr>
            </thead>
            <tbody>
              {coberturaDinamica.map((c) => (
                <tr key={c.nivelId} style={{ borderBottom: "1px solid #F1ECE3" }}>
                  <td style={{ padding: "10px", fontWeight: 600 }}>{c.curso}</td>
                  <td style={{ padding: "10px", color: "var(--vx-muted)" }}>{c.ciclo}</td>
                  <td style={{ padding: "10px" }}>{c.oasUce}</td>
                  <td style={{ padding: "10px" }}>{c.modulosEstimados}</td>
                  <td style={{ padding: "10px", fontWeight: c.guiasListas > 0 ? 700 : 400, color: c.guiasListas > 0 ? "#1A4B8C" : "var(--vx-muted)" }}>
                    {c.guiasListas} / {c.oasUce}
                  </td>
                  <td style={{ padding: "10px" }}>{c.ilustracionesListas}</td>
                  <td style={{ padding: "10px" }}>{c.rendicion}</td>
                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        display: "inline-block",
                        padding: "3px 9px",
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 600,
                        background: c.estado === "Semestre 1 listo" ? "#EBF2FB" : "#F3EFE8",
                        color: c.estado === "Semestre 1 listo" ? "#1A4B8C" : "#5A6273",
                      }}
                    >
                      {c.estado}
                    </span>
                  </td>
                  <td style={{ padding: "10px", textAlign: "right" }}>
                    <Link href={`/vortice/mallas?nivel=${c.nivelId}`} style={{ color: "#1A4B8C", fontWeight: 600, fontSize: 12.5 }}>
                      Abrir
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
