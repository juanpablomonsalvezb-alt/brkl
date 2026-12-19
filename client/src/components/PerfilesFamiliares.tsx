import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Brain, Check, Compass, Globe, Minus, Trophy } from "lucide-react";

type PerfilId = "deporte" | "neuro" | "viajes" | "paes";

const PERFILES: Record<PerfilId, {
  label: string;
  Icono: typeof Trophy;
  titulo: string;
  subtitulo: string;
  rutina: { bloque: string; actividad: string }[];
  clave: string;
  href: string;
  cta: string;
}> = {
  deporte: {
    label: "Deporte o arte",
    Icono: Trophy,
    titulo: "Entrena sin sacrificar el año escolar.",
    subtitulo: "Sin horarios rígidos ni inasistencias por campeonatos o giras. El estudio se adapta al calendario deportivo.",
    rutina: [
      { bloque: "07:00 – 10:00", actividad: "Entrenamiento físico o técnico sin apuro." },
      { bloque: "11:00 – 13:15", actividad: "2 módulos enfocados en Vórtice (video + guía + práctica)." },
      { bloque: "16:30 – 17:00", actividad: "Audio-repaso (podcast) o actividades didácticas." },
    ],
    clave: "Si tiene torneo una semana, adelanta antes o recupera después con acompañamiento del tutor.",
    href: "/sin-limites",
    cta: "Ver cómo estudian deportistas",
  },
  neuro: {
    label: "TDAH, TEA o ansiedad",
    Icono: Brain,
    titulo: "Aprender sin sobrecarga sensorial ni presión social.",
    subtitulo: "Un entorno predecible, sin ruido de sala, sin bullying y con bloques breves diseñados para cuidar la atención.",
    rutina: [
      { bloque: "Bloque 1 (25 min)", actividad: "Video corto + pausa breve de regulación." },
      { bloque: "Bloque 2 (25 min)", actividad: "Guía en modo Confort o lectura en voz alta." },
      { bloque: "Cierre tranquilo", actividad: "Práctica guiada sin nota punitiva: puede repetir hasta dominar." },
    ],
    clave: "Vórtice incluye modo Alto Contraste, tamaño de letra adaptable y apoyo paso a paso sin exponer al estudiante.",
    href: "/neurodivergentes",
    cta: "Conocer enfoque neuroinclusivo",
  },
  viajes: {
    label: "Viajes o extranjero",
    Icono: Globe,
    titulo: "El mismo colegio chileno, desde cualquier zona horaria.",
    subtitulo: "Ideal para familias que viajan por trabajo o viven fuera de Chile y quieren continuidad con el currículum MINEDUC.",
    rutina: [
      { bloque: "Tu horario local", actividad: "Acceso 24/7 sin depender de la hora de Santiago." },
      { bloque: "Todo digital", actividad: "Libro MINEDUC, guías y evaluaciones en un solo lugar." },
      { bloque: "Seguimiento familiar", actividad: "Portal Familia muestra el avance real cada semana." },
    ],
    clave: "Preparación ordenada durante el año para rendir validación oficial en Chile o continuar estudios.",
    href: "/colegio",
    cta: "Conocer cómo funciona el modelo",
  },
  paes: {
    label: "Enfoque PAES (3.º–4.º M)",
    Icono: Compass,
    titulo: "Validación escolar y preparación PAES en una sola ruta.",
    subtitulo: "En vez de duplicar horas entre colegio presencial y preuniversitario, enfoca el tiempo en lo que realmente suma.",
    rutina: [
      { bloque: "Mañana (2 h)", actividad: "Avance curricular MINEDUC con dominio comprobado." },
      { bloque: "Tarde (1 h)", actividad: "Ejercitación PAES en Competencia Lectora y Matemática." },
      { bloque: "Cierre semanal", actividad: "Revisión de brechas con tutor y ensayos progresivos." },
    ],
    clave: "Menos desgaste por traslados y más energía para preparar puntajes universitarios reales.",
    href: "/formacion",
    cta: "Ver formación y Ruta PAES",
  },
};

type CriterioId = "validez" | "ritmo" | "familia" | "costo";

