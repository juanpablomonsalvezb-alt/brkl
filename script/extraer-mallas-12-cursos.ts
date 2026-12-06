// Extrae las mallas curriculares oficiales de los 12 cursos (1.º Básico a 4.º Medio)
// desde los Temarios UCE MINEDUC 2026 locales y genera:
// 1) client/src/data/mallas/mallas-12-cursos.json (consumido por /mallas y /vortice/admin)
// 2) /Users/juanpablomonsalvez/Desktop/CLASES/... (árbol limpio de carpetas por curso/asignatura/módulo/contenido/recursos)
import fs from "node:fs";
import path from "node:path";

const TEMARIOS_DIR = path.resolve(process.cwd(), "docs/complementos-oficiales-2026/mineduc-temarios-examenes-libres");
const OUT_JSON = path.resolve(process.cwd(), "client/src/data/mallas/mallas-12-cursos.json");
const DESKTOP_CLASES = "/Users/juanpablomonsalvez/Desktop/CLASES";

interface ItemOaJson {
  oaCodigo: string;
  oaId?: string;
  semestre: "S1" | "S2";
  unidad: string;
  semanas: string;
  titulo: string;
  nucleoExamen: boolean;
  estado: "listo" | "pendiente";
}

interface AsignaturaJson {
  slug: string;
  nombre: string;
  oas: ItemOaJson[];
}

interface NivelConfig {
  orden: number;
  nivelId: string;
  nombre: string;
  carpeta: string;
  ciclo: "Educación Básica" | "Educación Media";
  esCuartoMedio?: boolean;
  archivo: string;
}

const NIVELES: NivelConfig[] = [
  { orden: 1, nivelId: "1b", nombre: "1.º Básico", carpeta: "01_1o_Basico", ciclo: "Educación Básica", archivo: "temario_basica_1deg_basico_uce_1.md" },
  { orden: 2, nivelId: "2b", nombre: "2.º Básico", carpeta: "02_2o_Basico", ciclo: "Educación Básica", archivo: "temario_basica_2deg_basico_uce_1.md" },
  { orden: 3, nivelId: "3b", nombre: "3.º Básico", carpeta: "03_3o_Basico", ciclo: "Educación Básica", archivo: "temario_basica_3deg_basico_uce_1.md" },
  { orden: 4, nivelId: "4b", nombre: "4.º Básico", carpeta: "04_4o_Basico", ciclo: "Educación Básica", archivo: "temario_basica_4deg_basico_uce_3.md" },
  { orden: 5, nivelId: "5b", nombre: "5.º Básico", carpeta: "05_5o_Basico", ciclo: "Educación Básica", archivo: "temario_basica_5deg_basico_uce_1.md" },
  { orden: 6, nivelId: "6b", nombre: "6.º Básico", carpeta: "06_6o_Basico", ciclo: "Educación Básica", archivo: "temario_basica_6deg_basico_uce_1.md" },
  { orden: 7, nivelId: "7b", nombre: "7.º Básico", carpeta: "07_7o_Basico", ciclo: "Educación Básica", archivo: "temario_basica_7deg_basico_uce_2.md" },
  { orden: 8, nivelId: "8b", nombre: "8.º Básico", carpeta: "08_8o_Basico", ciclo: "Educación Básica", archivo: "temario_basica_8deg_basico_uce_2.md" },
  { orden: 9, nivelId: "1m", nombre: "1.º Medio", carpeta: "09_1o_Medio", ciclo: "Educación Media", archivo: "temario_media_1deg_medio_uce_1.md" },
  { orden: 10, nivelId: "2m", nombre: "2.º Medio", carpeta: "10_2o_Medio", ciclo: "Educación Media", archivo: "temario_media_2deg_medio_uce_1.md" },
  { orden: 11, nivelId: "3m", nombre: "3.º Medio", carpeta: "11_3o_Medio", ciclo: "Educación Media", archivo: "temario_media_3deg_medio_uce_2.md" },
  { orden: 12, nivelId: "4m", nombre: "4.º Medio", carpeta: "12_4o_Medio", ciclo: "Educación Media", esCuartoMedio: true, archivo: "temario_media_4deg_medio_uce_2.md" },
];

