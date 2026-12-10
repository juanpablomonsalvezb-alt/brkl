/**
 * Bloques reutilizables de estructura SEO / AEO / GEO para las páginas públicas de Barkley:
 * - Respuesta directa (40-60 palabras) + 3 a 5 ideas clave con números concretos.
 * - Tabla comparativa semántica (`<table>`) de alta extracción para Google e IA.
 * - Preguntas frecuentes visibles en el DOM + esquema JSON-LD `FAQPage` marcado con `data-page-faq="true"`
 *   (preservado por `script/prerender.ts` en cada ruta).
 * - Bloque de confianza al pie con autor real, fecha de actualización, fuentes oficiales y enlaces relacionados.
 */
import { useEffect, type CSSProperties } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, ShieldCheck } from "lucide-react";
import { C, FONT_DISPLAY, FONT_UI, TABULAR } from "./ui";

export interface FaqItemGeo {
  q: string;
  a: string;
}

export interface FuenteGeo {
  etiqueta: string;
  href: string;
}

export interface EnlaceRelacionadoGeo {
  titulo: string;
  href: string;
}

export interface TemaGeo {
  fondo: string;
  tarjeta: string;
  borde: string;
  tinta: string;
  texto: string;
  textoSuave: string;
  acento: string;
  acentoSuave: string;
  display: string;
  ui: string;
}

export const TEMA_CONFIANZA: TemaGeo = {
  fondo: C.paper,
  tarjeta: C.white,
  borde: C.rule,
  tinta: C.ink,
  texto: C.text,
  textoSuave: C.textSoft,
  acento: C.indigo,
  acentoSuave: C.indigoSoft,
  display: FONT_DISPLAY,
  ui: FONT_UI,
};

export const TEMA_CALIDO: TemaGeo = {
  fondo: "#FBF6EC",
  tarjeta: "#FFFFFF",
  borde: "#DCCFB8",
  tinta: "#152A42",
  texto: "#3D4F63",
  textoSuave: "#5A6B7E",
  acento: "#C8402F",
  acentoSuave: "#F6E7DE",
  display: "'Fraunces', Georgia, serif",
  ui: "'Lexend', system-ui, sans-serif",
};

export const TEMA_NEURO: TemaGeo = {
  fondo: "#F4F8FD",
  tarjeta: "#FFFFFF",
  borde: "#DFE6EF",
  tinta: "#003366",
  texto: "#525252",
  textoSuave: "#5B7BA3",
  acento: "#003366",
  acentoSuave: "#E8F0FA",
  display: "'Instrument Sans', system-ui, sans-serif",
  ui: "'Instrument Sans', system-ui, sans-serif",
};

/** Inyecta un JSON-LD `FAQPage` propio de la página y lo limpia al desmontar. */
export function useFaqSchema(items: readonly FaqItemGeo[], schemaId: string) {
  useEffect(() => {
    const id = `faq-schema-${schemaId}`;
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = id;
      el.type = "application/ld+json";
      el.setAttribute("data-page-faq", "true");
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
    return () => {
      el?.remove();
    };
  }, [items, schemaId]);
}

