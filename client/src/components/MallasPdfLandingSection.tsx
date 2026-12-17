import { ArrowUpRight, FileDown } from "lucide-react";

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
  { nombre: "3.º Medio", asignaturas: "5 asignaturas", href: "/mallas-pdf/malla-3-medio.pdf", archivo: "Malla-Barkley-2027-3-Medio.pdf", temarioHref: "/examenes-libres-3-medio/" },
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
        background: "#FAF7F2",
        border: "1px solid #D6C7B0",
        boxShadow: "0 1px 2px rgba(15,45,86,.04), 0 8px 24px rgba(15,45,86,.06)",
        color: "#0F2D56",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#0F2D56", lineHeight: 1.2 }}>
            {item.nombre}
          </div>
          <div style={{ fontSize: 14.5, color: "#2C3E57", marginTop: 3 }}>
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
            background: "#E8DCC9",
            color: "#0F2D56",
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
          color: "#0F2D56",
          textDecoration: "none",
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          paddingTop: 8,
          borderTop: "1px solid #D6C7B0",
        }}
      >
        Ver temario Exámenes Libres {item.nombre}
        <ArrowUpRight size={13} />
      </a>
    </div>
  );
}

export default function MallasPdfLandingSection() {
  return (
    <section
      id="mallas-2027"
      style={{
        background: "#F3EBE0",
        padding: "clamp(72px, 9vw, 112px) 24px",
        borderTop: "1px solid #D6C7B0",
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
                color: "#B83E14",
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
                color: "#0F2D56",
                lineHeight: 1.08,
              }}
            >
              Descarga la Malla Curricular 2027 de tu curso
            </h2>
            <p style={{ margin: 0, fontSize: 16, color: "#2C3E57", lineHeight: 1.6 }}>
              En todas las asignaturas, los contenidos se estudian de marzo a agosto. Del 1 de septiembre al 15 de octubre se trabaja solo en repaso y consolidación. En 4.º medio, el repaso finaliza el 15 de septiembre.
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
              border: "1.5px solid #0F2D56",
              background: "#FAF7F2",
              color: "#0F2D56",
              fontSize: 15,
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
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#0F2D56",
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
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#0F2D56",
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
