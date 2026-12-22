import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, BookOpen, CheckCircle2, FileText, Headphones,
  Image as ImageIcon, PlayCircle, ShieldCheck, Sparkles, UserCheck,
} from "lucide-react";
import type { AccionPortada } from "./BarkleyPortada";
import "./plataforma-portada.css";

type Vista = "vortice" | "familia";
type SubVistaFamilia = "avance" | "alertas" | "fechas";

const ALERTAS_FAMILIA = [
  { tipo: "ok", titulo: "Ciencias Naturales · Módulo 1 aprobado (92 %)", detalle: "Superó el umbral de 70 % en el primer intento. Siguiente: Módulo 2.", fecha: "Ayer" },
  { tipo: "aviso", titulo: "Matemática · 2 días sin avanzar", detalle: "Seguimiento preventivo: sugerimos un bloque breve de 25 min hoy.", fecha: "Hoy · 09:30" },
  { tipo: "ok", titulo: "Comentario del tutor asignado", detalle: "«Excelente comprensión en la guía de células. Mantener ritmo de 4 días/semana.»", fecha: "Hace 3 días" },
];

const FECHAS_FAMILIA = [
  { hito: "Inscripción Exámenes Libres MINEDUC", ventana: "Abril – Mayo", estado: "Guía paso a paso lista en tu portal" },
  { hito: "Evaluaciones integradoras por módulo", ventana: "Marzo – Septiembre", estado: "4 de 6 módulos en calendario" },
  { hito: "Ensayos finales y repaso de cierre", ventana: "Octubre (incluido gratis)", estado: "Preparación enfocada pre-examen" },
];

const RECURSOS = [
  {
    id: "libro",
    Icono: BookOpen,
    label: "Libro MINEDUC",
    etiqueta: "Texto oficial integrado · pp. 52 a 69",
    titulo: "Estudia directo sobre el libro del MINEDUC.",
    texto: "Sin descargar PDFs aparte ni comprar textos extra: el visor muestra una página a la vez con el tramo exacto del módulo actual.",
    progreso: 86,
  },
  {
    id: "guia",
    Icono: FileText,
    label: "Guía",
    etiqueta: "Guía editorial Barkley · Lectura en confort",
    titulo: "Explicaciones claras, paso a paso y sin relleno.",
    texto: "Cada contenido resume los conceptos clave con ejemplos cotidianos, modo Confort y lectura en voz alta para distintos ritmos cognitivos.",
    progreso: 92,
  },
  {
    id: "video",
    Icono: PlayCircle,
    label: "Videos",
    etiqueta: "2 cápsulas breves por contenido",
    titulo: "Videos cortos para entender de verdad, no grabaciones de 1 hora.",
    texto: "Cada tema se divide en cápsulas enfocadas que tu hijo puede pausar, retroceder y volver a ver a cualquier hora del día.",
    progreso: 78,
  },
  {
    id: "podcast",
    Icono: Headphones,
    label: "Podcast",
    etiqueta: "Audio de repaso · 5 minutos",
    titulo: "Repasa escuchando, sin estar pegado a la pantalla.",
    texto: "Ideal para reforzar contenidos caminando, descansando la vista o apoyando a estudiantes con dislexia o fatiga visual.",
    progreso: 84,
  },
  {
    id: "infografia",
    Icono: ImageIcon,
    label: "Infografías",
    etiqueta: "3 mapas visuales descargables",
    titulo: "Síntesis visual lista para recordar antes del examen.",
    texto: "Esquemas limpios que conectan organelos, procesos y conceptos clave para repasar en dos minutos antes de comprobar dominio.",
    progreso: 90,
  },
] as const;

const MATERIAS_FAMILIA = [
  { nombre: "Ciencias Naturales", avance: 92, estado: "Módulo 1 aprobado" },
  { nombre: "Matemática", avance: 84, estado: "Módulo 2 en curso" },
  { nombre: "Historia y Geografía", avance: 88, estado: "Módulo 1 aprobado" },
  { nombre: "Lengua y Literatura", avance: 78, estado: "En práctica guiada" },
];