const PATRONES_ASIGNATURA: Array<{ regex: RegExp; slug: string; nombre: string }> = [
  { regex: /^Lenguaje y Comunicaci[oó]n(?:\s|_|$)/i, slug: "lenguaje-y-comunicacion", nombre: "Lenguaje y Comunicación" },
  { regex: /^Lengua y Literatura(?:\s|_|$)/i, slug: "lengua-y-literatura", nombre: "Lengua y Literatura" },
  { regex: /^Matem[aá]tica(?:\s|_|$)/i, slug: "matematica", nombre: "Matemática" },
  { regex: /^Ciencias Naturales(?:\s|_|$)/i, slug: "ciencias-naturales", nombre: "Ciencias Naturales" },
  { regex: /^Ciencias para la [Cc]iudadan[ií]a(?:\s|_|$)/i, slug: "ciencias-para-la-ciudadania", nombre: "Ciencias para la Ciudadanía" },
  { regex: /^Historia,\s*Geograf[ií]a y Ciencias Sociales(?:\s|_|$)/i, slug: "historia", nombre: "Historia, Geografía y Ciencias Sociales" },
  { regex: /^Educaci[oó]n Ciudadana(?:\s|_|$)/i, slug: "educacion-ciudadana", nombre: "Educación Ciudadana" },
  { regex: /^Filosof[ií]a(?:\s|_|$)/i, slug: "filosofia", nombre: "Filosofía" },
  { regex: /^(?:Idioma Extranjero:\s*)?Ingl[eé]s(?:\s|_|$)/i, slug: "ingles", nombre: "Inglés" },
];

