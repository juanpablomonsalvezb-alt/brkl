import { useEffect, useState } from "react";
import { Palette, ChevronDown, ChevronUp, Check } from "lucide-react";

export interface Paleta603010 {
  id: string;
  nombre: string;
  estilo: string;
  c60: string;      // 60 % dominante (fondo principal)
  c60Soft: string;  // 60 % alterno suave
  card: string;     // Tarjeta elevada
  line: string;     // Borde fino
  c30: string;      // 30 % estructural (navy/oscuro/tipografía)
  c30Deep: string;  // 30 % más profundo (topbar / bordes hero)
  c30Rgb: string;   // RGB de c30 para gradientes/rgba
  inkSoft: string;  // Texto secundario sobre 60 %
  c10: string;      // 10 % acento principal (CTAs)
  c10Hover: string; // Hover del acento
  c10Text: string;  // Acento oscurecido legible sobre fondo claro
}

export const PALETAS_60_30_10: Paleta603010[] = [
  {
    id: "marfil-azul-coral",
    nombre: "01 · Marfil & Azul Real + Coral",
    estilo: "Luminosa y moderna (editorial viva)",
    c60: "#FAF8F4", c60Soft: "#F2EFE8", card: "#FFFFFF", line: "#E2DCD0",
    c30: "#0B2545", c30Deep: "#071A33", c30Rgb: "11, 37, 69", inkSoft: "#33475F",
    c10: "#FF5A36", c10Hover: "#E04422", c10Text: "#C43B1B",
  },
  {
    id: "nieve-indigo-mandarina",
    nombre: "02 · Nieve & Índigo + Mandarina",
    estilo: "Tech limpio (estilo Stripe / Linear)",
    c60: "#F8FAFC", c60Soft: "#EEF2F7", card: "#FFFFFF", line: "#D8E0EC",
    c30: "#1E1B4B", c30Deep: "#131136", c30Rgb: "30, 27, 75", inkSoft: "#3F3D66",
    c10: "#F97316", c10Hover: "#EA580C", c10Text: "#C2410C",
  },
  {
    id: "papel-grafito-cobalto",
    nombre: "03 · Papel & Grafito + Cobalto",
    estilo: "Colegio europeo contemporáneo",
    c60: "#FAF9F6", c60Soft: "#F0EFEA", card: "#FFFFFF", line: "#DEDCD4",
    c30: "#111827", c30Deep: "#090D16", c30Rgb: "17, 24, 39", inkSoft: "#374151",
    c10: "#2563EB", c10Hover: "#1D4ED8", c10Text: "#1D4ED8",
  },
  {
    id: "perla-zafiro-ambar",
    nombre: "04 · Perla & Zafiro + Ámbar",
    estilo: "Prestigio académico cálido",
    c60: "#F9FAFB", c60Soft: "#EFF3F8", card: "#FFFFFF", line: "#D5DFEB",
    c30: "#0F2A4A", c30Deep: "#091B33", c30Rgb: "15, 42, 74", inkSoft: "#344A64",
    c10: "#D97706", c10Hover: "#B45309", c10Text: "#B45309",
  },
  {
    id: "alabastro-bosque-terracota",
    nombre: "05 · Alabastro & Bosque + Terracota",
    estilo: "Orgánica premium tendencia 2026",
    c60: "#F7F6F2", c60Soft: "#ECEAE2", card: "#FFFFFF", line: "#D8D5C8",
    c30: "#0D3B2E", c30Deep: "#08271E", c30Rgb: "13, 59, 46", inkSoft: "#2E5046",
    c10: "#E85D2A", c10Hover: "#CC4A1B", c10Text: "#B83D12",
  },
  {
    id: "hielo-medianoche-cian",
    nombre: "06 · Hielo & Medianoche + Cian",
    estilo: "EdTech luminoso y fresco",
    c60: "#F5F8FC", c60Soft: "#E9F0F8", card: "#FFFFFF", line: "#CFDCEB",
    c30: "#0A192F", c30Deep: "#061021", c30Rgb: "10, 25, 47", inkSoft: "#324966",
    c10: "#0284C7", c10Hover: "#0369A1", c10Text: "#0369A1",
  },
  {
    id: "lino-ciruela-carmin",
    nombre: "07 · Lino & Ciruela + Carmín",
    estilo: "Editorial audaz y memorable",
    c60: "#FBF9F7", c60Soft: "#F3EDF2", card: "#FFFFFF", line: "#E3D8E1",
    c30: "#2B143D", c30Deep: "#1B0B28", c30Rgb: "43, 20, 61", inkSoft: "#503963",
    c10: "#E11D48", c10Hover: "#BE123C", c10Text: "#BE123C",
  },
  {
    id: "blanco-petroleo-turquesa",
    nombre: "08 · Blanco & Petróleo + Turquesa",
    estilo: "Moderna y limpia (alta claridad)",
    c60: "#F9FAFB", c60Soft: "#ECF3F4", card: "#FFFFFF", line: "#CFE0E3",
    c30: "#0B2E33", c30Deep: "#071F23", c30Rgb: "11, 46, 51", inkSoft: "#2F5157",
    c10: "#0891B2", c10Hover: "#0E7490", c10Text: "#0E7490",
  },
  {
    id: "papel-borgona-dorado",
    nombre: "09 · Papel & Borgoña + Dorado",
    estilo: "Oxford / Ivy League renovado",
    c60: "#FAF7F5", c60Soft: "#F2EAE6", card: "#FFFFFF", line: "#E3D6CF",
    c30: "#3B0D18", c30Deep: "#26080F", c30Rgb: "59, 13, 24", inkSoft: "#623540",
    c10: "#D97706", c10Hover: "#B45309", c10Text: "#B45309",
  },
  {
    id: "sand-navy-tangerine",
    nombre: "10 · Sand & Navy + Tangerine",
    estilo: "Paleta actual (para comparar)",
    c60: "#E8DCC9", c60Soft: "#F3EBE0", card: "#FAF7F2", line: "#D6C7B0",
    c30: "#0F2D56", c30Deep: "#0A1F3D", c30Rgb: "15, 45, 86", inkSoft: "#2C3E57",
    c10: "#F05A28", c10Hover: "#D94A1B", c10Text: "#B83E14",
  },
];

