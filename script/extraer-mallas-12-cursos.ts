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
      { oaCodigo: "OA 4", oaId: "len-4b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Comprender narraciones a fondo", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "len-4b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Poemas y lenguaje figurado", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "len-4b-oa6", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Textos no literarios", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 17", oaId: "len-4b-oa17", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir, revisar y editar", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 1", oaId: "mat-4b-oa1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Números hasta 10 000", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "mat-4b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Sumas y restas hasta 1 000", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "mat-4b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Multiplicar tres cifras por una cifra", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "mat-4b-oa6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "División por una cifra", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "mat-4b-oa7", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Problemas con dinero", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "mat-4b-oa8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Fracciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 9", oaId: "mat-4b-oa9", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Sumar y restar fracciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "mat-4b-oa13", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Patrones numéricos en tablas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "mat-4b-oa14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Ecuaciones e inecuaciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 17", oaId: "mat-4b-oa17", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Línea de simetría", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 18", oaId: "mat-4b-oa18", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Trasladar, reflejar y rotar", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 22", oaId: "mat-4b-oa22", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Longitudes: metros y centímetros", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 23", oaId: "mat-4b-oa23", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Área de rectángulos y cuadrados", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 27", oaId: "mat-4b-oa27", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Pictogramas y gráficos de barras", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 1", oaId: "cie-4b-oa1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Elementos vivos y no vivos del ecosistema", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 2", oaId: "cie-4b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Adaptaciones de plantas y animales", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "cie-4b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Cadenas alimentarias", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "cie-4b-oa6", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Sistema locomotor y movimiento", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "cie-4b-oa7", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Sistema nervioso", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "cie-4b-oa10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Estados de la materia", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "cie-4b-oa15", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Capas de la Tierra", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "cie-4b-oa16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Placas, sismos, tsunamis y volcanes", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 4", oaId: "his-4b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Mayas, aztecas e incas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "his-4b-oa8", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Paisajes de América", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 9", oaId: "his-4b-oa9", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Recursos naturales de América", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "his-4b-oa10", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Comparar paisajes de mi región y de América", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "his-4b-oa11", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Autoridades de Chile", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "his-4b-oa12", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Derechos en la vida cotidiana", nucleoExamen: true, estado: "listo" },
    ],
  },
];

