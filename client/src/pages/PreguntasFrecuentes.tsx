/**
 * Página dedicada a las preguntas frecuentes con buscador instantáneo,
 * filtros rápidos por tema y Paleta 06 (Ice / Midnight / Electric Cyan).
 * El JSON-LD FAQPage completo se mantiene intacto para SEO e IA.
 */
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Search, ShieldCheck, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SiteHeader } from "@/components/SiteHeader";
import { PRECIOS } from "@shared/precios";

const FAQS_RESPALDO: Faq[] = [
  { id: "fb-1", sortOrder: 1, question: "¿Están reconocidos por el MINEDUC? ¿Cómo funcionan los Exámenes Libres?", answer: "Barkley Instituto no es un colegio presencial con RBD tradicional: somos un programa escolar 100 % asincrónico que prepara a estudiantes de 1.º básico a 4.º medio para la Validación de Estudios (Exámenes Libres) ante el Ministerio de Educación de Chile (MINEDUC)." },
  { id: "fb-2", sortOrder: 2, question: "¿El certificado oficial sirve para volver a un colegio tradicional o rendir la PAES?", answer: "Sí. Al aprobar la Validación de Estudios, el MINEDUC emite el certificado oficial de promoción y la Licencia de Enseñanza Media, totalmente válidos para reintegrarse a un colegio presencial, rendir la PAES e ingresar a la educación superior." },
  { id: "fb-3", sortOrder: 3, question: "¿Qué pasa con el NEM en Enseñanza Media (1.º a 4.º medio)?", answer: "En Exámenes Libres el certificado oficial consigna las calificaciones obtenidas en la evaluación ministerial, que constituyen la base de tu NEM. En 3.º y 4.º medio, Barkley integra además la Ruta PAES." },
  { id: "fb-4", sortOrder: 4, question: "Si no hay clases en vivo, ¿qué hace mi hijo cuando no entiende una materia?", answer: "Dentro de Vórtice cuenta con videos breves, guías paso a paso, podcast de repaso, textos oficiales MINEDUC, un Tutor IA pedagógico disponible 24/7 y acompañamiento humano de un tutor asignado." },
  { id: "fb-5", sortOrder: 5, question: "¿Sirve para estudiantes con TDAH, TEA, ansiedad escolar o deportistas?", answer: "Sí. Al ser 100 % asincrónico, permite estudiar en bloques cortos, sin sobrecarga sensorial ni horarios rígidos, con modo Confort, Alto Contraste y lectura en audio." },
  { id: "fb-6", sortOrder: 6, question: "¿Cómo puedo monitorear como apoderado si realmente está estudiando?", answer: "A través de Portal Familia ves su constancia semanal, el porcentaje de dominio por asignatura y las alertas preventivas del tutor, sin tener que adivinar ni perseguirlo." },
  { id: "fb-7", sortOrder: 7, question: "¿Cuál es el valor anual y cómo funciona el derecho a retracto?", answer: `El programa escolar tiene un arancel regular de ${PRECIOS.escolarAnualLista} en 7 cuotas de ${PRECIOS.escolar} (marzo a septiembre, octubre gratis) o pago anual anticipado de ${PRECIOS.escolarAnual} (${PRECIOS.descuentoAnual} de descuento). Cuenta con derecho a retracto transparente: solo se cobran los días utilizados del mes.` },
];

const NAVY = "#0A192F";
const ICE = "#F5F8FC";
const SURFACE = "#E9F0F8";
const LINE = "#CFDCEB";
const CYAN = "#0284C7";
const CYAN_DARK = "#0369A1";
const TEXT = "#324966";
const FONT = "'Instrument Sans', system-ui, sans-serif";

interface Faq { id: string; question: string; answer: string; sortOrder: number; isActive?: boolean; }

const FILTROS = [
  { id: "todas", label: "Todas", palabras: [] as string[] },
  { id: "mineduc", label: "MINEDUC y NEM", palabras: ["mineduc", "examen", "exámenes", "nem", "paes", "certificado", "validación", "rbd"] },
  { id: "metodo", label: "Metodología y Vórtice", palabras: ["asincrón", "tutor", "hora", "ritmo", "plataforma", "vórtice", "vivo", "zoom", "evalua"] },
  { id: "costos", label: "Aranceles y retracto", palabras: ["precio", "valor", "cuota", "matrícula", "retracto", "devolu", "descuento", "pago", "libro"] },
  { id: "perfil", label: "TDAH, TEA y familia", palabras: ["tdah", "tea", "ansiedad", "bullying", "apoderado", "monitore", "socializ", "deporte", "extranjero"] },
];