function limpiarTituloOa(raw: string): string {
  let s = raw
    .replace(/\s+/g, " ")
    .replace(/^[•\-–—\s:]+/, "")
    .replace(/—/g, "-")
    .trim();
  // Cortar antes de viñetas o sub-ítems muy largos
  const idxBullet = s.search(/[•●]|:\s*[-•]|(?:\s-\s[A-Z])/);
  if (idxBullet > 22) s = s.slice(0, idxBullet).trim();
  s = s.replace(/[:;.,]+$/, "").trim();
  if (s.length > 105) {
    const cut = s.slice(0, 105);
    const lastSpace = cut.lastIndexOf(" ");
    s = (lastSpace > 50 ? cut.slice(0, lastSpace) : cut).replace(/[:;.,]+$/, "").trim();
  }
  if (!s) return "Objetivo curricular MINEDUC";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function agruparEnModulos(rawOas: Array<{ oaCodigo: string; titulo: string }>): ItemOaJson[] {
  const n = rawOas.length;
  if (n === 0) return [];
  // Definir tamaño de módulo entre 2 y 4 contenidos (ideal 3-4)
  const numModulos = n <= 3 ? 1 : n <= 6 ? 2 : n <= 10 ? 3 : 4;
  const baseSize = Math.floor(n / numModulos);
  const extra = n % numModulos;
  const res: ItemOaJson[] = [];
  let cursor = 0;
  for (let m = 1; m <= numModulos; m++) {
    const count = baseSize + (m <= extra ? 1 : 0);
    const semestre: "S1" | "S2" = m <= Math.ceil(numModulos / 2) ? "S1" : "S2";
    const semanas =
      numModulos === 1
        ? "Sem. 1–15"
        : m === 1
          ? "Sem. 1–7"
          : m === 2
            ? "Sem. 8–15"
            : m === 3
              ? "Sem. 16–21"
              : "Sem. 22–27";
    for (let k = 0; k < count; k++) {
      const item = rawOas[cursor++];
      if (!item) break;
      res.push({
        oaCodigo: item.oaCodigo,
        semestre,
        unidad: `Módulo ${m}`,
        semanas,
        titulo: item.titulo,
        nucleoExamen: true,
        estado: "pendiente",
      });
    }
  }
  return res;
}

function inglesFallback(nivelNombre: string): ItemOaJson[] {
  const raw = [
    { oaCodigo: "OA 1", titulo: `Comprensión lectora y vocabulario cotidiano (${nivelNombre})` },
    { oaCodigo: "OA 5", titulo: "Lectura de textos informativos y narrativos breves en inglés" },
    { oaCodigo: "OA 9", titulo: "Estructuras gramaticales esenciales y tiempos verbales" },
    { oaCodigo: "OA 12", titulo: "Expresión escrita: oraciones, párrafos y descripción de contextos" },
  ];
  return agruparEnModulos(raw);
}

function parsearTemarioUce(filePath: string, nivel: NivelConfig): AsignaturaJson[] {
  const lines = fs.readFileSync(filePath, "utf8").split("\n");
  const secciones: Array<{ slug: string; nombre: string; startLine: number; endLine: number }> = [];

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (!l || l.length > 90) continue;
    // Ignorar líneas del índice o portada (antes de Página 3)
    if (i < 60) continue;
    for (const p of PATRONES_ASIGNATURA) {
      if (p.regex.test(l) && !/Decreto|evaluará|asignaturas mencionadas|en las asignaturas/i.test(l)) {
        // Evitar duplicados consecutivos de la misma asignatura (encabezados repetidos)
        const ultima = secciones[secciones.length - 1];
        if (!ultima || ultima.slug !== p.slug) {
          secciones.push({ slug: p.slug, nombre: p.nombre, startLine: i, endLine: lines.length });
        }
        break;
      }
    }
  }

  for (let i = 0; i < secciones.length - 1; i++) {
    secciones[i].endLine = secciones[i + 1].startLine;
  }

  const resultado: AsignaturaJson[] = [];

  for (const sec of secciones) {
    const chunk = lines.slice(sec.startLine, sec.endLine);
    const rawOas: Array<{ oaCodigo: string; titulo: string }> = [];
    const vistos = new Set<string>();

    for (let i = 0; i < chunk.length; i++) {
      const l = chunk[i].trim();
      const m = l.match(/^(?:Objetivo de Aprendizaje\s*(?:N°|Nº|N\.)?\s*(\d+)|OA\s*(\d+))\b\s*[:.\-–—]?\s*(.*)$/i);
      if (!m) continue;
      const num = m[1] ?? m[2];
      const codigo = `OA ${num}`;
      if (vistos.has(codigo)) continue;
      vistos.add(codigo);

      // Juntar las siguientes líneas del enunciado del OA hasta encontrar otro OA, indicador (-) o página
      const partes = [m[3] || ""];
      for (let j = i + 1; j < Math.min(i + 10, chunk.length); j++) {
        const nxt = chunk[j].trim();
        if (!nxt) continue;
        if (/^(?:Objetivo de Aprendizaje|OA\s*\d+|## Página|Temario |Indicadores de|-|•)/i.test(nxt)) break;
        if (/^\d+\s+de\s+\d+$/.test(nxt)) break;
        partes.push(nxt);
        if (partes.join(" ").length > 140) break;
      }
      rawOas.push({ oaCodigo: codigo, titulo: limpiarTituloOa(partes.join(" ")) });
    }

    if (rawOas.length > 0) {
      resultado.push({ slug: sec.slug, nombre: sec.nombre, oas: agruparEnModulos(rawOas) });
    } else if (sec.slug === "ingles") {
      resultado.push({ slug: "ingles", nombre: "Inglés", oas: inglesFallback(nivel.nombre) });
    }
  }

  // En 5.ºB a 4.ºM asegurar Inglés si el temario lo tenía en formato tabla sin OA numerado
  if (nivel.orden >= 5 && !resultado.some((a) => a.slug === "ingles")) {
    resultado.push({ slug: "ingles", nombre: "Inglés", oas: inglesFallback(nivel.nombre) });
  }

  return resultado;
}

function sanitizarNombreCarpeta(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s\-]/g, "")
    .trim()
    .replace(/\s+/g, "_")
    .slice(0, 60)
    .replace(/_+$/, "");
}

