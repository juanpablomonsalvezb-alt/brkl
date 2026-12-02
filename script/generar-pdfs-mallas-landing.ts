import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

interface OaItem {
  oaCodigo: string;
  unidad: string;
  titulo: string;
  semestre?: string;
}

interface AsignaturaMalla {
  slug: string;
  nombre: string;
  oas: OaItem[];
}

const CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const INPUT_JSON = path.resolve("client/src/data/mallas/mallas-12-cursos.json");
const OUTPUT_DIR = path.resolve("client/public/mallas-pdf");

const CURSOS_META: Array<{ key: string; nombre: string; archivo: string; esCuartoMedio?: boolean }> = [
  { key: "1b", nombre: "1.º Básico", archivo: "malla-1-basico.pdf" },
  { key: "2b", nombre: "2.º Básico", archivo: "malla-2-basico.pdf" },
  { key: "3b", nombre: "3.º Básico", archivo: "malla-3-basico.pdf" },
  { key: "4b", nombre: "4.º Básico", archivo: "malla-4-basico.pdf" },
  { key: "5b", nombre: "5.º Básico", archivo: "malla-5-basico.pdf" },
  { key: "6b", nombre: "6.º Básico", archivo: "malla-6-basico.pdf" },
  { key: "7b", nombre: "7.º Básico", archivo: "malla-7-basico.pdf" },
  { key: "8b", nombre: "8.º Básico", archivo: "malla-8-basico.pdf" },
  { key: "1m", nombre: "1.º Medio", archivo: "malla-1-medio.pdf" },
  { key: "2m", nombre: "2.º Medio", archivo: "malla-2-medio.pdf" },
  { key: "3m", nombre: "3.º Medio", archivo: "malla-3-medio.pdf" },
  { key: "4m", nombre: "4.º Medio", archivo: "malla-4-medio.pdf", esCuartoMedio: true },
];

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function numeroModulo(unidad: string): number {
  const m = unidad.match(/(\d+)/);
  if (!m) return 1;
  const n = Number(m[1]);
  return Math.min(4, Math.max(1, n));
}