function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function useDocumentMeta() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Preguntas Frecuentes | Barkley Instituto";
    const desc = document.querySelector('meta[name="description"]');
    const prevDesc = desc?.getAttribute("content") ?? null;
    desc?.setAttribute(
      "content",
      "Todas las preguntas frecuentes sobre Barkley Instituto: exámenes libres MINEDUC, NEM, Ruta PAES, costos, derecho a retracto, TDAH/TEA y ritmo asincrónico.",
    );
    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical?.getAttribute("href") ?? null;
    canonical?.setAttribute("href", "https://www.barkleyinstituto.cl/preguntas-frecuentes");
    return () => {
      document.title = prevTitle;
      if (prevDesc !== null) desc?.setAttribute("content", prevDesc);
      if (prevCanonical !== null) canonical?.setAttribute("href", prevCanonical);
    };
  }, []);
}

export default function PreguntasFrecuentes() {
  useDocumentMeta();
  const { data: faqsApi, isError } = useQuery<Faq[]>({ queryKey: ["/api/faqs"], staleTime: 5 * 60 * 1000, retry: 1 });
  const faqs = faqsApi && faqsApi.length > 0 ? faqsApi : isError ? FAQS_RESPALDO : undefined;
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("todas");

  const filtradas = useMemo(() => {
    if (!faqs) return [];
    const q = normalizar(busqueda.trim());
    const cat = FILTROS.find((f) => f.id === filtro);
    return faqs.filter((item) => {
      const texto = normalizar(`${item.question} ${item.answer}`);
      const coincideCat = !cat || cat.id === "todas" || cat.palabras.some((p) => texto.includes(normalizar(p)));
      const coincideQ = !q || q.split(/\s+/).every((token) => texto.includes(token));
      return coincideCat && coincideQ;
    });
  }, [faqs, busqueda, filtro]);

  const hayFiltroActivo = busqueda.trim().length > 0 || filtro !== "todas";

  return (
    <div style={{ backgroundColor: ICE, color: TEXT, fontFamily: FONT, fontSize: 16, lineHeight: 1.75, overflowX: "hidden", minHeight: "100vh" }}>
      <SiteHeader overlay={false} />

      {faqs && faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            }),
          }}
        />
      )}

      <section style={{ background: `linear-gradient(180deg, ${NAVY} 0%, #102542 100%)`, padding: "64px 24px 56px", textAlign: "center" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <Reveal>
            <span style={{ display: "inline-block", background: "rgba(2,132,199,0.22)", border: "1px solid rgba(56,189,248,0.4)", color: "#BAE6FD", fontSize: 12.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "7px 16px", borderRadius: 999, marginBottom: 18 }}>
              Centro de respuestas · Admisión 2027
            </span>
            <h1 style={{ fontSize: "clamp(30px,5vw,48px)", fontWeight: 700, color: "#fff", margin: 0, lineHeight: 1.12, letterSpacing: "-0.02em" }}>
              Preguntas frecuentes
            </h1>
            <p style={{ color: "#CBD5E1", fontSize: 16.5, margin: "14px auto 28px", maxWidth: 560 }}>
              Encuentra respuestas claras sobre validación MINEDUC, NEM, metodología asincrónica, costos y apoyo familiar.
            </p>

            {/* Buscador en vivo */}
            <div style={{ position: "relative", maxWidth: 560, margin: "0 auto" }}>
              <Search size={18} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "#64748B", pointerEvents: "none" }} />
              <input
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar: MINEDUC, NEM, PAES, TDAH, retracto, cuotas..."
                aria-label="Buscar en preguntas frecuentes"
                style={{
                  width: "100%",
                  padding: "14px 42px 14px 44px",
                  borderRadius: 999,
                  border: "1px solid rgba(207,220,235,0.45)",
                  background: "#FFFFFF",
                  color: NAVY,
                  fontSize: 15,
                  outline: "none",
                  boxShadow: "0 12px 32px rgba(0,0,0,0.22)",
                }}
              />
              {busqueda && (
                <button
                  type="button"
                  onClick={() => setBusqueda("")}
                  aria-label="Limpiar búsqueda"
                  style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: SURFACE, border: "none", borderRadius: 999, width: 28, height: 28, display: "grid", placeItems: "center", cursor: "pointer", color: NAVY }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 80px" }}>
        {/* Filtros por categoría */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} role="tablist" aria-label="Filtrar preguntas por tema">
            {FILTROS.map((f) => {
              const activo = filtro === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={activo}
                  onClick={() => setFiltro(f.id)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: `1px solid ${activo ? NAVY : LINE}`,
                    background: activo ? NAVY : "#FFFFFF",
                    color: activo ? "#FFFFFF" : NAVY,
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 150ms ease",
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          {faqs && (
            <span style={{ fontSize: 13, color: "#4A6382", fontWeight: 600 }}>
              {filtradas.length} {filtradas.length === 1 ? "respuesta" : "respuestas"}
            </span>
          )}
        </div>

        <div style={{ background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 20, padding: "8px 24px", boxShadow: "0 8px 28px rgba(10,25,47,0.05)" }}>
          {!faqs ? (
            <p style={{ textAlign: "center", color: "#4A6382", padding: "32px 0" }}>Cargando preguntas…</p>
          ) : filtradas.length > 0 ? (
            <Accordion type="single" collapsible>
              {filtradas.map((f) => (
                <AccordionItem key={f.id} value={f.id} style={{ borderBottom: `1px solid ${SURFACE}` }}>
                  <AccordionTrigger style={{ fontSize: 16, fontWeight: 600, color: NAVY, padding: "18px 0", textAlign: "left" }} className="hover:no-underline">
                    {f.question}
                  </AccordionTrigger>
                  <AccordionContent forceMount={!hayFiltroActivo ? true : undefined} style={{ fontSize: 15, color: TEXT, paddingBottom: 18, lineHeight: 1.7 }}>
                    {f.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div style={{ textAlign: "center", padding: "40px 16px" }}>
              <p style={{ fontSize: 16, fontWeight: 600, color: NAVY, margin: "0 0 8px" }}>
                No encontramos preguntas que coincidan con «{busqueda}».
              </p>
              <p style={{ fontSize: 14.5, color: TEXT, margin: "0 0 20px" }}>
                Puedes limpiar el filtro o escribirnos tu consulta directamente.
              </p>
              <button
                type="button"
                onClick={() => { setBusqueda(""); setFiltro("todas"); }}
                style={{ padding: "10px 20px", borderRadius: 999, border: `1px solid ${LINE}`, background: SURFACE, color: NAVY, fontWeight: 700, fontSize: 14, cursor: "pointer" }}
              >
                Ver todas las preguntas
              </button>
            </div>
          )}
        </div>
      </section>

      <section style={{ padding: "76px 24px", background: NAVY, textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontSize: "clamp(26px,4vw,38px)", fontWeight: 700, color: "#fff", margin: "0 0 14px", lineHeight: 1.2 }}>
              ¿Tu pregunta no está acá?
            </h2>
            <p style={{ fontSize: 16.5, color: "#CBD5E1", margin: "0 0 28px" }}>
              Escríbenos y nuestro equipo de admisión te responde con claridad.
            </p>
            <a
              href="/admision#inscripcion"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: CYAN, color: "#FFFFFF", textDecoration: "none", fontWeight: 700, fontSize: 15, borderRadius: 999, padding: "16px 32px" }}
            >
              Ir al formulario de inscripción
            </a>
            <p style={{ marginTop: 18, fontSize: 13, color: "#94A3B8", display: "inline-flex", alignItems: "center", gap: 6 }}>
              <ShieldCheck size={15} color="#38BDF8" />
              Sin pagos hoy · Derecho a retracto vigente · Alineado al currículum MINEDUC
            </p>
          </Reveal>
        </div>
      </section>

      <footer style={{ background: "#071121", color: "rgba(255,255,255,0.75)", fontSize: 13, textAlign: "center", padding: "24px" }}>
        <p style={{ margin: 0 }}>
          Barkley Instituto · Colegio 100 % asincrónico en Chile ·{" "}
          <a href="/" style={{ color: "#38BDF8", textDecoration: "none", fontWeight: 600 }}>barkleyinstituto.cl</a>
        </p>
      </footer>
    </div>
  );
}
