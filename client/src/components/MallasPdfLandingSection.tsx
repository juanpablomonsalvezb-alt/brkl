import { useState } from "react";
import { ArrowUpRight, FileDown, PlayCircle } from "lucide-react";

interface CursoPdfItem {
  nombre: string;
  asignaturas: string;
  href: string;
  archivo: string;
  temarioHref: string;
}

const BASICA_PDFS: CursoPdfItem[] = [
  { nombre: "1.º Básico", asignaturas: "4 asignaturas", href: "/mallas-pdf/malla-1-basico.pdf", archivo: "Malla-Barkley-2027-1-Basico.pdf", temarioHref: "/examenes-libres-1-basico/" },
  { nombre: "2.º Básico", asignaturas: "4 asignaturas", href: "/mallas-pdf/malla-2-basico.pdf", archivo: "Malla-Barkley-2027-2-Basico.pdf", temarioHref: "/examenes-libres-2-basico/" },
  { nombre: "3.º Básico", asignaturas: "4 asignaturas", href: "/mallas-pdf/malla-3-basico.pdf", archivo: "Malla-Barkley-2027-3-Basico.pdf", temarioHref: "/examenes-libres-3-basico/" },
  { nombre: "4.º Básico", asignaturas: "4 asignaturas", href: "/mallas-pdf/malla-4-basico.pdf", archivo: "Malla-Barkley-2027-4-Basico.pdf", temarioHref: "/examenes-libres-4-basico/" },
  { nombre: "5.º Básico", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-5-basico.pdf", archivo: "Malla-Barkley-2027-5-Basico.pdf", temarioHref: "/examenes-libres-5-basico/" },
  { nombre: "6.º Básico", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-6-basico.pdf", archivo: "Malla-Barkley-2027-6-Basico.pdf", temarioHref: "/examenes-libres-6-basico/" },
  { nombre: "7.º Básico", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-7-basico.pdf", archivo: "Malla-Barkley-2027-7-Basico.pdf", temarioHref: "/examenes-libres-7-basico/" },
  { nombre: "8.º Básico", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-8-basico.pdf", archivo: "Malla-Barkley-2027-8-Basico.pdf", temarioHref: "/examenes-libres-8-basico/" },
];

const MEDIA_PDFS: CursoPdfItem[] = [
  { nombre: "1.º Medio", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-1-medio.pdf", archivo: "Malla-Barkley-2027-1-Medio.pdf", temarioHref: "/examenes-libres-1-medio/" },
  { nombre: "2.º Medio", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-2-medio.pdf", archivo: "Malla-Barkley-2027-2-Medio.pdf", temarioHref: "/examenes-libres-2-medio/" },
  { nombre: "3.º Medio", asignaturas: "6 asignaturas", href: "/mallas-pdf/malla-3-medio.pdf", archivo: "Malla-Barkley-2027-3-Medio.pdf", temarioHref: "/examenes-libres-3-medio/" },
  { nombre: "4.º Medio", asignaturas: "6 asignaturas", href: "/mallas-pdf/malla-4-medio.pdf", archivo: "Malla-Barkley-2027-4-Medio.pdf", temarioHref: "/examenes-libres-4-medio/" },
];

function TarjetaCursoPdf({ item }: { item: CursoPdfItem }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: "16px 18px",
        borderRadius: 16,
        background: "#FFFFFF",
        border: "1px solid #CFDCEB",
        boxShadow: "0 1px 2px rgba(10,25,47,.04), 0 8px 24px rgba(10,25,47,.06)",
        color: "#0A192F",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#0A192F", lineHeight: 1.2 }}>
            {item.nombre}
          </div>
          <div style={{ fontSize: 14.5, color: "#324966", marginTop: 3 }}>
            {item.asignaturas} · Plan 2027
          </div>
        </div>
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          download={item.archivo}
          aria-label={`Descargar Malla 2027 de ${item.nombre} en PDF`}
          title="Descargar PDF 2027"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            padding: "7px 12px",
            borderRadius: 999,
            background: "#E9F0F8",
            color: "#0A192F",
            fontSize: 13.5,
            fontWeight: 700,
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <FileDown size={14} />
          PDF
        </a>
      </div>
      <a
        href={item.temarioHref}
        style={{
          fontSize: 14.5,
          fontWeight: 600,
          color: "#0A192F",
          textDecoration: "none",
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          paddingTop: 8,
          borderTop: "1px solid #CFDCEB",
        }}
      >
        Ver temario Exámenes Libres {item.nombre}
        <ArrowUpRight size={13} />
      </a>
    </div>
  );
}

export default function MallasPdfLandingSection() {
  const [etapa, setEtapa] = useState<"todos" | "b14" | "b58" | "media">("todos");
  const basicaFiltrada =
    etapa === "b14" ? BASICA_PDFS.slice(0, 4) : etapa === "b58" ? BASICA_PDFS.slice(4) : etapa === "media" ? [] : BASICA_PDFS;
  const mediaFiltrada = etapa === "b14" || etapa === "b58" ? [] : MEDIA_PDFS;

  return (
    <section
      id="mallas-2027"
      style={{
        background: "#E9F0F8",
        padding: "clamp(72px, 9vw, 112px) 24px",
        borderTop: "1px solid #CFDCEB",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 20,
            marginBottom: 36,
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <p
              style={{
                margin: "0 0 8px",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#0369A1",
              }}
            >
              Planificación Anual · Admisión 2027
            </p>
            <h2
              style={{
                margin: "0 0 10px",
                fontFamily: "'Newsreader', Georgia, serif",
                fontSize: "clamp(32px, 4.2vw, 52px)",
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: "#0A192F",
                lineHeight: 1.08,
              }}
            >
              Descarga la Malla Curricular 2027 de tu curso
            </h2>
            <p style={{ margin: 0, fontSize: 16, color: "#324966", lineHeight: 1.6 }}>
              En todas las asignaturas, los contenidos se estudian de marzo a agosto. Del 1 de septiembre al 15 de octubre se trabaja solo en repaso y consolidación. En 4.º medio, el repaso finaliza el 15 de septiembre.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a
              href="/vortice/demo"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "11px 20px",
                borderRadius: 999,
                background: "#0369A1",
                color: "#FFFFFF",
                fontSize: 14.5,
                fontWeight: 700,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              <PlayCircle size={16} />
              Ver lección real en Vórtice
            </a>
            <a
              href="/mallas"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "11px 20px",
                borderRadius: 999,
                border: "1.5px solid #0A192F",
                background: "#FFFFFF",
                color: "#0A192F",
                fontSize: 14.5,
                fontWeight: 700,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              Explorar mallas en línea
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 26 }} role="tablist" aria-label="Filtrar mallas por etapa">
          {([
            ["todos", "Todos los cursos (12)"],
            ["b14", "1.º a 4.º Básico"],
            ["b58", "5.º a 8.º Básico"],
            ["media", "1.º a 4.º Medio"],
          ] as const).map(([id, label]) => {
            const activo = etapa === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activo}
                onClick={() => setEtapa(id)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: `1.5px solid ${activo ? "#0A192F" : "#CFDCEB"}`,
                  background: activo ? "#0A192F" : "#FFFFFF",
                  color: activo ? "#FFFFFF" : "#0A192F",
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {basicaFiltrada.length > 0 && (
        <div style={{ marginBottom: mediaFiltrada.length > 0 ? 28 : 0 }}>
          <p
            style={{
              margin: "0 0 12px",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#0A192F",
            }}
          >
            Enseñanza Básica ({etapa === "b14" ? "1.º a 4.º Básico" : etapa === "b58" ? "5.º a 8.º Básico" : "1.º a 8.º Básico"})
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
              gap: 12,
            }}
          >
            {basicaFiltrada.map((item) => (
              <TarjetaCursoPdf key={item.href} item={item} />
            ))}
          </div>
        </div>
        )}

        {mediaFiltrada.length > 0 && (
        <div>
          <p
            style={{
              margin: "0 0 12px",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#0A192F",
            }}
          >
            Enseñanza Media (1.º a 4.º Medio)
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
              gap: 12,
            }}
          >
            {mediaFiltrada.map((item) => (
              <TarjetaCursoPdf key={item.href} item={item} />
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
