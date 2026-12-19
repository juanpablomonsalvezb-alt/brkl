import { leerSeleccionPaes } from "@/data/rutaPaes";
import { CabeceraInstituto, InicioInstituto } from "@/components/Instituto";
import { BarkleyPortada, type AccionPortada } from "@/components/BarkleyPortada";
import { PRECIOS, matriculaGratisVigente } from "@shared/precios";
import BloqueValor from "@/components/BloqueValor";
import { useState, useEffect, useRef, lazy, Suspense } from "react";
import {
  Loader2, Check, ArrowUpRight, Menu, Search, Play, Download,
  Hourglass, Circle, Triangle, Star, Heart, Leaf, ChevronsRight,
  BookOpen, Headphones, Image as ImageIcon, ListChecks, Sparkles,
  CheckCircle2, ArrowDown, CalendarClock, Instagram, Zap, Home as HomeIcon,
  Users2, Youtube, MessageCircle,
} from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/ibarkley.cl";
const TIKTOK_URL = "https://www.tiktok.com/@barkleyonline";
const YOUTUBE_URL = "https://www.youtube.com/@barkleyonline1/shorts";

// Ícono TikTok — lucide-react no lo incluye, SVG del logotipo oficial simplificado.
function TikTokIcon({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" style={style}>
      <path d="M16.6 5.82a4.28 4.28 0 0 1-3.14-1.4 4.29 4.29 0 0 1-1-2.7h-3.06v13.5a2.6 2.6 0 1 1-1.83-2.48v-3.1a5.66 5.66 0 1 0 4.89 5.6V9.17a7.3 7.3 0 0 0 4.14 1.29z"/>
    </svg>
  );
}
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { ReservationDialog } from "@/components/ReservationDialog";
import SalesChatbot, { abrirChat } from "@/components/SalesChatbot";
import { MicroUXPremium } from "@/components/MicroUXPremium";
import { useIsMobile } from "@/hooks/use-mobile";
// Code-splitting: sección debajo del hero, no aporta al LCP, sacada del
// bundle inicial (ver client/src/components/BarkleyTVSection.tsx).
const BarkleyTVSection = lazy(() => import("@/components/BarkleyTVSection"));
import MallasPdfLandingSection from "@/components/MallasPdfLandingSection";
import PorDentroHub from "@/components/PorDentroHub";
import { MetodoHerramientas } from "@/components/MetodoHerramientas";
import PreguntasQueImportan from "@/components/PreguntasQueImportan";
import { SiteHeader } from "@/components/SiteHeader";
import { useIdioma } from "@/lib/useIdioma";