/** Puntos 3 y 4: respuesta directa (40-60 palabras) + 3 a 5 ideas clave con cifras. */
export function ResumenRespuestaGeo({
  etiqueta = "Respuesta directa",
  respuesta,
  puntosClave,
  tema = TEMA_CONFIANZA,
}: {
  etiqueta?: string;
  respuesta: string;
  puntosClave: readonly { cifra: string; texto: string }[];
  tema?: TemaGeo;
}) {
  return (
    <section
      aria-label={etiqueta}
      style={{ background: tema.fondo, padding: "clamp(28px,4vw,44px) 20px", borderBottom: `1px solid ${tema.borde}` }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          background: tema.tarjeta,
          border: `1px solid ${tema.borde}`,
          borderLeft: `4px solid ${tema.acento}`,
          borderRadius: 16,
          padding: "clamp(20px,3vw,30px)",
        }}
      >
        <p
          style={{
            fontFamily: tema.ui,
            fontSize: 12.5,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: tema.acento,
            margin: "0 0 10px",
          }}
        >
          {etiqueta}
        </p>
        <p
          style={{
            fontFamily: tema.ui,
            fontSize: "clamp(16px,1.9vw,18px)",
            lineHeight: 1.68,
            color: tema.tinta,
            fontWeight: 500,
            margin: "0 0 20px",
            maxWidth: 880,
          }}
        >
          {respuesta}
        </p>
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 12,
          }}
        >
          {puntosClave.map((p) => (
            <li
              key={`${p.cifra}-${p.texto}`}
              style={{
                background: tema.fondo,
                border: `1px solid ${tema.borde}`,
                borderRadius: 12,
                padding: "12px 14px",
                display: "flex",
                gap: 10,
                alignItems: "flex-start",
              }}
            >
              <CheckCircle2 size={17} color={tema.acento} aria-hidden style={{ flexShrink: 0, marginTop: 3 }} />
              <span style={{ fontFamily: tema.ui, fontSize: 14, lineHeight: 1.5, color: tema.texto }}>
                <strong style={{ color: tema.tinta, ...TABULAR }}>{p.cifra}:</strong> {p.texto}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Punto 7: tabla comparativa semántica de fácil lectura para familias y motores de IA. */
export function TablaComparativaGeo({
  id,
  numero,
  etiqueta,
  titulo,
  intro,
  columnas,
  filas,
  nota,
  tema = TEMA_CONFIANZA,
}: {
  id?: string;
  numero?: string;
  etiqueta: string;
  titulo: string;
  intro: string;
  columnas: readonly string[];
  filas: readonly (readonly string[])[];
  nota?: string;
  tema?: TemaGeo;
}) {
  const thStyle: CSSProperties = {
    textAlign: "left",
    padding: "13px 16px",
    fontFamily: tema.ui,
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    background: tema.tinta,
    color: "#FFFFFF",
  };
  const tdStyle: CSSProperties = {
    padding: "13px 16px",
    fontFamily: tema.ui,
    fontSize: 14.5,
    lineHeight: 1.55,
    color: tema.texto,
    borderTop: `1px solid ${tema.borde}`,
    verticalAlign: "top",
  };

  return (
    <section
      id={id}
      style={{ background: tema.tarjeta, padding: "clamp(48px,7vw,80px) 20px", borderTop: `1px solid ${tema.borde}` }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 10, flexWrap: "wrap" }}>
          {numero && (
            <span style={{ fontFamily: tema.display, fontSize: 15, fontStyle: "italic", color: tema.acento, ...TABULAR }}>
              {numero}
            </span>
          )}
          <span
            style={{
              fontFamily: tema.ui,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: tema.textoSuave,
            }}
          >
            {etiqueta}
          </span>
        </div>
        <h2
          style={{
            fontFamily: tema.display,
            fontSize: "clamp(26px,4.2vw,42px)",
            fontWeight: 500,
            lineHeight: 1.12,
            color: tema.tinta,
            margin: "0 0 12px",
            maxWidth: 820,
          }}
        >
          {titulo}
        </h2>
        <p style={{ fontFamily: tema.ui, fontSize: 16, lineHeight: 1.65, color: tema.texto, margin: "0 0 26px", maxWidth: 760 }}>
          {intro}
        </p>

        <div style={{ overflowX: "auto", border: `1px solid ${tema.borde}`, borderRadius: 14 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 600 }}>
            <thead>
              <tr>
                {columnas.map((col) => (
                  <th key={col} scope="col" style={thStyle}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filas.map((fila, idx) => (
                <tr key={fila[0]} style={{ background: idx % 2 === 0 ? tema.tarjeta : tema.fondo }}>
                  {fila.map((celda, ci) => (
                    <td
                      key={`${fila[0]}-${ci}`}
                      style={{
                        ...tdStyle,
                        fontWeight: ci === 0 ? 700 : 400,
                        color: ci === 0 ? tema.tinta : tema.texto,
                      }}
                    >
                      {celda}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {nota && (
          <p style={{ fontFamily: tema.ui, fontSize: 13.5, color: tema.textoSuave, margin: "14px 0 0", lineHeight: 1.55 }}>
            {nota}
          </p>
        )}
      </div>
    </section>
  );
}

/** Punto 9: preguntas frecuentes siempre presentes en el DOM (para usuarios y bots) + JSON-LD FAQPage. */
export function BloqueFaqGeo({
  id = "preguntas-frecuentes",
  schemaId,
  titulo = "Preguntas frecuentes",
  intro,
  items,
  tema = TEMA_CONFIANZA,
}: {
  id?: string;
  schemaId: string;
  titulo?: string;
  intro?: string;
  items: readonly FaqItemGeo[];
  tema?: TemaGeo;
}) {
  useFaqSchema(items, schemaId);

  return (
    <section
      id={id}
      style={{ background: tema.fondo, padding: "clamp(48px,7vw,80px) 20px", borderTop: `1px solid ${tema.borde}` }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: tema.display,
            fontSize: "clamp(26px,4.2vw,40px)",
            fontWeight: 500,
            lineHeight: 1.14,
            color: tema.tinta,
            margin: "0 0 12px",
          }}
        >
          {titulo}
        </h2>
        {intro && (
          <p style={{ fontFamily: tema.ui, fontSize: 16, lineHeight: 1.65, color: tema.texto, margin: "0 0 28px", maxWidth: 720 }}>
            {intro}
          </p>
        )}
        <div style={{ display: "grid", gap: 12 }}>
          {items.map((item) => (
            <details
              key={item.q}
              open
              style={{
                background: tema.tarjeta,
                border: `1px solid ${tema.borde}`,
                borderRadius: 14,
                padding: "18px 20px",
              }}
            >
              <summary
                style={{
                  fontFamily: tema.display,
                  fontSize: "clamp(17px,2.1vw,19.5px)",
                  fontWeight: 600,
                  color: tema.tinta,
                  cursor: "pointer",
                  lineHeight: 1.35,
                }}
              >
                {item.q}
              </summary>
              <p
                style={{
                  fontFamily: tema.ui,
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: tema.texto,
                  margin: "12px 0 0",
                }}
              >
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Punto 10: bloque de confianza con autor real, fecha de actualización, fuentes oficiales y páginas relacionadas. */
export function BloqueConfianzaPie({
  autor = "Dirección Académica de Barkley Instituto (Juan Pablo Monsálvez, Profesor de Estado UdeC)",
  actualizado = "Diciembre de 2026",
  fuentes,
  relacionadas,
  tema = TEMA_CONFIANZA,
}: {
  autor?: string;
  actualizado?: string;
  fuentes: readonly FuenteGeo[];
  relacionadas: readonly EnlaceRelacionadoGeo[];
  tema?: TemaGeo;
}) {
  return (
    <aside
      aria-label="Autoría, fuentes oficiales y lecturas relacionadas"
      style={{ background: tema.tarjeta, padding: "clamp(36px,5vw,56px) 20px", borderTop: `1px solid ${tema.borde}` }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        <div style={{ background: tema.fondo, border: `1px solid ${tema.borde}`, borderRadius: 14, padding: 20 }}>
          <p
            style={{
              fontFamily: tema.ui,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: tema.acento,
              margin: "0 0 8px",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <ShieldCheck size={15} aria-hidden /> Revisión académica
          </p>
          <p style={{ fontFamily: tema.ui, fontSize: 14.5, lineHeight: 1.6, color: tema.tinta, fontWeight: 600, margin: "0 0 6px" }}>
            {autor}
          </p>
          <p style={{ fontFamily: tema.ui, fontSize: 13.5, color: tema.textoSuave, margin: 0 }}>
            Última actualización verificada: <strong style={{ color: tema.tinta }}>{actualizado}</strong>.
          </p>
        </div>

        <div style={{ background: tema.fondo, border: `1px solid ${tema.borde}`, borderRadius: 14, padding: 20 }}>
          <p
            style={{
              fontFamily: tema.ui,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: tema.acento,
              margin: "0 0 10px",
            }}
          >
            Fuentes oficiales consultadas
          </p>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
            {fuentes.map((f) => (
              <li key={f.href}>
                <a
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: tema.ui,
                    fontSize: 14,
                    fontWeight: 600,
                    color: tema.tinta,
                    textDecoration: "underline",
                    textUnderlineOffset: 3,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  {f.etiqueta} <ExternalLink size={13} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav
          aria-label="Páginas relacionadas en Barkley"
          style={{ background: tema.fondo, border: `1px solid ${tema.borde}`, borderRadius: 14, padding: 20 }}
        >
          <p
            style={{
              fontFamily: tema.ui,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: tema.acento,
              margin: "0 0 10px",
            }}
          >
            Guías relacionadas
          </p>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
            {relacionadas.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  style={{
                    fontFamily: tema.ui,
                    fontSize: 14,
                    fontWeight: 600,
                    color: tema.tinta,
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  {r.titulo} <ArrowUpRight size={14} color={tema.acento} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