const COMPARATIVA: Record<CriterioId, {
  label: string;
  filas: { aspecto: string; tradicional: string; barkley: string }[];
}> = {
  validez: {
    label: "Validez MINEDUC",
    filas: [
      { aspecto: "Certificación oficial", tradicional: "Colegio con RBD presencial y asistencia mínima.", barkley: "Preparación para Validación de Estudios (Exámenes Libres MINEDUC)." },
      { aspecto: "Continuidad y PAES", tradicional: "Certificado anual de promoción y NEM.", barkley: "Certificado oficial MINEDUC válido para volver a colegio o rendir PAES." },
      { aspecto: "Textos escolares", tradicional: "Lista anual de libros y útiles externos.", barkley: "Textos oficiales MINEDUC integrados dentro de Vórtice sin costo extra." },
    ],
  },
  ritmo: {
    label: "Ritmo y bienestar",
    filas: [
      { aspecto: "Jornada diaria", tradicional: "7 a 8 horas fijas + traslados diarios.", barkley: "2 a 3 horas de estudio enfocado en el horario que mejor rinde tu hijo." },
      { aspecto: "Cuando no entiende", tradicional: "El curso sigue avanzando con vacíos.", barkley: "Sistema Umbral: repite la lección hasta lograr dominio real (70 %+)." },
      { aspecto: "Entorno emocional", tradicional: "Exposición a ruido, sobrecarga o bullying.", barkley: "Espacio seguro en casa con modo Confort y tutor humano." },
    ],
  },
  familia: {
    label: "Control familiar",
    filas: [
      { aspecto: "Visibilidad del avance", tradicional: "Reuniones de apoderados cada 2 o 3 meses.", barkley: "Portal Familia actualizado por módulo, asignatura y constancia semanal." },
      { aspecto: "Alertas tempranas", tradicional: "Te enteras cuando ya llegó una mala nota.", barkley: "Seguimiento preventivo para retomar el ritmo antes de acumular atrasos." },
      { aspecto: "Rol del apoderado", tradicional: "Traslados, materiales y tareas nocturnas.", barkley: "Acompañar la rutina con claridad, sin tener que ser profesor particular." },
    ],
  },
  costo: {
    label: "Costo y flexibilidad",
    filas: [
      { aspecto: "Estructura anual", tradicional: "Matrícula + 10 cuotas + transporte + uniformes.", barkley: "7 cuotas (marzo a septiembre) + octubre gratis + todo el material incluido." },
      { aspecto: "Si no se adapta", tradicional: "Contratos anuales rígidos difíciles de terminar.", barkley: "Derecho a retracto transparente: solo pagas los días utilizados del mes." },
      { aspecto: "Pago anticipado", tradicional: "Descuentos poco frecuentes.", barkley: "10 % de descuento directo por pago anual anticipado." },
    ],
  },
};