// Réplica de .fade-in-on-scroll / .animatedElement reales de isb.be (opacity+translateY al entrar en viewport)
// IMPORTANTE: acepta `style` y lo aplica al propio wrapper — si no, el flex-basis del hijo
// no tiene efecto porque el flex-item real dentro del contenedor padre es este div, no el hijo.
function Reveal({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// Hover EXACTO real: .hoverEffect{transition:all ease-in-out .25s}:hover{transform:scale(1.01)} — sin lift vertical
const cardHover = { whileHover: { scale: 1.01 }, transition: { duration: 0.25, ease: "easeInOut" as const } };

// Demo del tutor IA — chat en vivo (no un video): se tipea solo al entrar en pantalla,
// para transmitir "esto está funcionando ahora" en vez de "mira esta grabación".
// Fiel al comportamiento real de la plataforma (AiTutorService + NVIDIA NIM): el tutor
// IA no es un chat libre, aparece solo cuando el sistema detecta reprobación real.
// Guion socrático real: la IA nunca da la respuesta de entrada — hace una pregunta
// guía, deja que el alumno razone, y recién confirma la regla al final. Así es como
// el system prompt de AiTutorService lo exige ("guíalo a entender, no resuelvas por él").
export const IA_BARKLEY_SCRIPT: { role: "student" | "ia"; text: string }[] = [
  { role: "student", text: "No entiendo por qué 3/4 es más grande que 2/4 🥲" },
  { role: "ia", text: "Buena pregunta. Si divides una pizza en 4 partes iguales, ¿qué tan grande es cada pedazo comparado con la pizza completa?" },
  { role: "student", text: "Es más chico, como un cuarto de toda la pizza" },
  { role: "ia", text: "Exacto. Ahora dime: si te comes 3 de esos pedazos, ¿comiste más o menos que si te comes solo 2?" },
  { role: "student", text: "Más, porque comí más pedazos" },
  { role: "ia", text: "¡Ahí está! Cuando el denominador es igual, gana la fracción con más numerador — porque representa más pedazos comidos. Por eso 3/4 > 2/4. ¿Intentamos con 5/8 y 3/8?" },
];

// Widget de chat en vivo (no un video): tamaño 100% fijo — ancho y alto no cambian
// mientras el texto se tipea; el área de mensajes tiene scroll interno propio.
export function IaBarkleyChatWidget({ script = IA_BARKLEY_SCRIPT, width = 440 }: { script?: typeof IA_BARKLEY_SCRIPT; width?: number }) {
  const [started, setStarted] = useState(false);
  const [shown, setShown] = useState<{ role: "student" | "ia"; text: string }[]>([]);
  const [typing, setTyping] = useState<{ role: "student" | "ia"; text: string } | null>(null);
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!started) return;
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      for (const turn of script) {
        if (cancelled) return;
        if (turn.role === "ia") {
          setThinking(true);
          await sleep(900);
          if (cancelled) return;
          setThinking(false);
        } else {
          await sleep(500);
        }
        setTyping({ role: turn.role, text: "" });
        const speed = turn.role === "student" ? 30 : 14;
        for (let i = 1; i <= turn.text.length; i++) {
          if (cancelled) return;
          setTyping({ role: turn.role, text: turn.text.slice(0, i) });
          await sleep(speed);
        }
        if (cancelled) return;
        setShown((prev) => [...prev, turn]);
        setTyping(null);
        await sleep(280);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [started, script]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [shown, typing, thinking]);

  const Bubble = ({ role, text }: { role: "student" | "ia"; text: string }) =>
    role === "student" ? (
      <div style={{ alignSelf: "flex-end", maxWidth: "82%", width: "fit-content", background: CELESTE, color: NAVY, borderRadius: "14px 14px 3px 14px", padding: "10px 14px", fontSize: 14, fontWeight: 600, wordBreak: "break-word", whiteSpace: "pre-wrap" }}>
        {text}
      </div>
    ) : (
      <div style={{ alignSelf: "flex-start", maxWidth: "88%", width: "fit-content", background: "#fff", border: `1px solid ${SLATE}22`, color: TEXT, borderRadius: "14px 14px 14px 3px", padding: "12px 16px", fontSize: 14, lineHeight: 1.5, wordBreak: "break-word", whiteSpace: "pre-wrap" }}>
        {text}
      </div>
    );

  return (
    <motion.div
      viewport={{ once: true, amount: 0.5 }}
      onViewportEnter={() => setStarted(true)}
      // `minWidth: width` forzaba 440px incluso en pantallas de 390: el widget
      // desbordaba y la página se deslizaba de lado. Ahora se encoge y 440 es el tope.
      style={{ width: "100%", maxWidth: width, minWidth: 0, boxSizing: "border-box", background: "#fff", borderRadius: 20, boxShadow: "0 24px 60px rgba(0,0,0,0.35)", overflow: "hidden" }}
    >
      <div style={{ background: NAVY, padding: "14px 18px", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: CELESTE, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: NAVY, fontSize: 14, flexShrink: 0 }}>IA</div>
        <div>
          <p style={{ color: "#fff", fontWeight: 700, fontSize: 14, margin: 0 }}>IA Barkley</p>
          <p style={{ color: "#8fb0d9", fontSize: 11, margin: 0, display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: GREEN, display: "inline-block" }} /> Activo — detectó dificultad real
          </p>
        </div>
      </div>
      <div
        ref={scrollRef}
        style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", height: 400, maxHeight: 400, overflowY: "auto", padding: "20px 18px", display: "flex", flexDirection: "column", gap: 12, background: "#f5f7fa" }}
      >
        {shown.map((m, i) => <Bubble key={i} role={m.role} text={m.text} />)}
        {thinking && (
          <div style={{ alignSelf: "flex-start", background: "#e3e8ef", borderRadius: "14px 14px 14px 3px", padding: "10px 16px", fontSize: 13, color: SLATE, fontWeight: 700 }}>
            IA Barkley está escribiendo…
          </div>
        )}
        {typing && <Bubble role={typing.role} text={typing.text} />}
      </div>
    </motion.div>
  );
}

function IaBarkleyDemo() {
  return <IaBarkleyChatWidget />;
}

const NAVY = "#0A192F";
const RED = "#0284C7";
const CELESTE = "#E9F0F8";
const PURPLE = "#0A192F";
const GREEN = "#0284C7";
const SKY = "#E9F0F8";
const TEXT = "#324966";
const FONT = "'Instrument Sans', system-ui, sans-serif";
// Azul apagado real usado en titulares grandes e intro
const SLATE = "#4A6382";
// Paneles de color sólido del sistema 60/30/10 (Opción 06: Hielo / Medianoche / Cian)
const BLOCK_BLUE = "#0A192F";
const PURPLE_PANEL = "#0A192F";
const NAVY_DEEP = "#0A192F";
const AZUL_TEXTO = "#0369A1";
const MIST = "#F5F8FC"; // 60 % Hielo dominante
const LINE = "#CFDCEB";
const SERIF = "'Newsreader', Georgia, serif";
// Titular de sección unificado (serif); el color se pone en cada uso.
const H2S = { fontFamily: SERIF, fontSize: "clamp(32px, 4.2vw, 52px)", fontWeight: 600, lineHeight: 1.08, letterSpacing: "-0.01em" } as const;
const SEC_PAD = "clamp(72px, 9vw, 112px) 24px";
// Tarjeta unificada: radio 16, borde y sombra suave.
const CARD = { background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 16, boxShadow: "0 1px 2px rgba(10,25,47,.04), 0 8px 24px rgba(10,25,47,.06)" } as const;

// Íconos reales de Lucide (ya en el proyecto) en vez de SVG dibujados a mano —
// el font-icon real de isb.be (bpa-font-icons/IcoMoon) es un asset de tema Finalsite
// pagado, no reproducible; Lucide da la misma pulcritud con licencia abierta (ISC).
function ShapeCircle({ color, size = 40 }: { color: string; size?: number }) {
  return <Circle color={color} fill={color} size={size} strokeWidth={0} />;
}
function ShapeTriangle({ color, size = 40 }: { color: string; size?: number }) {
  return <Triangle color={color} fill={color} size={size} strokeWidth={0} />;
}
function ShapeStar({ color, size = 40 }: { color: string; size?: number }) {
  return <Star color={color} fill={color} size={size} strokeWidth={0} />;
}
function ShapeHeart({ color, size = 40 }: { color: string; size?: number }) {
  return <Heart color={color} fill={color} size={size} strokeWidth={0} />;
}
function ShapeFlower({ color, size = 40 }: { color: string; size?: number }) {
  return <Leaf color={color} fill={color} size={size} strokeWidth={0} />;
}
function ShapeArrow({ color, size = 40 }: { color: string; size?: number }) {
  return <ChevronsRight color={color} size={size} strokeWidth={2.5} />;
}
function ShapeFastForward({ color, size = 40 }: { color: string; size?: number }) {
  return <ChevronsRight color={color} size={size} strokeWidth={3} />;
}
const SHAPES = [ShapeCircle, ShapeTriangle, ShapeStar, ShapeHeart, ShapeFlower, ShapeArrow];

const NIVELES = [
  { title: "Enseñanza Básica", sub: "1° a 4° Básico", img: "/images/camino-basica-1-4.webp", href: "/plataforma/basica-1-4" },
  { title: "Enseñanza Básica", sub: "5° a 8° Básico", img: "/images/camino-basica-5-8.webp", href: "/plataforma/basica-5-8" },
  { title: "Enseñanza Media", sub: "1° a 4° Medio", img: "/images/camino-media.webp", href: "/plataforma/media" },
];

// Inclusión: el mismo colegio, adaptado a necesidades específicas (sin ser "especializado")
const INCLUSIVOS = [
  { title: "TDAH", desc: "Flexibilidad real: sin hora fija, con ritmo propio y tutor dedicado.", url: "/blog/tdah-y-colegio-presencial/", icon: Sparkles },
  { title: "Deportistas", desc: "Para atletas de alto rendimiento: exámenes flexibles, sin asistencia obligatoria.", url: "/blog/colegio-para-deportistas-alto-rendimiento/", icon: Zap },
  { title: "NEE", desc: "Inclusión real: dislexia, autismo, discapacidad. Adaptaciones desde el diseño.", url: "/neurodivergentes", icon: Heart },
  { title: "Exámenes Libres", desc: "Preparación completa para validación oficial MINEDUC, a tu ritmo.", url: "/guia-examenes-libres/", icon: CheckCircle2 },
  { title: "PAES y pruebas globales", desc: "Cuenta regresiva a fechas oficiales, plan de estudio interactivo y técnicas con evidencia real.", url: "/prepara-tus-examenes", icon: CalendarClock },
  { title: "Together™", desc: "Sala de estudio en silencio: aunque estudies solo, no estás solo. Sin cámara, sin chat.", url: "/together", icon: Users2 },
  { title: "Homeschool", desc: "Currículum oficial ya armado, sin diseñar el plan de estudio desde cero.", url: "/colegio-online-homeschool/", icon: HomeIcon },
];


// Solo lo que NO está ya cubierto en el grid consolidado de arriba (PILARES):
// metodología, plataforma y acompañamiento se explican una sola vez, ahí.
// Acá solo lo que es genuinamente nuevo en esta sección.
const PROGRAMAS = [
  { title: "Certificación", sub: "Exámenes libres MINEDUC", text: "Validación oficial ante el Ministerio de Educación de Chile, desde 1° básico a 4° medio.", img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&q=75", href: "https://www.ayudamineduc.cl/ficha/examenes-libres-menores-de-18-anos-11" },
  { title: "Familias", sub: "Portal Familia", text: "Transparencia total, sin preguntar cómo le fue: promedio general, avance por asignatura, días de estudio del mes y tutorías tomadas, en un panel que se actualiza solo. Lee los mensajes del asesor y ve qué entregas están en revisión — todo en modo observador, sin interferir en su proceso.", img: "/images/portal-familia.webp", href: "#inscripcion" },
];

// Servicios que vienen incluidos en la matrícula, más allá de las clases. Se
// presentan en presente porque forman parte del programa 2027 al que la familia
// se está inscribiendo — el acceso a la plataforma abre en enero de 2027.

interface Faq { id: string; question: string; answer: string; sortOrder: number; isActive?: boolean; }

function AdmisionSection({ anchorId }: { anchorId?: string }) {
  return (
    <section id={anchorId} data-admision style={{ background: NAVY, position: "relative", overflow: "hidden", padding: SEC_PAD, borderTop: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ position: "absolute", top: -60, right: -60, opacity: 0.12 }}><ShapeFlower color="#E8DCC9" size={220} /></div>
      <div style={{ maxWidth: 1180, margin: "0 auto", position: "relative", display: "flex", flexWrap: "wrap", gap: 44, alignItems: "center" }}>
        <div style={{ flex: "1 1 380px", minWidth: 280 }}>
          <span style={{ display: "inline-block", background: CELESTE, color: NAVY, fontSize: 13, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", padding: "7px 18px", borderRadius: 999, marginBottom: 20 }}>
            Admisión 2027
          </span>
          <h2 style={{ ...H2S, color: "#fff", margin: "0 0 16px" }}>
            Inscríbete ahora.
          </h2>
          <p style={{ fontSize: "clamp(18px,2.4vw,23px)", fontWeight: 600, color: "rgba(255,255,255,.88)", margin: "0 0 6px", lineHeight: 1.4 }}>
            Sin compromiso, sin costo hoy — <span style={{ color: CELESTE }}>pagas a partir de enero 2027</span>.
          </p>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,.78)", margin: 0, lineHeight: 1.6 }}>Cupos limitados para el año académico 2027. No hay matrícula disponible para el año en curso.</p>
          <a href="/neurodivergentes" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 22, color: CELESTE, fontWeight: 700, fontSize: 15, textDecoration: "underline", textUnderlineOffset: 4 }}>
            ¿Tu hijo tiene TEA, dislexia o TDAH? Mira cómo trabajamos <ArrowUpRight size={16} />
          </a>
        </div>
        <div style={{ flex: "1 1 460px", minWidth: "min(300px,100%)", maxWidth: 560, background: "#fff", borderRadius: 16, padding: "44px 40px", boxShadow: "0 32px 80px rgba(0,0,0,0.35)", border: `1px solid rgba(255,255,255,0.08)` }}>
          <InscripcionForm />
        </div>
      </div>
    </section>
  );
}

// Consultas: para quien solo quiere preguntar (no postular). Llega al equipo con
// otro asunto de correo, así se distingue de una inscripción.
function ConsultaSection() {
  const [f, setF] = useState({ name: "", email: "", level: "", message: "" });
  const [st, setSt] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [err, setErr] = useState("");
  const inp: React.CSSProperties = { border: "1px solid #d5dbe3", borderRadius: 8, background: "#fff", fontSize: 16, padding: "13px 15px", outline: "none", width: "100%", fontFamily: FONT, color: TEXT, boxSizing: "border-box" };
  const valido = f.name.trim() && /\S+@\S+\.\S+/.test(f.email) && f.message.trim().length >= 5;
  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valido || st === "loading") return;
    setSt("loading"); setErr("");
    try {
      const res = await fetch("/api/consultas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, level: f.level || undefined }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) { setErr(d.message || "No se pudo enviar. Intenta de nuevo."); setSt("error"); return; }
      setSt("ok");
    } catch { setErr("Sin conexión. Intenta de nuevo."); setSt("error"); }
  };
  return (
    <section id="consultas" style={{ background: MIST, padding: SEC_PAD }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 44, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 340px", minWidth: 280 }}>
          <span style={{ display: "inline-block", background: NAVY, color: "#fff", fontSize: 13, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", padding: "7px 18px", borderRadius: 999, marginBottom: 20 }}>Consultas</span>
          <h2 style={{ ...H2S, color: NAVY, margin: "0 0 14px" }}>¿Tienes una pregunta?</h2>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: TEXT, margin: 0 }}>Escríbenos sin compromiso. Esto es solo una consulta: no te inscribe en Barkley.</p>
        </div>
        <div style={{ flex: "1 1 460px", minWidth: "min(300px,100%)", maxWidth: 560, background: "#fff", borderRadius: 16, padding: "36px 32px", border: `1px solid ${LINE}`, boxShadow: "0 1px 2px rgba(0,38,77,.04), 0 8px 24px rgba(0,38,77,.06)" }}>
          {st === "ok" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "24px 0" }}>
              <Check style={{ width: 32, height: 32, color: NAVY }} />
              <p style={{ fontSize: 24, fontWeight: 700, margin: 0, color: NAVY }}>Consulta recibida.</p>
              <p style={{ fontSize: 16, opacity: 0.7, margin: 0 }}>Te responderemos al correo que indicaste.</p>
            </div>
          ) : (
            <form onSubmit={enviar} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Nombre" aria-label="Nombre" maxLength={120} style={inp} data-testid="consulta-name" />
              <input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="Correo electrónico" aria-label="Correo electrónico" maxLength={200} style={inp} data-testid="consulta-email" />
              <select value={f.level} onChange={(e) => setF({ ...f, level: e.target.value })} aria-label="Curso" style={{ ...inp, cursor: "pointer" }} data-testid="consulta-level">
                <option value="">Curso (opcional)</option>
                {["1° Básico","2° Básico","3° Básico","4° Básico","5° Básico","6° Básico","7° Básico","8° Básico","1° Medio","2° Medio","3° Medio","4° Medio"].map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
              <textarea value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="Tu consulta" aria-label="Tu consulta" rows={4} maxLength={2000} style={{ ...inp, resize: "vertical" }} data-testid="consulta-message" />
              {st === "error" && <p role="alert" style={{ color: RED, fontSize: 14, margin: 0 }}>{err}</p>}
              <button type="submit" disabled={!valido || st === "loading"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 16, fontWeight: 600, background: NAVY, color: "#fff", border: "none", borderRadius: 999, padding: "14px 28px", cursor: valido ? "pointer" : "not-allowed", opacity: valido ? 1 : 0.5, fontFamily: FONT }}>
                {st === "loading" ? <Loader2 style={{ width: 18, height: 18 }} className="animate-spin" /> : "Enviar consulta"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Medición del embudo. Anónima: el id vive en sessionStorage (se borra al cerrar
 * la pestaña), no hay cookies ni datos personales, así que no requiere banner de
 * consentimiento. Si la medición falla, no pasa nada — nunca debe romper el
 * formulario, que es lo único que de verdad importa acá.
 */
function medir(step: AccionPortada | "llega_pagina" | "ve_formulario" | "empieza_formulario" | "envia_formulario" | "reaccion_like" | "reaccion_dislike") {
  try {
    let sid = sessionStorage.getItem("bk_sid");
    if (!sid) {
      sid = Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem("bk_sid", sid);
    }
    // Solo el dominio de origen, nunca la URL completa de donde viene.
    let source = "directo";
    if (document.referrer) {
      try {
        const h = new URL(document.referrer).hostname;
        source = h.includes(location.hostname) ? "interno" : h;
      } catch { /* referrer malformado: queda como directo */ }
    }
    const body = JSON.stringify({ step, path: location.pathname, source, sessionId: sid });
    // sendBeacon sobrevive a que el usuario cierre la pestaña justo después.
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
  } catch { /* la medición jamás debe interrumpir la página */ }
}

// Pasos del formulario tipo wizard: una pregunta a la vez, menos fricción que
// un formulario largo tradicional. El apoderado/estudiante avanza con Enter o
// clic, ve su progreso, y puede volver atrás. Los campos opcionales (perfil de
// aprendizaje, consultas) se agrupan al final para no interrumpir el impulso inicial.
type StepId = "name" | "email" | "level" | "learningProfile" | "confirmYear";
const STEPS: StepId[] = ["name", "email", "level", "learningProfile", "confirmYear"];

function InscripcionForm() {
  const [paes] = useState(() => leerSeleccionPaes(window.location.search));
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [level, setLevel] = useState(paes?.nivel ?? "");
  const [learningProfile, setLearningProfile] = useState("");
  const [confirmedYear, setConfirmedYear] = useState(false);
  const [st, setSt] = useState<"idle"|"loading"|"success"|"error"|"duplicate">("idle");
  const [err, setErr] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const empezado = useRef(false);

  // "Vio el formulario": entró al viewport. Distingue a quien llegó a la página
  // de quien de verdad bajó hasta la inscripción.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          medir("ve_formulario");
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const marcarInicio = () => {
    if (empezado.current) return;
    empezado.current = true;
    medir("empieza_formulario");
  };

  const submit = async () => {
    setSt("loading"); setErr("");
    try {
      const res = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, name: name||undefined, levelInterest: level||undefined, notes: paes?.resumen, learningProfileInterest: learningProfile||undefined, cohortYear: "2027" }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) { setErr(d.message||"Error"); setSt("error"); return; }
      setSt(d.alreadySubscribed ? "duplicate" : "success");
      medir("envia_formulario");
    } catch { setErr("Sin conexión"); setSt("error"); }
  };

  if (st === "success" || st === "duplicate") return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "40px 0" }}>
      <Check style={{ width: 32, height: 32, color: NAVY }} />
      <p style={{ fontSize: 24, fontWeight: 600, margin: 0, color: NAVY }}>{st === "duplicate" ? "Ya tenemos tu inscripción." : "Inscripción recibida."}</p>
      <p style={{ fontSize: 16, opacity: 0.7, margin: 0 }}>Un asesor te contactará a la brevedad.</p>
    </div>
  );

  const inp: React.CSSProperties = { border: "1px solid #d5dbe3", borderRadius: 8, background: "#fff", fontSize: 18, padding: "14px 16px", outline: "none", width: "100%", fontFamily: FONT, color: TEXT };
  const stepId = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const requiredOk = stepId === "name" ? name.trim().length > 0 : stepId === "email" ? /\S+@\S+\.\S+/.test(email) : stepId === "confirmYear" ? confirmedYear : true;

  const goNext = () => {
    marcarInicio();
    if (!requiredOk) return;
    if (isLast) { submit(); return; }
    setStep((s) => s + 1);
  };
  const goBack = () => step > 0 && setStep((s) => s - 1);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") { e.preventDefault(); goNext(); }
  };

  const QUESTION: Record<StepId, string> = {
    name: "¿Cómo te llamas?",
    email: "¿Cuál es tu correo electrónico?",
    level: "¿Qué nivel te interesa?",
    learningProfile: "¿Tiene TDAH o dislexia?",
    confirmYear: "Antes de continuar",
  };

  return (
    <div ref={wrapRef} onKeyDown={onKeyDown} style={{ display: "flex", flexDirection: "column", gap: 28, minHeight: 360 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: SLATE, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Postulación 2027
        </span>
        <span style={{ fontSize: 13, fontWeight: 600, color: SLATE, fontVariantNumeric: "tabular-nums" }}>
          {step + 1} / {STEPS.length}
        </span>
      </div>
      {paes && <div aria-label="Selección Ruta PAES" style={{ padding: 16, borderLeft: "3px solid #187676", background: "#eef6f5", color: NAVY }}><strong>Tu inscripción en Ruta PAES</strong><p>{paes.resumen}</p></div>}
      {/* Barra de progreso — señal de avance, clave en formularios multi-paso */}
      <div style={{ display: "flex", gap: 6, marginTop: -16 }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ flex: 1, height: 5, borderRadius: 3, background: i <= step ? NAVY : "#e5e5e5", transition: "background 0.3s" }} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stepId}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}
        >
          <label style={{ fontSize: 30, fontWeight: 800, color: NAVY, lineHeight: 1.2, letterSpacing: "-0.01em" }}>
            {QUESTION[stepId]}
            {stepId === "learningProfile" && (
              <span style={{ display: "block", fontSize: 15, fontWeight: 400, opacity: 0.6, marginTop: 6 }}>
                Opcional — apoyos para tu hijo
              </span>
            )}
          </label>

          {stepId === "name" && (
            <input autoFocus={step > 0} value={name} onChange={e=>setName(e.target.value)} placeholder="Nombre completo" style={inp} data-testid="input-name" />
          )}
          {stepId === "email" && (
            <input autoFocus type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu@correo.com" style={inp} data-testid="input-email" />
          )}
          {stepId === "level" && (
            <select autoFocus value={level} onChange={e=>setLevel(e.target.value)} style={{ ...inp, cursor: "pointer" }} data-testid="select-level">
              <option value="">Selecciona un nivel</option>
              {(paes ? ["3° Medio","4° Medio"] : ["1° Básico","2° Básico","3° Básico","4° Básico","5° Básico","6° Básico","7° Básico","8° Básico","1° Medio","2° Medio","3° Medio","4° Medio"]).map(l=><option key={l} value={l}>{l}</option>)}
            </select>
          )}
          {stepId === "learningProfile" && (
            <select autoFocus value={learningProfile} onChange={e=>setLearningProfile(e.target.value)} style={{ ...inp, cursor: "pointer" }} data-testid="select-learning-profile">
              <option value="">Prefiero no decir / no aplica</option>
              <option value="tdah">TDAH</option>
              <option value="dislexia">Dislexia</option>
              <option value="tea">TEA (autismo)</option>
              <option value="motor">Dificultades motoras</option>
              <option value="ambos">TDAH y dislexia</option>
            </select>
          )}
          {stepId === "confirmYear" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ background: "#eef6fc", border: `1px solid ${CELESTE}`, borderRadius: 10, padding: "16px 18px" }}>
                <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: NAVY }}>Cupos disponibles solo para Admisión 2027.</p>
                <p style={{ margin: "6px 0 0", fontSize: 14, color: TEXT }}>No hay matrícula disponible para el año en curso (2026). Esta postulación reserva un cupo para el ciclo académico que comienza en 2027.</p>
              </div>
              <label style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer", fontSize: 15 }}>
                <input
                  autoFocus
                  type="checkbox"
                  checked={confirmedYear}
                  onChange={e => setConfirmedYear(e.target.checked)}
                  style={{ width: 20, height: 20, marginTop: 2, cursor: "pointer", flexShrink: 0 }}
                  data-testid="checkbox-confirm-year"
                />
                <span>Entiendo y confirmo que esta postulación es para <strong>Admisión 2027</strong>, no para el año en curso.</span>
              </label>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {st==="error" && <p style={{ color: RED, fontSize: 14, margin: 0 }}>{err}</p>}

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {step > 0 && (
          <button type="button" onClick={goBack} style={{ background: "none", border: "none", color: SLATE, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: FONT, padding: "10px 4px" }}>
            ← Atrás
          </button>
        )}
        <button
          type="button"
          onClick={goNext}
          disabled={st==="loading" || !requiredOk}
          style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 16, fontWeight: 700, background: CELESTE, color: NAVY, border: "none", borderRadius: 999, padding: "14px 28px", cursor: requiredOk ? "pointer" : "not-allowed", fontFamily: FONT, opacity: (st==="loading" || !requiredOk) ? 0.5 : 1 }}
        >
          {st==="loading" ? <Loader2 style={{ width: 18, height: 18 }} className="animate-spin" /> : isLast ? <>Quiero inscribirme <ArrowUpRight style={{ width: 18, height: 18 }} /></> : <>Siguiente <ArrowUpRight style={{ width: 18, height: 18 }} /></>}
        </button>
      </div>
      <p style={{ fontSize: 13, opacity: 0.6, margin: 0 }}>Reserva ahora, sin costo — pagas a partir de enero 2027</p>
    </div>
  );
}

