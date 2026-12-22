import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";

interface Respuestas {
  etapa?: "b14" | "b58" | "m12" | "m34";
  motivo?: "deporte" | "bienestar" | "viajes" | "autonomia";
  autonomia?: "alta" | "media" | "guiada";
}

const PREGUNTAS = [
  {
    campo: "etapa" as const,
    titulo: "¿En qué etapa escolar estará tu hijo en 2027?",
    opciones: [
      { valor: "b14", label: "1.º a 4.º básico" },
      { valor: "b58", label: "5.º a 8.º básico" },
      { valor: "m12", label: "1.º o 2.º medio" },
      { valor: "m34", label: "3.º o 4.º medio" },
    ],
  },
  {
    campo: "motivo" as const,
    titulo: "¿Qué es lo más importante que buscan hoy como familia?",
    opciones: [
      { valor: "bienestar", label: "Tranquilidad, cuidar su salud emocional o apoyo TDAH/TEA" },
      { valor: "deporte", label: "Compatibilizar con deporte, música o arte de alto rendimiento" },
      { valor: "viajes", label: "Flexibilidad por viajes o residencia fuera de Chile" },
      { valor: "autonomia", label: "Aprender mejor a su ritmo y preparar bien exámenes o PAES" },
    ],
  },
  {
    campo: "autonomia" as const,
    titulo: "¿Cuánto apoyo necesita hoy para mantener una rutina de estudio?",
    opciones: [
      { valor: "alta", label: "Es organizado y puede avanzar solo con metas semanales" },
      { valor: "media", label: "Necesita un empujón inicial y seguimiento semanal" },
      { valor: "guiada", label: "Le cuesta ordenarse y necesita estructura muy clara" },
    ],
  },
];

function generarRecomendacion(r: Respuestas) {
  const horas = r.etapa === "b14" ? "1,5 a 2 horas diarias" : r.etapa === "b58" ? "2 a 2,5 horas diarias" : "2,5 a 3 horas diarias";
  const rolCasa =
    r.autonomia === "alta"
      ? "Revisión breve una vez por semana en Portal Familia."
      : r.autonomia === "media"
        ? "Acordar un horario fijo de inicio cada día y revisar el resumen semanal en Portal Familia."
        : "Estudiar en bloques cortos de 25 minutos con pausa, apoyándose en el tutor asignado y alertas de constancia.";
  const foco =
    r.etapa === "m34"
      ? "Plan Enseñanza Media con Ruta PAES integrada y preparación de Validación MINEDUC."
      : r.motivo === "bienestar"
        ? "Aula Vórtice sin clases en vivo, con modo Confort, lectura en audio y avance sin presión social."
        : r.motivo === "deporte"
          ? "Calendario 100 % flexible alrededor de entrenamientos y competencias, sin perder el año."
          : "Ruta modular MINEDUC con textos oficiales integrados y comprobación real de dominio (70 %+).";

  return { horas, rolCasa, foco };
}

