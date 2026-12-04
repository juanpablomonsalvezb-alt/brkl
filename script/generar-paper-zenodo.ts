import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const MALLAS_JSON = path.resolve("client/src/data/mallas/mallas-12-cursos.json");
const OUT_DIR = path.resolve("media-vortice");
const OUT_PDF = path.join(OUT_DIR, "paper-zenodo-examenes-libres-chile-2027.pdf");

interface OaItem {
  oaCodigo: string;
  unidad: string;
  titulo: string;
}
interface Asig {
  slug: string;
  nombre: string;
  oas: OaItem[];
}

function main() {
  const raw = JSON.parse(fs.readFileSync(MALLAS_JSON, "utf8")) as Record<string, Asig[]>;
  const orden = [
    ["1b", "1.º Básico"], ["2b", "2.º Básico"], ["3b", "3.º Básico"], ["4b", "4.º Básico"],
    ["5b", "5.º Básico"], ["6b", "6.º Básico"], ["7b", "7.º Básico"], ["8b", "8.º Básico"],
    ["1m", "1.º Medio"], ["2m", "2.º Medio"], ["3m", "3.º Medio"], ["4m", "4.º Medio"],
  ];

  let totalContenidos = 0;
  const filasTabla = orden.map(([k, label]) => {
    const asigs = raw[k] ?? [];
    const nCont = asigs.reduce((acc, a) => acc + a.oas.length, 0);
    totalContenidos += nCont;
    const nombres = asigs.map((a) => a.nombre).join(", ");
    return `<tr><td><strong>${label}</strong></td><td style="text-align:center;">${asigs.length}</td><td style="text-align:center;">${nCont}</td><td>${nombres}</td></tr>`;
  }).join("");

  const html = `<!DOCTYPE html>
<html lang="es-CL">
<head>
  <meta charset="UTF-8" />
  <title>Validación de Estudios y Educación Escolar Asincrónica en Chile (2026-2027)</title>
  <style>
    @page { size: letter portrait; margin: 18mm 20mm; }
    * { box-sizing: border-box; }
    body {
      font-family: Georgia, "Times New Roman", serif;
      color: #181C24;
      line-height: 1.58;
      font-size: 10.5pt;
      margin: 0;
    }
    .top-meta {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 8.5pt;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #1A4B8C;
      border-bottom: 1.5px solid #1A4B8C;
      padding-bottom: 6px;
      margin-bottom: 18px;
      display: flex;
      justify-content: space-between;
    }
    h1 {
      font-size: 18.5pt;
      line-height: 1.22;
      color: #111827;
      margin: 0 0 10px;
    }
    .authors {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 9.5pt;
      color: #4B5563;
      margin-bottom: 18px;
    }
    .abstract {
      background: #F8F7F4;
      border-left: 3.5px solid #1A4B8C;
      padding: 13px 16px;
      margin-bottom: 20px;
      font-size: 9.8pt;
      text-align: justify;
    }
    .abstract h2 {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 9pt;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #1A4B8C;
      margin: 0 0 6px;
    }
    h2.sec {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 12pt;
      color: #1A4B8C;
      margin: 20px 0 8px;
      border-bottom: 1px solid #E5E7EB;
      padding-bottom: 3px;
    }
    p {
      margin: 0 0 10px;
      text-align: justify;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 16px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 8.3pt;
    }
    th, td {
      border: 1px solid #D1D5DB;
      padding: 6px 8px;
      vertical-align: top;
    }
    th {
      background: #F3F4F6;
      color: #111827;
      font-weight: 700;
      text-align: left;
    }
    .refs {
      font-size: 9pt;
      color: #374151;
    }
    .refs li {
      margin-bottom: 6px;
    }
    .footer-note {
      margin-top: 20px;
      padding-top: 8px;
      border-top: 1px solid #D1D5DB;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 8.5pt;
      color: #6B7280;
    }
    a { color: #1A4B8C; text-decoration: none; }
  </style>
</head>
<body>
  <div class="top-meta">
    <span>Informe Técnico Educativo · Educación Escolar Chile</span>
    <span>Edición 2026-2027</span>
  </div>

  <h1>Validación de Estudios (Exámenes Libres MINEDUC) y Educación Escolar Asincrónica en Chile: Análisis Curricular de 1.º Básico a 4.º Medio (2026-2027)</h1>

  <div class="authors">
    <strong>Unidad Académica, Barkley Instituto</strong> · Santiago, Chile · Contacto: admisiones@barkleyinstituto.cl · Web: <a href="https://www.barkleyinstituto.cl/">https://www.barkleyinstituto.cl/</a>
  </div>

  <div class="abstract">
    <h2>Resumen (Abstract)</h2>
    Este informe técnico analiza la estructura curricular oficial vigente del sistema de Validación de Estudios para menores de 18 años en Chile (conocido como Exámenes Libres del Ministerio de Educación) desde 1.º Básico hasta 4.º Medio. A partir del mapeo directo de los temarios oficiales de la Unidad de Currículum y Evaluación (UCE), se contabilizan <strong>${totalContenidos} contenidos curriculares priorizados</strong> distribuidos en los 12 niveles escolares. Asimismo, se examinan los tres períodos oficiales de rendición, las causas frecuentes de reprobación en el estudio autodidacta sin estructura y el impacto del modelo de Aprendizaje por Dominio (Mastery Learning) con umbral de aprobación modular de 70 % en entornos 100 % asincrónicos y accesibles (Diseño Universal para el Aprendizaje).
    <br /><br />
    <strong>Palabras clave:</strong> Exámenes Libres Chile, MINEDUC, Educación Online Asincrónica, Homeschool Chile, Aprendizaje por Dominio, Diseño Universal para el Aprendizaje (DUA), Currículum 2027.
  </div>

  <h2 class="sec">1. Marco Normativo y Estructura de Períodos MINEDUC</h2>
  <p>En Chile, la validación de estudios para menores de 18 años constituye un mecanismo legal administrado por el Ministerio de Educación (MINEDUC) que permite certificar cualquier curso entre 1.º de Enseñanza Básica y 4.º de Enseñanza Media sin asistencia presencial a un establecimiento tradicional. La inscripción y rendición son gratuitas a través del portal oficial Ayuda MINEDUC, y la certificación emitida posee exactamente la misma validez legal ante instituciones de educación superior y el DEMRE (PAES) que la escolaridad regular.</p>
  <p>La planificación anual oficial distingue tres ventanas de evaluación: (a) <strong>1.º Período</strong> (primera quincena de junio), abierto a todos los niveles y estudiantes con Necesidades Educativas Especiales (NEE); (b) <strong>2.º Período</strong> (fines de septiembre e inicios de octubre), orientado prioritariamente a <strong>4.º Medio</strong> y estudiantes con NEE para asegurar la emisión oportuna de la Licencia de Enseñanza Media previa a la PAES; y (c) <strong>3.º Período</strong> (segunda quincena de octubre), correspondiente al cierre del año escolar regular de 1.º Básico a 3.º Medio.</p>

  <h2 class="sec">2. Mapeo Curricular Completo (1.º Básico a 4.º Medio)</h2>
  <p>El análisis exhaustivo de los temarios oficiales de la Unidad de Currículum y Evaluación (UCE) revela una carga total de <strong>${totalContenidos} contenidos evaluables</strong> a lo largo de la trayectoria escolar obligatoria de 12 años. La Tabla 1 sintetiza la distribución por nivel educativo y asignaturas oficiales:</p>

  <table>
    <thead>
      <tr>
        <th style="width:15%;">Nivel</th>
        <th style="width:12%;text-align:center;">Asignaturas</th>
        <th style="width:13%;text-align:center;">Contenidos</th>
        <th>Asignaturas evaluadas por el MINEDUC</th>
      </tr>
    </thead>
    <tbody>
      ${filasTabla}
    </tbody>
  </table>

  <h2 class="sec">3. Brechas del Estudio Autodidacta y Modelo de Aprendizaje por Dominio</h2>
  <p>La evidencia práctica en familias homeschool y estudiantes deportistas o neurodivergentes (TEA, TDAH, dislexia) muestra que el principal factor de riesgo frente al Examen Libre no es la falta de capacidad del estudiante, sino la <strong>ausencia de secuenciación modular y verificación periódica</strong>. Cuando un estudiante acumula vacíos conceptuales entre marzo y agosto, la preparación intensiva de última hora en septiembre resulta insuficiente.</p>
  <p>Frente a este escenario, la literatura internacional de Aprendizaje por Dominio (Bloom, 1968; modelos contemporáneos como Khan Academy e IXL) respalda tres principios operativos implementados en la plataforma educativa <strong>Vórtice de Barkley Instituto</strong>:</p>
  <p><strong>1. Progresión modular con umbral superior al mínimo legal:</strong> cada asignatura se organiza en cuatro módulos secuenciales (marzo a octubre). Mientras el estándar mínimo de aprobación del Examen Libre MINEDUC se ubica en 60 %, el modelo modular exige aprobar cada evaluación de cierre con <strong>70 % o más</strong> para desbloquear el módulo siguiente, reduciendo el arrastre de vacíos.</p>
  <p><strong>2. Diseño Universal para el Aprendizaje (DUA) en formato 100 % asincrónico:</strong> la eliminación de clases sincrónicas obligatorias evita la fatiga por pantalla y permite estudiar en horarios compatibles con terapias, deportes de alto rendimiento o turnos laborales familiares. Cada contenido se ofrece en múltiples formatos (guía editorial interactiva con modos Día, Sepia y Noche, lectura en voz alta, video, audio/podcast, infografía y práctica con pistas graduadas).</p>
  <p><strong>3. Transparencia curricular para las familias:</strong> poner a disposición de los apoderados la planificación anual completa mes a mes (disponible de forma abierta en <a href="https://www.barkleyinstituto.cl/mallas">barkleyinstituto.cl/mallas</a> y en formato PDF descargable por curso para el año académico 2027) reduce la incertidumbre y facilita el acompañamiento familiar.</p>

  <h2 class="sec">4. Conclusiones y Recursos Abiertos 2027</h2>
  <p>La educación escolar online asincrónica en Chile ha evolucionado desde modelos informales basados en archivos sueltos hacia arquitecturas pedagógicas estructuradas, medibles y accesibles. La combinación de alineación estricta al temario UCE del MINEDUC, evaluación modular con exigencia del 70 % y accesibilidad multimodal permite atender con rigor académico a familias de las 16 regiones de Chile.</p>

  <h2 class="sec">Referencias y Recursos Oficiales</h2>
  <ol class="refs">
    <li>Ministerio de Educación de Chile (MINEDUC). <em>Validación de Estudios para Menores de 18 Años y Temarios Oficiales UCE</em>. Disponible en: https://www.ayudamineduc.cl/</li>
    <li>Bloom, B. S. (1968). <em>Learning for Mastery</em>. Evaluation Comment, UCLA CSEIP, 1(2).</li>
    <li>CAST (2024). <em>Universal Design for Learning Guidelines version 3.0</em>.</li>
    <li>Barkley Instituto (2026). <em>Mallas Curriculares Interactivas y PDFs Descargables 2027 (1.º Básico a 4.º Medio)</em>. Disponible en: https://www.barkleyinstituto.cl/mallas</li>
    <li>Barkley Instituto (2026). <em>Guía de Exámenes Libres MINEDUC 2027 y Cobertura Regional en Chile</em>. Disponible en: https://www.barkleyinstituto.cl/colegio-online-chile/</li>
  </ol>

  <div class="footer-note">
    Documento de acceso abierto (CC BY 4.0) · Publicado por Barkley Instituto (https://www.barkleyinstituto.cl/) · Admisión Escolar Online 2027, Chile.
  </div>
</body>
</html>`;

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "barkley-zenodo-"));
  try {
    const htmlPath = path.join(tmpDir, "paper.html");
    fs.writeFileSync(htmlPath, html, "utf8");
    execFileSync(
      CHROME_BIN,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        `--print-to-pdf=${OUT_PDF}`,
        `file://${htmlPath}`,
      ],
      { stdio: "pipe" },
    );
    const kb = Math.round(fs.statSync(OUT_PDF).size / 1024);
    console.log(`OK · Paper Zenodo generado en ${OUT_PDF} (${kb} KB, ${totalContenidos} contenidos mapeados)`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