// Malla curada de 3.º Básico: cada guía publicada agrega su oaId y pasa a "listo".
const MALLA_3B_CURADA: AsignaturaJson[] = [
  {
    slug: "lenguaje-y-comunicacion",
    nombre: "Lenguaje y Comunicación",
    oas: [
      { oaCodigo: "OA 4", oaId: "len-3b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Comprender narraciones a fondo", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "len-3b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Poemas y lenguaje figurado", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "len-3b-oa6", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Textos no literarios", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 17", oaId: "len-3b-oa17", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir, revisar y editar", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 2", oaId: "mat-3b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Leer y representar números hasta 1 000", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "mat-3b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Comparar y ordenar hasta 1 000", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "mat-3b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Unidades, decenas y centenas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "mat-3b-oa6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Sumar y restar hasta 1 000", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "mat-3b-oa8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Tablas de multiplicar hasta 10", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 9", oaId: "mat-3b-oa9", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "División con las tablas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "mat-3b-oa10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Problemas con dinero", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "mat-3b-oa11", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Fracciones de uso común", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "mat-3b-oa12", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Patrones numéricos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "mat-3b-oa15", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Figuras 3D y 2D", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 21", oaId: "mat-3b-oa21", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Perímetro", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 22", oaId: "mat-3b-oa22", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Peso en gramos y kilogramos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 25", oaId: "mat-3b-oa25", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Pictogramas y gráficos de barras", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 2", oaId: "cie-3b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Observar, registrar e identificar variadas plantas de nuestro país, incluyendo vegetales autóctonos y", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "cie-3b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Describir la importancia de las plantas para los seres vivos, el ser humano y el medio ambiente (por", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "cie-3b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Explicar la importancia de usar adecuadamente los recursos, proponiendo acciones y construyendo", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "cie-3b-oa6", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Clasificar los alimentos, distinguiendo sus efectos sobre la salud y proponer hábitos alimenticios", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "cie-3b-oa10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Investigar experimentalmente y explicar las características del sonido; por ejemplo: viaja en todas las", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "cie-3b-oa11", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Describir las características de algunos de los componentes del Sistema Solar (Sol, planetas, lunas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "cie-3b-oa12", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Explicar, por medio de modelos, los movimientos de rotación y traslación, considerando sus efectos en la", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 3", oaId: "his-3b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Legado de griegos y romanos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "his-3b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Modos de vida: Antigüedad y hoy", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "his-3b-oa7", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Continentes, océanos y líneas imaginarias", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "his-3b-oa8", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Zonas climáticas", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "his-3b-oa14", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Derechos de niñas y niños", nucleoExamen: true, estado: "listo" },
    ],
  },
];

// Malla curada de 7.º Básico: cada guía publicada agrega su oaId y pasa a "listo".
const MALLA_7B_CURADA: AsignaturaJson[] = [
  {
    slug: "lengua-y-literatura",
    nombre: "Lengua y Literatura",
    oas: [
      { oaCodigo: "OA 3", oaId: "len-7b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar las narraciones leídas para enriquecer su comprensión, considerando, cuando sea pertinente", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "len-7b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar los poemas leídos para enriquecer su comprensión, considerando, cuando sea pertinente", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 9", oaId: "len-7b-oa9", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar textos de los medios de comunicación, como noticias, reportajes, cartas al director", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "len-7b-oa15", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Planificar, escribir, revisar, reescribir y editar sus textos en función del contexto, el destinatario y", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 1", oaId: "mat-7b-oa1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Sumar y restar números enteros", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "mat-7b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Multiplicar y dividir fracciones y decimales", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "mat-7b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Comprender y calcular porcentajes", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "mat-7b-oa6", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Lenguaje algebraico y generalización", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "mat-7b-oa8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Proporcionalidad directa e inversa", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "mat-7b-oa11", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "El círculo: perímetro y área", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "mat-7b-oa14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Plano cartesiano y vectores", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "mat-7b-oa16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Muestras, tablas de frecuencia y gráficos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 18", oaId: "mat-7b-oa18", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Probabilidad experimental y teórica", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 1", oaId: "cie-7b-oa1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Dimensiones de la sexualidad y autocuidado", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 2", oaId: "cie-7b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Fecundación, desarrollo prenatal y lactancia", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "cie-7b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Comparación de virus, bacterias y hongos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "cie-7b-oa7", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Efectos de las fuerzas gravitacional, de roce y elástica", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 9", oaId: "cie-7b-oa9", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Tectónica de placas, sismos y volcanes", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "cie-7b-oa13", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Gases ideales y sus leyes", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "cie-7b-oa14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Clasificación de la materia y separación de mezclas", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 2", oaId: "his-7b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Explicar que el surgimiento de la agricultura, la domesticación", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "his-7b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Explicar que, en las primeras civilizaciones, la formación de estados organizados y el ejercicio del", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 6", oaId: "his-7b-oa6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar las principales características de la democracia en Atenas, considerando el contraste con otras", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "his-7b-oa7", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Relacionar las principales características de la civilización romana (derecho, organización burocrática", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 9", oaId: "his-7b-oa9", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Explicar que la civilización europea se conforma a partir de la fragmentación de la unidad imperial de", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "his-7b-oa12", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar las transformaciones que se producen en Europa a partir del siglo XII, considerando el", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "his-7b-oa13", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Identificar las principales características de las civilizaciones maya y azteca, considerando las", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "his-7b-oa16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Reconocer en expresiones culturales latinoamericanas del presente la confluencia del legado de múltiples", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 18", oaId: "his-7b-oa18", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Comparar los conceptos de ciudadanía, democracia, derecho, república, municipio y gremio del mundo", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 19", oaId: "his-7b-oa19", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Reconocer el valor de la diversidad como una forma de enriquecer culturalmente a las sociedades", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 20", oaId: "his-7b-oa20", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Reconocer distintas formas de convivencia y conflicto entre culturas en las civilizaciones estudiadas, y", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 21", oaId: "his-7b-oa21", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Reconocer procesos de adaptación y transformación que se derivan de la relación entre el ser humano y el", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 22", oaId: "his-7b-oa22", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Reconocer y explicar formas en que la acción humana genera impactos en el medio y formas en las que el", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    oas: [
      { oaCodigo: "OA 9", oaId: "ing-7b-oa9", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar comprensión de ideas generales e información explícita en textos adaptados y auténticos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "ing-7b-oa10", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar comprensión de textos no literarios (como descripciones, instrucciones, procedimientos, avisos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "ing-7b-oa13", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir historias e información relevante, usando recursos multimodales que refuercen el mensaje en", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "ing-7b-oa16", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Demostrar conocimiento y uso del lenguaje en sus textos escritos por medio de las siguientes funciones", nucleoExamen: true, estado: "listo" },
    ],
  },
];

// Malla curada de 8.º Básico: cada guía publicada agrega su oaId y pasa a "listo".
const MALLA_8B_CURADA: AsignaturaJson[] = [
  {
    slug: "lengua-y-literatura",
    nombre: "Lengua y Literatura",
    oas: [
      { oaCodigo: "OA 3", oaId: "len-8b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar las narraciones leídas para enriquecer su comprensión, considerando, cuando sea pertinente", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "len-8b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar los poemas leídos para enriquecer su comprensión, considerando, cuando sea pertinente", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "len-8b-oa8", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Formular una interpretación de los textos literarios leídos o vistos, que sea coherente con su análisis", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 9", oaId: "len-8b-oa9", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar textos con finalidad argumentativa como columnas de opinión, cartas y discursos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "len-8b-oa10", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar textos de los medios de comunicación, como noticias, reportajes, cartas al director", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "len-8b-oa16", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Planificar, escribir, revisar, reescribir y editar sus textos en función del contexto, el destinatario y", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 1", oaId: "mat-8b-oa1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Mostrar que comprenden la multiplicación y la división de números enteros", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 2", oaId: "mat-8b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Utilizar las operaciones de multiplicación y división con los números racionales en el contexto de la", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "mat-8b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Explicar la multiplicación y la división de potencias de base natural y exponente natural hasta 3, de", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "mat-8b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Mostrar que comprenden las raíces cuadradas de números naturales", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 8", oaId: "mat-8b-oa8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Modelar situaciones de la vida diaria y de otras asignaturas, usando ecuaciones lineales de la forma", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "mat-8b-oa10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Mostrar que comprenden la función afín", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "mat-8b-oa12", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Explicar, de manera concreta, pictórica y simbólica, la validez del teorema de Pitágoras y aplicar a la", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "mat-8b-oa13", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Describir la posición y el movimiento (traslaciones, rotaciones y reflexiones) de figuras 2D, de manera", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 15", oaId: "mat-8b-oa15", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Mostrar que comprenden las medidas de posición, percentiles y cuartiles", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "mat-8b-oa16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Evaluar la forma en que los datos están presentados", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 2", oaId: "cie-8b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Desarrollar modelos que expliquen la relación entre la función de una célula y sus partes, considerando", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "cie-8b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Crear modelos que expliquen que las plantas tienen estructuras especializadas para responder a estímulos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 5", oaId: "cie-8b-oa5", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Explicar, basándose en evidencias, la interacción de sistemas del cuerpo humano organizados por", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "cie-8b-oa7", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar, basados en evidencias los factores que contribuyen a mantener un cuerpo saludable", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "cie-8b-oa10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar un circuito eléctrico domiciliario y comparar experimentalmente los circuitos eléctricos, en", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "cie-8b-oa11", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Desarrollar modelos e investigaciones experimentales que expliquen el calor como un proceso de", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "cie-8b-oa12", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Investigar y analizar cómo ha evolucionado el conocimiento de la constitución de la materia", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "cie-8b-oa14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Usar la tabla periódica como un modelo para predecir", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 2", oaId: "his-8b-oa2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Comparar la sociedad medieval y moderna, considerando los cambios que implicó la ruptura de la unidad", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 3", oaId: "his-8b-oa3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Caracterizar el Estado moderno considerando sus principales rasgos, como la concentración del poder en", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 4", oaId: "his-8b-oa4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Caracterizar la economía mercantilista del siglo XVI, considerando fenómenos económicos como la", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 7", oaId: "his-8b-oa7", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar el impacto de la conquista de América en la cultura europea, considerando la", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 11", oaId: "his-8b-oa11", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar el proceso de formación de la sociedad colonial americana considerando elementos como la", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 12", oaId: "his-8b-oa12", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar las formas de convivencia y los tipos de conflicto que surgen entre españoles", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 14", oaId: "his-8b-oa14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Caracterizar la Ilustración como corriente de pensamiento basada en la razón, considerando sus", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "his-8b-oa16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Explicar la independencia de las colonias hispanoamericanas como un proceso", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 18", oaId: "his-8b-oa18", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Explicar el concepto de Derechos del Hombre y del Ciudadano difundido en el marco de la Ilustración y la", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 20", oaId: "his-8b-oa20", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Explicar los criterios que definen a una región, considerando factores físicos y humanos que la", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 21", oaId: "his-8b-oa21", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Analizar y evaluar problemáticas asociadas a la región en Chile -como los grados de conexión y de", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 22", oaId: "his-8b-oa22", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Aplicar el concepto de desarrollo para analizar diversos aspectos de las regiones en Chile, considerando", nucleoExamen: true, estado: "listo" },
    ],
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    oas: [
      { oaCodigo: "OA 9", oaId: "ing-8b-oa9", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar comprensión de ideas generales e información explícita en textos adaptados y auténticos", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 10", oaId: "ing-8b-oa10", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar comprensión de textos no literarios (como descripciones, artículos de revista, instrucciones", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 13", oaId: "ing-8b-oa13", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir historias e información relevante, usando recursos multimodales que refuercen el mensaje en", nucleoExamen: true, estado: "listo" },
      { oaCodigo: "OA 16", oaId: "ing-8b-oa16", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Demostrar conocimiento y uso del lenguaje en sus textos escritos por medio de las siguientes funciones", nucleoExamen: true, estado: "listo" },
    ],
  },
];

// Malla curada de 1.º Medio: cada guía publicada agrega su oaId y pasa a "listo".
const MALLA_1M_CURADA: AsignaturaJson[] = [
  {
    slug: "lengua-y-literatura",
    nombre: "Lengua y Literatura",
    oas: [
      { oaCodigo: "OA 03", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar las narraciones leídas para enriquecer su comprensión, considerando, cuando sea pertinente", nucleoExamen: true, estado: "listo", oaId: "len-1m-oa3" },
      { oaCodigo: "OA 05", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar los textos dramáticos leídos o vistos, para enriquecer su comprensión, considerando, cuando sea", nucleoExamen: true, estado: "listo", oaId: "len-1m-oa5" },
      { oaCodigo: "OA 8", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Formular una interpretación de los textos literarios leídos o vistos, que sea coherente con su análisis", nucleoExamen: true, estado: "listo", oaId: "len-1m-oa8" },
      { oaCodigo: "OA 09", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar textos con finalidad argumentativa, como columnas de opinión, cartas, discursos y", nucleoExamen: true, estado: "listo", oaId: "len-1m-oa9" },
      { oaCodigo: "OA 10", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar textos de los medios de comunicación como noticias, reportajes, cartas al director", nucleoExamen: true, estado: "listo", oaId: "len-1m-oa10" },
      { oaCodigo: "OA 14", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir, con el propósito de persuadir, textos de diversos géneros, en particular ensayos sobre los", nucleoExamen: true, estado: "listo", oaId: "len-1m-oa14" },
    ],
  },
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Calcular operaciones con números racionales en forma simbólica", nucleoExamen: true, estado: "listo", oaId: "mat-1m-oa1" },
      { oaCodigo: "OA 2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Mostrar que comprenden las potencias de base racional y exponente entero", nucleoExamen: true, estado: "listo", oaId: "mat-1m-oa2" },
      { oaCodigo: "OA 3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Desarrollar los productos notables de manera concreta, pictórica y simbólica", nucleoExamen: true, estado: "listo", oaId: "mat-1m-oa3" },
      { oaCodigo: "OA 4", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Resolver sistemas de ecuaciones lineales (2x2) relacionados con problemas de la vida diaria y de otras", nucleoExamen: true, estado: "listo", oaId: "mat-1m-oa4" },
      { oaCodigo: "OA 8", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Mostrar que comprenden el concepto de homotecia", nucleoExamen: true, estado: "listo", oaId: "mat-1m-oa8" },
      { oaCodigo: "OA 10", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Aplicar propiedades de semejanza y de proporcionalidad a modelos a escala y otras situaciones de la vida", nucleoExamen: true, estado: "listo", oaId: "mat-1m-oa10" },
      { oaCodigo: "OA 14", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Desarrollar las reglas de las probabilidades, la regla aditiva, la regla multiplicativa y la combinación", nucleoExamen: true, estado: "listo", oaId: "mat-1m-oa14" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar e interpretar datos para proveer de evidencias que apoyen que la diversidad de organismos es el", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa2" },
      { oaCodigo: "OA 4", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Investigar y explicar cómo se organizan e interactúan los seres vivos en diversos ecosistemas, a partir", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa4" },
      { oaCodigo: "OA 6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Desarrollar modelos que expliquen", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa6" },
      { oaCodigo: "OA 8", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Explicar y evaluar los efectos de acciones humanas (conservación ambiental, cultivos, forestación y", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa8" },
      { oaCodigo: "OA 10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Explicar fenómenos del sonido perceptibles por las personas, como el eco, la resonancia y el efecto", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa10" },
      { oaCodigo: "OA 11", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Explicar fenómenos luminosos, como la reflexión, la refracción, la interferencia y el efecto Doppler", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa11" },
      { oaCodigo: "OA 14", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Crear modelos que expliquen los fenómenos astronómicos del sistema solar relacionados con", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa14" },
      { oaCodigo: "OA 16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Investigar y explicar sobre la investigación astronómica en Chile y el resto del mundo, considerando", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa16" },
      { oaCodigo: "OA 17", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Investigar experimentalmente y explicar, usando evidencias, que la fermentación, la combustión provocada", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa17" },
      { oaCodigo: "OA 20", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Establecer relaciones cuantitativas entre reactantes y productos en reacciones químicas (estequiometría)", nucleoExamen: true, estado: "listo", oaId: "cie-1m-oa20" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 01", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Explicar las ideas republicanas y liberales y su relación con las transformaciones políticas y", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa1" },
      { oaCodigo: "OA 03", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar cómo durante el siglo XIX la geografía política de América Latina y de Europa se reorganizó con", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa3" },
      { oaCodigo: "OA 07", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar el impacto de la Primera Guerra Mundial en la sociedad civil, considerando la movilización", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa7" },
      { oaCodigo: "OA 08", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar el período de formación de la República de Chile como un proceso que implicó el enfrentamiento", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa8" },
      { oaCodigo: "OA 10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Explicar que Chile durante el siglo XIX se insertó en los procesos de industrialización del mundo", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa10" },
      { oaCodigo: "OA 12", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Describir los procesos de exploración y reconocimiento del territorio que impulsó el Estado para", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa12" },
      { oaCodigo: "OA 14", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Explicar que la ocupación de la Araucanía fue una política de Estado que afectó profundamente a la", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa14" },
      { oaCodigo: "OA 15", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Analizar la Guerra del Pacífico considerando el conflicto económico en torno al salitre, el impacto de", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa15" },
      { oaCodigo: "OA 18", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Analizar las principales transformaciones de la sociedad en el cambio de siglo, considerando los", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa18" },
      { oaCodigo: "OA 20", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Explicar el funcionamiento del mercado (cómo se determinan los precios y la relación entre oferta y", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa20" },
      { oaCodigo: "OA 23", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Explicar que los problemas de una sociedad generan distintas respuestas políticas, ejemplificando a", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa23" },
      { oaCodigo: "OA 24", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Evaluar, por medio del uso de fuentes, las relaciones de conflicto y convivencia con los pueblos", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa24" },
      { oaCodigo: "OA 25", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Analizar el impacto del proceso de industrialización en el medio ambiente y su proyección en el", nucleoExamen: true, estado: "listo", oaId: "his-1m-oa25" },
    ],
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    oas: [
      { oaCodigo: "OA 9", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar comprensión de ideas generales e información explícita en textos adaptados y auténticos", nucleoExamen: true, estado: "listo", oaId: "ing-1m-oa9" },
      { oaCodigo: "OA 10", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar comprensión de textos no literarios (como descripciones, artículos de revista, procedimientos", nucleoExamen: true, estado: "listo", oaId: "ing-1m-oa10" },
      { oaCodigo: "OA 13", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir historias e información relevante, usando recursos multimodales que refuercen el mensaje en", nucleoExamen: true, estado: "listo", oaId: "ing-1m-oa13" },
      { oaCodigo: "OA 16", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Demostrar conocimiento y uso del lenguaje en sus textos escritos por medio de las siguientes funciones", nucleoExamen: true, estado: "listo", oaId: "ing-1m-oa16" },
    ],
  },];

const MALLA_2M_CURADA: AsignaturaJson[] = [
  {
    slug: "lengua-y-literatura",
    nombre: "Lengua y Literatura",
    oas: [
      { oaCodigo: "OA 03", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar las narraciones leídas para enriquecer su comprensión, considerando, cuando sea pertinente", nucleoExamen: true, estado: "listo", oaId: "len-2m-oa3" },
      { oaCodigo: "OA 05", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar los textos dramáticos leídos o vistos, para enriquecer su comprensión, considerando, cuando sea", nucleoExamen: true, estado: "listo", oaId: "len-2m-oa5" },
      { oaCodigo: "OA 8", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Formular una interpretación de los textos literarios leídos o vistos, que sea coherente con su análisis", nucleoExamen: true, estado: "listo", oaId: "len-2m-oa8" },
      { oaCodigo: "OA 9", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar textos con finalidad argumentativa como columnas de opinión, cartas al director", nucleoExamen: true, estado: "listo", oaId: "len-2m-oa9" },
      { oaCodigo: "OA 10", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y evaluar textos de los medios de comunicación, como noticias, reportajes, cartas al director", nucleoExamen: true, estado: "listo", oaId: "len-2m-oa10" },
      { oaCodigo: "OA 14", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir, con el propósito de persuadir, textos de diversos géneros, en particular ensayos sobre los", nucleoExamen: true, estado: "listo", oaId: "len-2m-oa14" },
    ],
  },
  {
    slug: "matematica",
    nombre: "Matemática",
    oas: [
      { oaCodigo: "OA 1", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Realizar cálculos y estimaciones que involucren operaciones con números reales", nucleoExamen: true, estado: "listo", oaId: "mat-2m-oa1" },
      { oaCodigo: "OA 2", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Mostrar que comprenden las relaciones entre potencias, raíces enésimas y logaritmos", nucleoExamen: true, estado: "listo", oaId: "mat-2m-oa2" },
      { oaCodigo: "OA 3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Objetivo curricular MINEDUC", nucleoExamen: true, estado: "listo", oaId: "mat-2m-oa3" },
      { oaCodigo: "OA 5", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Mostrar que comprenden la inversa de una función", nucleoExamen: true, estado: "listo", oaId: "mat-2m-oa5" },
      { oaCodigo: "OA 8", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Mostrar que comprenden las razones trigonométricas de seno, coseno y tangente en triángulos rectángulos", nucleoExamen: true, estado: "listo", oaId: "mat-2m-oa8" },
      { oaCodigo: "OA 11", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Objetivo curricular MINEDUC", nucleoExamen: true, estado: "listo", oaId: "mat-2m-oa11" },
    ],
  },
  {
    slug: "ciencias-naturales",
    nombre: "Ciencias Naturales",
    oas: [
      { oaCodigo: "OA 3", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Explicar que la sexualidad humana y la reproducción son aspectos fundamentales de la vida del ser", nucleoExamen: true, estado: "listo", oaId: "cie-2m-oa3" },
      { oaCodigo: "OA 6", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Investigar y argumentar, en base a evidencias, que el material genético se transmite de generación en", nucleoExamen: true, estado: "listo", oaId: "cie-2m-oa6" },
      { oaCodigo: "OA 8", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Investigar y explicar las aplicaciones que han surgido a raíz de la manipulación genética para generar", nucleoExamen: true, estado: "listo", oaId: "cie-2m-oa8" },
      { oaCodigo: "OA 10", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Explicar, por medio de investigaciones experimentales, los efectos que tiene una fuerza neta sobre un", nucleoExamen: true, estado: "listo", oaId: "cie-2m-oa10" },
      { oaCodigo: "OA 13", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Demostrar que comprenden que el conocimiento del Universo cambia y aumenta a partir de nuevas", nucleoExamen: true, estado: "listo", oaId: "cie-2m-oa13" },
      { oaCodigo: "OA 15", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Explicar, por medio de modelos y la experimentación, las propiedades de las soluciones en ejemplos", nucleoExamen: true, estado: "listo", oaId: "cie-2m-oa15" },
    ],
  },
  {
    slug: "historia",
    nombre: "Historia, Geografía y Ciencias Sociales",
    oas: [
      { oaCodigo: "OA 02", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar la crisis del Estado liberal decimonónico a comienzos del siglo XX, considerando la Gran", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa2" },
      { oaCodigo: "OA 04", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Evaluar las consecuencias de la Segunda Guerra Mundial, considerando el surgimiento de Estados Unidos y", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa4" },
      { oaCodigo: "OA 07", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Evaluar cómo la participación de nuevos actores sociales y la expansión de la cultura de masas a", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa7" },
      { oaCodigo: "OA 08", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Analizar la Guerra Fría como la confrontación ideológica de dos proyectos antagónicos que, bajo la", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa8" },
      { oaCodigo: "OA 10", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Caracterizar el contexto de movilización social en América Latina como un escenario de tensión", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa10" },
      { oaCodigo: "OA 11", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar los principales procesos que marcaron el fin de la Guerra Fría, considerando la crisis de la", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa11" },
      { oaCodigo: "OA 12", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Caracterizar la extendida pobreza y precariedad de la sociedad chilena de mediados de siglo (magros", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa12" },
      { oaCodigo: "OA 15", semestre: "S1", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Analizar y comparar críticamente distintas interpretaciones historiográficas sobre el golpe de Estado de", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa15" },
      { oaCodigo: "OA 16", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Explicar que durante la dictadura militar se suprimió́ el Estado de Derecho y se violaron", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa16" },
      { oaCodigo: "OA 17", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Caracterizar el modelo económico neoliberal implementado en Chile durante el régimen o dictadura", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa17" },
      { oaCodigo: "OA 19", semestre: "S2", unidad: "Módulo 3", semanas: "Sem. 16–21", titulo: "Explicar los factores que incidieron en el proceso de recuperación de la democracia durante la década de", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa19" },
      { oaCodigo: "OA 20", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Analizar la transición a la democracia como un proceso marcado por el plebiscito de 1988, la búsqueda de", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa20" },
      { oaCodigo: "OA 22", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Analizar el concepto de Derechos Humanos, considerando características como su universalidad", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa22" },
      { oaCodigo: "OA 25", semestre: "S2", unidad: "Módulo 4", semanas: "Sem. 22–27", titulo: "Reconocer la diversidad inherente a las sociedades como manifestación de la libertad y de la dignidad", nucleoExamen: true, estado: "listo", oaId: "his-2m-oa25" },
    ],
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    oas: [
      { oaCodigo: "OA 9", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar comprensión de ideas generales e información explícita en textos adaptados y auténticos", nucleoExamen: true, estado: "listo", oaId: "ing-2m-oa9" },
      { oaCodigo: "OA 10", semestre: "S1", unidad: "Módulo 1", semanas: "Sem. 1–7", titulo: "Demostrar comprensión de textos no literarios (como descripciones, artículos de revistas", nucleoExamen: true, estado: "listo", oaId: "ing-2m-oa10" },
      { oaCodigo: "OA 13", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Escribir historias e información relevante, usando recursos multimodales que refuercen el mensaje en", nucleoExamen: true, estado: "listo", oaId: "ing-2m-oa13" },
      { oaCodigo: "OA 16", semestre: "S2", unidad: "Módulo 2", semanas: "Sem. 8–15", titulo: "Demostrar conocimiento y uso del lenguaje en sus textos escritos por medio de las siguientes funciones", nucleoExamen: true, estado: "listo", oaId: "ing-2m-oa16" },
    ],
  },];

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
      : nivel.nivelId === "3b"
      ? MALLA_3B_CURADA
      : nivel.nivelId === "4b"
      ? MALLA_4B_CURADA
      : nivel.nivelId === "7b"
      ? MALLA_7B_CURADA
      : nivel.nivelId === "8b"
      ? MALLA_8B_CURADA
      : nivel.nivelId === "1m"
      ? MALLA_1M_CURADA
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