export function PerfilesFamiliares() {
  const [perfil, setPerfil] = useState<PerfilId>("deporte");
  const [criterio, setCriterio] = useState<CriterioId>("validez");
  const reducir = useReducedMotion();
  const actual = PERFILES[perfil];
  const comp = COMPARATIVA[criterio];

  return (
    <section
      id="un-dia-en-barkley"
      aria-labelledby="perfiles-titulo"
      style={{
        background: "#FFFFFF",
        padding: "clamp(64px, 8vw, 96px) 24px",
        borderTop: "1px solid #CFDCEB",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gap: 64 }}>
        {/* Bloque 1: Un día en Barkley según tu realidad */}
        <div>
          <div style={{ maxWidth: 680, marginBottom: 28 }}>
            <p style={{ margin: "0 0 10px", fontSize: 12.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0369A1" }}>Personalizado a tu casa</p>
            <h2
              id="perfiles-titulo"
              style={{
                fontFamily: "'Newsreader', Georgia, serif",
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 500,
                color: "#0A192F",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              Un día en Barkley según tu realidad.
            </h2>
            <p style={{ marginTop: 12, fontSize: 16, color: "#324966", lineHeight: 1.65 }}>
              Cada familia llega por una razón distinta. Elige el escenario más cercano al tuyo para ver cómo se organiza el día.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5 mb-6" role="tablist" aria-label="Perfiles familiares">
            {(Object.keys(PERFILES) as PerfilId[]).map((id) => {
              const { label, Icono } = PERFILES[id];
              const activo = perfil === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={activo}
                  onClick={() => setPerfil(id)}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 rounded-2xl sm:rounded-full px-3 py-2.5 sm:px-4 text-xs sm:text-sm font-semibold transition-all active:scale-[0.98]"
                  style={{
                    border: `1.5px solid ${activo ? "#0A192F" : "#CFDCEB"}`,
                    background: activo ? "#0A192F" : "#F5F8FC",
                    color: activo ? "#FFFFFF" : "#0A192F",
                    cursor: "pointer",
                    minHeight: 44,
                  }}
                >
                  <Icono size={15} className="shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={perfil}
              role="tabpanel"
              initial={reducir ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducir ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-stretch"
              style={{
                background: "#F5F8FC",
                border: "1px solid #CFDCEB",
                borderRadius: 22,
                padding: "clamp(22px, 3vw, 34px)",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Newsreader', Georgia, serif",
                      fontSize: "clamp(24px, 3vw, 32px)",
                      fontWeight: 500,
                      color: "#0A192F",
                      lineHeight: 1.15,
                      margin: 0,
                    }}
                  >
                    {actual.titulo}
                  </h3>
                  <p style={{ marginTop: 12, fontSize: 15.5, color: "#324966", lineHeight: 1.65 }}>
                    {actual.subtitulo}
                  </p>
                  <p
                    style={{
                      marginTop: 16,
                      padding: "12px 14px",
                      borderRadius: 12,
                      background: "#E0F2FE",
                      color: "#0A192F",
                      fontSize: 14,
                      lineHeight: 1.55,
                      fontWeight: 500,
                    }}
                  >
                    {actual.clave}
                  </p>
                </div>
                <a
                  href={actual.href}
                  className="inline-flex items-center gap-2 text-sm font-bold"
                  style={{ color: "#0369A1", textDecoration: "none" }}
                >
                  {actual.cta} <ArrowRight size={16} />
                </a>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {actual.rutina.map((paso, idx) => (
                  <div
                    key={paso.bloque}
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #CFDCEB",
                      borderRadius: 16,
                      padding: "16px 18px",
                      display: "grid",
                      gridTemplateColumns: "32px minmax(0, 1fr)",
                      gap: 12,
                      alignItems: "start",
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 999,
                        background: "#0284C7",
                        color: "#FFFFFF",
                        fontSize: 12.5,
                        fontWeight: 700,
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <strong style={{ display: "block", fontSize: 13.5, color: "#0369A1", letterSpacing: "0.02em" }}>
                        {paso.bloque}
                      </strong>
                      <p style={{ margin: "3px 0 0", fontSize: 15, color: "#0A192F", fontWeight: 500 }}>
                        {paso.actividad}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bloque 2: Comparativa Sobria Tradicional vs Barkley */}
        <div id="comparativa">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div style={{ maxWidth: 620 }}>
              <p style={{ margin: "0 0 8px", fontSize: 12.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0369A1" }}>Decisión informada</p>
              <h2
                style={{
                  fontFamily: "'Newsreader', Georgia, serif",
                  fontSize: "clamp(26px, 3.6vw, 38px)",
                  fontWeight: 500,
                  color: "#0A192F",
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                Colegio presencial tradicional vs. Barkley Instituto.
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="tablist" aria-label="Criterios de comparación">
              {(Object.keys(COMPARATIVA) as CriterioId[]).map((id) => {
                const activo = criterio === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={activo}
                    onClick={() => setCriterio(id)}
                    className="rounded-xl sm:rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors"
                    style={{
                      border: `1.5px solid ${activo ? "#0A192F" : "#CFDCEB"}`,
                      background: activo ? "#0A192F" : "#FFFFFF",
                      color: activo ? "#FFFFFF" : "#0A192F",
                      cursor: "pointer",
                      minHeight: 40,
                    }}
                  >
                    {COMPARATIVA[id].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              border: "1px solid #CFDCEB",
              borderRadius: 20,
              overflow: "hidden",
              background: "#FFFFFF",
              boxShadow: "0 10px 28px rgba(10,25,47,0.04)",
            }}
          >
            <div
              className="hidden md:grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1.15fr)]"
              style={{ background: "#0A192F", color: "#FFFFFF", padding: "14px 22px", fontSize: 13, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" }}
            >
              <span>Aspecto</span>
              <span style={{ color: "#94A3B8" }}>Colegio tradicional</span>
              <span style={{ color: "#7DD3FC" }}>Barkley Instituto</span>
            </div>
            {comp.filas.map((fila, idx) => (
              <div
                key={fila.aspecto}
                className="grid gap-3 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1.15fr)] md:gap-6 items-start"
                style={{
                  padding: "18px 20px",
                  borderTop: idx === 0 ? "none" : "1px solid #E9F0F8",
                  background: idx % 2 === 1 ? "#F8FBFE" : "#FFFFFF",
                }}
              >
                <strong style={{ fontSize: 15.5, color: "#0A192F" }}>{fila.aspecto}</strong>
                <div>
                  <span className="md:hidden block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Colegio tradicional
                  </span>
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 14.5, color: "#4A6382" }}>
                    <Minus size={16} style={{ flexShrink: 0, marginTop: 3, color: "#94A3B8" }} aria-hidden="true" />
                    <span>{fila.tradicional}</span>
                  </div>
                </div>
                <div className="rounded-xl bg-[#F0F9FF] p-3 md:bg-transparent md:p-0">
                  <span className="md:hidden block text-[11px] font-bold uppercase tracking-wider text-[#0369A1] mb-1">
                    Barkley Instituto
                  </span>
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 14.5, color: "#0A192F", fontWeight: 500 }}>
                    <Check size={16} style={{ flexShrink: 0, marginTop: 3, color: "#0284C7" }} aria-hidden="true" />
                    <span>{fila.barkley}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
