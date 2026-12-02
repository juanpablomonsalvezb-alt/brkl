import { ArrowUpRight, FileDown } from "lucide-react";

interface CursoPdfItem {
  nombre: string;
  asignaturas: string;
  href: string;
  archivo: string;
}

const BASICA_PDFS: CursoPdfItem[] = [
  { nombre: "1.º Básico", asignaturas: "4 asignaturas", href: "/mallas-pdf/malla-1-basico.pdf", archivo: "Malla-Barkley-2027-1-Basico.pdf" },
  { nombre: "2.º Básico", asignaturas: "4 asignaturas", href: "/mallas-pdf/malla-2-basico.pdf", archivo: "Malla-Barkley-2027-2-Basico.pdf" },
  { nombre: "3.º Básico", asignaturas: "4 asignaturas", href: "/mallas-pdf/malla-3-basico.pdf", archivo: "Malla-Barkley-2027-3-Basico.pdf" },
  { nombre: "4.º Básico", asignaturas: "4 asignaturas", href: "/mallas-pdf/malla-4-basico.pdf", archivo: "Malla-Barkley-2027-4-Basico.pdf" },
  { nombre: "5.º Básico", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-5-basico.pdf", archivo: "Malla-Barkley-2027-5-Basico.pdf" },
  { nombre: "6.º Básico", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-6-basico.pdf", archivo: "Malla-Barkley-2027-6-Basico.pdf" },
  { nombre: "7.º Básico", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-7-basico.pdf", archivo: "Malla-Barkley-2027-7-Basico.pdf" },
  { nombre: "8.º Básico", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-8-basico.pdf", archivo: "Malla-Barkley-2027-8-Basico.pdf" },
];

const MEDIA_PDFS: CursoPdfItem[] = [
  { nombre: "1.º Medio", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-1-medio.pdf", archivo: "Malla-Barkley-2027-1-Medio.pdf" },
  { nombre: "2.º Medio", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-2-medio.pdf", archivo: "Malla-Barkley-2027-2-Medio.pdf" },
  { nombre: "3.º Medio", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-3-medio.pdf", archivo: "Malla-Barkley-2027-3-Medio.pdf" },
  { nombre: "4.º Medio", asignaturas: "6 asignaturas", href: "/mallas-pdf/malla-4-medio.pdf", archivo: "Malla-Barkley-2027-4-Medio.pdf" },
];

function TarjetaCursoPdf({ item }: { item: CursoPdfItem }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      download={item.archivo}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "16px 18px",
        borderRadius: 14,
        background: "#FFFFFF",
        border: "1px solid #E4DDD2",
        textDecoration: "none",
        color: "#14171F",
        transition: "border-color 150ms ease, transform 150ms ease, box-shadow 150ms ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#1A4B8C";
        e.currentTarget.style.boxShadow = "0 6px 20px rgba(26, 75, 140, 0.08)";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#E4DDD2";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "none";
      }}
    >
      <div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#14171F", lineHeight: 1.2 }}>
          {item.nombre}
        </div>
        <div style={{ fontSize: 12.5, color: "#5A6273", marginTop: 3 }}>
          {item.asignaturas} · PDF 2027
        </div>
      </div>
      <span
        aria-hidden="true"
        style={{
          width: 34,
          height: 34,
          borderRadius: 999,
          background: "#EEF4FC",
          color: "#1A4B8C",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <FileDown size={16} />
      </span>
    </a>
  );
}

export default function MallasPdfLandingSection() {
  return (
    <section
      id="mallas-2027"
      style={{
        background: "#FAF8F5",
        padding: "clamp(64px, 7vw, 96px) 24px",
        borderTop: "1px solid #E6E0D6",
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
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
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#1A4B8C",
              }}
            >
              Planificación Anual · Admisión 2027
            </p>
            <h2
              style={{
                margin: "0 0 10px",
                fontSize: "clamp(26px, 3.6vw, 38px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#14171F",
                lineHeight: 1.12,
              }}
            >
              Descarga la Malla Curricular 2027 de tu curso
            </h2>
            <p style={{ margin: 0, fontSize: 15.5, color: "#5A6273", lineHeight: 1.6 }}>
              Revisa mes a mes las unidades de cada asignatura alineadas al temario oficial de Exámenes Libres MINEDUC, desde 1.º Básico hasta 4.º Medio.
            </p>
          </div>
          <a
            href="/mallas"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "11px 20px",
              borderRadius: 999,
              border: "1px solid #1A4B8C",
              background: "#FFFFFF",
              color: "#1A4B8C",
              fontSize: 14,
              fontWeight: 700,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Explorar mallas en línea
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div style={{ marginBottom: 28 }}>
          <p
            style={{
              margin: "0 0 12px",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#5A6273",
            }}
          >
            Enseñanza Básica (1.º a 8.º Básico)
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
              gap: 12,
            }}
          >
            {BASICA_PDFS.map((item) => (
              <TarjetaCursoPdf key={item.href} item={item} />
            ))}
          </div>
        </div>

        <div>
          <p
            style={{
              margin: "0 0 12px",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#5A6273",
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
            {MEDIA_PDFS.map((item) => (
              <TarjetaCursoPdf key={item.href} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
