/**
 * Header principal, compartido entre Home y cualquier página secundaria
 * (ej. /sin-limites). Los links usan rutas absolutas con hash ("/#seccion")
 * en vez de hash puro ("#seccion") — así funcionan igual estando en el home
 * o en cualquier otra página: navegan de vuelta al home y hacen scroll a
 * la sección. Sin esto, una página secundaria queda sin forma de volver.
 */
import { useState } from "react";
import { Menu, X, User, Instagram, Youtube, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAVY = "#0A192F";
const RED = "#0284C7";
const CELESTE = "#E9F0F8";
const FONT = "'Instrument Sans', system-ui, sans-serif";

type Idioma = "es" | "en";

interface NavGroup {
  titulo: string;
  items: Array<{ label: string; href: string }>;
}

const NAV_GROUPS_ES: NavGroup[] = [
  {
    titulo: "El Colegio",
    items: [
      { label: "Inicio", href: "/" },
      { label: "Por qué Barkley", href: "/por-que-barkley" },
      { label: "El Método y Plataforma", href: "/#metodo-barkley" },
      { label: "Resultados y Exámenes Libres", href: "/examenes-libres-y-resultados" },
    ],
  },
  {
    titulo: "Académico 2027",
    items: [
      { label: "Mallas Curriculares 2027 (PDF)", href: "/formacion#mallas-2027" },
      { label: "Calendario Académico", href: "/#calendario" },
      { label: "Todo Incluido y Electivos", href: "/todo-incluido" },
    ],
  },
  {
    titulo: "Admisión y Ayuda",
    items: [
      { label: "Valores y Admisión 2027", href: "/admision#inscripcion" },
      { label: "Preguntas Frecuentes", href: "/preguntas-frecuentes" },
      { label: "Consultas", href: "/#consultas" },
    ],
  },
];

const NAV_GROUPS_EN: NavGroup[] = [
  {
    titulo: "Barkley Online School",
    items: [
      { label: "About Barkley", href: "/en#about" },
      { label: "How it works", href: "/en#method" },
      { label: "Every learner", href: "/en#every-learner" },
    ],
  },
  {
    titulo: "Admissions & Support",
    items: [
      { label: "Support model", href: "/en#support-model" },
      { label: "Tuition", href: "/en#tuition" },
      { label: "Support our mission", href: "/en/support" },
      { label: "Versión en español", href: "/" },
    ],
  },
];

// Barra superior: accesos a portales al centro y redes oficiales a la
// derecha. Los portales TODAVÍA no tienen backend real detrás (no hay portal
// de alumno ni de apoderados construido), pero visualmente comunican lo que
// todo colegio serio muestra: un acceso diferenciado para alumno y familia.
// Llevan a la sección de inscripción en vez de a un link muerto.
const REDES = [
  { nombre: "Instagram", url: "https://www.instagram.com/ibarkley.cl", Icono: Instagram },
  { nombre: "TikTok", url: "https://www.tiktok.com/@barkleyonline", Icono: TikTokIcon },
  { nombre: "YouTube", url: "https://www.youtube.com/@barkleyonline1/shorts", Icono: Youtube },
];

function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M16.6 5.82a4.28 4.28 0 0 1-3.14-1.4 4.29 4.29 0 0 1-1-2.7h-3.06v13.5a2.6 2.6 0 1 1-1.83-2.48v-3.1a5.66 5.66 0 1 0 4.89 5.6V9.17a7.3 7.3 0 0 0 4.14 1.29z"/>
    </svg>
  );
}

// Escritorio: grilla de 3 columnas (vacía · portales centrados · redes a la
// derecha). Móvil (<600px): portales a la izquierda y redes a la derecha, sin
// íconos de usuario, para que todo quepa en una línea.
const BARRA_CSS = `
.barra-sup { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding: 6px 16px; background: #061021; }
.barra-portales { display: flex; align-items: center; font-size: 13px; font-weight: 700; letter-spacing: .04em; }
.barra-portales a { display: flex; align-items: center; gap: 8px; color: #fff; text-decoration: none; padding: 0 20px; }
.barra-redes { display: flex; justify-content: flex-end; align-items: center; gap: 2px; }
.barra-red { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; color: #fff; opacity: .85; transition: opacity .2s ease, background .2s ease; }
.barra-red:hover { opacity: 1; background: rgba(255,255,255,.12); }
.barra-red:focus-visible, .barra-portales a:focus-visible { outline: 2px solid #0284C7; outline-offset: 2px; }
@media (max-width: 599px) {
  .barra-sup { grid-template-columns: auto 1fr; padding: 6px 8px 6px 4px; }
  .barra-vacia, .barra-portales svg { display: none; }
  .barra-portales { font-size: 11.5px; letter-spacing: .02em; }
  .barra-portales a { padding: 0 10px; }
  .barra-red { width: 28px; height: 28px; }
}
/* Con el selector de idioma ya no caben portales + redes en una línea: bajo 440px
   las redes se ocultan acá (siguen en el pie de página). */
@media (max-width: 439px) {
  .barra-red { display: none; }
  .barra-idioma { margin-right: 0 !important; }
  .barra-portales a { white-space: nowrap; }
}
@media (max-width: 359px) {
  .barra-portales { font-size: 10px; letter-spacing: 0; }
  .barra-portales a { padding: 0 6px; }
}
`;