// Micro-feedback lúdico de un clic: la única señal de interés real que teníamos
// antes eran las visitas (número frío, sin decir si a la gente le sirvió lo que
// vio). Aparece tras un tiempo en página o al detectar intención de salida
// (mouse hacia la barra del navegador) — nunca modal invasivo, se puede
// ignorar sin fricción, y no vuelve a aparecer en la misma sesión.
const REACCION_CAJA: React.CSSProperties = { position: "fixed", left: 20, bottom: "calc(20px + var(--cta-bar, 0px))", zIndex: 30, background: "#fff", borderRadius: 18, padding: "18px 20px", boxShadow: "0 12px 40px rgba(0,20,60,0.18)", maxWidth: 280, border: "1px solid #eef0f3" };

function useReaccion() {
  const [yaMostrada] = useState(() => {
    try { return !!sessionStorage.getItem("bk_reaccion_shown"); } catch { return false; }
  });
  const [answered, setAnswered] = useState(false);
  const [cerrada, setCerrada] = useState(false);
  const react = (liked: boolean) => {
    medir(liked ? "reaccion_like" : "reaccion_dislike");
    setAnswered(true);
    try { sessionStorage.setItem("bk_reaccion_shown", "1"); } catch { /* sin storage */ }
  };
  const dismiss = () => {
    try { sessionStorage.setItem("bk_reaccion_shown", "1"); } catch { /* sin storage */ }
    setCerrada(true);
  };
  return { yaMostrada, answered, cerrada, react, dismiss };
}

