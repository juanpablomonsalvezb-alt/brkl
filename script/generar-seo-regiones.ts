import fs from "node:fs";
import path from "node:path";

interface RegionSeo {
  slug: string;
  nombre: string;
  nombreCorto: string;
  capital: string;
  comunas: string[];
  zona: "Norte Grande" | "Norte Chico" | "Zona Central" | "Zona Sur" | "Zona Austral";
  contextoLocal: string;
  beneficioClave: string;
  secreducCiudad: string;
}

const REGIONES: RegionSeo[] = [
  {
    slug: "arica-y-parinacota",
    nombre: "Región de Arica y Parinacota",
    nombreCorto: "Arica y Parinacota",
    capital: "Arica",
    comunas: ["Arica", "Putre", "Camarones", "General Lagos"],
    zona: "Norte Grande",
    contextoLocal: "En Arica y las comunas del altiplano muchas familias combinan el año escolar con viajes laborales transfronterizos, deporte o distancias largas hacia establecimientos tradicionales.",
    beneficioClave: "Estudiar de forma 100 % asincrónica permite avanzar desde cualquier punto de la región sin depender de horarios rígidos ni traslados diarios.",
    secreducCiudad: "Arica",
  },
  {
    slug: "tarapaca",
    nombre: "Región de Tarapacá",
    nombreCorto: "Tarapacá",
    capital: "Iquique",
    comunas: ["Iquique", "Alto Hospicio", "Pozo Almonte", "Pica", "Huara"],
    zona: "Norte Grande",
    contextoLocal: "En Iquique, Alto Hospicio y el interior de Tarapacá es habitual que los padres trabajen en sistemas de turnos mineros o portuarios, lo que dificulta calzar rutinas rígidas de colegio presencial.",
    beneficioClave: "El formato asincrónico de Barkley permite que las familias organicen las horas de estudio en torno a sus turnos y actividades, manteniendo un seguimiento claro por módulos.",
    secreducCiudad: "Iquique",
  },
  {
    slug: "antofagasta",
    nombre: "Región de Antofagasta",
    nombreCorto: "Antofagasta",
    capital: "Antofagasta",
    comunas: ["Antofagasta", "Calama", "Mejillones", "Tocopilla", "San Pedro de Atacama", "Taltal"],
    zona: "Norte Grande",
    contextoLocal: "Entre Antofagasta, Calama y comunas más alejadas como San Pedro de Atacama o Taltal, muchas familias con turnos mineros (7x7 o 14x14) buscan un colegio online serio con respaldo real para Exámenes Libres.",
    beneficioClave: "Sin clases por Zoom obligatorias, el estudiante avanza a su ritmo con guías editoriales, video, podcast y práctica guiada, logrando un estándar de dominio del 70 % antes del examen MINEDUC.",
    secreducCiudad: "Antofagasta",
  },
  {
    slug: "atacama",
    nombre: "Región de Atacama",
    nombreCorto: "Atacama",
    capital: "Copiapó",
    comunas: ["Copiapó", "Vallenar", "Caldera", "Chañaral", "Diego de Almagro", "Tierra Amarilla"],
    zona: "Norte Chico",
    contextoLocal: "En Copiapó, Vallenar y Caldera muchas familias buscan alternativas frente a la falta de cupos, el desgaste de traslados o la necesidad de un acompañamiento más respetuoso para estudiantes neurodivergentes.",
    beneficioClave: "Barkley ofrece el mismo estándar académico en toda Atacama, con flexibilidad horaria total y preparación alineada punto por punto al temario oficial UCE del MINEDUC.",
    secreducCiudad: "Copiapó",
  },
  {
    slug: "coquimbo",
    nombre: "Región de Coquimbo",
    nombreCorto: "Coquimbo",
    capital: "La Serena",
    comunas: ["La Serena", "Coquimbo", "Ovalle", "Illapel", "Vicuña", "Salamanca", "Los Vilos"],
    zona: "Norte Chico",
    contextoLocal: "La conurbación La Serena y Coquimbo, junto a valles como Elqui, Limarí y Choapa, concentra familias que valoran la vida en comunidad, el deporte al aire libre y la educación personalizada en casa.",
    beneficioClave: "Al no exigir conexión simultánea a una hora fija, funciona igual de bien en el centro de La Serena o en sectores rurales de Vicuña y Ovalle.",
    secreducCiudad: "La Serena",
  },
  {
    slug: "valparaiso",
    nombre: "Región de Valparaíso",
    nombreCorto: "Valparaíso",
    capital: "Valparaíso",
    comunas: ["Viña del Mar", "Valparaíso", "Quilpué", "Villa Alemana", "Concón", "Quillota", "San Antonio", "Los Andes", "San Felipe"],
    zona: "Zona Central",
    contextoLocal: "Desde Viña del Mar, Concón y Quilpué hasta el Valle del Aconcagua y el Litoral Central, muchas familias eligen Exámenes Libres para recuperar horas perdidas en tacos y ofrecer un entorno libre de estrés escolar.",
    beneficioClave: "Permite cursar de 1.º Básico a 4.º Medio con mallas 2027 ordenadas mes a mes y aprobar cada módulo con 70 % antes de rendir ante el establecimiento examinador asignado por el MINEDUC.",
    secreducCiudad: "Valparaíso",
  },
  {
    slug: "region-metropolitana",
    nombre: "Región Metropolitana de Santiago",
    nombreCorto: "Santiago (RM)",
    capital: "Santiago",
    comunas: ["Santiago", "Providencia", "Las Condes", "Ñuñoa", "Maipú", "Puente Alto", "La Florida", "Colina", "San Bernardo", "Buin"],
    zona: "Zona Central",
    contextoLocal: "En Santiago y las comunas periféricas de la Región Metropolitana, los traslados escolares pueden consumir más de dos horas diarias. A eso se suma la creciente demanda de familias con hijos deportistas, artistas o neurodivergentes (TEA/TDAH).",
    beneficioClave: "Barkley reemplaza la sobrecarga de horas presenciales por estudio enfocado y asincrónico, con Modo Sepia y Noche para lectura cómoda y preparación rigurosa para Exámenes Libres y PAES.",
    secreducCiudad: "Santiago",
  },
  {
    slug: "ohiggins",
    nombre: "Región de O'Higgins",
    nombreCorto: "O'Higgins",
    capital: "Rancagua",
    comunas: ["Rancagua", "Machalí", "San Fernando", "Rengo", "Santa Cruz", "Pichilemu", "San Vicente"],
    zona: "Zona Central",
    contextoLocal: "Desde Rancagua y Machalí hasta Santa Cruz y Pichilemu, cada vez más familias optan por un colegio online estructurado para compatibilizar vida rural, deportes acuáticos o ecuestres y estudio de alto nivel.",
    beneficioClave: "Todo el material de 1.º Básico a 4.º Medio está disponible 24/7 en la plataforma Vórtice, sin gastos de uniforme, transporte ni listas de útiles.",
    secreducCiudad: "Rancagua",
  },
  {
    slug: "maule",
    nombre: "Región del Maule",
    nombreCorto: "Maule",
    capital: "Talca",
    comunas: ["Talca", "Curicó", "Linares", "Constitución", "Cauquenes", "Parral", "San Javier"],
    zona: "Zona Central",
    contextoLocal: "En Talca, Curicó, Linares y comunas agrícolas del Maule, el acceso a colegios con programas inclusivos o preparación personalizada suele implicar largos viajes diarios.",
    beneficioClave: "Con Barkley el estudiante cuenta con Guías de estudio, libro MINEDUC, audio, video, infografías y práctica guiada desde casa, con el mismo estándar académico en toda la región.",
    secreducCiudad: "Talca",
  },
  {
    slug: "nuble",
    nombre: "Región de Ñuble",
    nombreCorto: "Ñuble",
    capital: "Chillán",
    comunas: ["Chillán", "Chillán Viejo", "San Carlos", "Bulnes", "Quirihue", "Coihueco", "Yungay"],
    zona: "Zona Sur",
    contextoLocal: "En Chillán, San Carlos y las comunas precordilleranas de Ñuble, las familias buscan una alternativa seria que combine autonomía, orden curricular y acompañamiento claro durante todo el año.",
    beneficioClave: "El avance modular progresivo (con aprobación de cada módulo desde 70 %) asegura que tu hijo llegue sólido a su examen libre en octubre o septiembre si cursa 4.º Medio.",
    secreducCiudad: "Chillán",
  },
  {
    slug: "biobio",
    nombre: "Región del Biobío",
    nombreCorto: "Biobío",
    capital: "Concepción",
    comunas: ["Concepción", "Talcahuano", "San Pedro de la Paz", "Chiguayante", "Los Ángeles", "Coronel", "Tomé", "Arauco"],
    zona: "Zona Sur",
    contextoLocal: "El Gran Concepción y Los Ángeles concentran una de las comunidades de homeschool y educación alternativa más activas del sur de Chile, especialmente entre familias que priorizan bienestar emocional y flexibilidad.",
    beneficioClave: "Barkley elimina la improvisación del homeschool sin estructura: entrega mallas 2027 completas, evaluaciones por módulo y respaldo pedagógico de principio a fin.",
    secreducCiudad: "Concepción",
  },
  {
    slug: "la-araucania",
    nombre: "Región de La Araucanía",
    nombreCorto: "La Araucanía",
    capital: "Temuco",
    comunas: ["Temuco", "Padre Las Casas", "Villarrica", "Pucón", "Angol", "Victoria", "Lautaro"],
    zona: "Zona Sur",
    contextoLocal: "Entre Temuco, Villarrica y Pucón abundan familias que eligieron vivir cerca de la naturaleza y buscan un colegio online serio que respete el ritmo de sus hijos sin bajar el nivel académico.",
    beneficioClave: "Como no exige clases en vivo, funciona sin frustraciones incluso en días de lluvia intensa o en sectores lacustres y rurales con internet intermitente.",
    secreducCiudad: "Temuco",
  },
  {
    slug: "los-rios",
    nombre: "Región de Los Ríos",
    nombreCorto: "Los Ríos",
    capital: "Valdivia",
    comunas: ["Valdivia", "La Unión", "Río Bueno", "Panguipulli", "Paillaco", "Futrono", "Lanco"],
    zona: "Zona Sur",
    contextoLocal: "En Valdivia, Panguipulli y la cuenca del Ranco muchas familias buscan una educación más humana, personalizada y compatible con la vida en el sur lluvioso.",
    beneficioClave: "Estudiar desde casa en modalidad 100 % asincrónica entrega calma, continuidad académica y preparación directa para los Exámenes Libres MINEDUC 2027.",
    secreducCiudad: "Valdivia",
  },
  {
    slug: "los-lagos",
    nombre: "Región de Los Lagos",
    nombreCorto: "Los Lagos",
    capital: "Puerto Montt",
    comunas: ["Puerto Montt", "Puerto Varas", "Osorno", "Castro", "Ancud", "Quellón", "Frutillar", "Llanquihue"],
    zona: "Zona Sur",
    contextoLocal: "Desde Osorno, Frutillar y Puerto Varas hasta Puerto Montt y el Archipiélago de Chiloé, la distancia, el clima y los traslados hacen del formato online asincrónico una solución sumamente práctica.",
    beneficioClave: "No necesitas fibra óptica de alta velocidad para clases por video en vivo: las guías editoriales y recursos de Barkley cargan rápido y guardan tu progreso automáticamente.",
    secreducCiudad: "Puerto Montt",
  },
  {
    slug: "aysen",
    nombre: "Región de Aysén",
    nombreCorto: "Aysén",
    capital: "Coyhaique",
    comunas: ["Coyhaique", "Puerto Aysén", "Chile Chico", "Cochrane", "Cisnes", "Guaitecas"],
    zona: "Zona Austral",
    contextoLocal: "En Coyhaique, Puerto Aysén y localidades australes como Chile Chico o Cochrane, las distancias y el invierno patagónico hacen que contar con una plataforma escolar online confiable marque una enorme diferencia.",
    beneficioClave: "Tu hijo accede exactamente al mismo estándar curricular que un estudiante de cualquier otra región de Chile, estudiando a su ritmo y preparando sus Exámenes Libres con total claridad.",
    secreducCiudad: "Coyhaique",
  },
  {
    slug: "magallanes",
    nombre: "Región de Magallanes y de la Antártica Chilena",
    nombreCorto: "Magallanes",
    capital: "Punta Arenas",
    comunas: ["Punta Arenas", "Puerto Natales", "Porvenir", "Cabo de Hornos"],
    zona: "Zona Austral",
    contextoLocal: "En Punta Arenas, Puerto Natales y Tierra del Fuego, el clima extremo, el huso horario y la distancia geográfica impulsan a muchas familias a elegir educación online estructurada.",
    beneficioClave: "El modelo 100 % asincrónico de Barkley se adapta sin problemas al horario de Magallanes, sin clases en vivo desfasadas y con mallas 2027 descargables para todo el año.",
    secreducCiudad: "Punta Arenas",
  },
];

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function generarHtmlRegion(r: RegionSeo, idx: number): string {
  const url = `https://www.barkleyinstituto.cl/colegio-online-chile/${r.slug}/`;
  const title = `Colegio Online ${r.nombreCorto} (2027): Exámenes Libres`;
  const desc = `Colegio online 100 % asincrónico en ${r.nombre} (${r.capital} y comunas). Preparación oficial para Exámenes Libres MINEDUC 2027, 1.º Básico a 4.º Medio, sin Zoom.`;
  const vecinas = [
    REGIONES[(idx - 1 + REGIONES.length) % REGIONES.length],
    REGIONES[(idx + 1) % REGIONES.length],
    REGIONES[(idx + 2) % REGIONES.length],
  ];

  const faqsRegion = [
    {
      q: `¿Cómo funcionan los Exámenes Libres MINEDUC 2027 en ${r.nombreCorto}?`,
      a: `La inscripción es gratuita a través del portal oficial de Ayuda MINEDUC. Según el domicilio declarado en ${r.nombreCorto}, la SECREDUC regional (${r.secreducCiudad}) asigna el establecimiento examinador más cercano para rendir las pruebas.`,
    },
    {
      q: `¿Puedo estudiar en Barkley si vivo en ${r.comunas.slice(0, 3).join(", ")} u otra comuna de ${r.nombreCorto}?`,
      a: `Sí. Barkley Instituto es 100 % online y asincrónico: los 12 cursos (1.º Básico a 4.º Medio), guías editoriales, libros MINEDUC y evaluaciones funcionan igual en todas las comunas de ${r.nombre}.`,
    },
    {
      q: "¿Cuándo comienzan las clases y cuándo se rinden los Exámenes Libres 2027?",
      a: "El año académico en Barkley comienza oficialmente el 1 de marzo de 2027. En el calendario MINEDUC, 4.º Medio y NEE rinden en septiembre (2.º período) y 1.º Básico a 3.º Medio en octubre (3.º período).",
    },
    {
      q: `¿La certificación obtenida en ${r.nombreCorto} sirve para la PAES y universidades?`,
      a: "Sí. Los certificados anuales y la Licencia de Enseñanza Media emitidos por el MINEDUC tienen plena validez legal en todo Chile y habilitan para rendir la PAES y postular a educación superior.",
    },
    {
      q: "¿Cuál es la exigencia de aprobación en Barkley frente al MINEDUC?",
      a: "El MINEDUC exige 60 % (nota 4,0) para aprobar el Examen Libre. En Barkley cada uno de los 4 módulos anuales se aprueba con 70 % o más (sistema Umbral™) para llegar con 10 puntos de respaldo al examen.",
    },
  ];

  const faqJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqsRegion.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  });

  const breadcrumbJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.barkleyinstituto.cl/" },
      { "@type": "ListItem", position: 2, name: "Colegio Online en Chile", item: "https://www.barkleyinstituto.cl/colegio-online-chile/" },
      { "@type": "ListItem", position: 3, name: r.nombreCorto, item: url },
    ],
  });

  const orgJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Barkley Instituto",
    url: "https://www.barkleyinstituto.cl/",
    areaServed: { "@type": "AdministrativeArea", name: r.nombre },
    educationalLevel: "1.º Básico a 4.º Medio",
  });

  return `<!DOCTYPE html>
<html lang="es-CL">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="${url}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="es_CL" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="https://www.barkleyinstituto.cl/og-image.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Newsreader:wght@600;700;800&display=swap" rel="stylesheet" />
  <script type="application/ld+json">${orgJson}</script>
  <script type="application/ld+json">${breadcrumbJson}</script>
  <script type="application/ld+json">${faqJson}</script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Instrument Sans', system-ui, sans-serif; color: #374151; background: #fff; line-height: 1.72; }
    h1, h2, h3 { font-family: 'Newsreader', Georgia, serif; color: #003366; }
    .nav { background: #fff; border-bottom: 1px solid #e5e7eb; padding: 14px 24px; }
    .nav-inner { max-width: 920px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
    .brand { text-decoration: none; color: #003366; font-weight: 700; font-size: 15px; }
    .nav-cta { background: #FF3D37; color: #fff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 10px 20px; border-radius: 999px; }
    .hero { background: #003366; color: #fff; padding: 54px 24px; }
    .hero-inner { max-width: 820px; margin: 0 auto; }
    .kicker { color: #FFC548; font-size: 12.5px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 10px; }
    .hero h1 { color: #fff; font-size: clamp(28px, 4.5vw, 44px); line-height: 1.15; margin-bottom: 14px; }
    .hero p { color: rgba(255,255,255,0.88); font-size: 17px; max-width: 700px; }
    .hero-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
    .btn-gold { background: #FFC548; color: #003366; text-decoration: none; font-weight: 700; padding: 12px 24px; border-radius: 999px; font-size: 14.5px; }
    .btn-outline { border: 1.5px solid rgba(255,255,255,0.5); color: #fff; text-decoration: none; font-weight: 600; padding: 12px 22px; border-radius: 999px; font-size: 14.5px; }
    main { max-width: 820px; margin: 0 auto; padding: 44px 24px 64px; }
    h2 { font-size: 26px; margin: 32px 0 12px; }
    p { margin-bottom: 16px; font-size: 16px; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0 22px; }
    .chip { background: #FAF8F5; border: 1px solid #E4DDD2; color: #003366; font-size: 13.5px; font-weight: 600; padding: 6px 14px; border-radius: 999px; }
    .callout { background: #FAF8F5; border-left: 4px solid #003366; padding: 18px 22px; border-radius: 0 12px 12px 0; margin: 24px 0; }
    .faq { border-top: 1px solid #e5e7eb; padding: 16px 0; }
    .faq b { display: block; color: #003366; font-size: 16px; margin-bottom: 6px; }
    .links-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
    .links-row a { background: #f3f4f6; color: #003366; text-decoration: none; font-weight: 600; font-size: 13.5px; padding: 8px 16px; border-radius: 999px; }
    .geo-box { background: #F6F8FB; border: 1px solid #D3DBE8; border-left: 4px solid #003366; border-radius: 14px; padding: 20px 22px; margin: 0 0 28px; }
    .geo-lbl { font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #003366; margin-bottom: 8px; }
    .geo-list { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin-top: 12px; }
    .geo-list li { background: #fff; border: 1px solid #D3DBE8; border-radius: 10px; padding: 10px 12px; font-size: 13.5px; line-height: 1.5; }
    .geo-list strong { color: #003366; }
    .tbl-wrap { overflow-x: auto; border: 1px solid #D3DBE8; border-radius: 12px; margin: 14px 0 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 14.5px; min-width: 540px; }
    th { background: #003366; color: #fff; text-align: left; padding: 11px 14px; font-size: 12.5px; text-transform: uppercase; letter-spacing: 0.04em; }
    td { padding: 11px 14px; border-top: 1px solid #e5e7eb; vertical-align: top; }
    tr:nth-child(even) td { background: #F6F8FB; }
    ol.pasos { padding-left: 20px; margin: 12px 0 22px; }
    ol.pasos li { margin-bottom: 10px; font-size: 15.5px; }
    .trust-box { background: #F6F8FB; border: 1px solid #D3DBE8; border-radius: 14px; padding: 18px 20px; margin-top: 32px; font-size: 14px; }
    .trust-box a { color: #003366; font-weight: 600; }
    footer { background: #003366; color: rgba(255,255,255,0.78); text-align: center; padding: 24px; font-size: 13px; }
    footer a { color: #FFC548; text-decoration: none; }
  </style>
</head>
<body>
  <nav class="nav">
    <div class="nav-inner">
      <a class="brand" href="/">Barkley Instituto · Colegio Online Chile</a>
      <a class="nav-cta" href="/#inscripcion">Admisión 2027</a>
    </div>
  </nav>
  <header class="hero">
    <div class="hero-inner">
      <div class="kicker">${esc(r.zona)} · Admisión 2027</div>
      <h1>Colegio Online en ${esc(r.nombreCorto)} y Exámenes Libres 2027</h1>
      <p>Estudia de 1.º Básico a 4.º Medio desde ${esc(r.capital)} o cualquier comuna de la ${esc(r.nombre)}, 100 % asincrónico y alineado al temario oficial del MINEDUC.</p>
      <div class="hero-ctas">
        <a class="btn-gold" href="/#mallas-2027">Descargar Mallas 2027 (PDF)</a>
        <a class="btn-outline" href="/#inscripcion">Postular Admisión 2027</a>
      </div>
    </div>
  </header>
  <main>
    <div class="geo-box">
      <div class="geo-lbl">Respuesta directa</div>
      <p style="margin-bottom: 0; color: #0B2545; font-weight: 500;">Un colegio online en ${esc(r.nombreCorto)} permite cursar de 1.º Básico a 4.º Medio desde casa y certificar el año mediante Exámenes Libres gratuitos del MINEDUC (sede asignada por SECREDUC ${esc(r.secreducCiudad)}). En Barkley el estudio es 100 % asincrónico, con 4 módulos por asignatura y exigencia del 70 % antes de avanzar.</p>
      <ul class="geo-list">
        <li><strong>12 cursos:</strong> de 1.º Básico a 4.º Medio con mallas 2027 en PDF.</li>
        <li><strong>70 % vs. 60 %:</strong> dominio interno Umbral™ frente al mínimo MINEDUC.</li>
        <li><strong>0 h Zoom:</strong> sin clases en vivo rígidas ni traslados en ${esc(r.capital)}.</li>
        <li><strong>SECREDUC ${esc(r.secreducCiudad)}:</strong> asigna sede oficial gratuita según tu comuna.</li>
      </ul>
    </div>

    <h2>¿Por qué familias de ${esc(r.nombreCorto)} eligen un colegio online asincrónico?</h2>
    <p>${esc(r.contextoLocal)}</p>
    <p>${esc(r.beneficioClave)}</p>

    <h2>¿Qué comunas de ${esc(r.nombreCorto)} cubre Barkley Instituto?</h2>
    <p>Nuestra plataforma Vórtice funciona igual en toda la ${esc(r.nombre)}, sin diferencia de precio ni de calidad académica entre la capital regional y sectores rurales:</p>
    <div class="chips">
      ${r.comunas.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}
    </div>

    <h2>¿Cómo funcionan los Exámenes Libres MINEDUC en ${esc(r.nombreCorto)}?</h2>
    <p>La validación oficial de estudios es gratuita en el portal de Ayuda MINEDUC y se rinde una vez al año. La SECREDUC de ${esc(r.secreducCiudad)} asigna el establecimiento examinador más cercano al domicilio declarado en tu comuna.</p>
    <div class="callout">
      <strong>Calendario de referencia:</strong> en Barkley el año escolar 2027 comienza el <strong>1 de marzo</strong>; en el MINEDUC, 4.º Medio y NEE rinden en septiembre y 1.º Básico a 3.º Medio en octubre.
    </div>

    <h2>¿Qué diferencia hay entre colegio presencial, colegio con Zoom y Barkley en ${esc(r.nombreCorto)}?</h2>
    <p>Las tres alternativas conducen a certificación oficial en Chile, pero cambian en tiempo de traslado, exigencia por contenido y flexibilidad familiar.</p>
    <div class="tbl-wrap">
      <table>
        <thead>
          <tr><th>Criterio</th><th>Colegio presencial</th><th>Online con Zoom</th><th>Barkley (asincrónico)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Horarios y traslados</strong></td><td>6-8 h + traslados en ${esc(r.capital)}</td><td>Horarios fijos frente a cámara</td><td>2-3 h diarias a tu ritmo (24/7)</td></tr>
          <tr><td><strong>Exigencia de avance</strong></td><td>Avanza por calendario del curso</td><td>Avanza por calendario en vivo</td><td>70 % mínimo por módulo (Umbral™)</td></tr>
          <tr><td><strong>Material escolar</strong></td><td>Textos físicos + útiles de marzo</td><td>Diapositivas en videollamada</td><td>410 guías + visor de textos MINEDUC</td></tr>
          <tr><td><strong>Certificación oficial</strong></td><td>Establecimiento presencial</td><td>Exámenes Libres MINEDUC</td><td>Exámenes Libres MINEDUC (gratis)</td></tr>
        </tbody>
      </table>
    </div>

    <h2>¿Cuáles son los 4 pasos para estudiar y validar el año en ${esc(r.nombreCorto)}?</h2>
    <p>El proceso anual combina preparación estructurada en casa con inscripción gratuita ante el Ministerio de Educación.</p>
    <ol class="pasos">
      <li><strong>Eliges tu curso (1.º Básico a 4.º Medio):</strong> accedes a las mallas 2027 ordenadas mes a mes en la plataforma Vórtice.</li>
      <li><strong>Inscribes el Examen Libre en Ayuda MINEDUC:</strong> trámite 100 % gratuito donde declaras tu domicilio en ${esc(r.nombreCorto)}.</li>
      <li><strong>Apruebas los 4 módulos con 70 % o más:</strong> estudias con guías, textos MINEDUC, práctica con pistas y evaluaciones por módulo.</li>
      <li><strong>Rindes y certificas tu año:</strong> la SECREDUC ${esc(r.secreducCiudad)} informa sede y fechas; al aprobar con 60 % o más obtienes tu certificado oficial.</li>
    </ol>

    <h2>Preguntas frecuentes sobre colegio online en ${esc(r.nombreCorto)}</h2>
    ${faqsRegion
      .map(
        (f) => `<div class="faq">
      <b>${esc(f.q)}</b>
      <p>${esc(f.a)}</p>
    </div>`,
      )
      .join("\n    ")}

    <aside class="trust-box" aria-label="Autoría y fuentes oficiales">
      <p style="margin-bottom: 8px;"><strong>Revisado por:</strong> Dirección Académica de Barkley Instituto (Juan Pablo Monsálvez, Profesor de Estado UdeC) · <strong>Actualizado:</strong> diciembre de 2026.</p>
      <p style="margin-bottom: 0;"><strong>Fuentes oficiales:</strong> <a href="https://www.ayudamineduc.cl/" target="_blank" rel="noopener noreferrer">Ayuda MINEDUC</a> · <a href="https://www.curriculumnacional.cl/" target="_blank" rel="noopener noreferrer">Currículum Nacional UCE</a> · <a href="https://www.bcn.cl/leychile/" target="_blank" rel="noopener noreferrer">Decreto Exento 2272 (BCN)</a></p>
    </aside>

    <h2>Explora más recursos 2027</h2>
    <div class="links-row">
      <a href="/colegio-online-chile/">Todas las regiones de Chile</a>
      <a href="/examenes-libres-y-resultados">Exámenes Libres y resultados (92 %)</a>
      <a href="/prepara-tus-examenes">Cómo preparar Exámenes Libres</a>
      <a href="/neurodivergentes">TEA, dislexia y TDAH</a>
      <a href="/mallas">Mallas Curriculares 2027</a>
      ${vecinas.map((v) => `<a href="/colegio-online-chile/${v.slug}/">Colegio Online ${esc(v.nombreCorto)}</a>`).join("")}
    </div>
  </main>
  <footer>
    <a href="/">Barkley Instituto</a> · <a href="/colegio-online-chile/">Cobertura Nacional</a> · <a href="/#mallas-2027">Mallas 2027 PDF</a> · <a href="/#inscripcion">Admisión 2027</a>
  </footer>
</body>
</html>
`;
}