function construirHtml(
  cursoNombre: string,
  asignaturas: AsignaturaMalla[],
  esCuartoMedio: boolean,
): string {
  const columnasMeses = esCuartoMedio
    ? [
        { mod: 1, meses: "Marzo y Abril", sub: "Módulo 1" },
        { mod: 2, meses: "Mayo y Junio", sub: "Módulo 2" },
        { mod: 3, meses: "Julio", sub: "Módulo 3" },
        { mod: 4, meses: "Agosto y Septiembre", sub: "Módulo 4" },
      ]
    : [
        { mod: 1, meses: "Marzo y Abril", sub: "Módulo 1" },
        { mod: 2, meses: "Mayo y Junio", sub: "Módulo 2" },
        { mod: 3, meses: "Julio y Agosto", sub: "Módulo 3" },
        { mod: 4, meses: "Septiembre y Octubre", sub: "Módulo 4" },
      ];

  const examenNota = esCuartoMedio
    ? "Exámenes Libres MINEDUC 2027 · 2.º Período (septiembre / octubre)"
    : "Exámenes Libres MINEDUC 2027 · 3.º Período (octubre)";

  const muchasAsignaturas = asignaturas.length >= 6;
  const fontSizeTd = muchasAsignaturas ? "8.4pt" : "9.2pt";
  const padTd = muchasAsignaturas ? "7px 9px" : "10px 11px";

  const filasHtml = asignaturas
    .map((asig) => {
      const porMod: Record<number, string[]> = { 1: [], 2: [], 3: [], 4: [] };
      for (const oa of asig.oas) {
        const m = numeroModulo(oa.unidad);
        porMod[m].push(oa.titulo);
      }

      const celdas = columnasMeses
        .map(({ mod }) => {
          const titulos = porMod[mod];
          if (!titulos.length) {
            return `<td class="celda-vacia">Repaso y consolidación</td>`;
          }
          const items = titulos.map((t) => `<li>${esc(t)}</li>`).join("");
          return `<td><ul class="lista-unidades">${items}</ul></td>`;
        })
        .join("");

      return `
        <tr>
          <td class="col-asig">
            <div class="asig-nombre">${esc(asig.nombre)}</div>
            <div class="asig-meta">${asig.oas.length} contenidos anuales</div>
          </td>
          ${celdas}
        </tr>
      `;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Malla Curricular 2027 · ${esc(cursoNombre)} · Barkley Instituto</title>
  <style>
    @page {
      size: letter landscape;
      margin: 12mm 13mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #14171F;
      background: #FFFFFF;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding-bottom: 10px;
      margin-bottom: 12px;
      border-bottom: 2px solid #1A4B8C;
    }
    .brand {
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #1A4B8C;
      margin-bottom: 3px;
    }
    .title {
      margin: 0;
      font-size: 19pt;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #14171F;
      line-height: 1.1;
    }
    .meta-der {
      text-align: right;
      font-size: 8.5pt;
      color: #5A6273;
      line-height: 1.45;
    }
    .meta-der strong {
      color: #14171F;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
    }
    thead th {
      background: #FAF8F5;
      border: 1px solid #E2DBD0;
      padding: 8px 10px;
      text-align: left;
      vertical-align: bottom;
    }
    thead th.th-asig {
      width: 15%;
      background: #1A4B8C;
      color: #FFFFFF;
      border-color: #1A4B8C;
    }
    .th-mes {
      font-size: 9.5pt;
      font-weight: 700;
      color: #1A4B8C;
      line-height: 1.2;
    }
    .th-sub {
      font-size: 7.5pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #6B7280;
      margin-top: 2px;
    }
    tbody td {
      border: 1px solid #E6E0D6;
      padding: ${padTd};
      vertical-align: top;
      font-size: ${fontSizeTd};
      line-height: 1.38;
    }
    tbody tr:nth-child(even) td:not(.col-asig) {
      background: #FCFBF8;
    }
    .col-asig {
      background: #F6F3ED !important;
      border-right: 2px solid #D8D0C2;
    }
    .asig-nombre {
      font-size: 9.5pt;
      font-weight: 700;
      color: #14171F;
      line-height: 1.25;
    }
    .asig-meta {
      font-size: 7.5pt;
      color: #6B7280;
      margin-top: 3px;
    }
    .lista-unidades {
      margin: 0;
      padding-left: 13px;
    }
    .lista-unidades li {
      margin-bottom: 3.5px;
      color: #1F2430;
    }
    .lista-unidades li:last-child {
      margin-bottom: 0;
    }
    .celda-vacia {
      color: #8A91A0;
      font-style: italic;
    }
    .footer {
      margin-top: 10px;
      padding-top: 7px;
      border-top: 1px solid #E6E0D6;
      display: flex;
      justify-content: space-between;
      font-size: 7.8pt;
      color: #6B7280;
    }
    .footer strong {
      color: #1A4B8C;
    }
  </style>
</head>
<body>
  <header class="header">
    <div>
      <div class="brand">Barkley Instituto · Planificación Anual 2027</div>
      <h1 class="title">Malla Curricular · ${esc(cursoNombre)}</h1>
    </div>
    <div class="meta-der">
      <div><strong>Inicio del año académico:</strong> 1 de marzo de 2027</div>
      <div>${esc(examenNota)}</div>
    </div>
  </header>

  <table>
    <thead>
      <tr>
        <th class="th-asig">
          <div style="font-size:9.5pt;font-weight:700;">Asignatura</div>
          <div style="font-size:7.3pt;opacity:0.85;margin-top:2px;">Temario oficial UCE</div>
        </th>
        ${columnasMeses
          .map(
            (c) => `
          <th>
            <div class="th-mes">${esc(c.meses)}</div>
            <div class="th-sub">${esc(c.sub)}</div>
          </th>`,
          )
          .join("")}
      </tr>
    </thead>
    <tbody>
      ${filasHtml}
    </tbody>
  </table>

  <footer class="footer">
    <div><strong>www.barkleyinstituto.cl</strong> · Colegio Online Chile · Preparación Exámenes Libres MINEDUC</div>
    <div>Avance modular progresivo · Aprobación de cada módulo con nota ≥ 70 %</div>
  </footer>
</body>
</html>`;
}

function main() {
  if (!fs.existsSync(CHROME_BIN)) {
    throw new Error(`No se encontró Google Chrome en ${CHROME_BIN}`);
  }
  const raw = JSON.parse(fs.readFileSync(INPUT_JSON, "utf8")) as Record<string, AsignaturaMalla[]>;
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "barkley-mallas-pdf-"));

  try {
    for (const curso of CURSOS_META) {
      const asignaturas = raw[curso.key];
      if (!asignaturas || !asignaturas.length) {
        console.warn(`Sin datos para ${curso.key}`);
        continue;
      }
      const html = construirHtml(curso.nombre, asignaturas, Boolean(curso.esCuartoMedio));
      const htmlPath = path.join(tmpDir, `${curso.key}.html`);
      const pdfPath = path.join(OUTPUT_DIR, curso.archivo);
      fs.writeFileSync(htmlPath, html, "utf8");

      execFileSync(
        CHROME_BIN,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-sandbox",
          "--no-pdf-header-footer",
          `--print-to-pdf=${pdfPath}`,
          `file://${htmlPath}`,
        ],
        { stdio: "pipe" },
      );

      const sizeKb = Math.round(fs.statSync(pdfPath).size / 1024);
      console.log(`OK · ${curso.archivo} (${curso.nombre}, ${asignaturas.length} asignaturas, ${sizeKb} KB)`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