function ReaccionContenido({ answered, react, dismiss }: { answered: boolean; react: (liked: boolean) => void; dismiss: () => void }) {
  return !answered ? (
            <>
              <button aria-label="Cerrar" onClick={dismiss} style={{ position: "absolute", top: 8, right: 10, background: "none", border: "none", cursor: "pointer", fontSize: 15, color: "#c5c5c5", lineHeight: 1 }}>✕</button>
              <p style={{ fontSize: 14.5, fontWeight: 600, color: NAVY, margin: "0 0 14px", paddingRight: 14 }}>¿Te sirvió lo que viste?</p>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => react(true)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, background: "#f5f5f5", border: "none", borderRadius: 12, padding: "12px 8px", cursor: "pointer", fontFamily: FONT, transition: "transform 0.15s ease, background 0.15s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#eafaf0"; e.currentTarget.style.transform = "scale(1.05)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.transform = "scale(1)"; }}>
                  <span style={{ fontSize: 26 }}>😊</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#3a3a3a" }}>Sí, me sirvió</span>
                </button>
                <button onClick={() => react(false)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, background: "#f5f5f5", border: "none", borderRadius: 12, padding: "12px 8px", cursor: "pointer", fontFamily: FONT, transition: "transform 0.15s ease, background 0.15s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#fdf0ef"; e.currentTarget.style.transform = "scale(1.05)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.transform = "scale(1)"; }}>
                  <span style={{ fontSize: 26 }}>😐</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#3a3a3a" }}>No mucho</span>
                </button>
              </div>
            </>
) : (
    <p style={{ fontSize: 14, fontWeight: 600, color: NAVY, margin: 0, textAlign: "center", padding: "6px 0" }}>Gracias 💛</p>
  );
}

// Escritorio: tarjeta flotante tras 25 s o intención de salida.
// Móvil: nunca flota (competía con la barra de reserva y el chat por el
// tercio inferior de la pantalla); ReaccionEnLinea la muestra dentro de la página.
function ReactionWidget() {
  const { yaMostrada, answered, cerrada, react, dismiss } = useReaccion();
  const [visible, setVisible] = useState(false);
  const shownRef = useRef(false);

  useEffect(() => {
    if (yaMostrada || window.matchMedia("(max-width: 767px)").matches) return;

    const show = () => {
      if (shownRef.current) return;
      shownRef.current = true;
      setVisible(true);
    };

    const timer = setTimeout(show, 25000);

    const onExitIntent = (e: MouseEvent) => {
      if (e.clientY <= 0) show();
    };
    document.addEventListener("mouseleave", onExitIntent);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", onExitIntent);
    };
  }, [yaMostrada]);

  useEffect(() => {
    if (!answered) return;
    const t = setTimeout(() => setVisible(false), 1400);
    return () => clearTimeout(t);
  }, [answered]);

  return (
    <AnimatePresence>
      {visible && !cerrada && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={REACCION_CAJA}
        >
          <ReaccionContenido answered={answered} react={react} dismiss={dismiss} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ReaccionEnLinea() {
  const { yaMostrada, answered, cerrada, react, dismiss } = useReaccion();
  if (yaMostrada || cerrada) return null;
  return (
    <div className="md:hidden" style={{ padding: "8px 16px 40px", display: "flex", justifyContent: "center" }}>
      <div style={{ ...REACCION_CAJA, position: "relative", left: "auto", bottom: "auto", maxWidth: 360, width: "100%" }}>
        <ReaccionContenido answered={answered} react={react} dismiss={dismiss} />
      </div>
    </div>
  );
}

const METODO_HERRAMIENTAS = [
  {
    id: "vortice" as const,
    name: "Vórtice™",
    role: "Tu lugar para aprender",
    text: "Tus ramos, videos y avances quedan juntos. Siempre sabes dónde estabas y qué viene después.",
    color: "#3978d4",
    href: "/asi-esta-construido",
  },
  {
    id: "umbral" as const,
    name: "Umbral™",
    role: "Entender antes de seguir",
    text: "Practicas hasta sentirte seguro. Con 70% o más, se abre la unidad que viene.",
    color: "#377fae",
    href: "/como-funciona-umbral/",
  },
  {
    id: "brujula" as const,
    name: "Brújula™",
    role: "Un plan que se mueve contigo",
    text: "Ordena tus días de estudio y se ajusta cuando la semana no sale como esperabas.",
    color: "#299d72",
    href: "/como-funciona-brujula/",
  },
  {
    id: "together" as const,
    name: "Together™",
    role: "Estudiar en compañía",
    text: "Una sala tranquila para concentrarte junto a otros estudiantes, sin cámara ni chat.",
    color: "#e76e83",
    href: "/together",
  },
];

function MetodoModule() {
  return (
    <section id="metodo-barkley" style={{ background: MIST, color: NAVY, padding: SEC_PAD, position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "clamp(32px,6vw,82px)", alignItems: "center", marginBottom: 64 }}>
            <div>
              <p style={{ color: AZUL_TEXTO, fontSize: 13, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", margin: "0 0 16px" }}>Nuestro método · lo que nos hace distintos</p>
              <h2 style={{ ...H2S, maxWidth: 590, color: NAVY, margin: "0 0 22px" }}>
                Qué ocurre cuando una lección cuesta más de lo previsto
              </h2>
              <p style={{ maxWidth: 540, fontSize: 18, lineHeight: 1.6, color: TEXT, margin: 0 }}>
                El estudiante puede revisar la explicación y consultar sus dudas. La evaluación de cada contenido indica qué necesita reforzar antes de continuar. La familia puede revisar el avance por asignatura en su portal.
              </p>
            </div>
            <div style={{ position: "relative", maxWidth: 560, width: "100%", justifySelf: "center" }}>
              <img src="/images/metodologia-asincronica.webp" alt="Estudiante aprendiendo desde casa, a su propio ritmo" loading="lazy" style={{ width: "100%", aspectRatio: "1.38", objectFit: "cover", objectPosition: "50% 30%", display: "block", borderRadius: 16 }} />
              <svg viewBox="0 0 150 90" aria-hidden="true" style={{ position: "absolute", width: 118, height: 72, top: -28, right: -24, overflow: "visible" }}>
                <path d="M18 65c26-43 68-51 112-23" fill="none" stroke="#377fae" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" />
                <path d="m117 31 14 10-17 4" fill="none" stroke="#ed6f55" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="m32 12 5 10 11 2-8 7 2 11-10-6-10 6 2-11-8-7 11-2z" fill="#ed6f55" />
              </svg>
              <div style={{ position: "absolute", left: 16, bottom: 16, background: "#fff", padding: "11px 15px", borderRadius: 12, color: NAVY, fontSize: 14.5, fontWeight: 700, boxShadow: "0 1px 2px rgba(0,38,77,.04), 0 8px 24px rgba(0,38,77,.10)" }}>
                A tu ritmo. Con compañía.
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
            <h3 style={{ fontFamily: SERIF, fontSize: "clamp(26px, 3vw, 34px)", fontWeight: 600, lineHeight: 1.12, letterSpacing: "-0.01em", color: NAVY, margin: 0 }}>Cuatro ayudas, cada una en su momento.</h3>
            <p style={{ maxWidth: 420, color: TEXT, fontSize: 16, lineHeight: 1.6, margin: 0 }}>No tienes que aprenderlas de memoria. Están ahí para hacerte más fácil el siguiente paso.</p>
          </div>
          <MetodoHerramientas herramientas={METODO_HERRAMIENTAS} />
        </Reveal>

        <Reveal delay={0.12}>
          <div style={{ marginTop: 32, padding: "22px 0 0", borderTop: `1px solid ${LINE}`, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <span style={{ color: NAVY, fontFamily: SERIF, fontWeight: 600, fontSize: 26, lineHeight: 1 }}>Y si algo cuesta,</span>
            <span style={{ color: TEXT, fontSize: 16, lineHeight: 1.6 }}>paramos, lo repasamos y lo intentamos juntos. Aquí no tienes que correr.</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* Barra fija de inscripción, solo en celular: la home mide ~55 pantallas y el
   formulario queda a mitad de camino. Aparece tras el hero y se esconde
   mientras hay un formulario de admisión a la vista. Mientras está visible,
   --cta-bar sube los flotantes de abajo (volver arriba, chat) para no taparlos. */
function ResultadosModule() {
  const dato = { fontFamily: "'Newsreader', Georgia, serif", fontSize: "clamp(52px,8vw,84px)", lineHeight: 1, color: "#fff", fontWeight: 500, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums lining-nums" } as const;
  const rotulo = { fontFamily: FONT, fontSize: 16, lineHeight: 1.5, color: "rgba(255,255,255,.78)", margin: "10px 0 0", maxWidth: 300 } as const;
  return (
    <section id="resultados-modulo" style={{ background: NAVY, padding: "clamp(40px,5vw,56px) 24px" }}>
      <a href="/examenes-libres-y-resultados" data-testid="modulo-resultados"
        style={{ display: "grid", gap: 28, maxWidth: 1180, margin: "0 auto", textDecoration: "none", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", alignItems: "end" }}>
        <div style={{ gridColumn: "1 / -1" }}>
          <p style={{ fontFamily: FONT, fontSize: 13, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: CELESTE, margin: "0 0 8px" }}>Cero sorpresas</p>
          <h2 style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: "clamp(24px,3.6vw,36px)", fontWeight: 500, color: "#fff", margin: 0, lineHeight: 1.15 }}>Resultados y temario, a la vista</h2>
        </div>
        <div>
          <div style={dato}>92%</div>
          <p style={rotulo}>de los inscritos aprueba sus Exámenes Libres (promedio 2023–2025).</p>
        </div>
        <div>
          <div style={dato}>100%</div>
          <p style={rotulo}>alineado a los temarios oficiales del MINEDUC, de 1° Básico a 4° Medio.</p>
        </div>
        <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 15, color: NAVY, background: CELESTE, padding: "13px 20px", borderRadius: 10, justifySelf: "start", minHeight: 46, display: "inline-flex", alignItems: "center" }}>Ver el detalle →</span>
      </a>
    </section>
  );
}

function BarraInscripcion() {
  const [pasoHero, setPasoHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [movil, setMovil] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onMq = () => setMovil(mq.matches);
    const onScroll = () => setPasoHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    mq.addEventListener("change", onMq);
    window.addEventListener("scroll", onScroll, { passive: true });
    const visibles = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
      setFormVisible(visibles.size > 0);
    });
    document.querySelectorAll("[data-admision]").forEach((el) => io.observe(el));
    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const visible = movil && pasoHero && !formVisible;
  useEffect(() => {
    document.documentElement.style.setProperty("--cta-bar", visible ? "72px" : "0px");
    document.documentElement.toggleAttribute("data-cta-bar", visible);
    return () => {
      document.documentElement.style.removeProperty("--cta-bar");
      document.documentElement.removeAttribute("data-cta-bar");
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 40, background: "#fff", borderTop: "1px solid #e8ecf1", boxShadow: "0 -6px 24px rgba(0,20,60,0.1)", padding: "10px 16px calc(10px + env(safe-area-inset-bottom))", display: "flex", alignItems: "center", gap: 12, fontFamily: FONT }}
        >
          <div style={{ flex: 1, minWidth: 0, lineHeight: 1.25 }}>
            <p style={{ margin: 0, fontSize: 13.5, fontWeight: 700, color: NAVY, whiteSpace: "nowrap" }}>Admisión 2027</p>
            <p style={{ margin: 0, fontSize: 13, color: TEXT, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Reserva sin costo hoy</p>
          </div>
          <button
            type="button"
            aria-label="Abrir chat con Barkley"
            onClick={abrirChat}
            style={{ width: 48, height: 48, borderRadius: "50%", background: NAVY, border: "none", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, cursor: "pointer" }}
          >
            <MessageCircle style={{ width: 20, height: 20, color: "#fff" }} />
          </button>
          <a href="/admision#inscripcion" style={{ background: RED, color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 14.5, borderRadius: 999, padding: "12px 18px", whiteSpace: "nowrap", flexShrink: 0 }}>
            Reservar cupo →
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  const ruta = window.location.pathname.replace(/\/$/, "") || "/";
  useIdioma("es", ruta);
  const [callOpen, setCallOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  // En móvil ya están la barra de reserva y el chat; en escritorio va sobre la burbuja del chat.
  const esMovil = useIsMobile();
  const { data: faqs } = useQuery<Faq[]>({ queryKey: ["/api/faqs"], enabled: ruta === "/familias", staleTime: 5*60*1000 });

  // Botón flotante de volver arriba: aparece tras pasar una pantalla de scroll,
  // visible en toda la página (no solo al llegar al footer) y en cualquier dispositivo.
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Primer escalón del embudo. Una sola vez por sesión, no por render.
  useEffect(() => {
    if (sessionStorage.getItem("bk_llegada")) return;
    sessionStorage.setItem("bk_llegada", "1");
    medir("llega_pagina");
  }, []);

  // Chrome restaura la posición de scroll de la pestaña al recargar una SPA,
  // lo que hace parecer que la página siempre abre "al final". Forzamos el
  // comportamiento estándar de sitio nuevo: arriba, salvo que la URL apunte
  // a un ancla específica (#inscripcion, #faq, etc.).
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="bk-landing" style={{ backgroundColor: "#F5F8FC", color: TEXT, fontFamily: FONT, fontSize: 16, lineHeight: 1.6 }}>



      {/* EducationalOrganization JSON-LD vive de forma única en client/index.html (<head>). */}

      {ruta === "/familias" && faqs && faqs.length > 0 && (
        // FAQPage schema: permite a buscadores e IA (ChatGPT, Perplexity, Google AI
        // Overviews) extraer preguntas/respuestas directamente sin tener que
        // interpretar el acordeón visual.
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs
                .filter((f) => f.isActive)
                .map((f) => ({
                  "@type": "Question",
                  name: f.question,
                  acceptedAnswer: { "@type": "Answer", text: f.answer },
                })),
            }),
          }}
        />
      )}

      <CabeceraInstituto ruta={ruta} />

      {ruta === "/" && <InicioInstituto medir={medir} />}

      {/* Botón flotante "volver arriba" — aparece tras pasar una pantalla de scroll,
          visible en cualquier dispositivo (a diferencia de la insignia del footer,
          que solo se ve en desktop y solo al llegar hasta abajo). */}
      <AnimatePresence>
        {showBackTop && !esMovil && (
          <motion.button
            aria-label="Volver arriba"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            style={{ position: "fixed", right: 16, bottom: "calc(16px + 44px + 10px)", zIndex: 30, width: 42, height: 42, borderRadius: "50%", background: "rgba(15,45,86,0.88)", backdropFilter: "blur(8px)", border: `1.5px solid rgba(232,220,201,0.45)`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(10,31,61,0.3)" }}
          >
            <ArrowUpRight style={{ width: 18, height: 18, color: "#fff", transform: "rotate(-45deg)" }} />
          </motion.button>
        )}
      </AnimatePresence>

      {ruta === "/colegio" && <main>
      <BarkleyPortada medir={medir} />
      <MetodoModule />
      <section id="nosotros" style={{ maxWidth: 1180, margin: "0 auto", padding: SEC_PAD, textAlign: "left" }}>
        <Reveal>
          <p style={{ fontFamily: SERIF, fontSize: "clamp(26px,3.6vw,42px)", fontWeight: 500, lineHeight: 1.3, letterSpacing: "-0.01em", color: NAVY, margin: 0 }}>
            ¿Qué pasa si una lección le cuesta más de lo previsto? En Barkley, tu hijo puede volver a estudiarla y pedir ayuda. <span style={{ color: AZUL_TEXTO }}>Avanza cuando demuestra que comprendió.</span>
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, marginTop: 22, maxWidth: 620 }}>
            Conoce los <a href="/neurodivergentes" style={{ color: NAVY, fontWeight: 700, textDecoration: "underline", textDecorationColor: CELESTE, textUnderlineOffset: 3 }}>apoyos pensados para cada perfil</a> para que estudiantes con TEA, dislexia o TDAH puedan trabajar los mismos contenidos a su ritmo.
          </p>
        </Reveal>
      </section>

      {/* === PROGRAMAS === */}
      <section id="plataforma" style={{ background: "#fff", padding: SEC_PAD }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.14em", margin: "0 0 8px" }}>Descubre y experimenta</p>
          <h2 style={{ ...H2S, color: NAVY, margin: "0 0 24px" }}>La plataforma, por dentro</h2>

          {/* Tour virtual narrado: recorrido real por el dashboard del alumno y el portal del apoderado */}
          <Reveal>
            <div style={{ margin: "0 auto 48px", maxWidth: 880 }}>
              {/* CTA a la demo REAL de la plataforma — lección completa + dashboards alumno y familia */}
              <div style={{ ...CARD, marginTop: 0, padding: "22px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                <div>
                  <p style={{ fontSize: 19, fontWeight: 700, color: NAVY, margin: "0 0 3px" }}>Prueba Vórtice en familia</p>
                  <p style={{ fontSize: 15, color: TEXT, margin: 0 }}>Entra como estudiante de 8.º básico y prueba los videos, podcasts e infografías del módulo de Biología.</p>
                </div>
                <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
                  <a href="/vortice/demo" target="_blank" rel="noopener noreferrer"
                    style={{ textDecoration: "none", background: CELESTE, color: NAVY, fontWeight: 700, fontSize: 15, borderRadius: 999, padding: "12px 22px", display: "inline-flex", alignItems: "center", gap: 8 }}>
                    Entrar a la demo <ArrowUpRight style={{ width: 16, height: 16 }} />
                  </a>
                </div>
              </div>
              {/* Atribución requerida por licencia CC BY 4.0 de la pista musical */}
              <p style={{ fontSize: 12, color: "#6b7788", margin: "10px 2px 0", textAlign: "right" }}>
                Música: "Wholesome" — Kevin MacLeod (incompetech.com), CC BY 4.0
              </p>
            </div>
          </Reveal>

          {/* Filas horizontales alternadas imagen/texto (izq-der, der-izq), como .program-box real (flex-direction row-reverse alternado) */}
          <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
            {PROGRAMAS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <a href={p.href} {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} style={{ textDecoration: "none", color: TEXT, display: "flex", flexDirection: i % 2 === 0 ? "row" : "row-reverse", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
                  <div className="bk-pantalla" style={{ flex: "1 1 420px", minWidth: "min(280px,100%)", overflow: "hidden", borderRadius: 16 }}>
                    <motion.img src={p.img} alt={p.title} loading="lazy" whileHover={{ scale: 1.05 }} transition={{ duration: 0.4, ease: "easeInOut" }}
                      style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover", display: "block" }} />
                  </div>
                  <div style={{ flex: "1 1 320px", minWidth: 260 }}>
                    <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.14em", margin: "0 0 6px" }}>{p.title}</p>
                    <h3 style={{ fontSize: "clamp(22px,2.4vw,30px)", fontWeight: 700, color: NAVY, margin: "0 0 12px" }}>{p.sub}</h3>
                    <p style={{ fontSize: 16, lineHeight: 1.6, margin: "0 0 16px" }}>{p.text}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* === IA BARKLEY — demo en vivo del tutor IA (no un video, un chat que se tipea solo) === */}
      <section id="ia-barkley" style={{ background: MIST, padding: SEC_PAD }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
          <Reveal>
            <div style={{ flex: "1 1 420px", minWidth: "min(300px, 100%)", maxWidth: 520 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.14em", margin: "0 0 10px" }}>Cuando de verdad lo necesita</p>
              <h2 style={{ ...H2S, color: NAVY, margin: "0 0 18px" }}>
                <em style={{ fontStyle: "normal", color: AZUL_TEXTO }}>IA Barkley</em>: el tutor que aparece solo cuando toca.
              </h2>
              <p style={{ fontSize: 16, color: TEXT, lineHeight: 1.6, margin: "0 0 16px" }}>
                No es un chat libre para copiar respuestas. IA Barkley se activa cuando el sistema detecta reprobación real — dos intentos fallidos y menos de 70% en una unidad — y explica el concepto con paciencia, sin resolver la evaluación por el estudiante.
              </p>
              <p style={{ fontSize: 16, color: NAVY, fontWeight: 600, lineHeight: 1.6, margin: "0 0 20px" }}>
                El resto del acompañamiento — corrección de ensayos, seguimiento de avance, orientación vocacional — lo hacen personas reales, no algoritmos.
              </p>
              <div style={{ display: "flex", gap: 28 }}>
                {[["2", "intentos fallidos"], ["<70%", "para activarse"], ["20", "preguntas / día"]].map(([n, l]) => (
                  <div key={l}>
                    <p style={{ fontSize: 28, fontWeight: 800, color: NAVY, margin: 0, lineHeight: 1 }}>{n}</p>
                    <p style={{ fontSize: 12.5, fontWeight: 700, color: SLATE, textTransform: "uppercase", letterSpacing: "0.06em", margin: "6px 0 0" }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <div style={{ flex: "1 1 380px", minWidth: "min(300px, 100%)", display: "flex", justifyContent: "center" }}>
            <IaBarkleyDemo />
          </div>
        </div>
      </section>

      <Suspense fallback={null}><BarkleyTVSection /></Suspense>
      </main>}
      {ruta === "/formacion" && <main>
      <section id="metodo" style={{ background: "#fff", padding: "clamp(72px, 9vw, 112px) 24px 0", textAlign: "center" }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.14em", margin: "0 0 8px" }}>De 1° básico a 4° medio</p>
        {/* h2 slate 600 — como "Our Learning Journey" real (no navy bold) */}
        <h2 style={{ ...H2S, color: NAVY, margin: "0 0 48px" }}>Nuestro camino de aprendizaje</h2>
      </section>
      <section style={{ background: NAVY, padding: "0 24px clamp(40px,5vw,56px)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", transform: "translateY(-24px)" }}>
          {/* Con solo 2 tarjetas no deben estirarse a llenar el ancho — tamaño fijo, centradas */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center" }}>
            {NIVELES.map((n, i) => (
              <Reveal key={n.sub} delay={i * 0.1} style={{ flex: "0 1 300px", width: 300, maxWidth: "100%" }}>
                {/* Tarjetas altas tipo retrato con overlay navy denso abajo, título 26px sobre subtítulo+flecha — patrón real */}
                <motion.a href={n.href} whileHover={{ scale: 1.01 }} transition={{ duration: 0.25, ease: "easeInOut" }} style={{ textDecoration: "none", color: NAVY, position: "relative", overflow: "hidden", display: "block" }}>
                  <img src={n.img} alt={`${n.title} ${n.sub}`} loading="lazy" style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", display: "block" }} />
                </motion.a>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <motion.a href="/colegio#plataforma" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: CELESTE, color: NAVY, textDecoration: "none", fontWeight: 600, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: 999, padding: "18px 36px" }}>Aprendizaje en Barkley <ArrowUpRight style={{ width: 16, height: 16 }} /></motion.a>
          </div>
        </div>
      </section>

      <MallasPdfLandingSection />
      <ResultadosModule />
      {/* === CALENDARIO ACADÉMICO — hitos del año de preparación === */}
      <section id="calendario" style={{ background: "#E9F0F8", padding: SEC_PAD }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.14em", margin: "0 0 8px", textAlign: "center" }}>Fechas claras, sin letra chica</p>
            <h2 style={{ ...H2S, color: NAVY, margin: "0 0 48px", textAlign: "center" }}>Calendario académico 2026–2027</h2>
          </Reveal>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 21, top: 8, bottom: 8, width: 2, background: "#e3e8ef" }} className="hidden md:block" />
            {[
              { fecha: "Ahora", titulo: "Reserva tu cupo", texto: `Sin pago hoy. Solo completas tus datos y aseguras el lugar. Matrícula ${PRECIOS.matricula}${matriculaGratisVigente() ? " — gratis si te inscribes hasta el 31 de diciembre" : ""}.` },
              { fecha: "Enero 2027", titulo: "Primer pago", texto: `Confirmas tu plan (en cuotas o anual con ${PRECIOS.descuentoAnual} dcto) y activas la cuenta. El arancel se paga a partir de enero 2027.` },
              { fecha: "Marzo 2027", titulo: "Inicio del año de preparación", texto: "Acceso completo a la plataforma: video, pódcast, tutor y asesor." },
              { fecha: "Marzo – octubre", texto: "8 meses de avance a tu ritmo con Aprendizaje por Dominio, acompañado por tu tutor y monitoreado por tu asesor.", titulo: "Año lectivo" },
              { fecha: "Octubre 2027", titulo: "Exámenes libres MINEDUC", texto: <>Rindes tus exámenes libres ante el Ministerio de Educación de Chile. <a href="https://www.ayudamineduc.cl/ficha/examenes-libres-menores-de-18-anos-11" target="_blank" rel="noopener noreferrer" style={{ color: NAVY, fontWeight: 700 }}>Ver cómo inscribirte en Ayuda Mineduc</a>.</> },
            ].map((h, i) => (
              <Reveal key={h.titulo} delay={i * 0.06}>
                <div style={{ display: "flex", gap: 24, marginBottom: 36, position: "relative" }}>
                  <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: "50%", background: i === 4 ? AZUL_TEXTO : NAVY, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, zIndex: 1 }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.14em", margin: "6px 0 4px" }}>{h.fecha}</p>
                    <p style={{ fontSize: 20, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>{h.titulo}</p>
                    <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: 0, maxWidth: 560 }}>{h.texto}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.24}>
            <div style={{ background: MIST, border: `1px solid ${LINE}`, borderRadius: 16, padding: "32px 36px", marginTop: 40, marginBottom: 28 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.14em", margin: "0 0 6px" }}>Fechas oficiales MINEDUC 2026</p>
              <p style={{ fontSize: 20, fontWeight: 700, color: NAVY, margin: "0 0 18px" }}>Períodos de inscripción y rendición de Exámenes Libres (menores de 18 años)</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginBottom: 22 }}>
                <div style={{ ...CARD, flex: "1 1 260px", padding: "20px 22px" }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 8px", lineHeight: 1.4 }}>Primer período · todos los cursos y NEE</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: "0 0 4px" }}><strong style={{ color: NAVY }}>Inscripción:</strong> 6 al 29 de abril de 2026</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: "0 0 4px" }}><strong style={{ color: NAVY }}>Rendición:</strong> 8 al 19 de junio de 2026</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: 0 }}><strong style={{ color: NAVY }}>Resultados:</strong> 27 de julio de 2026</p>
                </div>
                <div style={{ ...CARD, flex: "1 1 260px", padding: "20px 22px" }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 8px", lineHeight: 1.4 }}>Segundo período · solo 4° medio y NEE</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: "0 0 4px" }}><strong style={{ color: NAVY }}>Inscripción:</strong> 12 de mayo al 17 de julio de 2026</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: "0 0 4px" }}><strong style={{ color: NAVY }}>Rendición:</strong> 21 de septiembre al 2 de octubre de 2026</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: 0 }}><strong style={{ color: NAVY }}>Resultados:</strong> 27 de octubre de 2026</p>
                </div>
                <div style={{ ...CARD, flex: "1 1 260px", padding: "20px 22px" }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 8px", lineHeight: 1.4 }}>Tercer período · todos los cursos excepto 4° medio y NEE</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: "0 0 4px" }}><strong style={{ color: NAVY }}>Inscripción:</strong> mismo plazo del primer período (6 al 29 de abril)</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: "0 0 4px" }}><strong style={{ color: NAVY }}>Rendición:</strong> 19 al 30 de octubre de 2026</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: TEXT, margin: 0 }}><strong style={{ color: NAVY }}>Resultados:</strong> 20 de noviembre de 2026</p>
                </div>
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: TEXT, margin: "0 0 18px" }}>
                Inscripción gratuita a través del <a href="https://www.ayudamineduc.cl/ficha/examenes-libres-menores-de-18-anos-11" target="_blank" rel="noopener noreferrer" style={{ color: NAVY, fontWeight: 700 }}>Portal de Ayuda Mineduc</a>. Quien necesite validar 4° medio o presente NEE solo puede inscribirse en el primer o segundo período (junio o septiembre) para asegurar la certificación a tiempo. <a href="/blog/como-inscribirse-examenes-libres-mineduc/" style={{ color: NAVY, fontWeight: 700 }}>Ver guía paso a paso →</a>
              </p>
              <a href="https://epja.mineduc.cl/wp-content/uploads/sites/43/2026/03/plazos-oficiales-2026-menores.pdf"
                target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#fff", background: NAVY, borderRadius: 999, padding: "12px 26px", fontSize: 15, fontWeight: 700 }}>
                <Download style={{ width: 17, height: 17 }} /> Ver calendario oficial MINEDUC (PDF)
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div style={{ textAlign: "center" }}>
              <a href="/docs/malla-curricular-barkley.pdf" download
                style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", color: NAVY, border: `1.5px solid ${NAVY}`, borderRadius: 999, padding: "12px 26px", fontSize: 15, fontWeight: 700 }}>
                <Download style={{ width: 17, height: 17 }} /> Descargar las 12 mallas curriculares (PDF)
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      </main>}
      {ruta === "/familias" && <main>
      <div id="faq"><PreguntasQueImportan /></div>
      <PorDentroHub />
      {/* === INCLUSIVO — Para todos, adaptado a cada uno === */}
      <section style={{ padding: SEC_PAD, background: MIST }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: AZUL_TEXTO, textTransform: "uppercase", letterSpacing: "0.14em", margin: "0 0 8px" }}>Inclusión real</p>
              <h2 style={{ ...H2S, color: NAVY, margin: "0 0 24px" }}>Para todos. Adaptado a cada uno.</h2>
              <p style={{ fontSize: 17, color: TEXT, maxWidth: 640, margin: "0 auto", lineHeight: 1.6 }}>Barkley es un colegio para todos. Si tienes TDAH, eres deportista de alto rendimiento, tienes una necesidad educativa especial o necesitas flexibilidad para exámenes libres, la tecnología y metodología ya están diseñadas para ti.</p>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {INCLUSIVOS.map((inc, i) => {
              const Icon = inc.icon;
              return (
                <Reveal key={inc.title} delay={i * 0.1}>
                  <a
                    href={inc.url}
                    className="bk-card-link"
                    style={{
                      ...CARD,
                      padding: 28,
                      textDecoration: "none",
                      color: "inherit",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                      <Icon size={28} color={AZUL_TEXTO} strokeWidth={2} />
                      <h3 style={{ fontSize: 19, fontWeight: 700, color: NAVY, margin: 0, lineHeight: 1.25 }}>{inc.title}</h3>
                    </div>
                    <p style={{ fontSize: 15, color: TEXT, margin: 0, lineHeight: 1.6, flex: 1 }}>{inc.desc}</p>
                    <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 8, color: NAVY, fontSize: 14, fontWeight: 600 }}>
                      Leer más <ArrowUpRight size={14} />
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ConsultaSection />
      </main>}
      {ruta === "/admision" && <main>
      <BloqueValor />
      <AdmisionSection anchorId="inscripcion" />
      <ReaccionEnLinea />
      </main>}
      <footer style={{ backgroundColor: "#0A192F", color: "#fff", padding: "64px 24px 48px", borderTop: "1px solid rgba(255,255,255,0.14)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 36, position: "relative" }}>
          <div>
            <p style={{ fontFamily: SERIF, fontSize: 22, fontWeight: 600, margin: "0 0 8px", letterSpacing: "-0.02em" }}>Barkley Online</p>
            <p style={{ fontSize: 14, margin: 0, lineHeight: 1.7, color: "rgba(232,220,201,0.84)" }}>Colegio 100 % asincrónico · Chile. De 1.º básico a 4.º medio.</p>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <a href={INSTAGRAM_URL} target="_blank" rel="me noreferrer" aria-label="Instagram de Barkley Online" style={{ color: "#fff", width: 38, height: 38, borderRadius: 10, border: "1px solid rgba(232,220,201,0.24)", background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Instagram style={{ width: 18, height: 18 }} />
              </a>
              <a href={TIKTOK_URL} target="_blank" rel="me noreferrer" aria-label="TikTok de Barkley Online" style={{ color: "#fff", width: 38, height: 38, borderRadius: 10, border: "1px solid rgba(232,220,201,0.24)", background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <TikTokIcon style={{ width: 18, height: 18 }} />
              </a>
              <a href={YOUTUBE_URL} target="_blank" rel="me noreferrer" aria-label="YouTube de Barkley Online" style={{ color: "#fff", width: 38, height: 38, borderRadius: 10, border: "1px solid rgba(232,220,201,0.24)", background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Youtube style={{ width: 18, height: 18 }} />
              </a>
            </div>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: CELESTE, margin: "0 0 14px" }}>El colegio</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14, opacity: 0.9 }}>
              <li><a href="/colegio#metodo-barkley" style={{ color: "#fff" }}>El método</a></li>
              <li><a href="/colegio#plataforma" style={{ color: "#fff" }}>La plataforma</a></li>
              <li><a href="/neurodivergentes" style={{ color: "#fff" }}>Neurodivergentes</a></li>
              <li><a href="/como-funciona-umbral/" style={{ color: "#fff" }}>Cómo funciona Umbral™</a></li>
              <li><a href="/como-funciona-brujula/" style={{ color: "#fff" }}>Cómo funciona Brújula™</a></li>
              <li><a href="/demo-brujula/" style={{ color: "#fff" }}>Prueba Brújula™ (demo)</a></li>
            </ul>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: CELESTE, margin: "0 0 14px" }}>Admisión y ayuda</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14, opacity: 0.9 }}>
              <li><a href="/es-para-mi-hijo/" style={{ color: "#fff" }}>¿Es Barkley para tu hijo? (test)</a></li>
              <li><a href="/guia-examenes-libres/" style={{ color: "#fff" }}>Guía de Exámenes Libres</a></li>
              <li><a href="/blog/" style={{ color: "#fff" }}>Blog</a></li>
              <li><a href="/preguntas-frecuentes" style={{ color: "#fff" }}>Preguntas frecuentes</a></li>
              <li><a href="/admision#inscripcion" style={{ color: "#fff" }}>Inscripción 2027</a></li>
            </ul>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: CELESTE, margin: "0 0 14px" }}>Validación oficial</p>
            <p style={{ fontSize: 13.5, lineHeight: 1.65, margin: "0 0 16px", color: "rgba(232,220,201,0.82)" }}>Preparación oficial para Exámenes Libres ante el Ministerio de Educación de Chile (MINEDUC).</p>
            <a href="/admision#inscripcion" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 18px", borderRadius: 999, background: "#0284C7", color: "#fff", fontSize: 13.5, fontWeight: 700, textDecoration: "none" }}>
              Admisión 2027 <ArrowUpRight style={{ width: 15, height: 15 }} />
            </a>
          </div>
        </div>
        <div style={{ maxWidth: 1280, margin: "36px auto 0", paddingTop: 24, borderTop: "1px solid rgba(232,220,201,0.15)" }}>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: CELESTE, margin: "0 0 14px" }}>Exámenes libres por nivel</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 10px", fontSize: 13 }}>
            {["1-basico|1.º Básico", "2-basico|2.º Básico", "3-basico|3.º Básico", "4-basico|4.º Básico", "5-basico|5.º Básico", "6-basico|6.º Básico", "7-basico|7.º Básico", "8-basico|8.º Básico", "1-medio|1.º Medio", "2-medio|2.º Medio", "3-medio|3.º Medio", "4-medio|4.º Medio"].map((item) => {
              const [slug, label] = item.split("|");
              return <a key={slug} href={`/examenes-libres-${slug}/`} style={{ color: "#fff", textDecoration: "none", padding: "7px 12px", borderRadius: 999, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)", display: "inline-flex", alignItems: "center", minHeight: 36 }}>{label}</a>;
            })}
          </div>
        </div>
        <div style={{ maxWidth: 1280, margin: "28px auto 0", paddingTop: 20, paddingBottom: "calc(56px + env(safe-area-inset-bottom, 0px))", paddingRight: 64, borderTop: "1px solid rgba(255,255,255,0.15)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, position: "relative" }}>
          <p style={{ fontSize: 13, opacity: 0.65, margin: 0 }}>© {new Date().getFullYear()} Barkley Instituto</p>
          <div style={{ display: "flex", gap: 16, fontSize: 13, opacity: 0.85 }}>
            <a href="/privacidad" style={{ color: "#fff" }}>Privacidad</a>
            <a href="/terminos" style={{ color: "#fff" }}>Términos de uso</a>
            <a href="/reembolso" style={{ color: "#fff" }}>Reembolso</a>
          </div>
        </div>
      </footer>

      <ReservationDialog open={callOpen} onOpenChange={setCallOpen} />
      <MicroUXPremium mostrarBarraContextual={ruta === "/"} />
      <SalesChatbot />
      {ruta === "/admision" && <BarraInscripcion />}
    </div>
  );
}