export function PlataformaPortada({ medir }: { medir: (evento: AccionPortada) => void }) {
  const [vista, setVista] = useState<Vista>("vortice");
  const [subFamilia, setSubFamilia] = useState<SubVistaFamilia>("avance");
  const [recId, setRecId] = useState<(typeof RECURSOS)[number]["id"]>("libro");
  const reducir = useReducedMotion();
  const secRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: secRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], reducir ? ["0%", "0%"] : ["-3%", "3%"]);
  const cardY = useTransform(scrollYProgress, [0, 0.55], reducir ? [0, 0] : [48, 0]);
  const recurso = RECURSOS.find((r) => r.id === recId) ?? RECURSOS[0];

  return (
    <section ref={secRef} className="pp-sec" aria-labelledby="pp-titulo">
      <div className="pp-fondo" aria-hidden="true">
        <motion.img
          src="/images/escena-plataforma-habitacion.webp"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ y: bgY }}
        />
      </div>

      <div className="bi-wrap pp-contenido">
        <motion.div
          className="pp-cabeza"
          initial={reducir ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="bi-label">En el aula · Plataforma real</p>
          <h2 id="pp-titulo">Mira el colegio por dentro.</h2>
          <p className="pp-lead">
            Tu hijo estudia en <strong>Vórtice</strong> con el libro oficial del MINEDUC, guías, videos y podcasts en un solo lugar. Tú sigues su avance real en <strong>Portal Familia</strong>, sin perseguirlo.
          </p>

          <div className="pp-switch" role="tablist" aria-label="Vista de plataforma">
            <button
              type="button"
              role="tab"
              aria-selected={vista === "vortice"}
              onClick={() => setVista("vortice")}
            >
              Vista Estudiante · Vórtice
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={vista === "familia"}
              onClick={() => setVista("familia")}
            >
              Vista Apoderado · Portal Familia
            </button>
          </div>
        </motion.div>

        <motion.div className="pp-ventana" style={{ y: cardY }}>
          <div className="pp-barra">
            <span className="pp-puntos" aria-hidden="true"><i /><i /><i /></span>
            <span className="pp-url">
              {vista === "vortice" ? "barkleyinstituto.cl / vortice / ciencias-8-basico" : "barkleyinstituto.cl / portal-familia / resumen-semanal"}
            </span>
            <span className="pp-badge">
              {vista === "vortice" ? "Umbral 70 % activo" : "Modo observador"}
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {vista === "vortice" ? (
              <motion.div
                key="vortice"
                className="pp-cuerpo pp-vortice"
                role="tabpanel"
                initial={reducir ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducir ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              >
                <aside className="pp-sidebar" aria-label="Ruta del módulo">
                  <p className="pp-kicker">8.º Básico · Ciencias Naturales</p>
                  <h3>Módulo 1: La célula</h3>
                  <ul className="pp-modulos">
                    <li data-estado="hecho">
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span><strong>Contenido 1</strong><small>Teoría celular · 92 % dominio</small></span>
                    </li>
                    <li data-estado="actual">
                      <Sparkles size={16} aria-hidden="true" />
                      <span><strong>Contenido 2</strong><small>Organelos y especialización</small></span>
                    </li>
                    <li data-estado="pendiente">
                      <ShieldCheck size={16} aria-hidden="true" />
                      <span><strong>Prueba final Módulo 1</strong><small>Se desbloquea al completar</small></span>
                    </li>
                  </ul>
                </aside>

                <div className="pp-stage">
                  <div className="pp-recursos" role="tablist" aria-label="Explorar recursos del contenido">
                    {RECURSOS.map(({ id, Icono, label }) => (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={recId === id}
                        className={recId === id ? "pp-rec activo" : "pp-rec"}
                        onClick={() => setRecId(id)}
                      >
                        <Icono size={14} aria-hidden="true" />
                        {label}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={recurso.id}
                      className="pp-leccion"
                      initial={reducir ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reducir ? undefined : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <div>
                        <p className="pp-kicker">{recurso.etiqueta}</p>
                        <h4>{recurso.titulo}</h4>
                        <p>{recurso.texto}</p>
                      </div>
                      <div className="pp-progreso">
                        <div>
                          <span>Dominio del módulo</span>
                          <strong>{recurso.progreso} %</strong>
                        </div>
                        <div className="pp-track" aria-hidden="true">
                          <motion.span
                            initial={{ width: 0 }}
                            animate={{ width: `${recurso.progreso}%` }}
                            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                          />
                        </div>
                        <small>Sin horarios fijos · Explora las pestañas de arriba para ver cada recurso</small>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="familia"
                className="pp-cuerpo pp-familia"
                role="tabpanel"
                initial={reducir ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducir ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="pp-recursos" role="tablist" aria-label="Explorar secciones de Portal Familia" style={{ marginBottom: 16 }}>
                  {([
                    ["avance", "Avance semanal"],
                    ["alertas", "Alertas y tutor"],
                    ["fechas", "Fechas MINEDUC"],
                  ] as const).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={subFamilia === id}
                      className={subFamilia === id ? "pp-rec activo" : "pp-rec"}
                      onClick={() => setSubFamilia(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {subFamilia === "avance" && (
                  <>
                    <div className="pp-fam-top">
                      <div className="pp-kpi">
                        <span>Constancia semanal</span>
                        <strong>4 de 5 días</strong>
                        <small>Ritmo acorde a su meta de octubre</small>
                      </div>
                      <div className="pp-kpi">
                        <span>Promedio de dominio</span>
                        <strong>85,5 %</strong>
                        <small>Sobre el umbral mínimo de 70 %</small>
                      </div>
                      <div className="pp-kpi">
                        <span>Acompañamiento</span>
                        <strong><UserCheck size={18} aria-hidden="true" /> Tutor asignado</strong>
                        <small>Sin alertas de atraso esta semana</small>
                      </div>
                    </div>

                    <div className="pp-fam-grid">
                      {MATERIAS_FAMILIA.map((m) => (
                        <div key={m.nombre} className="pp-materia">
                          <div className="pp-materia-head">
                            <strong>{m.nombre}</strong>
                            <span>{m.avance} %</span>
                          </div>
                          <div className="pp-track" aria-hidden="true">
                            <motion.span
                              initial={{ width: 0 }}
                              animate={{ width: `${m.avance}%` }}
                              transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
                            />
                          </div>
                          <small>{m.estado}</small>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {subFamilia === "alertas" && (
                  <div style={{ display: "grid", gap: 12 }}>
                    {ALERTAS_FAMILIA.map((a) => (
                      <div
                        key={a.titulo}
                        style={{
                          padding: "14px 16px",
                          borderRadius: 14,
                          border: `1px solid ${a.tipo === "aviso" ? "#BAE6FD" : "#CFDCEB"}`,
                          background: a.tipo === "aviso" ? "#F0F9FF" : "#FFFFFF",
                          display: "flex",
                          flexWrap: "wrap",
                          justifyContent: "space-between",
                          gap: 8,
                        }}
                      >
                        <div>
                          <strong style={{ display: "block", fontSize: 14.5, color: "#0A192F" }}>{a.titulo}</strong>
                          <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "#324966" }}>{a.detalle}</p>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#0369A1" }}>{a.fecha}</span>
                      </div>
                    ))}
                  </div>
                )}

                {subFamilia === "fechas" && (
                  <div style={{ display: "grid", gap: 12 }}>
                    {FECHAS_FAMILIA.map((f) => (
                      <div
                        key={f.hito}
                        style={{
                          padding: "14px 16px",
                          borderRadius: 14,
                          border: "1px solid #CFDCEB",
                          background: "#FFFFFF",
                          display: "flex",
                          flexWrap: "wrap",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <div>
                          <strong style={{ display: "block", fontSize: 14.5, color: "#0A192F" }}>{f.hito}</strong>
                          <span style={{ fontSize: 13, color: "#4A6382" }}>{f.estado}</span>
                        </div>
                        <span style={{ padding: "5px 12px", borderRadius: 999, background: "#E0F2FE", color: "#0369A1", fontSize: 12.5, fontWeight: 700 }}>
                          {f.ventana}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="pp-pie">
          <a className="bi-cta" href="/vortice/demo" onClick={() => medir("explora_clase")}>
            Explorar la demo de Vórtice <ArrowRight />
          </a>
          <span>Acceso abierto sin registro ni tarjeta</span>
        </div>
      </div>
    </section>
  );
}