function aplicarPaleta(p: Paleta603010) {
  const root = document.documentElement;
  root.style.setProperty("--bk-60", p.c60);
  root.style.setProperty("--bk-60-soft", p.c60Soft);
  root.style.setProperty("--bk-card", p.card);
  root.style.setProperty("--bk-line", p.line);
  root.style.setProperty("--bk-30", p.c30);
  root.style.setProperty("--bk-30-deep", p.c30Deep);
  root.style.setProperty("--bk-30-rgb", p.c30Rgb);
  root.style.setProperty("--bk-ink-soft", p.inkSoft);
  root.style.setProperty("--bk-10", p.c10);
  root.style.setProperty("--bk-10-hover", p.c10Hover);
  root.style.setProperty("--bk-10-text", p.c10Text);
}

export function SelectorPaletasPreview() {
  const [abierto, setAbierto] = useState(true);
  const [activaId, setActivaId] = useState(PALETAS_60_30_10[0].id);
  const activa = PALETAS_60_30_10.find((p) => p.id === activaId) ?? PALETAS_60_30_10[0];

  useEffect(() => {
    aplicarPaleta(activa);
  }, [activa]);

  return (
    <aside
      aria-label="Probador de paletas 60/30/10"
      style={{
        position: "fixed",
        left: 16,
        bottom: 16,
        zIndex: 60,
        width: abierto ? "min(340px, calc(100vw - 32px))" : "auto",
        background: "rgba(15, 23, 42, 0.94)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        color: "#ffffff",
        borderRadius: 18,
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.16), 0 20px 50px rgba(0,0,0,0.45)",
        fontFamily: "'Instrument Sans', system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          padding: "12px 15px",
          background: "transparent",
          border: 0,
          color: "#ffffff",
          cursor: "pointer",
          fontSize: 13.5,
          fontWeight: 700,
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <Palette size={16} color={activa.c10} />
          Probador 10 paletas (60/30/10)
        </span>
        {abierto ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
      </button>

      {abierto && (
        <div style={{ padding: "0 10px 12px", maxHeight: "56vh", overflowY: "auto", display: "grid", gap: 6 }}>
          {PALETAS_60_30_10.map((p) => {
            const seleccionada = p.id === activaId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivaId(p.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  width: "100%",
                  textAlign: "left",
                  padding: "9px 11px",
                  borderRadius: 12,
                  border: 0,
                  cursor: "pointer",
                  background: seleccionada ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.04)",
                  boxShadow: seleccionada ? `inset 0 0 0 1.5px ${p.c10}` : "inset 0 0 0 1px rgba(255,255,255,0.08)",
                  color: "#ffffff",
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.25 }}>{p.nombre}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>{p.estilo}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
                  <span title={`60%: ${p.c60}`} style={{ width: 16, height: 16, borderRadius: 4, background: p.c60, border: "1px solid rgba(255,255,255,0.35)" }} />
                  <span title={`30%: ${p.c30}`} style={{ width: 16, height: 16, borderRadius: 4, background: p.c30, border: "1px solid rgba(255,255,255,0.35)" }} />
                  <span title={`10%: ${p.c10}`} style={{ width: 16, height: 16, borderRadius: 4, background: p.c10, border: "1px solid rgba(255,255,255,0.35)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    {seleccionada && <Check size={11} color="#fff" strokeWidth={3} />}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </aside>
  );
}