/** Selector de idioma junto al menú: ES lleva a la portada en español, EN a /en. */
function SelectorIdioma({ idioma }: { idioma: Idioma }) {
  const estilo = (activo: boolean): React.CSSProperties => ({
    fontFamily: FONT, fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textDecoration: "none",
    padding: "4px 9px", borderRadius: 999, color: activo ? NAVY : "#fff", background: activo ? CELESTE : "transparent",
  });
  return (
    <nav aria-label={idioma === "en" ? "Language" : "Idioma"} className="barra-idioma" style={{ display: "flex", alignItems: "center", gap: 2, border: "1.5px solid rgba(255,255,255,0.35)", borderRadius: 999, padding: 2, marginRight: 8 }}>
      <a href="/" hrefLang="es" lang="es" aria-current={idioma === "es" ? "true" : undefined} style={estilo(idioma === "es")}>ES</a>
      <a href="/en" hrefLang="en" lang="en" aria-current={idioma === "en" ? "true" : undefined} style={estilo(idioma === "en")}>EN</a>
    </nav>
  );
}

function PortalBar({ idioma }: { idioma: Idioma }) {
  return (
    <div className="barra-sup">
      <style>{BARRA_CSS}</style>
      <span className="barra-vacia" />
      <div className="barra-portales">
        {idioma === "en" ? (
          <a href="/en/support"><User size={15} /> SUPPORT OUR MISSION</a>
        ) : (
          <>
            <a href="/api/portal/alumno" rel="nofollow"><User size={15} /> PORTAL ALUMNO</a>
            <span style={{ width: 1, height: 16, background: "rgba(255,255,255,0.25)" }} />
            <a href="/api/portal/familia" rel="nofollow"><User size={15} /> PORTAL FAMILIA</a>
          </>
        )}
      </div>
      <div className="barra-redes">
        <SelectorIdioma idioma={idioma} />
        {REDES.map(({ nombre, url, Icono }) => (
          <a key={nombre} href={url} target="_blank" rel="me noopener noreferrer" aria-label={`${nombre} de Barkley Online`} title={nombre} className="barra-red">
            <Icono size={16} />
          </a>
        ))}
      </div>
    </div>
  );
}

