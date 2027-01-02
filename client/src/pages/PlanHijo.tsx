/** /plan — el apoderado elige el curso y ve qué rinde su hijo, cuándo, cuánto cuesta y quién acompaña. */
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { C, FONT_DISPLAY, FONT_UI, MicroCta, usePageMeta } from "@/components/paginas-confianza/ui";
import { CURSOS_PLAN, planDe } from "@shared/planHijo";
import { PRECIOS, matriculaGratisVigente } from "@shared/precios";

const titulo = { fontFamily: FONT_DISPLAY, color: C.ink, fontWeight: 500 } as const;

function Bloque({ nombre, children }: { nombre: string; children: React.ReactNode }) {
  return (
    <section style={{ borderTop: `1px solid ${C.rule}`, padding: "22px 0" }}>
      <h2 style={{ ...titulo, fontSize: 22, margin: "0 0 12px" }}>{nombre}</h2>
      {children}
    </section>
  );
}

export default function PlanHijo() {
  usePageMeta(
    "El plan de tu hijo: asignaturas, fechas y valor por curso | Barkley",
    "Elige el curso y revisa qué asignaturas rinde en Exámenes Libres, el calendario 2027, el valor y quién acompaña.",
    "/plan",
  );
  const [id, setId] = useState(() => new URLSearchParams(window.location.search).get("curso") ?? "");
  const plan = planDe(id);
  const elegir = (curso: string) => {
    setId(curso);
    window.history.replaceState(null, "", curso ? `/plan?curso=${curso}` : "/plan");
  };

  return (
    <div style={{ background: C.paper, minHeight: "100vh", fontFamily: FONT_UI, color: C.text, lineHeight: 1.6 }}>
      <style>{`@media print { header, nav, .bk-no-imprimir, .bk-plan-franja { display: none !important; } }`}</style>
      <div className="bk-no-imprimir"><SiteHeader /></div>
      <section className="bk-plan-franja" style={{ background: C.navy, padding: "150px 20px 40px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", color: "#fff" }}>
          <h1 style={{ ...titulo, color: "#fff", fontSize: "clamp(32px,5vw,46px)", lineHeight: 1.1, margin: "0 0 10px" }}>El plan de tu hijo</h1>
          <p style={{ margin: "0 0 22px", color: "#cfe0f5" }}>Elige el curso que hará en 2027 y revisa lo que viene.</p>
          <select aria-label="Curso" value={plan ? id : ""} onChange={(e) => elegir(e.target.value)} className="bk-no-imprimir"
            style={{ width: "100%", maxWidth: 320, height: 48, borderRadius: 10, border: "1px solid #fff", background: "#fff", color: C.ink, fontSize: 16, padding: "0 12px" }}>
            <option value="">Elige un curso</option>
            {CURSOS_PLAN.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
        </div>
      </section>
      <main style={{ maxWidth: 720, margin: "0 auto", padding: "32px 20px 80px" }}>
        {plan && (
          <article aria-live="polite">
            <h2 style={{ ...titulo, fontSize: 30, margin: "0 0 18px" }}>Plan de {plan.nombre}, año 2027</h2>
            <Bloque nombre="Qué rinde">
              <ul style={{ margin: 0, paddingLeft: 20 }}>{plan.asignaturas.map((a) => <li key={a}>{a}</li>)}</ul>
              <p style={{ margin: "12px 0 0" }}>
                {plan.unaSolaPrueba ? "El MINEDUC aplica una sola prueba, en un día." : "El MINEDUC aplica una prueba por asignatura."} La fecha del examen la fija el MINEDUC.
              </p>
            </Bloque>
            <Bloque nombre="Cuándo">
              <dl style={{ margin: 0 }}>
                {plan.etapas.map((e) => (
                  <div key={e.cuando} style={{ display: "flex", flexWrap: "wrap", gap: "0 16px", padding: "6px 0" }}>
                    <dt style={{ fontWeight: 700, color: C.ink, minWidth: 250 }}>{e.cuando}</dt>
                    <dd style={{ margin: 0 }}>{e.que}</dd>
                  </div>
                ))}
              </dl>
            </Bloque>
            <Bloque nombre="Cuánto cuesta">
              <p style={{ margin: "0 0 6px" }}><strong>{PRECIOS.escolar} al mes</strong>, {PRECIOS.escolarPagos} de 2027.</p>
              <p style={{ margin: "0 0 6px" }}>O un pago anual de <strong>{PRECIOS.escolarAnual}</strong> desde febrero de 2027 ({PRECIOS.descuentoAnual} de descuento).</p>
              <p style={{ margin: 0 }}>{matriculaGratisVigente() ? "Matrícula gratis si te inscribes hasta el 31 de diciembre de 2026." : `Matrícula de ${PRECIOS.matricula}.`}</p>
            </Bloque>
            <Bloque nombre="Quién acompaña">
              <p style={{ margin: "0 0 6px" }}>Un tutor corrige los trabajos escritos y tu hijo puede enviar una versión mejorada.</p>
              <p style={{ margin: 0 }}>Cada mes el tutor te escribe una nota sobre su avance, que lees en el Portal Familia.</p>
            </Bloque>
            <div className="bk-no-imprimir" style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", borderTop: `1px solid ${C.rule}`, paddingTop: 24 }}>
              <MicroCta href="/admision#inscripcion">Quiero inscribir a mi hijo</MicroCta>
              <button type="button" onClick={() => window.print()}
                style={{ height: 46, padding: "0 20px", borderRadius: 10, border: `1px solid ${C.ink}`, background: "transparent", color: C.ink, fontWeight: 700, cursor: "pointer" }}>
                Guardar o imprimir
              </button>
            </div>
          </article>
        )}
      </main>
    </div>
  );
}