function main() {
  const baseDir = path.resolve("client/public/colegio-online-chile");
  for (let i = 0; i < REGIONES.length; i++) {
    const r = REGIONES[i];
    const dir = path.join(baseDir, r.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), generarHtmlRegion(r, i), "utf8");
  }
  console.log(`Generadas ${REGIONES.length} páginas SEO regionales en client/public/colegio-online-chile/<region>/index.html`);

  // 1. Insertar bloque de enlaces a las 16 regiones en /colegio-online-chile/index.html
  const hubPath = path.join(baseDir, "index.html");
  let hubHtml = fs.readFileSync(hubPath, "utf8");
  const markerStart = "<!-- REGIONES_16_START -->";
  const markerEnd = "<!-- REGIONES_16_END -->";
  const bloqueRegiones = `${markerStart}
    <section style="margin: 34px 0; padding: 24px; background: #FAF8F5; border: 1px solid #E4DDD2; border-radius: 16px;">
      <h2 style="margin-top: 0; font-size: 22px; color: #003366;">Guías de Colegio Online y Exámenes Libres 2027 por región</h2>
      <p style="font-size: 14.5px; margin-bottom: 14px;">Selecciona tu región para ver cobertura comunal, referencia SECREDUC y acceso directo a las Mallas 2027:</p>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        ${REGIONES.map(
          (r) =>
            `<a href="/colegio-online-chile/${r.slug}/" style="background: #FFFFFF; border: 1px solid #DFD7C8; color: #003366; text-decoration: none; font-weight: 600; font-size: 13.5px; padding: 7px 14px; border-radius: 999px;">${esc(r.nombreCorto)}</a>`,
        ).join("\n        ")}
      </div>
    </section>
    ${markerEnd}`;

  if (hubHtml.includes(markerStart)) {
    hubHtml = hubHtml.replace(new RegExp(`${markerStart}[\\s\\S]*?${markerEnd}`), bloqueRegiones);
  } else {
    hubHtml = hubHtml.replace("<h2>Preguntas frecuentes</h2>", `${bloqueRegiones}\n\n    <h2>Preguntas frecuentes</h2>`);
  }
  fs.writeFileSync(hubPath, hubHtml, "utf8");
  console.log("Actualizado hub nacional /colegio-online-chile/index.html con enlaces a las 16 regiones.");

  // 2. Agregar las 16 URLs a client/public/sitemap.xml si no están
  const sitemapPath = path.resolve("client/public/sitemap.xml");
  let sitemap = fs.readFileSync(sitemapPath, "utf8");
  let addedSitemap = 0;
  const nuevasEntradas: string[] = [];
  for (const r of REGIONES) {
    const loc = `https://www.barkleyinstituto.cl/colegio-online-chile/${r.slug}/`;
    if (!sitemap.includes(loc)) {
      nuevasEntradas.push(
        `  <url><loc>${loc}</loc><lastmod>2026-12-03</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`,
      );
      addedSitemap++;
    }
  }
  if (nuevasEntradas.length > 0) {
    sitemap = sitemap.replace("</urlset>", `${nuevasEntradas.join("\n")}\n</urlset>`);
    fs.writeFileSync(sitemapPath, sitemap, "utf8");
  }
  console.log(`Sitemap actualizado: +${addedSitemap} URLs regionales.`);

  // 3. Actualizar client/public/llms.txt con enlace al directorio regional
  const llmsPath = path.resolve("client/public/llms.txt");
  let llms = fs.readFileSync(llmsPath, "utf8");
  if (!llms.includes("/colegio-online-chile/antofagasta/")) {
    const lineaRegiones = `- Guías regionales 2027 (16 regiones): ${REGIONES.map(
      (r) => `[${r.nombreCorto}](https://www.barkleyinstituto.cl/colegio-online-chile/${r.slug}/)`,
    ).join(" · ")}`;
    llms = llms.replace(
      "- [Colegio Online en Chile — cómo funciona en cada región](https://www.barkleyinstituto.cl/colegio-online-chile/)",
      `- [Colegio Online en Chile — cómo funciona en cada región](https://www.barkleyinstituto.cl/colegio-online-chile/)\n${lineaRegiones}`,
    );
    fs.writeFileSync(llmsPath, llms, "utf8");
    console.log("Actualizado client/public/llms.txt con las 16 guías regionales.");
  }
}

main();