export function SiteHeader({ overlay = true, idioma = "es" }: { overlay?: boolean; idioma?: Idioma }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const en = idioma === "en";
  const groups = en ? NAV_GROUPS_EN : NAV_GROUPS_ES;
  return (
    <div style={{ position: overlay ? "absolute" : "relative", top: 0, left: 0, right: 0, zIndex: 30 }}>
      <PortalBar idioma={idioma} />
      <header style={{ position: "relative" }}>
      <style>{`
        .barkley-nav-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 40px;
          max-width: 1040px;
          width: 100%;
          margin: 28px auto 0;
        }
        .barkley-nav-link {
          color: #FFFFFF;
          text-decoration: none;
          font-size: 20px;
          font-weight: 600;
          line-height: 1.35;
          transition: color 140ms ease, transform 140ms ease;
          display: inline-block;
        }
        .barkley-nav-link:hover {
          color: ${CELESTE};
          transform: translateX(3px);
        }
        @media (max-width: 760px) {
          [data-hdr="controls"] { width: auto !important; padding: 14px 16px !important; gap: 10px !important; }
          [data-hdr="logo"] { padding: 16px 0 0 16px !important; gap: 10px !important; }
          [data-hdr="logo-box"] { width: 56px !important; height: 56px !important; }
          [data-hdr="logo-text"] { font-size: 14px !important; }
          [data-hdr="solo-desktop"] { display: none !important; }
          .barkley-nav-grid { grid-template-columns: 1fr; gap: 26px; margin-top: 16px; }
          .barkley-nav-link { font-size: 18px; }
        }
      `}</style>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <a href={en ? "/en" : "/"} data-hdr="logo" style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none", padding: "30px 0 0 45px" }}>
          <div data-hdr="logo-box" style={{ width: 84, height: 84, background: overlay ? "rgba(0,32,61,0.45)" : NAVY, border: overlay ? "2px solid #fff" : `2px solid ${NAVY}`, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, padding: 12 }}>
            <img src="/logos/barkley_isotipo_B_navy.svg" alt="Barkley" style={{ width: "100%", height: "100%", objectFit: "contain", filter: "brightness(0) invert(1)" }} />
          </div>
          <span data-hdr="logo-text" style={{ color: overlay ? "#fff" : NAVY, fontWeight: 700, fontSize: 19, lineHeight: 1.35, textShadow: overlay ? "0 1px 10px rgba(0,20,50,0.55)" : "none" }}>Barkley<br />{en ? "Online School" : "Colegio Online"}</span>
        </a>
        <div data-hdr="controls" style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 18, background: "#FFFFFF", padding: "24px 28px", boxSizing: "border-box", flexShrink: 0 }}>
          <a href={en ? "/en/support" : "/formacion#mallas-2027"} data-hdr="solo-desktop" style={{ fontSize: 13.5, fontWeight: 700, color: NAVY, textDecoration: "none", letterSpacing: "0.04em" }}>{en ? "CURRICULUM" : "MALLAS 2027"}</a>
          <span data-hdr="solo-desktop" style={{ width: 1, height: 20, background: "#d8dee6" }} />
          <a href={en ? "/en/support" : "/admision#inscripcion"} data-hdr="solo-desktop" style={{ fontSize: 13.5, fontWeight: 700, color: RED, textDecoration: "none", letterSpacing: "0.04em" }}>{en ? "GIVE" : "ADMISIÓN 2027"}</a>
          <span data-hdr="solo-desktop" style={{ width: 1, height: 20, background: "#d8dee6" }} />
          <button aria-label={en ? (menuOpen ? "Close menu" : "Open menu") : menuOpen ? "Cerrar menú" : "Abrir menú"} onClick={() => setMenuOpen(o => !o)}
            style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, color: NAVY, fontFamily: FONT, fontSize: 14, fontWeight: 700, letterSpacing: "0.05em" }}>
            {menuOpen ? <X style={{ width: 22, height: 22 }} /> : <Menu style={{ width: 22, height: 22 }} />}
            {en ? "MENU" : "MENÚ"}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            style={{ position: "fixed", inset: 0, background: NAVY, zIndex: 40, padding: "40px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between", overflowY: "auto" }}>
            <div>
              <div style={{ maxWidth: 1040, width: "100%", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.16)" }}>
                <span style={{ color: "#fff", fontSize: 15, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Barkley Instituto · {en ? "Menu" : "Navegación"}
                </span>
                <button aria-label={en ? "Close menu" : "Cerrar menú"} onClick={() => setMenuOpen(false)} style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 999, width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", cursor: "pointer" }}>
                  <X style={{ width: 22, height: 22 }} />
                </button>
              </div>

              <div className="barkley-nav-grid">
                {groups.map((g) => (
                  <div key={g.titulo}>
                    <p style={{ margin: "0 0 14px", fontSize: 11.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: CELESTE }}>
                      {g.titulo}
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      {g.items.map((l) => (
                        <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="barkley-nav-link">
                          {l.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ maxWidth: 1040, width: "100%", margin: "36px auto 0", paddingTop: 22, borderTop: "1px solid rgba(255,255,255,0.16)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
              <a href={en ? "/en/support" : "/admision#inscripcion"} onClick={() => setMenuOpen(false)} style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", background: RED, color: "#fff", borderRadius: 999, padding: "12px 26px", fontSize: 15, fontWeight: 700 }}>
                {en ? "Support our mission" : "Postular Admisión 2027"}
                <ArrowUpRight size={16} />
              </a>
              {!en && (
                <a href="/api/portal/alumno" rel="nofollow" onClick={() => setMenuOpen(false)} style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", background: "rgba(255,255,255,0.12)", color: "#fff", borderRadius: 999, padding: "12px 22px", fontSize: 15, fontWeight: 600 }}>
                  <User size={15} />
                  Entrar a Vórtice (Portal Alumno)
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </header>
    </div>
  );
}
