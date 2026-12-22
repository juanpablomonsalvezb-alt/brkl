import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarCheck2, CheckCircle2, GraduationCap, ShieldCheck } from "lucide-react";
import { ESCOLAR_NUMEROS, PRECIOS, matriculaGratisVigente } from "@shared/precios";

type EtapaId = "b14" | "b58" | "m12" | "m34";
type FormaPago = "cuotas" | "anual";

const ETAPAS: Record<EtapaId, {
  label: string;
  rango: string;
  asignaturas: string;
  horasDia: string;
  validacion: string;
  extra: string;
}> = {
  b14: {
    label: "1.º a 4.º básico",
    rango: "Primer ciclo básico",
    asignaturas: "4 asignaturas MINEDUC",
    horasDia: "1,5 a 2 horas diarias en bloques cortos",
    validacion: "Exámenes Libres MINEDUC (inscripción en abril–mayo, rendición en octubre).",
    extra: "Acompañamiento cercano en casa para formar hábito lector y autonomía inicial.",
  },
  b58: {
    label: "5.º a 8.º básico",
    rango: "Segundo ciclo básico",
    asignaturas: "5 asignaturas MINEDUC",
    horasDia: "2 a 2,5 horas diarias a ritmo propio",
    validacion: "Exámenes Libres MINEDUC con simulacros previos y dominio por módulo.",
    extra: "Equilibrio entre autonomía del estudiante y visibilidad semanal en Portal Familia.",
  },
  m12: {
    label: "1.º y 2.º medio",
    rango: "Enseñanza media inicial",
    asignaturas: "5 asignaturas MINEDUC",
    horasDia: "2,5 a 3 horas diarias",
    validacion: "Validación oficial MINEDUC válida para continuidad escolar y NEM.",
    extra: "Base sólida en Lenguaje, Matemática y Ciencias con tutor asignado.",
  },
  m34: {
    label: "3.º y 4.º medio",
    rango: "Enseñanza media + Ruta PAES",
    asignaturas: "5 a 6 asignaturas MINEDUC + Ruta PAES",
    horasDia: "3 horas diarias + práctica PAES integrada",
    validacion: "Validación MINEDUC (licencia de Enseñanza Media) + preparación PAES.",
    extra: "Incluye Ruta PAES integrada y foco en admisión universitaria.",
  },
};

function clp(n: number) {
  return "$" + n.toLocaleString("es-CL").replace(/,/g, ".");
}