// Malla curada de 5.º Básico (mantiene exactamente los 25 capítulos ya publicados con su oaId)
const MALLA_5B_CURADA: AsignaturaJson[] = [
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 1", oaId: "mat-5b-oa1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–4", titulo: "Números naturales hasta la centena de millón y valor posicional", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "mat-5b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 5–6", titulo: "Multiplicación de números naturales (2 dígitos por 2 dígitos)", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "mat-5b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 7–8", titulo: "División con dividendos de 3 dígitos y divisores de 1 dígito", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "mat-5b-oa6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 9–10", titulo: "Resolución de problemas con las cuatro operaciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "oa7", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 11–15", titulo: "Fracciones propias, equivalentes y comparación", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "oa8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 11–15", titulo: "Fracciones impropias y números mixtos", nucleoExamen: false, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "oa10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 11–15", titulo: "De fracciones (denom. 2, 4, 5 y 10) a números decimales", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "oa11", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 11–15", titulo: "Comparar y ordenar decimales hasta la milésima", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "mat-5b-oa12", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 11–15", titulo: "Adición y sustracción de números decimales", nucleoExamen: false, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "oa13", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 11–15", titulo: "Problemas con sumas y restas de fracciones y decimales", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "mat-5b-oa14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–17", titulo: "Patrones y reglas en sucesiones numéricas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "mat-5b-oa15", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 18–19", titulo: "Ecuaciones e inecuaciones de un paso", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 17", oaId: "mat-5b-oa17", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 20–21", titulo: "Figuras 2D y 3D: aristas, caras, paralelas y perpendiculares", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 18", oaId: "mat-5b-oa18", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 22", titulo: "Congruencia y transformaciones isométricas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 19", oaId: "mat-5b-oa19", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 23", titulo: "Medición y conversión de longitudes (mm, cm, m, km)", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 22", oaId: "mat-5b-oa22", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 24–25", titulo: "Áreas de triángulos, paralelogramos y trapecios", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 23", oaId: "mat-5b-oa23", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 26", titulo: "Promedio aritmético de datos e interpretación", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 24 y 26", oaId: "mat-5b-oa24", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 27", titulo: "Probabilidad de eventos, tablas y gráficos de barras/líneas", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "lenguaje-y-comunicacion",
    nombre: "Lenguaje y Comunicación",
    oas: [
      { oaCodigo: "OA 3", oaId: "len-5b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–4", titulo: "Comprensión de narraciones: personajes, ambiente y conflicto", nucleoExamen: false, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "len-5b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 5–7", titulo: "Análisis profundo de narraciones y lenguaje figurado", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "len-5b-oa6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 8–10", titulo: "Lectura de textos informativos: idea principal, hechos y opiniones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "len-5b-oa5", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 11–15", titulo: "Comprensión de poemas: verso, estrofa, rima y figuras literarias", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "len-5b-oa7", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–20", titulo: "Evaluación crítica de información en diversos textos y fuentes", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "len-5b-oa14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 21–23", titulo: "Escritura creativa de narraciones con estructura y conectores", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "len-5b-oa15", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 24–27", titulo: "Escritura de artículos informativos organizados por subtemas", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 12", oaId: "cie-5b-oa12", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–4", titulo: "La hidrósfera: distribución del agua dulce y salada en la Tierra", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "cie-5b-oa14", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 5–8", titulo: "Actividad humana y cuidado de las reservas de agua", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 1", oaId: "cie-5b-oa1", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 9–12", titulo: "Organización de los seres vivos: célula, tejidos, órganos y sistemas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "cie-5b-oa5", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 13–15", titulo: "Alimentación saludable, nutrientes y pirámide alimentaria", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "cie-5b-oa6", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–19", titulo: "Efectos nocivos del cigarrillo en el sistema respiratorio y circulatorio", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "cie-5b-oa7", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 20–23", titulo: "Microorganismos beneficiosos y dañinos (bacterias, hongos y virus)", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "cie-5b-oa10", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 24–27", titulo: "Electricidad, circuitos eléctricos simples, conductores y aislantes", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 9", oaId: "his-5b-oa9", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–4", titulo: "Las cinco grandes zonas naturales de Chile y su relieve", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "his-5b-oa10", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 5–8", titulo: "Recursos naturales de Chile y desarrollo sustentable", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 2", oaId: "his-5b-oa2", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 9–12", titulo: "Proceso de conquista de América y Chile", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "his-5b-oa3", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 13–15", titulo: "Impacto y consecuencias de la conquista para indígenas y europeos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "his-5b-oa6", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–19", titulo: "La Colonia en América y Chile: economía, sociedad y mestizaje", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "his-5b-oa7", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 20–22", titulo: "Relaciones fronterizas, Parlamento y vida cotidiana colonial", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "his-5b-oa13", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 23–25", titulo: "Derechos de las personas e instituciones que los resguardan", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "his-5b-oa14", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 26–27", titulo: "Derechos, deberes ciudadanos y participación en comunidad", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    oas: [
      { oaCodigo: "OA 1", oaId: "ing-5b-oa1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–4", titulo: "Traveling: medios de transporte, lugares y by / on foot", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "ing-5b-oa12", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 5–7", titulo: "Describing places: There is / There are (singular y plural)", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "ing-5b-oa5", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–11", titulo: "The Place Where I Live: partes de la casa y preposiciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "ing-5b-oa13", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 12–15", titulo: "Daily routines and neighborhood: presente simple y rutinas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "ing-5b-oa6", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–19", titulo: "What We Eat: vocabulario de alimentos, likes / dislikes", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "ing-5b-oa14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 20–22", titulo: "Healthy habits: countable / uncountable y some / any", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "ing-5b-oa7", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 23–25", titulo: "What's the Weather Like?: clima, estaciones y vestimenta", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "ing-5b-oa15", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 26–27", titulo: "Reading & Writing Review: comprensión lectora Examen Libre", nucleoExamen: true, estado: "listo" },
    ],
  },
];

// Malla curada de 4.º Básico: cada guía publicada agrega su oaId y pasa a "listo".
const MALLA_4B_CURADA: AsignaturaJson[] = [
  {
    slug: "lenguaje-y-comunicacion",
    nombre: "Lenguaje y Comunicación",
    oas: [
      { oaCodigo: "OA 4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Profundizar su comprensión de las narraciones leídas", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Comprender poemas adecuados al nivel e interpretar el lenguaje figurado presente en ellos", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 6", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Leer y comprender textos no literarios (cartas, biografías, relatos históricos, instrucciones, libros y", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 17", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir, revisar y editar sus textos para satisfacer un propósito y transmitir sus ideas con claridad", nucleoExamen: true, estado: "pendiente" },
    ],
  },
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Representar y describir números del 0 al 10 000", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar que comprenden la adición y la sustracción de números hasta 1 000", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar que comprenden la multiplicación de números de tres dígitos por números de un dígito", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar que comprenden la división con dividendos de dos dígitos y divisores de un dígito", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 7", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Resolver problemas rutinarios y no rutinarios en contextos cotidianos, que incluyan dinero", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Demostrar que comprende las fracciones con denominadores 100, 12, 10, 8, 6, 5, 4, 3, 2", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 9", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Resolver adiciones y sustracciones de fracciones con igual denominador (denominadores 100, 12, 10, 8, 6", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 13", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Identificar y describir patrones numéricos en tablas que involucren una operación, de manera manual y/o", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Resolver ecuaciones e inecuaciones de un paso que involucren adiciones y sustracciones, comprobando los", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 17", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Demostrar que comprenden una línea de simetría", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 18", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Trasladar, rotar y reflejar figuras 2D", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 22", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Medir longitudes con unidades estandarizadas (m, cm) y realizar transformaciones entre estas unidades (m", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 23", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Demostrar que comprenden el concepto de área de un rectángulo y de un cuadrado", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 27", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Leer e interpretar pictogramas y gráficos de barra simple con escala y comunicar sus conclusiones", nucleoExamen: true, estado: "pendiente" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Reconocer, por medio de la exploración, que un ecosistema está compuesto por elementos vivos (animales", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Observar y comparar adaptaciones de plantas y animales para sobrevivir en los ecosistemas en relación", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Dar ejemplos de cadenas alimentarias, identificando la función de los organismos productores", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 6", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Explicar, con apoyo de modelos, el movimiento del cuerpo, considerando la acción coordinada de músculos", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 7", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Identificar estructuras del sistema nervioso y describir algunas de sus funciones, como", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Comparar los tres estados de la materia (sólido, líquido y gaseoso) en relación con criterios como la", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 15", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Describir por medio de modelos, que la Tierra tiene una estructura de capas (corteza, manto y núcleo)", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Explicar los cambios de la superficie de la Tierra a partir de la interacción de sus capas y los", nucleoExamen: true, estado: "pendiente" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar y comparar las principales características de las civilizaciones americanas (mayas, aztecas e", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 8", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Describir distintos paisajes del continente americano, considerando climas, ríos, población, idiomas", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 9", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Reconocer y ubicar los principales recursos naturales de América, considerando su distribución", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 10", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Comparar, mediante la observación en imágenes, mapas y otras fuentes, paisajes de su región con paisajes", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 11", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Distinguir algunos actores de la organización política y democrática de Chile, como Presidente", nucleoExamen: true, estado: "pendiente" },
      { oaCodigo: "OA 12", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Reconocer sus principales derechos en situaciones de la vida cotidiana, como el derecho a la educación", nucleoExamen: true, estado: "pendiente" },
    ],
  },
];

// Malla curada de 6.º Básico: cada guía publicada agrega su oaId y pasa a "listo".
const MALLA_6B_CURADA: AsignaturaJson[] = [
  {
    slug: "lenguaje-y-comunicacion",
    nombre: "Lenguaje y Comunicación",
    oas: [
      { oaCodigo: "OA 4", oaId: "len-6b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar narraciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "len-6b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar poemas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "len-6b-oa6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Textos no literarios", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "len-6b-oa7", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Evaluar información", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "len-6b-oa14", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir narraciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "len-6b-oa15", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Artículos informativos", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 2", oaId: "mat-6b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Las cuatro operaciones en problemas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "mat-6b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Razones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "mat-6b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Porcentajes", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "mat-6b-oa5", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Fracciones y números mixtos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "mat-6b-oa8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Sumar y restar fracciones y mixtos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "mat-6b-oa11", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Ecuaciones de primer grado", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "mat-6b-oa16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Ángulos entre rectas que se cortan", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 18", oaId: "mat-6b-oa18", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Área de cubos y paralelepípedos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 19", oaId: "mat-6b-oa19", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Volumen de cubos y paralelepípedos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 23", oaId: "mat-6b-oa23", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Tendencias en experimentos aleatorios", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 24", oaId: "mat-6b-oa24", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Gráficos de barra doble y circulares", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 1", oaId: "cie-6b-oa1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Fotosíntesis: qué necesitan las plantas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 2", oaId: "cie-6b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Cadenas y redes alimentarias", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "cie-6b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Cambios de la pubertad", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "cie-6b-oa6", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Actividad física e higiene", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "cie-6b-oa8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "La energía y sus transformaciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "cie-6b-oa11", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Recursos energéticos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "cie-6b-oa13", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Cambios de estado de la materia", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "cie-6b-oa16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Capas de la Tierra", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 18", oaId: "cie-6b-oa18", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "La erosión y sus consecuencias", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 1", oaId: "his-6b-oa1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Antecedentes de la independencia americana", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 2", oaId: "his-6b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "El proceso de independencia de Chile", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "his-6b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "La organización de la república", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "his-6b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "El territorio chileno en el siglo XIX", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "his-6b-oa7", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "La democratización en el siglo XX", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "his-6b-oa8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Quiebre, dictadura y recuperación de la democracia", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 9", oaId: "his-6b-oa9", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Continuidades y cambios en Chile reciente", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "his-6b-oa11", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Las regiones de Chile", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "his-6b-oa12", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Los ambientes naturales de Chile", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "his-6b-oa15", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "La organización democrática de Chile", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "his-6b-oa16", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "La Constitución Política de Chile", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 17", oaId: "his-6b-oa17", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Los derechos de las personas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 18", oaId: "his-6b-oa18", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Deberes y responsabilidades", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    oas: [
      { oaCodigo: "OA 5", oaId: "ing-6b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Leer textos informativos simples", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "ing-6b-oa6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Comprender distintos tipos de texto", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "ing-6b-oa8", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Reaccionar a lo que lees", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "ing-6b-oa14", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir siguiendo un modelo", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "ing-6b-oa15", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir para comunicar", nucleoExamen: true, estado: "listo" },
    ],
  },
];

const todasMallas: Record<string, AsignaturaJson[]> = {};
let totalContenidos = 0;
let totalCarpetasContenidos = 0;

fs.rmSync(DESKTOP_CLASES, { recursive: true, force: true });
fs.mkdirSync(DESKTOP_CLASES, { recursive: true });

for (const nivel of NIVELES) {
  const asignaturas =
    nivel.nivelId === "5b"
      ? MALLA_5B_CURADA
      : nivel.nivelId === "4b"
      ? MALLA_4B_CURADA
      : nivel.nivelId === "6b"
      ? MALLA_6B_CURADA
      : parsearTemarioUce(path.join(TEMARIOS_DIR, nivel.archivo), nivel);

  todasMallas[nivel.nivelId] = asignaturas;

  const nivelDir = path.join(DESKTOP_CLASES, nivel.carpeta);
  fs.mkdirSync(nivelDir, { recursive: true });

  asignaturas.forEach((asig, idxAsig) => {
    const asigFolder = `${String(idxAsig + 1).padStart(2, "0")}_${sanitizarNombreCarpeta(asig.nombre)}`;
    const asigDir = path.join(nivelDir, asigFolder);
    fs.mkdirSync(asigDir, { recursive: true });

    // Agrupar contenidos por módulo
    const porModulo = new Map<string, ItemOaJson[]>();
    for (const oa of asig.oas) {
      const arr = porModulo.get(oa.unidad) ?? [];
      arr.push(oa);
      porModulo.set(oa.unidad, arr);
    }

    for (const [nombreMod, items] of porModulo.entries()) {
      const modFolder = sanitizarNombreCarpeta(nombreMod);
      const modDir = path.join(asigDir, modFolder);
      fs.mkdirSync(modDir, { recursive: true });

      items.forEach((item, idxItem) => {
        const contFolder = `${String(idxItem + 1).padStart(2, "0")}_${sanitizarNombreCarpeta(item.titulo)}`;
        const contDir = path.join(modDir, contFolder);
        for (const sub of ["video", "podcast", "presentaciones", "infografia"]) {
          fs.mkdirSync(path.join(contDir, sub), { recursive: true });
        }
        totalCarpetasContenidos++;
      });
    }
    totalContenidos += asig.oas.length;
  });

  const sumNivel = asignaturas.reduce((s, a) => s + a.oas.length, 0);
  console.log(`${nivel.carpeta}: ${asignaturas.length} asignaturas, ${sumNivel} contenidos`);
}

fs.writeFileSync(OUT_JSON, JSON.stringify(todasMallas, null, 2), "utf8");
console.log(`\nJSON generado: ${OUT_JSON} (${totalContenidos} contenidos en 12 cursos)`);
console.log(`Árbol creado en Escritorio: ${DESKTOP_CLASES} (${totalCarpetasContenidos} carpetas de contenido × 4 carpetas de recursos = ${totalCarpetasContenidos * 4} subcarpetas)`);