export function DiagnosticoRapido() {
  const [paso, setPaso] = useState(0);
  const [respuestas, setRespuestas] = useState<Respuestas>({});
  const reducir = useReducedMotion();

  const completado = paso >= PREGUNTAS.length;
  const actual = PREGUNTAS[paso];
  const resultado = completado ? generarRecomendacion(respuestas) : null;

  function elegir(campo: keyof Respuestas, valor: string) {
    setRespuestas((prev) => ({ ...prev, [campo]: valor }));
    setPaso((p) => p + 1);
  }

  return (
    <section
      id="diagnostico-rapido"
      aria-labelledby="diag-titulo"
      style={{
        background: "#E9F0F8",
        padding: "clamp(64px, 8vw, 96px) 24px",
        borderTop: "1px solid #CFDCEB",
      }}
    >
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <p style={{ margin: "0 0 10px", fontSize: 12.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0369A1" }}>Orientación en 30 segundos</p>
          <h2
            id="diag-titulo"
            style={{
              fontFamily: "'Newsreader', Georgia, serif",
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 500,
              color: "#0A192F",
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            ¿Es Barkley para tu hijo?
          </h2>
          <p style={{ margin: "10px auto 0", fontSize: 15.5, color: "#324966" }}>
            Responde 3 preguntas rápidas sin dejar tus datos y recibe una recomendación realista para tu familia.
          </p>
        </div>

        <div
          style={{
            background: "#FFFFFF",
            border: "1px solid #CFDCEB",
            borderRadius: 24,
            padding: "clamp(24px, 3.5vw, 38px)",
            boxShadow: "0 16px 40px rgba(10,25,47,0.06)",
          }}
        >
          {/* Progreso */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 20 }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: "#0369A1", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {completado ? "Resultado personalizado" : `Pregunta ${paso + 1} de ${PREGUNTAS.length}`}
            </span>
            <div style={{ flex: 1, maxWidth: 220, height: 6, borderRadius: 999, background: "#E9F0F8", overflow: "hidden" }}>
              <div
                style={{
                  width: `${Math.min(100, ((completado ? PREGUNTAS.length : paso + 1) / PREGUNTAS.length) * 100)}%`,
                  height: "100%",
                  background: "#0284C7",
                  transition: "width 240ms ease",
                }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {!completado && actual ? (
              <motion.div
                key={actual.campo}
                initial={reducir ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducir ? undefined : { opacity: 0, x: -14 }}
                transition={{ duration: 0.2 }}
              >
                <h3 style={{ fontSize: "clamp(20px, 2.5vw, 25px)", fontWeight: 700, color: "#0A192F", margin: "0 0 18px", lineHeight: 1.25 }}>
                  {actual.titulo}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {actual.opciones.map((op) => (
                    <button
                      key={op.valor}
                      type="button"
                      onClick={() => elegir(actual.campo, op.valor)}
                      className="text-left transition-all hover:border-[#0284C7] hover:bg-[#F0F9FF] active:scale-[0.99]"
                      style={{
                        padding: "16px 18px",
                        borderRadius: 16,
                        border: "1.5px solid #CFDCEB",
                        background: "#F5F8FC",
                        color: "#0A192F",
                        fontSize: 15,
                        fontWeight: 600,
                        cursor: "pointer",
                        lineHeight: 1.4,
                      }}
                    >
                      {op.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : resultado ? (
              <motion.div
                key="resultado"
                initial={reducir ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#0369A1", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>
                  <Sparkles size={16} />
                  Recomendación para tu familia
                </div>
                <h3 style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: "clamp(24px, 3vw, 30px)", color: "#0A192F", margin: "0 0 18px", lineHeight: 1.2 }}>
                  Barkley se adapta bien a tu escenario con una rutina de {resultado.horas}.
                </h3>

                <div className="grid gap-3 sm:grid-cols-2 mb-6">
                  <div style={{ padding: "14px 16px", borderRadius: 14, background: "#F5F8FC", border: "1px solid #CFDCEB" }}>
                    <strong style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13.5, color: "#0369A1" }}>
                      <CheckCircle2 size={15} /> Ruta recomendada
                    </strong>
                    <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#0A192F", lineHeight: 1.55 }}>{resultado.foco}</p>
                  </div>
                  <div style={{ padding: "14px 16px", borderRadius: 14, background: "#F5F8FC", border: "1px solid #CFDCEB" }}>
                    <strong style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13.5, color: "#0369A1" }}>
                      <CheckCircle2 size={15} /> Rol en casa
                    </strong>
                    <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#0A192F", lineHeight: 1.55 }}>{resultado.rolCasa}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/vortice/demo"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                    style={{ background: "#0A192F", color: "#FFFFFF", textDecoration: "none" }}
                  >
                    Probar Vórtice ahora <ArrowRight size={16} />
                  </a>
                  <a
                    href="/admision#inscripcion"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                    style={{ background: "#0369A1", color: "#FFFFFF", textDecoration: "none" }}
                  >
                    Postular Admisión 2027 <ArrowRight size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() => { setRespuestas({}); setPaso(0); }}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold"
                    style={{ border: "1px solid #CFDCEB", background: "#FFFFFF", color: "#4A6382", cursor: "pointer" }}
                  >
                    <RotateCcw size={13} /> Volver a responder
                  </button>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