export function SimuladorPlanBarkley() {
  const [etapa, setEtapa] = useState<EtapaId>("b58");
  const [pago, setPago] = useState<FormaPago>("cuotas");
  const [hijos, setHijos] = useState<1 | 2 | 3>(1);
  const reducir = useReducedMotion();

  const info = ETAPAS[etapa];
  const matGratis = matriculaGratisVigente();
  const cuotaUnitaria = ESCOLAR_NUMEROS.mensual;
  const anualUnitario = ESCOLAR_NUMEROS.pagoUnico;
  const totalCuotas = cuotaUnitaria * hijos;
  const totalAnual = (pago === "anual" ? anualUnitario : ESCOLAR_NUMEROS.listaAnual) * hijos;
  const ahorroAnual = ESCOLAR_NUMEROS.ahorro * hijos;

  return (
    <section
      id="simulador-plan"
      aria-labelledby="sim-titulo"
      style={{
        background: "#F5F8FC",
        padding: "clamp(64px, 8vw, 96px) 24px",
        borderTop: "1px solid #CFDCEB",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ maxWidth: 680, marginBottom: 32 }}>
          <p style={{ margin: "0 0 10px", fontSize: 12.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0369A1" }}>Transparencia total · Simulador 2027</p>
          <h2
            id="sim-titulo"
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
            Simula tu año en Barkley en 15 segundos.
          </h2>
          <p style={{ marginTop: 12, fontSize: 16, color: "#324966", lineHeight: 1.65 }}>
            Elige el nivel de tu hijo y la modalidad de pago para ver el valor exacto, las horas recomendadas y la ruta MINEDUC, sin llenar formularios.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-stretch">
          {/* Resumen instantáneo en móvil al tocar cualquier opción */}
          <div
            className="flex lg:hidden items-center justify-between gap-3 rounded-2xl px-4 py-3.5"
            style={{ background: "#0A192F", color: "#FFFFFF", boxShadow: "0 10px 26px rgba(10,25,47,0.16)" }}
          >
            <div>
              <span style={{ display: "block", fontSize: 11.5, color: "#BAE6FD", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {info.label} · {hijos} {hijos === 1 ? "estudiante" : "estudiantes"}
              </span>
              <strong style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: 26, fontWeight: 600, lineHeight: 1.1 }}>
                {pago === "cuotas" ? `${clp(totalCuotas)}/mes` : clp(totalAnual)}
              </strong>
            </div>
            <a
              href="/admision#inscripcion"
              className="shrink-0 rounded-full px-4 py-2 text-xs font-bold"
              style={{ background: "#0369A1", color: "#FFFFFF", textDecoration: "none" }}
            >
              Postular →
            </a>
          </div>

          {/* Controles */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #CFDCEB",
              borderRadius: 22,
              padding: "clamp(22px, 3vw, 32px)",
              boxShadow: "0 12px 32px rgba(10,25,47,0.05)",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div>
              <p style={{ fontSize: 12.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0369A1", margin: "0 0 10px" }}>
                1. Nivel del estudiante
              </p>
              <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Nivel del estudiante">
                {(Object.keys(ETAPAS) as EtapaId[]).map((id) => {
                  const activo = etapa === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={activo}
                      onClick={() => setEtapa(id)}
                      className="text-left transition-all active:scale-[0.98]"
                      style={{
                        padding: "13px 15px",
                        borderRadius: 14,
                        border: `1.5px solid ${activo ? "#0A192F" : "#CFDCEB"}`,
                        background: activo ? "#0A192F" : "#F5F8FC",
                        color: activo ? "#FFFFFF" : "#0A192F",
                        cursor: "pointer",
                      }}
                    >
                      <strong style={{ display: "block", fontSize: 15, fontWeight: 700 }}>{ETAPAS[id].label}</strong>
                      <span style={{ display: "block", fontSize: 12.5, color: activo ? "#BAE6FD" : "#324966", marginTop: 2 }}>{ETAPAS[id].rango}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p style={{ fontSize: 12.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0369A1", margin: "0 0 10px" }}>
                  2. Modalidad de pago
                </p>
                <div className="grid gap-2" role="radiogroup" aria-label="Modalidad de pago">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={pago === "cuotas"}
                    onClick={() => setPago("cuotas")}
                    className="text-left transition-all"
                    style={{
                      padding: "11px 14px",
                      borderRadius: 12,
                      border: `1.5px solid ${pago === "cuotas" ? "#0A192F" : "#CFDCEB"}`,
                      background: pago === "cuotas" ? "#0A192F" : "#FFFFFF",
                      color: pago === "cuotas" ? "#FFFFFF" : "#0A192F",
                      cursor: "pointer",
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    7 cuotas (mar–sep · oct gratis)
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={pago === "anual"}
                    onClick={() => setPago("anual")}
                    className="text-left transition-all"
                    style={{
                      padding: "11px 14px",
                      borderRadius: 12,
                      border: `1.5px solid ${pago === "anual" ? "#0A192F" : "#CFDCEB"}`,
                      background: pago === "anual" ? "#0A192F" : "#FFFFFF",
                      color: pago === "anual" ? "#FFFFFF" : "#0A192F",
                      cursor: "pointer",
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    Pago anual único ({PRECIOS.descuentoAnual} dcto.)
                  </button>
                </div>
              </div>

              <div>
                <p style={{ fontSize: 12.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0369A1", margin: "0 0 10px" }}>
                  3. Estudiantes en casa
                </p>
                <div className="flex gap-2" role="radiogroup" aria-label="Cantidad de estudiantes">
                  {([1, 2, 3] as const).map((n) => {
                    const activo = hijos === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        role="radio"
                        aria-checked={activo}
                        onClick={() => setHijos(n)}
                        className="flex-1 transition-all"
                        style={{
                          padding: "11px 10px",
                          borderRadius: 12,
                          border: `1.5px solid ${activo ? "#0A192F" : "#CFDCEB"}`,
                          background: activo ? "#0A192F" : "#FFFFFF",
                          color: activo ? "#FFFFFF" : "#0A192F",
                          fontWeight: 700,
                          fontSize: 14.5,
                          cursor: "pointer",
                        }}
                      >
                        {n} {n === 1 ? "hijo" : "hijos"}
                      </button>
                    );
                  })}
                </div>
                <p style={{ fontSize: 12.5, color: "#4A6382", marginTop: 8, lineHeight: 1.45 }}>
                  Todo incluido por estudiante: Aula Vórtice, textos MINEDUC digitales, tutor y Portal Familia.
                </p>
              </div>
            </div>

            <div style={{ borderTop: "1px solid #E9F0F8", paddingTop: 18, display: "grid", gap: 10 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <GraduationCap size={18} color="#0369A1" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ margin: 0, fontSize: 14, color: "#324966" }}>
                  <strong style={{ color: "#0A192F" }}>{info.asignaturas}:</strong> {info.horasDia}. {info.extra}
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <CalendarCheck2 size={18} color="#0369A1" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ margin: 0, fontSize: 14, color: "#324966" }}>
                  <strong style={{ color: "#0A192F" }}>Ruta oficial:</strong> {info.validacion}
                </p>
              </div>
            </div>
          </div>

          {/* Resultado en vivo */}
          <div
            style={{
              background: "#0A192F",
              color: "#FFFFFF",
              borderRadius: 22,
              padding: "clamp(24px, 3vw, 32px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 20,
              boxShadow: "0 20px 44px rgba(10,25,47,0.18)",
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${etapa}-${pago}-${hijos}`}
                initial={reducir ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducir ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "5px 12px",
                    borderRadius: 999,
                    background: "rgba(2,132,199,0.22)",
                    border: "1px solid rgba(56,189,248,0.4)",
                    color: "#BAE6FD",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                  }}
                >
                  {info.label} · {hijos} {hijos === 1 ? "estudiante" : "estudiantes"}
                </span>

                <p style={{ margin: "18px 0 4px", fontSize: 13.5, color: "#CBD5E1" }}>
                  {pago === "cuotas" ? "Cuota mensual (7 pagos, marzo a septiembre)" : "Pago anual único con 10 % de descuento"}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Newsreader', Georgia, serif",
                    fontSize: "clamp(40px, 5vw, 56px)",
                    fontWeight: 600,
                    lineHeight: 1.02,
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                  }}
                >
                  {pago === "cuotas" ? clp(totalCuotas) : clp(totalAnual)}
                  {pago === "cuotas" && <span style={{ fontSize: 18, fontWeight: 400, color: "#94A3B8" }}> /mes</span>}
                </p>

                <p style={{ margin: "10px 0 0", fontSize: 14, color: "#BAE6FD", fontWeight: 600 }}>
                  {pago === "cuotas"
                    ? `Total año escolar: ${clp(totalAnual)} · Octubre incluido sin cobro`
                    : `Ahorras ${clp(ahorroAnual)} frente al arancel regular (${clp(ESCOLAR_NUMEROS.listaAnual * hijos)})`}
                </p>

                <ul style={{ listStyle: "none", padding: 0, margin: "20px 0 0", display: "grid", gap: 9, fontSize: 14, color: "#E2E8F0" }}>
                  <li style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <CheckCircle2 size={16} color="#38BDF8" />
                    {matGratis ? "Matrícula $0 postulando hasta el 31 de diciembre" : `Matrícula anual: ${PRECIOS.matricula} por estudiante`}
                  </li>
                  <li style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <CheckCircle2 size={16} color="#38BDF8" />
                    Sin compra de libros, uniformes ni costos ocultos
                  </li>
                  <li style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <CheckCircle2 size={16} color="#38BDF8" />
                    {etapa === "m34" ? "Ruta PAES y ensayos integrados en el plan" : "Evaluaciones integradoras y actividades didácticas"}
                  </li>
                </ul>
              </motion.div>
            </AnimatePresence>

            <div>
              <a
                href="/admision#inscripcion"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                style={{ background: "#0369A1", color: "#FFFFFF", textDecoration: "none", boxShadow: "0 8px 22px rgba(2,132,199,0.35)" }}
              >
                Postular Admisión 2027 <ArrowRight size={17} />
              </a>
              <div
                style={{
                  marginTop: 12,
                  padding: "10px 12px",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex",
                  gap: 8,
                  alignItems: "flex-start",
                  fontSize: 12.5,
                  color: "#CBD5E1",
                  lineHeight: 1.45,
                }}
              >
                <ShieldCheck size={15} color="#38BDF8" style={{ flexShrink: 0, marginTop: 2 }} />
                <span><strong style={{ color: "#FFFFFF" }}>Derecho a retracto:</strong> si tu hijo no se adapta, se cobran solo los días utilizados del mes.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
