// Catálogo de Aula Universal + Modo Libro Editorial para las 4 asignaturas
// complementarias de 5.º Básico: Lenguaje, Ciencias Naturales, Historia e Inglés.
// Se siembra en `universal_lessons` y activa `level_subjects.delivery_mode = 'aula_universal'`.
import type { Client } from "@libsql/client";
import type { LeccionUniversalPublica, PuertaDetalle } from "@shared/aulaUniversal";

interface DefinicionLeccion5b {
  prioridad?: "nucleo_examen" | "solo_nivel";
  subjectSlug: string;
  oaId: string;
  codigo: string;
  titulo: string;
  modulo: string;
  asignatura: string;
  objetivo: string;
  vocabulario: { termino: string; definicion: string; ejemplo: string }[];
  microTramo: { titulo: string; consigna: string; contenido: string };
  ejemplo: { titulo: string; pasos: string[]; errorFrecuente: string };
  tarjetas: { frente: string; reverso: string }[];
  diagnostico: { id: string; enunciado: string; alternativas: { id: string; texto: string }[] };
  practica: [
    { id: string; enunciado: string; alternativas: { id: string; texto: string }[]; pistas: [string, string, string] },
    { id: string; enunciado: string; alternativas: { id: string; texto: string }[]; pistas: [string, string, string] },
  ];
  comprobacion: [
    { id: string; enunciado: string; alternativas: { id: string; texto: string }[] },
    { id: string; enunciado: string; alternativas: { id: string; texto: string }[] },
    { id: string; enunciado: string; alternativas: { id: string; texto: string }[] },
  ];
}

function construirPuertas(titulo: string, objetivo: string): Record<"video" | "podcast" | "presentacion" | "explorar", PuertaDetalle> {
  return {
    video: { tipo: "video", etiqueta: "Video", duracion: "4 min", descripcion: titulo, transcripcion: objetivo, mediaUrl: null },
    podcast: { tipo: "podcast", etiqueta: "Audio", duracion: "4 min", descripcion: titulo, transcripcion: objetivo, mediaUrl: null },
    presentacion: { tipo: "presentacion", etiqueta: "Guía visual", duracion: "5 min", descripcion: titulo, transcripcion: objetivo, mediaUrl: null },
    explorar: {
      tipo: "explorar",
      etiqueta: "Explorar",
      duracion: "6 min",
      descripcion: `Explora los conceptos centrales de ${titulo} en el Modo Libro Editorial.`,
      transcripcion: objetivo,
    },
  };
}

function aLeccionPublica(def: DefinicionLeccion5b): LeccionUniversalPublica {
  return {
    oaId: def.oaId,
    codigo: def.codigo,
    titulo: def.titulo,
    modulo: def.modulo,
    curso: "5.º Básico",
    asignatura: def.asignatura,
    prioridad: def.prioridad ?? "nucleo_examen",
    objetivo: def.objetivo,
    tiempoEstimadoMin: 20,
    vocabulario: def.vocabulario,
    microTramos: [def.microTramo],
    ejemploResuelto: def.ejemplo,
    puertaSugerida: "explorar",
    puertas: construirPuertas(def.titulo, def.objetivo),
    apoyos: {
      mapaMental: def.vocabulario.map((v) => ({ nodo: v.termino, detalle: v.definicion })),
      infografiaResumen: [def.objetivo, def.ejemplo.errorFrecuente],
      tarjetas: def.tarjetas,
    },
    preguntaDiagnostico: def.diagnostico,
    ejerciciosPractica: def.practica,
    ejerciciosComprobacion: def.comprobacion,
  };
}

export const DEFINICIONES_5B_OTRAS_ASIGNATURAS: readonly DefinicionLeccion5b[] = [
  // ================= LENGUAJE Y COMUNICACIÓN =================
  {
    subjectSlug: "lenguaje",
    oaId: "len-5b-oa3",
    codigo: "OA 3",
    titulo: "Comprensión de narraciones",
    modulo: "Unidad 1 · La unión hace la fuerza",
    asignatura: "Lenguaje y Comunicación",
    objetivo: "Analizar personajes, ambiente, conflicto y secuencia en cuentos, leyendas y mitos.",
    vocabulario: [
      { termino: "Narrador", definicion: "Voz ficticia que relata los hechos de la historia.", ejemplo: "No debe confundirse con el autor real." },
      { termino: "Conflicto", definicion: "Problema central que impulsa las acciones de los personajes.", ejemplo: "Una sequía que amenaza a todo un pueblo." },
    ],
    microTramo: {
      titulo: "Personajes y conflicto",
      consigna: "Identifica las motivaciones del personaje principal con evidencia del texto.",
      contenido: "Las características psicológicas se infieren a partir de las acciones y diálogos de cada personaje frente al conflicto.",
    },
    ejemplo: {
      titulo: "Inferir rasgos psicológicos con evidencia",
      pasos: ["Subraya la acción clave del personaje.", "Relaciona esa acción con una cualidad (valiente, solidario, perseverante)."],
      errorFrecuente: "Confundir un detalle secundario con el conflicto principal de la historia.",
    },
    tarjetas: [
      { frente: "¿Qué es el ambiente psicológico?", reverso: "El clima emocional que domina una escena (tensión, alegría, miedo)." },
      { frente: "¿Qué diferencia al autor del narrador?", reverso: "El autor es la persona real; el narrador es la voz dentro del relato." },
    ],
    diagnostico: {
      id: "len3-d1",
      enunciado: "¿Cuál de los siguientes elementos corresponde al problema central que mueve una narración?",
      alternativas: [
        { id: "a", texto: "El conflicto" },
        { id: "b", texto: "El índice" },
        { id: "c", texto: "La portada" },
      ],
    },
    practica: [
      {
        id: "len3-p1",
        enunciado: "Si un personaje comparte su abrigo en medio de una tormenta, ¿qué rasgo psicológico se infiere?",
        alternativas: [
          { id: "a", texto: "Solidario" },
          { id: "b", texto: "Egoísta" },
          { id: "c", texto: "Distraído" },
        ],
        pistas: ["Observa la acción concreta: compartir algo necesario.", "Piensa en una cualidad positiva hacia los demás.", "Quien ayuda a otro en necesidad es solidario."],
      },
      {
        id: "len3-p2",
        enunciado: "¿En qué etapa de la secuencia narrativa se resuelve el conflicto principal?",
        alternativas: [
          { id: "a", texto: "En el inicio" },
          { id: "b", texto: "En el desenlace" },
          { id: "c", texto: "En el título" },
        ],
        pistas: ["Recuerda el orden: inicio, quiebre, desarrollo y desenlace.", "El conflicto se presenta al inicio y se enfrenta en el desarrollo.", "La resolución ocurre en el desenlace."],
      },
    ],
    comprobacion: [
      { id: "len3-c1", enunciado: "¿Qué describe el ambiente físico de un cuento?", alternativas: [{ id: "a", texto: "El lugar y el tiempo donde ocurren los hechos" }, { id: "b", texto: "La biografía del autor" }, { id: "c", texto: "El número de páginas" }] },
      { id: "len3-c2", enunciado: "¿Cómo se fundamenta mejor una característica psicológica?", alternativas: [{ id: "a", texto: "Con una acción o diálogo concreto del texto" }, { id: "b", texto: "Adivinando sin releer" }, { id: "c", texto: "Mirando solo el dibujo" }] },
      { id: "len3-c3", enunciado: "¿Quién cuenta los hechos dentro de un relato?", alternativas: [{ id: "a", texto: "El narrador" }, { id: "b", texto: "El editor" }, { id: "c", texto: "El librero" }] },
    ],
  },
  {
    subjectSlug: "lenguaje",
    oaId: "len-5b-oa6",
    codigo: "OA 6",
    titulo: "Lectura de textos informativos",
    modulo: "Unidad 1 · La unión hace la fuerza",
    asignatura: "Lenguaje y Comunicación",
    objetivo: "Comprender textos no literarios identificando idea principal, hechos y opiniones.",
    vocabulario: [
      { termino: "Hecho", definicion: "Afirmación comprobable con datos o fuentes.", ejemplo: "El pudú mide cerca de 40 cm de altura." },
      { termino: "Opinión", definicion: "Valoración o punto de vista personal.", ejemplo: "El pudú es el animal más tierno." },
    ],
    microTramo: {
      titulo: "Idea principal y evidencia",
      consigna: "Distingue lo más importante del párrafo frente a los detalles secundarios.",
      contenido: "La idea principal resume en una oración el mensaje central del párrafo; los detalles entregan ejemplos o datos que la apoyan.",
    },
    ejemplo: {
      titulo: "Separar hechos de opiniones",
      pasos: ["Pregunta si el enunciado puede verificarse con una medición o fuente.", "Si depende del gusto personal, es una opinión."],
      errorFrecuente: "Confundir un detalle verdadero del texto con la idea principal del párrafo.",
    },
    tarjetas: [
      { frente: "¿Para qué sirven los subtítulos en un artículo informativo?", reverso: "Para organizar el texto en subtemas y ubicar información rápidamente." },
      { frente: "¿Cuál es la diferencia entre hecho y opinión?", reverso: "El hecho es comprobable; la opinión expresa un juicio personal." },
    ],
    diagnostico: {
      id: "len6-d1",
      enunciado: "¿Cuál de estas frases expresa un hecho comprobable?",
      alternativas: [
        { id: "a", texto: "El desierto de Atacama se ubica en el norte de Chile." },
        { id: "b", texto: "El desierto es el lugar más entretenido del mundo." },
        { id: "c", texto: "Me parece que el verano es mejor que el invierno." },
      ],
    },
    practica: [
      {
        id: "len6-p1",
        enunciado: "¿Qué enunciado corresponde a una opinión?",
        alternativas: [
          { id: "a", texto: "La escuela recicló 120 kg de papel." },
          { id: "b", texto: "Reciclar es la actividad más divertida del año." },
          { id: "c", texto: "El agua hierve a 100 grados Celsius al nivel del mar." },
        ],
        pistas: ["Busca palabras valorativas como 'más divertida'.", "Un dato con cantidad medible es un hecho.", "La alternativa B expresa un gusto personal."],
      },
      {
        id: "len6-p2",
        enunciado: "¿Cuál es el propósito principal de un artículo informativo?",
        alternativas: [
          { id: "a", texto: "Informar y explicar un tema real con claridad" },
          { id: "b", texto: "Crear un mundo mágico de ficción" },
          { id: "c", texto: "Escribir versos con rima" },
        ],
        pistas: ["Recuerda que es un texto no literario.", "Su objetivo es entregar conocimiento verificable.", "Informar y explicar hechos reales es su propósito."],
      },
    ],
    comprobacion: [
      { id: "len6-c1", enunciado: "¿Para qué se incluye una tabla comparativa en un artículo?", alternativas: [{ id: "a", texto: "Para comparar datos de manera rápida y visual" }, { id: "b", texto: "Para decorar sin aportar información" }, { id: "c", texto: "Para reemplazar el título" }] },
      { id: "len6-c2", enunciado: "La información que aparece escrita literalmente en el texto se llama:", alternativas: [{ id: "a", texto: "Explícita" }, { id: "b", texto: "Ficticia" }, { id: "c", texto: "Poética" }] },
      { id: "len6-c3", enunciado: "Al responder 'Según el texto...', ¿en qué debes basarte?", alternativas: [{ id: "a", texto: "En lo que dice el texto leído" }, { id: "b", texto: "Solo en tus gustos personales" }, { id: "c", texto: "En el largo de las alternativas" }] },
    ],
  },

  // ================= CIENCIAS NATURALES =================
  {
    subjectSlug: "ciencias",
    oaId: "cie-5b-oa12",
    codigo: "OA 12",
    titulo: "El agua en la Tierra y sus reservas",
    modulo: "Unidad 1 · El agua en el planeta",
    asignatura: "Ciencias Naturales",
    objetivo: "Describir la distribución del agua dulce y salada en la Tierra y comparar sus reservas.",
    vocabulario: [
      { termino: "Hidrósfera", definicion: "Conjunto de toda el agua presente en el planeta Tierra.", ejemplo: "Incluye océanos, glaciares, ríos, lagos y vapor." },
      { termino: "Glaciar", definicion: "Gran masa de hielo que forma la mayor reserva de agua dulce.", ejemplo: "Alimenta ríos durante el verano." },
    ],
    microTramo: {
      titulo: "Proporción 97 % salada y 3 % dulce",
      consigna: "Compara el tamaño relativo de las reservas de agua dulce.",
      contenido: "Casi toda el agua del planeta es salada (97 %). Del 3 % de agua dulce, cerca del 70 % está en glaciares y menos del 1 % en ríos y lagos.",
    },
    ejemplo: {
      titulo: "Analizar la escasez de agua dulce",
      pasos: ["Distingue agua total (97 % salada) de agua dulce (3 %).", "Recuerda que la mayor parte del agua dulce está congelada en glaciares."],
      errorFrecuente: "Creer que los ríos y lagos contienen la mayor parte del agua dulce del planeta.",
    },
    tarjetas: [
      { frente: "¿Qué porcentaje del agua del planeta es dulce?", reverso: "Aproximadamente el 3 %." },
      { frente: "¿Cuál es la mayor reserva de agua dulce?", reverso: "Los glaciares y casquetes polares." },
    ],
    diagnostico: {
      id: "cie12-d1",
      enunciado: "¿Qué porcentaje aproximado del agua de la Tierra corresponde a agua salada?",
      alternativas: [
        { id: "a", texto: "97 %" },
        { id: "b", texto: "50 %" },
        { id: "c", texto: "3 %" },
      ],
    },
    practica: [
      {
        id: "cie12-p1",
        enunciado: "¿Dónde se concentra la mayor reserva de agua dulce del planeta?",
        alternativas: [
          { id: "a", texto: "En glaciares y casquetes polares" },
          { id: "b", texto: "En ríos y lagos superficiales" },
          { id: "c", texto: "En las nubes" },
        ],
        pistas: ["La mayor parte del agua dulce está en estado sólido.", "Ríos y lagos son menos del 1 % del agua dulce.", "Son los glaciares y casquetes polares."],
      },
      {
        id: "cie12-p2",
        enunciado: "Si nieva muy poco en la cordillera en invierno, ¿qué ocurre con los ríos en verano?",
        alternativas: [
          { id: "a", texto: "Disminuye su caudal" },
          { id: "b", texto: "Aumenta su salinidad" },
          { id: "c", texto: "No cambia nada" },
        ],
        pistas: ["Los ríos de Chile se alimentan del deshielo cordillerano.", "Menos nieve significa menos agua disponible al derretirse.", "Por eso disminuye el caudal de los ríos."],
      },
    ],
    comprobacion: [
      { id: "cie12-c1", enunciado: "¿Cómo se llama el conjunto de toda el agua de la Tierra?", alternativas: [{ id: "a", texto: "Hidrósfera" }, { id: "b", texto: "Litósfera" }, { id: "c", texto: "Atmósfera" }] },
      { id: "cie12-c2", enunciado: "¿Qué porcentaje del agua dulce está en ríos y lagos?", alternativas: [{ id: "a", texto: "Menos del 1 %" }, { id: "b", texto: "Más del 80 %" }, { id: "c", texto: "50 %" }] },
      { id: "cie12-c3", enunciado: "¿Por qué no podemos beber agua de mar directamente?", alternativas: [{ id: "a", texto: "Por su alta concentración de sales minerales" }, { id: "b", texto: "Porque está siempre congelada" }, { id: "c", texto: "Porque no tiene oxígeno" }] },
    ],
  },
  {
    subjectSlug: "ciencias",
    oaId: "cie-5b-oa14",
    codigo: "OA 14",
    titulo: "Actividad humana y cuidado del agua",
    modulo: "Unidad 1 · El agua en el planeta",
    asignatura: "Ciencias Naturales",
    objetivo: "Explicar efectos positivos y negativos de la actividad humana en los cuerpos de agua y proponer medidas de cuidado.",
    vocabulario: [
      { termino: "Sobreexplotación", definicion: "Extraer más agua de la que el ciclo natural logra reponer.", ejemplo: "Secado de humedales y napas subterráneas." },
      { termino: "Riego tecnificado", definicion: "Sistema como el riego por goteo que entrega solo el agua justa.", ejemplo: "Reduce pérdidas por evaporación." },
    ],
    microTramo: {
      titulo: "Impactos y soluciones",
      consigna: "Contrasta prácticas contaminantes con soluciones científicas y cotidianas.",
      contenido: "Las plantas de tratamiento, el riego por goteo y el ahorro doméstico protegen la calidad y cantidad del agua disponible.",
    },
    ejemplo: {
      titulo: "Evaluar una planta de tratamiento",
      pasos: ["Identifica que depura aguas servidas antes de devolverlas al ambiente.", "Concluye que es un efecto humano positivo."],
      errorFrecuente: "Pensar que toda actividad humana sobre el agua es siempre negativa.",
    },
    tarjetas: [
      { frente: "¿Por qué no debe botarse aceite de cocina por el lavaplatos?", reverso: "Porque 1 litro de aceite puede contaminar hasta 1000 litros de agua." },
      { frente: "¿Qué ventaja tiene el riego por goteo?", reverso: "Entrega el agua directo a la raíz evitando desperdicio." },
    ],
    diagnostico: {
      id: "cie14-d1",
      enunciado: "¿Cuál de las siguientes acciones representa un efecto positivo humano sobre el agua?",
      alternativas: [
        { id: "a", texto: "Construir plantas de tratamiento de aguas servidas" },
        { id: "b", texto: "Verter desechos industriales al río" },
        { id: "c", texto: "Dejar plásticos en la playa" },
      ],
    },
    practica: [
      {
        id: "cie14-p1",
        enunciado: "¿Cuál es una medida directa de ahorro de agua en el hogar?",
        alternativas: [
          { id: "a", texto: "Reparar llaves que gotean y tomar duchas cortas" },
          { id: "b", texto: "Lavar la vereda con manguera abierta" },
          { id: "c", texto: "Botar aceite por el desagüe" },
        ],
        pistas: ["Busca una acción que reduzca litros desperdiciados.", "Las llaves goteando pierden cientos de litros al mes.", "Reparar filtraciones y duchas cortas ahorran agua."],
      },
      {
        id: "cie14-p2",
        enunciado: "¿Cómo afectan los plásticos en el océano a los animales marinos?",
        alternativas: [
          { id: "a", texto: "Los confunden con alimento o quedan enredados" },
          { id: "b", texto: "Los ayudan a nadar más rápido" },
          { id: "c", texto: "Aumentan el oxígeno del agua" },
        ],
        pistas: ["Los plásticos no son biodegradables.", "Tortugas y aves suelen ingerir bolsas pensando que son alimento.", "Causan asfixia, enredos y daño grave."],
      },
    ],
    comprobacion: [
      { id: "cie14-c1", enunciado: "¿Qué sistema agrícola ahorra más agua?", alternativas: [{ id: "a", texto: "Riego por goteo" }, { id: "b", texto: "Riego por inundación" }, { id: "c", texto: "Riego a mediodía con manguera" }] },
      { id: "cie14-c2", enunciado: "Reutilizar agua tratada para regar parques es un efecto:", alternativas: [{ id: "a", texto: "Positivo" }, { id: "b", texto: "Negativo" }, { id: "c", texto: "Irrelevante" }] },
      { id: "cie14-c3", enunciado: "¿Qué amenaza ocurre al extraer más agua de una napa de la que se recarga?", alternativas: [{ id: "a", texto: "Sobreexplotación" }, { id: "b", texto: "Condensación" }, { id: "c", texto: "Precipitación" }] },
    ],
  },

  // ================= HISTORIA, GEOGRAFÍA Y CIENCIAS SOCIALES =================
  {
    subjectSlug: "historia",
    oaId: "his-5b-oa9",
    codigo: "OA 9",
    titulo: "Las grandes zonas naturales de Chile",
    modulo: "Unidad 1 · El territorio chileno",
    asignatura: "Historia, Geografía y Ciencias Sociales",
    objetivo: "Caracterizar las cinco grandes zonas naturales de Chile y sus cuatro macroformas de relieve.",
    vocabulario: [
      { termino: "Macroformas del relieve", definicion: "Grandes unidades del terreno chileno de oeste a este.", ejemplo: "Planicies litorales, Cordillera de la Costa, Depresión Intermedia y Cordillera de los Andes." },
      { termino: "Valles transversales", definicion: "Cordones montañosos y valles que cruzan de cordillera a mar en el Norte Chico.", ejemplo: "Valle del Elqui y Valle del Limarí." },
    ],
    microTramo: {
      titulo: "De Norte Grande a Zona Austral",
      consigna: "Relaciona latitud con temperatura y precipitaciones en Chile.",
      contenido: "De norte a sur disminuyen las temperaturas promedio y aumentan las lluvias, dando origen a cinco zonas naturales distintas.",
    },
    ejemplo: {
      titulo: "Identificar una zona por sus rasgos",
      pasos: ["Observa pistas de relieve (altiplano, valles transversales, lagos o fiordos).", "Cruza esas pistas con el clima dominante."],
      errorFrecuente: "Confundir la Zona Sur (lagos y volcanes continuos) con la Zona Austral (fiordos, islas y glaciares).",
    },
    tarjetas: [
      { frente: "¿Cuáles son las cinco zonas naturales de Chile?", reverso: "Norte Grande, Norte Chico, Zona Central, Zona Sur y Zona Austral." },
      { frente: "¿Qué clima predomina en la Zona Central?", reverso: "Templado mediterráneo con estaciones bien marcadas." },
    ],
    diagnostico: {
      id: "his9-d1",
      enunciado: "¿En qué zona natural de Chile predominan los valles transversales?",
      alternativas: [
        { id: "a", texto: "Norte Chico" },
        { id: "b", texto: "Zona Austral" },
        { id: "c", texto: "Zona Sur" },
      ],
    },
    practica: [
      {
        id: "his9-p1",
        enunciado: "¿Cuál de estas macroformas se ubica junto al Océano Pacífico?",
        alternativas: [
          { id: "a", texto: "Planicies litorales" },
          { id: "b", texto: "Cordillera de los Andes" },
          { id: "c", texto: "Altiplano" },
        ],
        pistas: ["Ordena de oeste (mar) a este (frontera).", "La palabra litoral se refiere a la costa.", "Son las planicies litorales."],
      },
      {
        id: "his9-p2",
        enunciado: "¿Qué zona natural concentra la mayor parte de la población de Chile?",
        alternativas: [
          { id: "a", texto: "Zona Central" },
          { id: "b", texto: "Zona Austral" },
          { id: "c", texto: "Norte Grande" },
        ],
        pistas: ["Tiene clima templado mediterráneo y suelos fértiles.", "Allí se ubican Santiago, Valparaíso y Concepción.", "Es la Zona Central."],
      },
    ],
    comprobacion: [
      { id: "his9-c1", enunciado: "¿Qué rasgo distingue a la Zona Austral?", alternativas: [{ id: "a", texto: "Fiordos, islas, canales y glaciares" }, { id: "b", texto: "Desierto absoluto" }, { id: "c", texto: "Valles transversales semiáridos" }] },
      { id: "his9-c2", enunciado: "Al avanzar de norte a sur en Chile, en general:", alternativas: [{ id: "a", texto: "Aumentan las lluvias y bajan las temperaturas" }, { id: "b", texto: "Desaparecen los ríos" }, { id: "c", texto: "Sube la aridez" }] },
      { id: "his9-c3", enunciado: "¿Qué macroforma se encuentra al extremo este del país?", alternativas: [{ id: "a", texto: "Cordillera de los Andes" }, { id: "b", texto: "Planicies litorales" }, { id: "c", texto: "Cordillera de la Costa" }] },
    ],
  },
  {
    subjectSlug: "historia",
    oaId: "his-5b-oa10",
    codigo: "OA 10",
    titulo: "Recursos naturales y desarrollo sustentable",
    modulo: "Unidad 1 · El territorio chileno",
    asignatura: "Historia, Geografía y Ciencias Sociales",
    objetivo: "Reconocer recursos renovables y no renovables de Chile y comprender el desarrollo sustentable.",
    vocabulario: [
      { termino: "Recurso renovable", definicion: "Se regenera en tiempos cortos si se usa responsablemente.", ejemplo: "Bosques, peces, energía solar." },
      { termino: "Recurso no renovable", definicion: "Existe en cantidad limitada y tarda millones de años en formarse.", ejemplo: "Cobre, litio, carbón." },
    ],
    microTramo: {
      titulo: "Renovables, no renovables y sustentabilidad",
      consigna: "Clasifica los recursos principales de cada zona natural de Chile.",
      contenido: "El desarrollo sustentable permite aprovechar los recursos hoy sin agotarlos para las generaciones futuras.",
    },
    ejemplo: {
      titulo: "Clasificar litio y energía solar",
      pasos: ["El litio es un mineral finito: no renovable.", "La energía solar se renueva cada día: renovable."],
      errorFrecuente: "Creer que un recurso renovable nunca puede agotarse aunque se sobreexplote.",
    },
    tarjetas: [
      { frente: "¿Qué es el desarrollo sustentable?", reverso: "Satisfacer las necesidades actuales sin comprometer los recursos de las futuras generaciones." },
      { frente: "¿El cobre es renovable o no renovable?", reverso: "Es un recurso no renovable." },
    ],
    diagnostico: {
      id: "his10-d1",
      enunciado: "¿Cuál de los siguientes recursos es NO renovable?",
      alternativas: [
        { id: "a", texto: "Cobre" },
        { id: "b", texto: "Energía solar" },
        { id: "c", texto: "Bosque nativo" },
      ],
    },
    practica: [
      {
        id: "his10-p1",
        enunciado: "¿En qué zona natural de Chile destaca la extracción de cobre y litio junto a la energía solar?",
        alternativas: [
          { id: "a", texto: "Norte Grande" },
          { id: "b", texto: "Zona Sur" },
          { id: "c", texto: "Zona Austral" },
        ],
        pistas: ["Piensa en el desierto de Atacama y los salares.", "Allí hay alta radiación solar y grandes yacimientos mineros.", "Es el Norte Grande."],
      },
      {
        id: "his10-p2",
        enunciado: "¿Para qué existen las vedas en la pesca?",
        alternativas: [
          { id: "a", texto: "Para permitir que los peces se reproduzcan y no se agoten" },
          { id: "b", texto: "Para aumentar la contaminación marina" },
          { id: "c", texto: "Para impedir que los barcos naveguen" },
        ],
        pistas: ["Los peces son renovables, pero pueden sobreexplotarse.", "Una veda suspende temporalmente la captura.", "Protege la reproducción de la especie."],
      },
    ],
    comprobacion: [
      { id: "his10-c1", enunciado: "¿Cuál de estos es un recurso renovable?", alternativas: [{ id: "a", texto: "Energía eólica" }, { id: "b", texto: "Litio" }, { id: "c", texto: "Petróleo" }] },
      { id: "his10-c2", enunciado: "¿Qué actividad destaca especialmente en la Zona Sur?", alternativas: [{ id: "a", texto: "Silvicultura y ganadería bovina" }, { id: "b", texto: "Extracción de salitre" }, { id: "c", texto: "Minería de litio en salares" }] },
      { id: "his10-c3", enunciado: "Usar recursos hoy sin destruirlos para el futuro se llama:", alternativas: [{ id: "a", texto: "Desarrollo sustentable" }, { id: "b", texto: "Sobreexplotación" }, { id: "c", texto: "Deforestación" }] },
    ],
  },

  // ================= INGLÉS =================
  {
    subjectSlug: "ingles",
    oaId: "ing-5b-oa1",
    codigo: "OA 1",
    titulo: "Traveling, Transport and Places",
    modulo: "Unit 1 · Traveling",
    asignatura: "Inglés",
    objetivo: "Comprender y usar vocabulario de viajes, medios de transporte y lugares de la ciudad en inglés.",
    vocabulario: [
      { termino: "by bus / by train", definicion: "Preposición usada antes de medios de transporte.", ejemplo: "I travel to Valdivia by bus." },
      { termino: "on foot", definicion: "Expresión fija para decir 'a pie'.", ejemplo: "She goes to school on foot." },
    ],
    microTramo: {
      titulo: "Preposiciones de transporte",
      consigna: "Usa by + transporte sin artículo y on foot para caminar.",
      contenido: "En inglés decimos by bus, by plane, by car, by bike, pero siempre on foot para caminar.",
    },
    ejemplo: {
      titulo: "Comprender un diálogo breve de viaje",
      pasos: ["Identifica el destino después de 'going to'.", "Identifica el transporte después de 'by'."],
      errorFrecuente: "Decir 'by foot' o 'by the bus' en lugar de 'on foot' y 'by bus'.",
    },
    tarjetas: [
      { frente: "¿Cómo se dice 'a pie' en inglés?", reverso: "On foot." },
      { frente: "¿Qué significa 'Airport'?", reverso: "Aeropuerto." },
    ],
    diagnostico: {
      id: "ing1-d1",
      enunciado: "Completa la oración: «I go to school ___ foot.»",
      alternativas: [
        { id: "a", texto: "on" },
        { id: "b", texto: "by" },
        { id: "c", texto: "in" },
      ],
    },
    practica: [
      {
        id: "ing1-p1",
        enunciado: "¿Cuál oración está escrita correctamente en inglés?",
        alternativas: [
          { id: "a", texto: "We travel by plane." },
          { id: "b", texto: "We travel by the plane." },
          { id: "c", texto: "We travel on plane." },
        ],
        pistas: ["Con transportes usamos 'by'.", "No se agrega 'the' después de 'by'.", "La forma correcta es 'We travel by plane.'."],
      },
      {
        id: "ing1-p2",
        enunciado: "¿Qué significa la pregunta «Where are you going?»?",
        alternativas: [
          { id: "a", texto: "¿A dónde vas?" },
          { id: "b", texto: "¿Qué hora es?" },
          { id: "c", texto: "¿Cómo te llamas?" },
        ],
        pistas: ["'Where' pregunta por un lugar.", "'Going' viene del verbo go (ir).", "Significa '¿A dónde vas?'."],
      },
    ],
    comprobacion: [
      { id: "ing1-c1", enunciado: "¿Qué significa 'Train station'?", alternativas: [{ id: "a", texto: "Estación de tren" }, { id: "b", texto: "Aeropuerto" }, { id: "c", texto: "Museo" }] },
      { id: "ing1-c2", enunciado: "Completa: «She travels ___ bus.»", alternativas: [{ id: "a", texto: "by" }, { id: "b", texto: "on" }, { id: "c", texto: "at" }] },
      { id: "ing1-c3", enunciado: "¿Cuál palabra es un medio de transporte?", alternativas: [{ id: "a", texto: "Bicycle" }, { id: "b", texto: "Museum" }, { id: "c", texto: "Beach" }] },
    ],
  },
  {
    subjectSlug: "ingles",
    oaId: "ing-5b-oa12",
    codigo: "OA 12",
    titulo: "Describing Places with There is / There are",
    modulo: "Unit 1 · Traveling",
    asignatura: "Inglés",
    objetivo: "Describir lugares usando correctamente There is (singular) y There are (plural).",
    vocabulario: [
      { termino: "There is", definicion: "Significa 'hay' para un solo elemento (singular).", ejemplo: "There is a museum in my city." },
      { termino: "There are", definicion: "Significa 'hay' para dos o más elementos (plural).", ejemplo: "There are two parks near my house." },
    ],
    microTramo: {
      titulo: "Singular vs. Plural",
      consigna: "Observa si el sustantivo siguiente es singular o plural antes de elegir.",
      contenido: "Usa There is / There isn't para singular y There are / There aren't para plural.",
    },
    ejemplo: {
      titulo: "Elegir entre There is y There are",
      pasos: ["Mira el sustantivo después del espacio.", "Si es singular (a park), usa There is; si es plural (three buses), usa There are."],
      errorFrecuente: "Usar el verbo 'have' en lugar de 'There is / There are' para decir 'hay'.",
    },
    tarjetas: [
      { frente: "¿Cuándo usamos 'There are'?", reverso: "Cuando hablamos de dos o más elementos (plural)." },
      { frente: "¿Cómo se forma la pregunta singular con There is?", reverso: "Is there...?" },
    ],
    diagnostico: {
      id: "ing12-d1",
      enunciado: "Completa: «___ three parks in my town.»",
      alternativas: [
        { id: "a", texto: "There are" },
        { id: "b", texto: "There is" },
        { id: "c", texto: "Have" },
      ],
    },
    practica: [
      {
        id: "ing12-p1",
        enunciado: "Completa: «___ an airport near the city.»",
        alternativas: [
          { id: "a", texto: "There is" },
          { id: "b", texto: "There are" },
          { id: "c", texto: "Are there" },
        ],
        pistas: ["'An airport' es singular (un aeropuerto).", "Para singular usamos 'There is'.", "La respuesta correcta es 'There is'."],
      },
      {
        id: "ing12-p2",
        enunciado: "¿Cuál es la forma negativa plural correcta?",
        alternativas: [
          { id: "a", texto: "There aren't any trains." },
          { id: "b", texto: "There isn't any trains." },
          { id: "c", texto: "No have trains." },
        ],
        pistas: ["'Trains' es plural.", "El negativo de 'There are' es 'There aren't'.", "La alternativa A es correcta."],
      },
    ],
    comprobacion: [
      { id: "ing12-c1", enunciado: "Completa: «___ a museum on Main Street.»", alternativas: [{ id: "a", texto: "There is" }, { id: "b", texto: "There are" }, { id: "c", texto: "Are" }] },
      { id: "ing12-c2", enunciado: "¿Cómo preguntas si hay una playa?", alternativas: [{ id: "a", texto: "Is there a beach?" }, { id: "b", texto: "Are there a beach?" }, { id: "c", texto: "Have a beach?" }] },
      { id: "ing12-c3", enunciado: "¿Por qué decimos 'an airport'?", alternativas: [{ id: "a", texto: "Porque airport comienza con sonido vocálico" }, { id: "b", texto: "Porque es plural" }, { id: "c", texto: "Porque es un verbo" }] },
    ],
  },
];

export const VERSION_CATALOGO_5B_OTRAS = 2;

function leccionBasicaS1(
  subjectSlug: string,
  oaId: string,
  codigo: string,
  titulo: string,
  modulo: string,
  asignatura: string,
  objetivo: string,
): DefinicionLeccion5b {
  return {
    subjectSlug,
    oaId,
    codigo,
    titulo,
    modulo,
    asignatura,
    objetivo,
    vocabulario: [{ termino: codigo, definicion: titulo, ejemplo: objetivo }],
    microTramo: { titulo, consigna: objetivo, contenido: `Estudia la guía editorial completa de ${titulo} en el Modo Libro.` },
    ejemplo: { titulo: `Ejemplo clave · ${codigo}`, pasos: ["Revisa los conceptos centrales en el Modo Libro Editorial.", "Aplica la estrategia paso a paso en los ejercicios."], errorFrecuente: "Responder sin leer los datos y la pregunta completa." },
    tarjetas: [{ frente: `${codigo} · ${titulo}`, reverso: objetivo }],
    diagnostico: { id: `${oaId}-d1`, enunciado: `¿Qué aborda principalmente ${codigo}: ${titulo}?`, alternativas: [{ id: "a", texto: objetivo }, { id: "b", texto: "Un tema de otro nivel" }, { id: "c", texto: "Ninguna de las anteriores" }] },
    practica: [
      { id: `${oaId}-p1`, enunciado: `Según la guía de ${titulo}, ¿cuál afirmación describe el foco del capítulo?`, alternativas: [{ id: "a", texto: objetivo }, { id: "b", texto: "Contenido fuera del temario" }, { id: "c", texto: "Solo memorización sin comprensión" }], pistas: ["Revisa la página 1 del Modo Libro.", "Fíjate en el recuadro de Idea clave.", "La alternativa A resume el objetivo oficial."] },
      { id: `${oaId}-p2`, enunciado: `¿Qué estrategia recomienda la guía para dominar ${codigo}?`, alternativas: [{ id: "a", texto: "Leer el ejemplo resuelto y verificar paso a paso" }, { id: "b", texto: "Saltarse los enunciados" }, { id: "c", texto: "Adivinar al azar" }], pistas: ["Mira la síntesis final del capítulo.", "La comprobación paso a paso evita errores frecuentes.", "La alternativa A es la estrategia recomendada."] },
    ],
    comprobacion: [
      { id: `${oaId}-c1`, enunciado: `Foco principal de ${codigo}:`, alternativas: [{ id: "a", texto: objetivo }, { id: "b", texto: "Otro objetivo" }, { id: "c", texto: "No aplica" }] },
      { id: `${oaId}-c2`, enunciado: `¿Cómo prepararte mejor para ${titulo} en el Examen Libre?`, alternativas: [{ id: "a", texto: "Repasando la síntesis y ejemplos del Modo Libro" }, { id: "b", texto: "Sin practicar" }, { id: "c", texto: "Ignorando las unidades" }] },
      { id: `${oaId}-c3`, enunciado: `¿A qué semestre corresponde ${codigo} en la Malla 5.º Básico?`, alternativas: [{ id: "a", texto: "Semestre 1" }, { id: "b", texto: "Semestre 2" }, { id: "c", texto: "Solo 4.º Medio" }] },
    ],
  };
}

const DEFINICIONES_5B_S1_EXTRA: readonly DefinicionLeccion5b[] = [
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa1", "OA 1", "Grandes números y valor posicional", "Unidad 1 · Grandes números", "Matemática", "Leer, escribir, descomponer y comparar números naturales hasta la centena de millón."),
    ejemplo: {"titulo": "Ejemplo clave · Valor posicional en 23 405 060", "pasos": ["Separa en grupos de tres: 23 · 405 · 060.", "El 4 está en las centenas de mil: vale 400 000.", "Suma: 20 000 000 + 3 000 000 + 400 000 + 5 000 + 60."], "errorFrecuente": "Confundir el dígito con su valor según la posición."},
    diagnostico: {"id": "mat-5b-oa1-v2-d1", "enunciado": "¿Qué valor tiene el dígito 5 en 45.302.118?", "alternativas": [{"id": "a", "texto": "5.000"}, {"id": "b", "texto": "5.000.000"}, {"id": "c", "texto": "500.000"}]},
    practica: [{"id": "mat-5b-oa1-v2-p1", "enunciado": "¿Cómo se escribe «doce millones cuarenta mil siete»?", "alternativas": [{"id": "a", "texto": "12.040.007"}, {"id": "b", "texto": "12.400.007"}, {"id": "c", "texto": "12.040.700"}], "pistas": ["Separa millones, miles y unidades.", "Cada grupo después de los millones tiene tres cifras.", "Completa con ceros las posiciones vacías."]}, {"id": "mat-5b-oa1-v2-p2", "enunciado": "Redondea 6.783.450 a la centena de mil más cercana.", "alternativas": [{"id": "a", "texto": "6.700.000"}, {"id": "b", "texto": "6.800.000"}, {"id": "c", "texto": "7.000.000"}], "pistas": ["Ubica la cifra de las centenas de mil.", "Mira la cifra que está a su derecha.", "Si es 5 o más, sube en uno."]}],
    comprobacion: [{"id": "mat-5b-oa1-v2-c1", "enunciado": "¿Cuál de estos números es el mayor?", "alternativas": [{"id": "a", "texto": "9.098.999"}, {"id": "b", "texto": "9.100.001"}, {"id": "c", "texto": "9.099.909"}]}, {"id": "mat-5b-oa1-v2-c2", "enunciado": "¿Qué número es 30.000.000 + 400.000 + 2.000 + 5?", "alternativas": [{"id": "a", "texto": "30.402.005"}, {"id": "b", "texto": "30.420.005"}, {"id": "c", "texto": "3.402.005"}]}, {"id": "mat-5b-oa1-v2-c3", "enunciado": "¿Qué número sigue en 4.750.000, 4.850.000, 4.950.000?", "alternativas": [{"id": "a", "texto": "4.960.000"}, {"id": "b", "texto": "5.950.000"}, {"id": "c", "texto": "5.050.000"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa3", "OA 3", "Multiplicación de números naturales", "Unidad 1 · Grandes números", "Matemática", "Multiplicar números de 2 dígitos por 2 dígitos aplicando propiedad distributiva y algoritmo."),
    ejemplo: { titulo: "Ejemplo clave · 57 · 38", pasos: ["Unidades: 57 · 8 = 456.", "Decenas: 57 · 30 = 1.710.", "Suma: 456 + 1.710 = 2.166. La estimación 60 · 40 = 2.400 está cerca."], errorFrecuente: "Escribir la segunda fila sin su cero." },
    diagnostico: {"id": "mat-5b-oa3-v2-d1", "enunciado": "¿Cuánto es 24 · 30?", "alternativas": [{"id": "a", "texto": "72"}, {"id": "b", "texto": "720"}, {"id": "c", "texto": "7.200"}]},
    practica: [{"id": "mat-5b-oa3-v2-p1", "enunciado": "¿Cuánto es 46 · 27?", "alternativas": [{"id": "a", "texto": "414"}, {"id": "b", "texto": "1.242"}, {"id": "c", "texto": "1.142"}], "pistas": ["Estima primero: 50 · 30.", "Separa 27 en 20 + 7.", "Calcula 46 · 20 y 46 · 7, y súmalos."]}, {"id": "mat-5b-oa3-v2-p2", "enunciado": "Un colegio compra 35 cajas con 18 témperas cada una. ¿Qué expresión permite saber cuántas témperas compra?", "alternativas": [{"id": "a", "texto": "35 + 18"}, {"id": "b", "texto": "35 · 18"}, {"id": "c", "texto": "35 − 18"}], "pistas": ["Fíjate en qué cantidad se repite.", "Son 35 grupos iguales.", "Grupos iguales se calculan con una multiplicación."]}],
    comprobacion: [{"id": "mat-5b-oa3-v2-c1", "enunciado": "¿Cuál es la mejor estimación de 58 · 33?", "alternativas": [{"id": "a", "texto": "1.500"}, {"id": "b", "texto": "2.400"}, {"id": "c", "texto": "1.800"}]}, {"id": "mat-5b-oa3-v2-c2", "enunciado": "¿Qué expresión es equivalente a 16 · 42?", "alternativas": [{"id": "a", "texto": "16 · 40 + 16 · 2"}, {"id": "b", "texto": "10 · 42 + 6"}, {"id": "c", "texto": "16 · 4 + 16 · 2"}]}, {"id": "mat-5b-oa3-v2-c3", "enunciado": "Una bodega guarda 64 filas con 25 botellas cada una. Salen 150 botellas. ¿Cuántas quedan?", "alternativas": [{"id": "a", "texto": "1.750"}, {"id": "b", "texto": "1.600"}, {"id": "c", "texto": "1.450"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa4", "OA 4", "División con dividendos de tres dígitos", "Unidad 1 · Grandes números", "Matemática", "Dividir dividendos de 3 dígitos por divisores de 1 dígito e interpretar el resto."),
    ejemplo: {"titulo": "Ejemplo clave · Dividir 852 : 4", "pasos": ["8 centenas : 4 = 2.", "5 decenas : 4 = 1 y sobra 1 decena.", "12 unidades : 4 = 3. Cociente 213; comprueba: 213 · 4 = 852."], "errorFrecuente": "Omitir el cero en el cociente cuando una posición no alcanza para repartir."},
    diagnostico: {"id": "mat-5b-oa4-v2-d1", "enunciado": "¿Cuánto es 84 : 4?", "alternativas": [{"id": "a", "texto": "21"}, {"id": "b", "texto": "24"}, {"id": "c", "texto": "12"}]},
    practica: [{"id": "mat-5b-oa4-v2-p1", "enunciado": "¿Cuánto es 756 : 6?", "alternativas": [{"id": "a", "texto": "121"}, {"id": "b", "texto": "126"}, {"id": "c", "texto": "136"}], "pistas": ["Empieza por las centenas.", "La centena que sobra se cambia por 10 decenas.", "Comprueba multiplicando el cociente por 6."]}, {"id": "mat-5b-oa4-v2-p2", "enunciado": "¿Cuál es el resultado de 619 : 6?", "alternativas": [{"id": "a", "texto": "13 y resto 1"}, {"id": "b", "texto": "103 y resto 1"}, {"id": "c", "texto": "130 y resto 1"}], "pistas": ["Estima: 600 : 6 = 100.", "Si una posición no alcanza, escribe 0 en el cociente.", "Verifica: cociente · divisor + resto."]}],
    comprobacion: [{"id": "mat-5b-oa4-v2-c1", "enunciado": "¿Cuál es el resultado de 534 : 5?", "alternativas": [{"id": "a", "texto": "106 y resto 4"}, {"id": "b", "texto": "16 y resto 4"}, {"id": "c", "texto": "107 y resto 0"}]}, {"id": "mat-5b-oa4-v2-c2", "enunciado": "158 estudiantes viajan en minibuses de 9 asientos. ¿Cuántos minibuses se necesitan para que viajen todos?", "alternativas": [{"id": "a", "texto": "17"}, {"id": "b", "texto": "18"}, {"id": "c", "texto": "5"}]}, {"id": "mat-5b-oa4-v2-c3", "enunciado": "En una división, el divisor es 8, el cociente 47 y el resto 5. ¿Cuál es el dividendo?", "alternativas": [{"id": "a", "texto": "376"}, {"id": "b", "texto": "60"}, {"id": "c", "texto": "381"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa6", "OA 6", "Problemas con las cuatro operaciones", "Unidad 1 · Grandes números", "Matemática", "Resolver problemas y expresiones combinadas respetando la prioridad de operaciones."),
    ejemplo: {"titulo": "Ejemplo clave · Resolver 50 − (4 + 2) · 7", "pasos": ["Paréntesis: 4 + 2 = 6.", "Multiplicación: 6 · 7 = 42.", "Resta: 50 − 42 = 8."], "errorFrecuente": "Operar de izquierda a derecha sin respetar la prioridad."},
    diagnostico: {"id": "mat-5b-oa6-v2-d1", "enunciado": "¿Cuánto es 7 + 3 · 6?", "alternativas": [{"id": "a", "texto": "60"}, {"id": "b", "texto": "25"}, {"id": "c", "texto": "16"}]},
    practica: [{"id": "mat-5b-oa6-v2-p1", "enunciado": "¿Cuánto es 40 − 24 : 4 · 2?", "alternativas": [{"id": "a", "texto": "28"}, {"id": "b", "texto": "8"}, {"id": "c", "texto": "37"}], "pistas": ["Resuelve primero divisiones y multiplicaciones.", "Entre ellas, avanza de izquierda a derecha.", "La resta va al final."]}, {"id": "mat-5b-oa6-v2-p2", "enunciado": "Ana compra 3 poleras de $4.500 cada una y paga con $20.000. ¿Qué expresión calcula su vuelto?", "alternativas": [{"id": "a", "texto": "20.000 − 3 · 4.500"}, {"id": "b", "texto": "(20.000 − 3) · 4.500"}, {"id": "c", "texto": "20.000 − 4.500 + 3"}], "pistas": ["Calcula primero cuánto cuestan las poleras.", "Son 3 veces el mismo precio.", "El vuelto es lo entregado menos el costo."]}],
    comprobacion: [{"id": "mat-5b-oa6-v2-c1", "enunciado": "¿Cuánto es (15 + 9) : 3 · 4?", "alternativas": [{"id": "a", "texto": "2"}, {"id": "b", "texto": "27"}, {"id": "c", "texto": "32"}]}, {"id": "mat-5b-oa6-v2-c2", "enunciado": "Hay 5 cajas con 36 lápices cada una y se reparten en partes iguales entre 12 cursos. ¿Cuántos recibe cada curso?", "alternativas": [{"id": "a", "texto": "15"}, {"id": "b", "texto": "180"}, {"id": "c", "texto": "168"}]}, {"id": "mat-5b-oa6-v2-c3", "enunciado": "Una bicicleta cuesta $150.000. Se paga un pie de $30.000 y el resto en 8 cuotas iguales. ¿Cuánto vale cada cuota?", "alternativas": [{"id": "a", "texto": "18.750"}, {"id": "b", "texto": "15.000"}, {"id": "c", "texto": "22.500"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa12", "OA 12", "Adición y sustracción de números decimales", "Fracciones y decimales", "Matemática", "Sumar y restar números decimales empleando el valor posicional hasta la milésima."),
    prioridad: "solo_nivel",
    ejemplo: {"titulo": "Ejemplo clave · 6,2 - 3,745", "pasos": ["Escribe 6,2 como 6,200 y alinea las comas.", "Resta de derecha a izquierda haciendo los canjes: 6,200 - 3,745 = 2,455.", "Comprueba: 2,455 + 3,745 = 6,200."], "errorFrecuente": "Alinear los números por la derecha sin respetar la coma."},
    diagnostico: {"id": "mat-5b-oa12-d1", "enunciado": "¿Cuánto es 2,4 + 1,35?", "alternativas": [{"id": "a", "texto": "1,59"}, {"id": "b", "texto": "3,75"}, {"id": "c", "texto": "3,39"}]},
    practica: [{"id": "mat-5b-oa12-p1", "enunciado": "¿Cuánto es 4,786 + 2,45?", "alternativas": [{"id": "a", "texto": "7,236"}, {"id": "b", "texto": "5,031"}, {"id": "c", "texto": "6,136"}], "pistas": ["Completa 2,45 con un cero.", "Suma de derecha a izquierda y anota las reservas.", "La estimación es cercana a 7."]}, {"id": "mat-5b-oa12-p2", "enunciado": "¿Cuánto es 7 - 2,358?", "alternativas": [{"id": "a", "texto": "5,358"}, {"id": "b", "texto": "5,642"}, {"id": "c", "texto": "4,642"}], "pistas": ["Escribe 7 como 7,000.", "Haz los canjes a través de los ceros.", "Comprueba sumando la diferencia y el sustraendo."]}],
    comprobacion: [{"id": "mat-5b-oa12-c1", "enunciado": "¿Cuánto es 0,875 + 3,6?", "alternativas": [{"id": "a", "texto": "0,911"}, {"id": "b", "texto": "3,875"}, {"id": "c", "texto": "4,475"}]}, {"id": "mat-5b-oa12-c2", "enunciado": "Una cinta mide 5,2 m y se cortan 1,875 m. ¿Cuánto queda?", "alternativas": [{"id": "a", "texto": "3,325 m"}, {"id": "b", "texto": "4,675 m"}, {"id": "c", "texto": "7,075 m"}]}, {"id": "mat-5b-oa12-c3", "enunciado": "¿Qué número falta en ▢ - 1,46 = 3,8?", "alternativas": [{"id": "a", "texto": "2,34"}, {"id": "b", "texto": "5,26"}, {"id": "c", "texto": "4,26"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa14", "OA 14", "Patrones y reglas en sucesiones numéricas", "Patrones y álgebra", "Matemática", "Descubrir la regla que explica una sucesión y usarla para hacer predicciones."),
    ejemplo: {"titulo": "Ejemplo clave · Término 12 de 5, 11, 17, 23", "pasos": ["Descubre el cambio: cada término suma 6.", "Hasta la posición 12 hay 11 saltos.", "Calcula 5 + 11 · 6 = 71."], "errorFrecuente": "Usar 12 saltos en vez de 11."},
    diagnostico: {"id": "mat-5b-oa14-d1", "enunciado": "¿Qué número sigue en 9, 16, 23, 30, …?", "alternativas": [{"id": "a", "texto": "36"}, {"id": "b", "texto": "37"}, {"id": "c", "texto": "39"}]},
    practica: [{"id": "mat-5b-oa14-p1", "enunciado": "¿Cuál es la regla de 4, 12, 36, 108?", "alternativas": [{"id": "a", "texto": "Comienza en 4 y suma 8"}, {"id": "b", "texto": "Comienza en 4 y suma 24"}, {"id": "c", "texto": "Comienza en 4 y multiplica por 3"}], "pistas": ["Compara los dos primeros términos.", "Prueba esa operación con el tercero.", "Sumar 8 no lleva de 12 a 36."]}, {"id": "mat-5b-oa14-p2", "enunciado": "¿Cuál es el término 20 de 8, 13, 18, 23, …?", "alternativas": [{"id": "a", "texto": "103"}, {"id": "b", "texto": "108"}, {"id": "c", "texto": "100"}], "pistas": ["Cada término suma 5.", "Cuenta los saltos: posición menos 1.", "Son 19 saltos desde 8."]}],
    comprobacion: [{"id": "mat-5b-oa14-c1", "enunciado": "¿Qué número sigue en 90; 83,5; 77; 70,5; …?", "alternativas": [{"id": "a", "texto": "64"}, {"id": "b", "texto": "65"}, {"id": "c", "texto": "63,5"}]}, {"id": "mat-5b-oa14-c2", "enunciado": "La figura 1 tiene 7 puntos, la 2 tiene 11 y la 3 tiene 15. ¿Qué expresión da los puntos de la figura x?", "alternativas": [{"id": "a", "texto": "x + 4"}, {"id": "b", "texto": "x · 4 + 3"}, {"id": "c", "texto": "x · 7"}]}, {"id": "mat-5b-oa14-c3", "enunciado": "En la sucesión 6, 15, 24, 33, …, ¿qué posición ocupa el 87?", "alternativas": [{"id": "a", "texto": "9"}, {"id": "b", "texto": "11"}, {"id": "c", "texto": "10"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa15", "OA 15", "Ecuaciones e inecuaciones de un paso", "Patrones y álgebra", "Matemática", "Resolver problemas con ecuaciones e inecuaciones de un paso que involucren adiciones y sustracciones."),
    ejemplo: {"titulo": "Ejemplo clave · x + 27 = 63", "pasos": ["A x se le suma 27.", "Resta 27 en ambos lados: x = 36.", "Comprueba: 36 + 27 = 63."], "errorFrecuente": "Sumar 27 en vez de restarlo."},
    diagnostico: {"id": "mat-5b-oa15-d1", "enunciado": "¿Qué número falta en ▢ + 8 = 21?", "alternativas": [{"id": "a", "texto": "29"}, {"id": "b", "texto": "13"}, {"id": "c", "texto": "12"}]},
    practica: [{"id": "mat-5b-oa15-p1", "enunciado": "¿Cuál es la solución de x - 35 = 60?", "alternativas": [{"id": "a", "texto": "25"}, {"id": "b", "texto": "85"}, {"id": "c", "texto": "95"}], "pistas": ["A x se le resta 35.", "Usa la operación inversa.", "Comprueba restando 35 a tu resultado."]}, {"id": "mat-5b-oa15-p2", "enunciado": "¿Cuáles son las soluciones naturales, con el 0, de x + 6 < 10?", "alternativas": [{"id": "a", "texto": "0, 1, 2 y 3"}, {"id": "b", "texto": "0, 1, 2, 3 y 4"}, {"id": "c", "texto": "Solo 4"}], "pistas": ["Busca el número borde.", "Prueba si 4 cumple.", "10 no es menor que 10."]}],
    comprobacion: [{"id": "mat-5b-oa15-c1", "enunciado": "¿Cuál es la solución de 150 - x = 85?", "alternativas": [{"id": "a", "texto": "235"}, {"id": "b", "texto": "75"}, {"id": "c", "texto": "65"}]}, {"id": "mat-5b-oa15-c2", "enunciado": "Pedro tenía algunos pesos, recibió 450 y ahora tiene 1.200. ¿Qué ecuación lo representa?", "alternativas": [{"id": "a", "texto": "x + 450 = 1.200"}, {"id": "b", "texto": "x - 450 = 1.200"}, {"id": "c", "texto": "x + 1.200 = 450"}]}, {"id": "mat-5b-oa15-c3", "enunciado": "¿Cuál es el menor número natural que cumple x + 12 > 20?", "alternativas": [{"id": "a", "texto": "8"}, {"id": "b", "texto": "9"}, {"id": "c", "texto": "7"}]}],
  },
  {
    ...leccionBasicaS1("ciencias", "cie-5b-oa6", "OA 6", "Efectos nocivos del cigarrillo en el sistema respiratorio y circulatorio", "Unidad 3 · Cuerpo y salud", "Ciencias Naturales", "Explicar los efectos nocivos del cigarrillo en los sistemas respiratorio y circulatorio."),
    ejemplo: {"titulo": "Ejemplo clave · Seguir el humo", "pasos": ["El humo entra por la boca y llega a los alvéolos.", "El monóxido de carbono pasa a la sangre.", "Los órganos reciben menos oxígeno."], "errorFrecuente": "Pensar que el humo solo afecta a los pulmones."},
    diagnostico: {"id": "cie-5b-oa6-d1", "enunciado": "¿En qué parte de los pulmones se intercambian los gases?", "alternativas": [{"id": "a", "texto": "En la tráquea"}, {"id": "b", "texto": "En los alvéolos"}, {"id": "c", "texto": "En la laringe"}]},
    practica: [{"id": "cie-5b-oa6-p1", "enunciado": "¿Qué sustancia del tabaco produce adicción?", "alternativas": [{"id": "a", "texto": "Nicotina"}, {"id": "b", "texto": "Oxígeno"}, {"id": "c", "texto": "Vapor de agua"}], "pistas": ["Piensa en la dependencia.", "Es estimulante.", "Está en las hojas de tabaco."]}, {"id": "cie-5b-oa6-p2", "enunciado": "¿Cuál es un daño del sistema circulatorio?", "alternativas": [{"id": "a", "texto": "Pérdida del olfato"}, {"id": "b", "texto": "Bronquitis"}, {"id": "c", "texto": "Infarto"}], "pistas": ["Circulatorio: corazón y vasos.", "Descarta lo respiratorio.", "Se relaciona con coágulos."]}],
    comprobacion: [{"id": "cie-5b-oa6-c1", "enunciado": "Quien respira el humo de otras personas es un fumador:", "alternativas": [{"id": "a", "texto": "Activo"}, {"id": "b", "texto": "Pasivo"}, {"id": "c", "texto": "Ocasional"}]}, {"id": "cie-5b-oa6-c2", "enunciado": "El monóxido de carbono hace que la sangre:", "alternativas": [{"id": "a", "texto": "Transporte menos oxígeno"}, {"id": "b", "texto": "Transporte más oxígeno"}, {"id": "c", "texto": "Deje de tener agua"}]}, {"id": "cie-5b-oa6-c3", "enunciado": "Cuando el humo daña los cilios:", "alternativas": [{"id": "a", "texto": "Mejora la respiración"}, {"id": "b", "texto": "Baja la mucosidad"}, {"id": "c", "texto": "Se acumulan mucosidad y suciedad"}]}],
  },
  {
    ...leccionBasicaS1("ciencias", "cie-5b-oa7", "OA 7", "Microorganismos beneficiosos y dañinos (bacterias, hongos y virus)", "Unidad 3 · Cuerpo y salud", "Ciencias Naturales", "Distinguir bacterias, hongos y virus, sus efectos beneficiosos y dañinos y las medidas de prevención."),
    ejemplo: {"titulo": "Ejemplo clave · ¿Aliado o patógeno?", "pasos": ["Identifica el microbio: levadura.", "Observa su efecto: hace crecer la masa.", "Es un microorganismo beneficioso."], "errorFrecuente": "Creer que todos los microbios enferman."},
    diagnostico: {"id": "cie-5b-oa7-d1", "enunciado": "¿Con qué instrumento se observan las bacterias?", "alternativas": [{"id": "a", "texto": "Con una regla"}, {"id": "b", "texto": "Con un microscopio"}, {"id": "c", "texto": "Con un termómetro"}]},
    practica: [{"id": "cie-5b-oa7-p1", "enunciado": "¿Cuál necesita entrar en una célula para multiplicarse?", "alternativas": [{"id": "a", "texto": "Virus"}, {"id": "b", "texto": "Levadura"}, {"id": "c", "texto": "Lactobacilo"}], "pistas": ["No es una célula.", "Es el más pequeño.", "Causa la gripe."]}, {"id": "cie-5b-oa7-p2", "enunciado": "¿Qué microorganismo hace crecer la masa del pan?", "alternativas": [{"id": "a", "texto": "Un virus"}, {"id": "b", "texto": "Un protozoo"}, {"id": "c", "texto": "Una levadura"}], "pistas": ["Es un hongo.", "Es unicelular.", "Libera dióxido de carbono."]}],
    comprobacion: [{"id": "cie-5b-oa7-c1", "enunciado": "Los antibióticos actúan contra:", "alternativas": [{"id": "a", "texto": "Virus"}, {"id": "b", "texto": "Bacterias"}, {"id": "c", "texto": "Cualquier enfermedad"}]}, {"id": "cie-5b-oa7-c2", "enunciado": "El pie de atleta es causado por:", "alternativas": [{"id": "a", "texto": "Un hongo"}, {"id": "b", "texto": "Un virus"}, {"id": "c", "texto": "La falta de vitaminas"}]}, {"id": "cie-5b-oa7-c3", "enunciado": "Una medida contra infecciones digestivas es:", "alternativas": [{"id": "a", "texto": "Compartir cucharas"}, {"id": "b", "texto": "Dejar la comida al sol"}, {"id": "c", "texto": "Beber agua potable y lavar los alimentos"}]}],
  },
  {
    ...leccionBasicaS1("ciencias", "cie-5b-oa10", "OA 10", "Electricidad, circuitos eléctricos simples, conductores y aislantes", "Unidad 4 · La electricidad", "Ciencias Naturales", "Explicar el funcionamiento de un circuito eléctrico simple y distinguir conductores de aislantes."),
    ejemplo: {"titulo": "Ejemplo clave · ¿Se enciende?", "pasos": ["Busca la pila y el receptor.", "Revisa que el interruptor esté cerrado.", "Comprueba que el camino vuelva a la pila."], "errorFrecuente": "Olvidar que un solo corte detiene la corriente."},
    diagnostico: {"id": "cie-5b-oa10-d1", "enunciado": "¿Cuál es una fuente de energía en un circuito simple?", "alternativas": [{"id": "a", "texto": "El cable"}, {"id": "b", "texto": "La pila"}, {"id": "c", "texto": "El interruptor"}]},
    practica: [{"id": "cie-5b-oa10-p1", "enunciado": "Para que la ampolleta se encienda, el circuito debe estar:", "alternativas": [{"id": "a", "texto": "Cerrado"}, {"id": "b", "texto": "Abierto"}, {"id": "c", "texto": "Sin pila"}], "pistas": ["Piensa en el camino.", "No debe tener cortes.", "El interruptor une la línea."]}, {"id": "cie-5b-oa10-p2", "enunciado": "¿Cuál material es aislante?", "alternativas": [{"id": "a", "texto": "Cobre"}, {"id": "b", "texto": "Aluminio"}, {"id": "c", "texto": "Plástico"}], "pistas": ["Recubre los cables.", "No es un metal.", "Protege las manos."]}],
    comprobacion: [{"id": "cie-5b-oa10-c1", "enunciado": "Si una ampolleta se quema en un circuito en serie:", "alternativas": [{"id": "a", "texto": "Las demás brillan más"}, {"id": "b", "texto": "Las demás se apagan"}, {"id": "c", "texto": "No cambia nada"}]}, {"id": "cie-5b-oa10-c2", "enunciado": "Las luces de una casa se conectan en:", "alternativas": [{"id": "a", "texto": "Paralelo"}, {"id": "b", "texto": "Serie"}, {"id": "c", "texto": "Circuito abierto"}]}, {"id": "cie-5b-oa10-c3", "enunciado": "El interruptor sirve para:", "alternativas": [{"id": "a", "texto": "Producir energía"}, {"id": "b", "texto": "Aumentar el voltaje"}, {"id": "c", "texto": "Abrir y cerrar el circuito"}]}],
  },
  {
    ...leccionBasicaS1("ingles", "ing-5b-oa6", "OA 6", "What We Eat: vocabulario de alimentos, likes / dislikes", "Unit 3 · What We Eat", "Inglés", "Nombrar alimentos y expresar gustos y disgustos con like, likes, don't like y doesn't like."),
    ejemplo: {"titulo": "Ejemplo clave · Hablar de otra persona", "pasos": ["I love pears.", "Cambia el sujeto a she.", "She loves pears."], "errorFrecuente": "Decir she doesn't likes."},
    diagnostico: {"id": "ing-5b-oa6-d1", "enunciado": "Which word is a vegetable?", "alternativas": [{"id": "a", "texto": "peach"}, {"id": "b", "texto": "carrot"}, {"id": "c", "texto": "cheese"}]},
    practica: [{"id": "ing-5b-oa6-p1", "enunciado": "Choose the correct sentence.", "alternativas": [{"id": "a", "texto": "She like apples."}, {"id": "b", "texto": "She likes apples."}, {"id": "c", "texto": "She likes apple the."}], "pistas": ["Mira el sujeto.", "She es tercera persona.", "El verbo agrega s."]}, {"id": "ing-5b-oa6-p2", "enunciado": "Complete: «___ your brother like fish?»", "alternativas": [{"id": "a", "texto": "Does"}, {"id": "b", "texto": "Do"}, {"id": "c", "texto": "Is"}], "pistas": ["Es una pregunta.", "Your brother es he.", "El auxiliar de he es does."]}],
    comprobacion: [{"id": "ing-5b-oa6-c1", "enunciado": "Complete: «I like rice, ___ I don't like beans.»", "alternativas": [{"id": "a", "texto": "and"}, {"id": "b", "texto": "too"}, {"id": "c", "texto": "but"}]}, {"id": "ing-5b-oa6-c2", "enunciado": "Answer: «Do you like milk?»", "alternativas": [{"id": "a", "texto": "No, I doesn't."}, {"id": "b", "texto": "No, I don't."}, {"id": "c", "texto": "No, I'm not."}]}, {"id": "ing-5b-oa6-c3", "enunciado": "What meal do you usually eat in the morning?", "alternativas": [{"id": "a", "texto": "breakfast"}, {"id": "b", "texto": "dinner"}, {"id": "c", "texto": "lunch"}]}],
  },
  {
    ...leccionBasicaS1("ingles", "ing-5b-oa14", "OA 14", "Healthy habits: countable / uncountable y some / any", "Unit 3 · What We Eat", "Inglés", "Distinguir sustantivos contables e incontables, usar a, an, some y any y dar consejos con should."),
    ejemplo: {"titulo": "Ejemplo clave · Negar con any", "pasos": ["There is some milk.", "Cambia is por isn't.", "There isn't any milk."], "errorFrecuente": "Mantener some en la oración negativa."},
    diagnostico: {"id": "ing-5b-oa14-d1", "enunciado": "Which noun is uncountable?", "alternativas": [{"id": "a", "texto": "egg"}, {"id": "b", "texto": "pear"}, {"id": "c", "texto": "rice"}]},
    practica: [{"id": "ing-5b-oa14-p1", "enunciado": "Complete: «There are ___ apples in the bag.»", "alternativas": [{"id": "a", "texto": "some"}, {"id": "b", "texto": "an"}, {"id": "c", "texto": "any"}], "pistas": ["La oración es afirmativa.", "Apples es plural.", "No es negación ni pregunta."]}, {"id": "ing-5b-oa14-p2", "enunciado": "Complete: «Is there ___ sugar?»", "alternativas": [{"id": "a", "texto": "a"}, {"id": "b", "texto": "any"}, {"id": "c", "texto": "an"}], "pistas": ["Es una pregunta.", "Sugar no se cuenta.", "a y an no sirven con incontables."]}],
    comprobacion: [{"id": "ing-5b-oa14-c1", "enunciado": "Choose the correct sentence.", "alternativas": [{"id": "a", "texto": "I need a water."}, {"id": "b", "texto": "I need some waters."}, {"id": "c", "texto": "I need a glass of water."}]}, {"id": "ing-5b-oa14-c2", "enunciado": "Complete: «There ___ any eggs.»", "alternativas": [{"id": "a", "texto": "aren't"}, {"id": "b", "texto": "isn't"}, {"id": "c", "texto": "not"}]}, {"id": "ing-5b-oa14-c3", "enunciado": "Your friend is very tired. What do you say?", "alternativas": [{"id": "a", "texto": "You should to sleep."}, {"id": "b", "texto": "You should sleep."}, {"id": "c", "texto": "You should sleeps."}]}],
  },
  {
    ...leccionBasicaS1("ingles", "ing-5b-oa7", "OA 7", "What's the Weather Like?: clima, estaciones y vestimenta", "Unit 4 · What's the Weather Like?", "Inglés", "Preguntar y describir el clima, nombrar estaciones y relacionar la ropa con el tiempo."),
    ejemplo: {"titulo": "Ejemplo clave · Describir el día", "pasos": ["Pregunta: What's the weather like?", "Empieza con It's.", "It's windy and cool."], "errorFrecuente": "Decir It's wind en vez de It's windy."},
    diagnostico: {"id": "ing-5b-oa7-d1", "enunciado": "«Soleado» in English is:", "alternativas": [{"id": "a", "texto": "sunny"}, {"id": "b", "texto": "snowy"}, {"id": "c", "texto": "windy"}]},
    practica: [{"id": "ing-5b-oa7-p1", "enunciado": "Complete: «Look! It ___ now.»", "alternativas": [{"id": "a", "texto": "rain"}, {"id": "b", "texto": "is raining"}, {"id": "c", "texto": "rainy"}], "pistas": ["Hay una pista de tiempo.", "Look indica ahora.", "Usa is + -ing."]}, {"id": "ing-5b-oa7-p2", "enunciado": "In Chile, July is in:", "alternativas": [{"id": "a", "texto": "summer"}, {"id": "b", "texto": "spring"}, {"id": "c", "texto": "winter"}], "pistas": ["Piensa en Chile.", "En julio hace frío.", "Es la estación fría."]}],
    comprobacion: [{"id": "ing-5b-oa7-c1", "enunciado": "What do you wear on a rainy day?", "alternativas": [{"id": "a", "texto": "sandals"}, {"id": "b", "texto": "a raincoat"}, {"id": "c", "texto": "shorts"}]}, {"id": "ing-5b-oa7-c2", "enunciado": "Complete: «We play football ___ Saturday.»", "alternativas": [{"id": "a", "texto": "on"}, {"id": "b", "texto": "in"}, {"id": "c", "texto": "at the"}]}, {"id": "ing-5b-oa7-c3", "enunciado": "Answer: «What's the weather like?»", "alternativas": [{"id": "a", "texto": "I like it."}, {"id": "b", "texto": "She is nine."}, {"id": "c", "texto": "It's cloudy."}]}],
  },
  {
    ...leccionBasicaS1("ingles", "ing-5b-oa15", "OA 15", "Reading & Writing Review: comprensión lectora Examen Libre", "Unit 4 · What's the Weather Like?", "Inglés", "Comprender textos breves buscando evidencia y escribir oraciones ordenadas y revisadas."),
    ejemplo: {"titulo": "Ejemplo clave · Buscar evidencia", "pasos": ["Lee la pregunta: Where is the party?", "Where pide un lugar.", "Busca el lugar en el texto y subráyalo."], "errorFrecuente": "Responder desde la propia experiencia."},
    diagnostico: {"id": "ing-5b-oa15-d1", "enunciado": "Which question word asks about a place?", "alternativas": [{"id": "a", "texto": "Who"}, {"id": "b", "texto": "When"}, {"id": "c", "texto": "Where"}]},
    practica: [{"id": "ing-5b-oa15-p1", "enunciado": "«Library» means:", "alternativas": [{"id": "a", "texto": "biblioteca"}, {"id": "b", "texto": "librería"}, {"id": "c", "texto": "libreta"}], "pistas": ["Cuidado con el parecido.", "Allí se prestan libros.", "No es una tienda."]}, {"id": "ing-5b-oa15-p2", "enunciado": "Choose the correct sentence.", "alternativas": [{"id": "a", "texto": "He have a bike red."}, {"id": "b", "texto": "He has a red bike."}, {"id": "c", "texto": "He has a bike red."}], "pistas": ["Mira el verbo.", "Mira el adjetivo.", "El color va antes."]}],
    comprobacion: [{"id": "ing-5b-oa15-c1", "enunciado": "Text: «Sam never drinks coffee.» Sam drinks coffee:", "alternativas": [{"id": "a", "texto": "every day"}, {"id": "b", "texto": "sometimes"}, {"id": "c", "texto": "never"}]}, {"id": "ing-5b-oa15-c2", "enunciado": "Complete: «I'm happy ___ it's sunny.»", "alternativas": [{"id": "a", "texto": "because"}, {"id": "b", "texto": "but"}, {"id": "c", "texto": "or"}]}, {"id": "ing-5b-oa15-c3", "enunciado": "«Why» asks about:", "alternativas": [{"id": "a", "texto": "a person"}, {"id": "b", "texto": "a reason"}, {"id": "c", "texto": "a number"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa17", "OA 17", "Figuras 2D y 3D: aristas, caras, paralelas y perpendiculares", "Geometría", "Matemática", "Reconocer paralelismo y perpendicularidad en lados, caras y aristas."),
    ejemplo: {"titulo": "Ejemplo clave · Rectángulo ABCD", "pasos": ["Los lados opuestos no se tocan: AB // CD.", "Los lados vecinos forman 90°: AB ⊥ BC."], "errorFrecuente": "Creer que paralelo significa horizontal."},
    diagnostico: {"id": "mat-5b-oa17-d1", "enunciado": "¿Cuántos grados mide un ángulo recto?", "alternativas": [{"id": "a", "texto": "45"}, {"id": "b", "texto": "90"}, {"id": "c", "texto": "180"}]},
    practica: [{"id": "mat-5b-oa17-p1", "enunciado": "¿Cómo son dos rectas que nunca se cortan en un plano?", "alternativas": [{"id": "a", "texto": "Perpendiculares"}, {"id": "b", "texto": "Oblicuas"}, {"id": "c", "texto": "Paralelas"}], "pistas": ["Piensa en los rieles.", "Mantienen la distancia.", "No forman cruce."]}, {"id": "mat-5b-oa17-p2", "enunciado": "¿Cuántos pares de lados paralelos tiene un trapecio?", "alternativas": [{"id": "a", "texto": "1"}, {"id": "b", "texto": "2"}, {"id": "c", "texto": "0"}], "pistas": ["Mira los lados opuestos.", "No es paralelogramo.", "Solo un par."]}],
    comprobacion: [{"id": "mat-5b-oa17-c1", "enunciado": "En un cubo, ¿cuántos pares de caras paralelas hay?", "alternativas": [{"id": "a", "texto": "6"}, {"id": "b", "texto": "3"}, {"id": "c", "texto": "2"}]}, {"id": "mat-5b-oa17-c2", "enunciado": "Dos rectas se cortan formando 90°. Son:", "alternativas": [{"id": "a", "texto": "Perpendiculares"}, {"id": "b", "texto": "Paralelas"}, {"id": "c", "texto": "Oblicuas"}]}, {"id": "mat-5b-oa17-c3", "enunciado": "Desde una arista de un cubo, ¿cuántas aristas son paralelas a ella?", "alternativas": [{"id": "a", "texto": "4"}, {"id": "b", "texto": "12"}, {"id": "c", "texto": "3"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa18", "OA 18", "Congruencia y transformaciones isométricas", "Geometría", "Matemática", "Reconocer figuras congruentes y aplicar traslaciones, reflexiones y rotaciones."),
    ejemplo: {"titulo": "Ejemplo clave · Trasladar (1, 1)", "pasos": ["4 a la derecha: x = 1 + 4.", "2 arriba: y = 1 + 2.", "Queda (5, 3)."], "errorFrecuente": "Cambiar el orden de las coordenadas."},
    diagnostico: {"id": "mat-5b-oa18-d1", "enunciado": "¿Qué punto está 2 a la derecha y 5 arriba del origen?", "alternativas": [{"id": "a", "texto": "(5, 2)"}, {"id": "b", "texto": "(2, 5)"}, {"id": "c", "texto": "(2, 2)"}]},
    practica: [{"id": "mat-5b-oa18-p1", "enunciado": "Si (3, 4) se traslada 2 a la izquierda, queda en:", "alternativas": [{"id": "a", "texto": "(1, 4)"}, {"id": "b", "texto": "(5, 4)"}, {"id": "c", "texto": "(3, 2)"}], "pistas": ["Izquierda cambia x.", "Se resta.", "y no cambia."]}, {"id": "mat-5b-oa18-p2", "enunciado": "¿Cuál movimiento invierte la figura como un espejo?", "alternativas": [{"id": "a", "texto": "Traslación"}, {"id": "b", "texto": "Rotación"}, {"id": "c", "texto": "Reflexión"}], "pistas": ["Piensa en un espejo.", "Hay un eje.", "No es deslizar."]}],
    comprobacion: [{"id": "mat-5b-oa18-c1", "enunciado": "Dos figuras congruentes tienen:", "alternativas": [{"id": "a", "texto": "Solo la misma forma"}, {"id": "b", "texto": "La misma forma y tamaño"}, {"id": "c", "texto": "Solo el mismo color"}]}, {"id": "mat-5b-oa18-c2", "enunciado": "Al reflejar (1, 6) respecto de x = 4 se obtiene:", "alternativas": [{"id": "a", "texto": "(7, 6)"}, {"id": "b", "texto": "(4, 6)"}, {"id": "c", "texto": "(1, 2)"}]}, {"id": "mat-5b-oa18-c3", "enunciado": "Un giro de 180° equivale a:", "alternativas": [{"id": "a", "texto": "Un cuarto de vuelta"}, {"id": "b", "texto": "Una vuelta"}, {"id": "c", "texto": "Media vuelta"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa19", "OA 19", "Medición y conversión de longitudes (mm, cm, m, km)", "Medición", "Matemática", "Medir longitudes y convertir entre kilómetros, metros, centímetros y milímetros."),
    ejemplo: {"titulo": "Ejemplo clave · 3,7 m en cm", "pasos": ["cm es una unidad menor.", "Se multiplica por 100.", "Son 370 cm."], "errorFrecuente": "Escribir 4 m 8 cm como 4,8 m."},
    diagnostico: {"id": "mat-5b-oa19-d1", "enunciado": "¿Cuántos centímetros hay en 1 metro?", "alternativas": [{"id": "a", "texto": "10"}, {"id": "b", "texto": "100"}, {"id": "c", "texto": "1.000"}]},
    practica: [{"id": "mat-5b-oa19-p1", "enunciado": "¿Cuánto es 450 m en kilómetros?", "alternativas": [{"id": "a", "texto": "4,5 km"}, {"id": "b", "texto": "0,45 km"}, {"id": "c", "texto": "45 km"}], "pistas": ["km es mayor.", "Se divide.", "Divide por 1.000."]}, {"id": "mat-5b-oa19-p2", "enunciado": "¿Cuántos milímetros son 6 cm 4 mm?", "alternativas": [{"id": "a", "texto": "64 mm"}, {"id": "b", "texto": "604 mm"}, {"id": "c", "texto": "10 mm"}], "pistas": ["1 cm = 10 mm.", "Convierte los cm.", "Suma los mm."]}],
    comprobacion: [{"id": "mat-5b-oa19-c1", "enunciado": "¿Cuál longitud es igual a 4 m 8 cm?", "alternativas": [{"id": "a", "texto": "4,8 m"}, {"id": "b", "texto": "48 cm"}, {"id": "c", "texto": "408 cm"}]}, {"id": "mat-5b-oa19-c2", "enunciado": "¿Cuál es la mayor?", "alternativas": [{"id": "a", "texto": "1,2 m"}, {"id": "b", "texto": "95 cm"}, {"id": "c", "texto": "1.180 mm"}]}, {"id": "mat-5b-oa19-c3", "enunciado": "¿Qué unidad conviene para la distancia entre dos ciudades?", "alternativas": [{"id": "a", "texto": "Milímetro"}, {"id": "b", "texto": "Centímetro"}, {"id": "c", "texto": "Kilómetro"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa22", "OA 22", "Áreas de triángulos, paralelogramos y trapecios", "Medición", "Matemática", "Calcular áreas de triángulos, paralelogramos y trapecios y estimar áreas irregulares."),
    ejemplo: {"titulo": "Ejemplo clave · Triángulo de base 10 cm y altura 7 cm", "pasos": ["10 · 7 = 70.", "70 : 2 = 35.", "Área: 35 cm²."], "errorFrecuente": "Olvidar dividir por 2."},
    diagnostico: {"id": "mat-5b-oa22-d1", "enunciado": "¿Cuál es el área de un rectángulo de 7 cm por 3 cm?", "alternativas": [{"id": "a", "texto": "20 cm²"}, {"id": "b", "texto": "21 cm²"}, {"id": "c", "texto": "10 cm²"}]},
    practica: [{"id": "mat-5b-oa22-p1", "enunciado": "Un paralelogramo de base 9 cm y altura 4 cm tiene área:", "alternativas": [{"id": "a", "texto": "36 cm²"}, {"id": "b", "texto": "18 cm²"}, {"id": "c", "texto": "13 cm²"}], "pistas": ["Base por altura.", "No se divide.", "Multiplica 9 y 4."]}, {"id": "mat-5b-oa22-p2", "enunciado": "Un triángulo de base 12 m y altura 5 m tiene área:", "alternativas": [{"id": "a", "texto": "60 m²"}, {"id": "b", "texto": "17 m²"}, {"id": "c", "texto": "30 m²"}], "pistas": ["Multiplica base y altura.", "Luego la mitad.", "60 : 2."]}],
    comprobacion: [{"id": "mat-5b-oa22-c1", "enunciado": "Un trapecio de bases 11 cm y 5 cm y altura 4 cm tiene área:", "alternativas": [{"id": "a", "texto": "64 cm²"}, {"id": "b", "texto": "32 cm²"}, {"id": "c", "texto": "220 cm²"}]}, {"id": "mat-5b-oa22-c2", "enunciado": "La altura de una figura es:", "alternativas": [{"id": "a", "texto": "Perpendicular a la base"}, {"id": "b", "texto": "Siempre el lado inclinado"}, {"id": "c", "texto": "El perímetro"}]}, {"id": "mat-5b-oa22-c3", "enunciado": "Con 18 cuadrados completos y 14 incompletos de 1 cm², una buena estimación es:", "alternativas": [{"id": "a", "texto": "32 cm²"}, {"id": "b", "texto": "18 cm²"}, {"id": "c", "texto": "25 cm²"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa23", "OA 23", "Promedio aritmético de datos e interpretación", "Datos y probabilidades", "Matemática", "Calcular el promedio de un conjunto de datos e interpretarlo."),
    ejemplo: {"titulo": "Ejemplo clave · Promedio de 12, 18, 9 y 21", "pasos": ["Suma: 60.", "Hay 4 datos.", "60 : 4 = 15."], "errorFrecuente": "Dejar fuera los datos iguales a cero."},
    diagnostico: {"id": "mat-5b-oa23-d1", "enunciado": "¿Cuánto es 7 + 2 + 6?", "alternativas": [{"id": "a", "texto": "13"}, {"id": "b", "texto": "15"}, {"id": "c", "texto": "16"}]},
    practica: [{"id": "mat-5b-oa23-p1", "enunciado": "El promedio de 4, 8 y 9 es:", "alternativas": [{"id": "a", "texto": "7"}, {"id": "b", "texto": "21"}, {"id": "c", "texto": "8"}], "pistas": ["Suma los datos.", "Cuenta cuántos son.", "21 : 3."]}, {"id": "mat-5b-oa23-p2", "enunciado": "El promedio de 3, 0, 2, 4 y 1 es:", "alternativas": [{"id": "a", "texto": "2,5"}, {"id": "b", "texto": "10"}, {"id": "c", "texto": "2"}], "pistas": ["El cero cuenta.", "Son 5 datos.", "10 : 5."]}],
    comprobacion: [{"id": "mat-5b-oa23-c1", "enunciado": "El promedio de 6 cajas es 4 kg. El total es:", "alternativas": [{"id": "a", "texto": "10 kg"}, {"id": "b", "texto": "24 kg"}, {"id": "c", "texto": "1,5 kg"}]}, {"id": "mat-5b-oa23-c2", "enunciado": "Si se agrega un dato mayor que el promedio, este:", "alternativas": [{"id": "a", "texto": "Sube"}, {"id": "b", "texto": "Baja"}, {"id": "c", "texto": "No cambia"}]}, {"id": "mat-5b-oa23-c3", "enunciado": "Para promediar 8 con las notas 7 y 8 y una tercera, esta debe ser:", "alternativas": [{"id": "a", "texto": "8"}, {"id": "b", "texto": "7,5"}, {"id": "c", "texto": "9"}]}],
  },
  {
    ...leccionBasicaS1("matematica", "mat-5b-oa24", "OA 24 y 26", "Probabilidad de eventos, tablas y gráficos de barras/líneas", "Datos y probabilidades", "Matemática", "Describir la posibilidad de eventos e interpretar tablas y gráficos de barras y de líneas."),
    ejemplo: {"titulo": "Ejemplo clave · Bolsa con 9 azules y 1 blanca", "pasos": ["Blanca: 1 caso de 10.", "Es poco posible.", "Verde: imposible."], "errorFrecuente": "Confundir poco posible con imposible."},
    diagnostico: {"id": "mat-5b-oa24-d1", "enunciado": "Con un dado común, sacar un 8 es:", "alternativas": [{"id": "a", "texto": "Seguro"}, {"id": "b", "texto": "Imposible"}, {"id": "c", "texto": "Posible"}]},
    practica: [{"id": "mat-5b-oa24-p1", "enunciado": "Sacar un número menor que 7 en ese dado es:", "alternativas": [{"id": "a", "texto": "Seguro"}, {"id": "b", "texto": "Poco posible"}, {"id": "c", "texto": "Imposible"}], "pistas": ["Mira las caras.", "Van de 1 a 6.", "¿Alguna no cumple?"]}, {"id": "mat-5b-oa24-p2", "enunciado": "El total es 25 y dos filas tienen 9 y 7. La tercera es:", "alternativas": [{"id": "a", "texto": "16"}, {"id": "b", "texto": "41"}, {"id": "c", "texto": "9"}], "pistas": ["Suma las conocidas.", "Resta del total.", "25 - 16."]}],
    comprobacion: [{"id": "mat-5b-oa24-c1", "enunciado": "Para mostrar la temperatura cada hora conviene un gráfico de:", "alternativas": [{"id": "a", "texto": "Una sola barra"}, {"id": "b", "texto": "Líneas"}, {"id": "c", "texto": "Ninguno"}]}, {"id": "mat-5b-oa24-c2", "enunciado": "En una bolsa con 9 azules y 1 blanca, sacar blanca es:", "alternativas": [{"id": "a", "texto": "Poco posible"}, {"id": "b", "texto": "Imposible"}, {"id": "c", "texto": "Seguro"}]}, {"id": "mat-5b-oa24-c3", "enunciado": "Si la temperatura pasa de 14 a 19 grados, aumentó:", "alternativas": [{"id": "a", "texto": "33 grados"}, {"id": "b", "texto": "14 grados"}, {"id": "c", "texto": "5 grados"}]}],
  },
  {
    ...leccionBasicaS1("lenguaje", "len-5b-oa7", "OA 7", "Evaluación crítica de información en diversos textos y fuentes", "Módulo 3", "Lenguaje y Comunicación", "Evaluar críticamente la información de textos de distinto origen revisando autoría, propósito, completitud y fuentes."),
    ejemplo: {"titulo": "Ejemplo clave · Evaluar un mensaje sin autor", "pasos": ["Busca autor y fecha: no aparecen.", "Revisa la prueba: solo dice «me contaron».", "Contrasta con una fuente identificada antes de repetirlo."], "errorFrecuente": "Creer un texto solo porque tiene un título llamativo."},
    diagnostico: {"id": "len-5b-oa7-d1", "enunciado": "¿Cuál de estas afirmaciones es un hecho comprobable?", "alternativas": [{"id": "a", "texto": "La función fue preciosa."}, {"id": "b", "texto": "La función comenzó a las 18:00."}, {"id": "c", "texto": "Todos deberían ver la función."}]},
    practica: [{"id": "len-5b-oa7-p1", "enunciado": "Un anuncio de una marca dice que su leche es la mejor. ¿Cuál es su propósito principal?", "alternativas": [{"id": "a", "texto": "Vender el producto"}, {"id": "b", "texto": "Narrar un cuento"}, {"id": "c", "texto": "Dar instrucciones de seguridad"}], "pistas": ["Mira quién lo publica.", "Piensa quién gana si lo crees.", "La marca vende leche."]}, {"id": "len-5b-oa7-p2", "enunciado": "¿Qué señal hace menos confiable una página?", "alternativas": [{"id": "a", "texto": "Muestra la fecha"}, {"id": "b", "texto": "Nombra a su autor"}, {"id": "c", "texto": "No dice de dónde salen sus datos"}], "pistas": ["Busca qué impide revisar.", "Un dato debe tener origen.", "Dos opciones son señales de confianza."]}],
    comprobacion: [{"id": "len-5b-oa7-c1", "enunciado": "Una noticia solo recoge la opinión de uno de los dos grupos en conflicto. La noticia es:", "alternativas": [{"id": "a", "texto": "Equilibrada"}, {"id": "b", "texto": "Parcial"}, {"id": "c", "texto": "Un instructivo"}]}, {"id": "len-5b-oa7-c2", "enunciado": "Dos textos se contradicen. ¿Qué conviene hacer primero?", "alternativas": [{"id": "a", "texto": "Revisar autor, fecha y pruebas de cada uno"}, {"id": "b", "texto": "Creer el más corto"}, {"id": "c", "texto": "Creer el que tiene más mayúsculas"}]}, {"id": "len-5b-oa7-c3", "enunciado": "¿Cuál es una evaluación con fundamento?", "alternativas": [{"id": "a", "texto": "No me gustó"}, {"id": "b", "texto": "Es malo porque sí"}, {"id": "c", "texto": "Confío poco porque no tiene autor ni fecha"}]}],
  },
  {
    ...leccionBasicaS1("lenguaje", "len-5b-oa14", "OA 14", "Escritura creativa de narraciones con estructura y conectores", "Módulo 3", "Lenguaje y Comunicación", "Escribir creativamente narraciones con estructura clara, conectores adecuados, descripciones y diálogo."),
    ejemplo: {"titulo": "Ejemplo clave · Planificar un relato", "pasos": ["Define protagonista y deseo.", "Inventa el obstáculo que rompe la calma.", "Decide el final y une los hechos con conectores."], "errorFrecuente": "Escribir sin plan y terminar la historia de golpe."},
    diagnostico: {"id": "len-5b-oa14-d1", "enunciado": "¿En qué momento de un relato ocurre el problema que rompe la calma?", "alternativas": [{"id": "a", "texto": "Inicio"}, {"id": "b", "texto": "Quiebre"}, {"id": "c", "texto": "Desenlace"}]},
    practica: [{"id": "len-5b-oa14-p1", "enunciado": "¿Qué conector expresa oposición?", "alternativas": [{"id": "a", "texto": "sin embargo"}, {"id": "b", "texto": "además"}, {"id": "c", "texto": "luego"}], "pistas": ["Busca el que contradice.", "«Además» suma.", "«Luego» ordena en el tiempo."]}, {"id": "len-5b-oa14-p2", "enunciado": "¿Qué oración está escrita con narrador protagonista?", "alternativas": [{"id": "a", "texto": "Marta cruzó el puente."}, {"id": "b", "texto": "Ellos cruzaron el puente."}, {"id": "c", "texto": "Crucé el puente temblando."}], "pistas": ["Busca el «yo».", "Mira la terminación del verbo.", "«Crucé» corresponde a yo."]}],
    comprobacion: [{"id": "len-5b-oa14-c1", "enunciado": "¿Cuál descripción deja imaginar mejor?", "alternativas": [{"id": "a", "texto": "El patio era lindo."}, {"id": "b", "texto": "El patio olía a menta y crujían las hojas secas."}, {"id": "c", "texto": "El patio era un patio."}]}, {"id": "len-5b-oa14-c2", "enunciado": "«Estoy lista», dijo Ana. En estilo indirecto es:", "alternativas": [{"id": "a", "texto": "Ana dijo que estaba lista."}, {"id": "b", "texto": "Ana dijo estoy lista que."}, {"id": "c", "texto": "Ana pregunta lista."}]}, {"id": "len-5b-oa14-c3", "enunciado": "Después de escribir el borrador conviene:", "alternativas": [{"id": "a", "texto": "Entregarlo sin leer"}, {"id": "b", "texto": "Borrar todo siempre"}, {"id": "c", "texto": "Revisar sentido, orden y ortografía"}]}],
  },
  {
    ...leccionBasicaS1("lenguaje", "len-5b-oa15", "OA 15", "Escritura de artículos informativos organizados por subtemas", "Módulo 4", "Lenguaje y Comunicación", "Escribir artículos informativos organizados en subtemas, con introducción, desarrollo, conclusión y fuentes."),
    ejemplo: {"titulo": "Ejemplo clave · De un tema amplio a un plan", "pasos": ["Acota: de «las plantas» a «un huerto en el balcón».", "Define subtemas: lugar, materiales y cuidado.", "Escribe un párrafo por subtema y anota las fuentes."], "errorFrecuente": "Mezclar varios subtemas en un mismo párrafo."},
    diagnostico: {"id": "len-5b-oa15-d1", "enunciado": "¿Cuál es el tema mejor acotado para un artículo breve?", "alternativas": [{"id": "a", "texto": "Los animales"}, {"id": "b", "texto": "Cómo se alimentan las abejas"}, {"id": "c", "texto": "La naturaleza"}]},
    practica: [{"id": "len-5b-oa15-p1", "enunciado": "¿Qué parte presenta el tema y adelanta los aspectos que se explicarán?", "alternativas": [{"id": "a", "texto": "La introducción"}, {"id": "b", "texto": "La lista de fuentes"}, {"id": "c", "texto": "El pie de la imagen"}], "pistas": ["Está al comienzo.", "Anticipa lo que viene.", "No es la lista final."]}, {"id": "len-5b-oa15-p2", "enunciado": "¿Qué apoyo entrega la oración «El compost es un abono hecho de restos vegetales»?", "alternativas": [{"id": "a", "texto": "Una opinión"}, {"id": "b", "texto": "Un saludo"}, {"id": "c", "texto": "Una definición"}], "pistas": ["Responde a «¿qué es?».", "No expresa gusto.", "Explica el significado de una palabra."]}],
    comprobacion: [{"id": "len-5b-oa15-c1", "enunciado": "En un artículo, cada párrafo de desarrollo debería tratar:", "alternativas": [{"id": "a", "texto": "Todos los temas"}, {"id": "b", "texto": "Un subtema"}, {"id": "c", "texto": "Solo una opinión"}]}, {"id": "len-5b-oa15-c2", "enunciado": "«Conviene regar con cuidado, ___ el exceso de agua daña las raíces».", "alternativas": [{"id": "a", "texto": "ya que"}, {"id": "b", "texto": "pero"}, {"id": "c", "texto": "finalmente"}]}, {"id": "len-5b-oa15-c3", "enunciado": "¿Qué debe hacer la conclusión?", "alternativas": [{"id": "a", "texto": "Abrir un tema nuevo"}, {"id": "b", "texto": "Copiar el título"}, {"id": "c", "texto": "Recoger las ideas principales"}]}],
  },
  leccionBasicaS1("lenguaje", "len-5b-oa4", "OA 4", "Análisis profundo de narraciones y lenguaje figurado", "Unidad 1 · La unión hace la fuerza", "Lenguaje y Comunicación", "Interpretar lenguaje figurado, costumbres y consecuencias en narraciones."),
  leccionBasicaS1("lenguaje", "len-5b-oa5", "OA 5", "Comprensión de poemas y figuras literarias", "Unidad 2 · Emociones que sanan", "Lenguaje y Comunicación", "Distinguir verso, estrofa, rima consonante/asonante, personificación y comparación."),
  leccionBasicaS1("ciencias", "cie-5b-oa1", "OA 1", "Organización de los seres vivos", "Unidad 2 · Organización biológica", "Ciencias Naturales", "Ordenar y explicar los niveles célula, tejido, órgano, sistema y organismo."),
  leccionBasicaS1("ciencias", "cie-5b-oa5", "OA 5", "Alimentación saludable y nutrientes", "Unidad 2 · Nutrición y salud", "Ciencias Naturales", "Clasificar nutrientes según su función e interpretar sellos nutricionales."),
  leccionBasicaS1("historia", "his-5b-oa2", "OA 2", "Proceso de conquista de América y Chile", "Unidad 2 · Expansión europea", "Historia, Geografía y Ciencias Sociales", "Describir empresas de conquista, expediciones de Almagro y Valdivia y fundación de Santiago."),
  leccionBasicaS1("historia", "his-5b-oa3", "OA 3", "Impacto y consecuencias de la conquista", "Unidad 2 · Expansión europea", "Historia, Geografía y Ciencias Sociales", "Analizar consecuencias demográficas, culturales, alimentarias y el mestizaje."),
  {
    ...leccionBasicaS1("historia", "his-5b-oa6", "OA 6", "La Colonia en América y Chile: economía, sociedad y mestizaje", "Unidad 3 · La Colonia", "Historia, Geografía y Ciencias Sociales", "Describir la dependencia colonial, la economía, el trabajo indígena, la sociedad y el mestizaje."),
    ejemplo: {"titulo": "Ejemplo clave · Identificar un grupo social", "pasos": ["Mira el lugar de nacimiento.", "Mira el origen de sus padres.", "Nacido en América de padres europeos: criollo."], "errorFrecuente": "Confundir criollo con mestizo."},
    diagnostico: {"id": "his-5b-oa6-d1", "enunciado": "¿Cómo se llama el país que gobernaba las colonias?", "alternativas": [{"id": "a", "texto": "Metrópoli"}, {"id": "b", "texto": "Cabildo"}, {"id": "c", "texto": "Encomienda"}]},
    practica: [{"id": "his-5b-oa6-p1", "enunciado": "El monopolio comercial obligaba a las colonias a:", "alternativas": [{"id": "a", "texto": "Comerciar con cualquier país"}, {"id": "b", "texto": "Comerciar en general solo con España"}, {"id": "c", "texto": "No comerciar"}], "pistas": ["Monopolio habla de un solo socio.", "Piensa en quién gobernaba.", "Es España."]}, {"id": "his-5b-oa6-p2", "enunciado": "Un grupo indígena asignado a un español para trabajar o tributar era una:", "alternativas": [{"id": "a", "texto": "Tertulia"}, {"id": "b", "texto": "Tasa"}, {"id": "c", "texto": "Encomienda"}], "pistas": ["Es un sistema de trabajo.", "Implicaba un encargo.", "Empieza con E."]}],
    comprobacion: [{"id": "his-5b-oa6-c1", "enunciado": "¿Quiénes eran los criollos?", "alternativas": [{"id": "a", "texto": "Nacidos en España"}, {"id": "b", "texto": "Hijos de europeos nacidos en América"}, {"id": "c", "texto": "Hijos de indígenas y africanos"}]}, {"id": "his-5b-oa6-c2", "enunciado": "El mestizaje es:", "alternativas": [{"id": "a", "texto": "La mezcla de personas y culturas de distinto origen"}, {"id": "b", "texto": "Un impuesto"}, {"id": "c", "texto": "Un cargo de gobierno"}]}, {"id": "his-5b-oa6-c3", "enunciado": "¿Qué institución resolvía asuntos de la ciudad?", "alternativas": [{"id": "a", "texto": "Casa de Contratación"}, {"id": "b", "texto": "Consejo de Indias"}, {"id": "c", "texto": "Cabildo"}]}],
  },
  {
    ...leccionBasicaS1("historia", "his-5b-oa7", "OA 7", "Relaciones fronterizas, Parlamento y vida cotidiana colonial", "Unidad 3 · La Colonia", "Historia, Geografía y Ciencias Sociales", "Explicar las relaciones fronterizas, los parlamentos y la vida cotidiana en el Chile colonial."),
    ejemplo: {"titulo": "Ejemplo clave · Reconocer una relación fronteriza", "pasos": ["Busca si hay combate, intercambio o acuerdo.", "Un trueque es intercambio.", "Una reunión de negociación es un parlamento."], "errorFrecuente": "Creer que en la frontera solo hubo guerra."},
    diagnostico: {"id": "his-5b-oa7-d1", "enunciado": "¿Qué río marcó la frontera?", "alternativas": [{"id": "a", "texto": "Maipo"}, {"id": "b", "texto": "Biobío"}, {"id": "c", "texto": "Loa"}]},
    practica: [{"id": "his-5b-oa7-p1", "enunciado": "El triunfo mapuche de 1598 se conoce como:", "alternativas": [{"id": "a", "texto": "Curalaba"}, {"id": "b", "texto": "Quilín"}, {"id": "c", "texto": "Negrete"}], "pistas": ["Es una batalla.", "Fue a fines del siglo XVI.", "Empieza con C."]}, {"id": "his-5b-oa7-p2", "enunciado": "Una reunión entre autoridades españolas y líderes mapuche para acordar era:", "alternativas": [{"id": "a", "texto": "Una maloca"}, {"id": "b", "texto": "Una trilla"}, {"id": "c", "texto": "Un parlamento"}], "pistas": ["Implica diálogo.", "No es guerra.", "Su nombre viene de hablar."]}],
    comprobacion: [{"id": "his-5b-oa7-c1", "enunciado": "El conchavo era:", "alternativas": [{"id": "a", "texto": "Un impuesto"}, {"id": "b", "texto": "Un trueque"}, {"id": "c", "texto": "Un fuerte"}]}, {"id": "his-5b-oa7-c2", "enunciado": "¿Quién impulsó la guerra defensiva?", "alternativas": [{"id": "a", "texto": "Luis de Valdivia"}, {"id": "b", "texto": "Alonso de Ribera"}, {"id": "c", "texto": "Pedro de Valdivia"}]}, {"id": "his-5b-oa7-c3", "enunciado": "En la hacienda, separar el grano de trigo era la:", "alternativas": [{"id": "a", "texto": "Vendimia"}, {"id": "b", "texto": "Tertulia"}, {"id": "c", "texto": "Trilla"}]}],
  },
  {
    ...leccionBasicaS1("historia", "his-5b-oa13", "OA 13", "Derechos de las personas e instituciones que los resguardan", "Unidad 4 · Derechos y ciudadanía", "Historia, Geografía y Ciencias Sociales", "Explicar que las personas tienen derechos que deben respetar pares, comunidad y Estado, con ejemplos de la Constitución y de la Convención del Niño."),
    ejemplo: {"titulo": "Ejemplo clave · Identificar un derecho", "pasos": ["Lee la situación.", "Pregunta qué necesidad protegida está en juego.", "No poder opinar sobre algo propio afecta el derecho a ser escuchado."], "errorFrecuente": "Confundir un derecho con un capricho."},
    diagnostico: {"id": "his-5b-oa13-d1", "enunciado": "¿Quiénes tienen derechos?", "alternativas": [{"id": "a", "texto": "Solo los adultos"}, {"id": "b", "texto": "Todas las personas"}, {"id": "c", "texto": "Solo las autoridades"}]},
    practica: [{"id": "his-5b-oa13-p1", "enunciado": "¿Qué texto es la ley fundamental de Chile?", "alternativas": [{"id": "a", "texto": "La Constitución"}, {"id": "b", "texto": "El reglamento escolar"}, {"id": "c", "texto": "Una ordenanza"}], "pistas": ["Es la ley más importante.", "Organiza el Estado.", "Empieza con C."]}, {"id": "his-5b-oa13-p2", "enunciado": "¿Qué institución se dedica a los derechos de niñas y niños?", "alternativas": [{"id": "a", "texto": "SERNAC"}, {"id": "b", "texto": "Casa de Moneda"}, {"id": "c", "texto": "Defensoría de la Niñez"}], "pistas": ["Su nombre habla de la niñez.", "Defiende.", "Es una defensoría."]}],
    comprobacion: [{"id": "his-5b-oa13-c1", "enunciado": "Que un derecho sea inalienable significa que:", "alternativas": [{"id": "a", "texto": "Dura un año"}, {"id": "b", "texto": "No se puede quitar ni renunciar"}, {"id": "c", "texto": "Solo vale en el colegio"}]}, {"id": "his-5b-oa13-c2", "enunciado": "Convención del Niño es de:", "alternativas": [{"id": "a", "texto": "1989"}, {"id": "b", "texto": "1789"}, {"id": "c", "texto": "2005"}]}, {"id": "his-5b-oa13-c3", "enunciado": "¿Quién es el principal garante de los derechos?", "alternativas": [{"id": "a", "texto": "Los vecinos"}, {"id": "b", "texto": "Las empresas"}, {"id": "c", "texto": "El Estado"}]}],
  },
  {
    ...leccionBasicaS1("historia", "his-5b-oa14", "OA 14", "Derechos, deberes ciudadanos y participación en comunidad", "Unidad 4 · Derechos y ciudadanía", "Historia, Geografía y Ciencias Sociales", "Relacionar derechos y deberes, practicar actitudes cívicas y participar en la comunidad."),
    ejemplo: {"titulo": "Ejemplo clave · Derecho y deber", "pasos": ["Identifica el derecho: opinar.", "Pregunta qué necesitan los demás para ejercerlo también.", "El deber es escuchar con respeto."], "errorFrecuente": "Exigir derechos sin cumplir deberes."},
    diagnostico: {"id": "his-5b-oa14-d1", "enunciado": "Un deber es:", "alternativas": [{"id": "a", "texto": "Un premio"}, {"id": "b", "texto": "Una responsabilidad hacia otros y la comunidad"}, {"id": "c", "texto": "Un juego"}]},
    practica: [{"id": "his-5b-oa14-p1", "enunciado": "Una norma obligatoria dictada por el Estado es una:", "alternativas": [{"id": "a", "texto": "Ley"}, {"id": "b", "texto": "Costumbre familiar"}, {"id": "c", "texto": "Preferencia"}], "pistas": ["Tiene sanción legal.", "La fijan autoridades.", "Empieza con L."]}, {"id": "his-5b-oa14-p2", "enunciado": "Votar directamente en un plebiscito es participación:", "alternativas": [{"id": "a", "texto": "Indirecta"}, {"id": "b", "texto": "Informal sin decisión"}, {"id": "c", "texto": "Directa"}], "pistas": ["No hay representante.", "Tú decides.", "Lo contrario de indirecta."]}],
    comprobacion: [{"id": "his-5b-oa14-c1", "enunciado": "¿Cuál es una actitud cívica?", "alternativas": [{"id": "a", "texto": "Copiar en una prueba"}, {"id": "b", "texto": "Respetar opiniones distintas"}, {"id": "c", "texto": "Rayar muros"}]}, {"id": "his-5b-oa14-c2", "enunciado": "Un buen primer paso ante un conflicto es:", "alternativas": [{"id": "a", "texto": "Calmarse y escuchar"}, {"id": "b", "texto": "Gritar"}, {"id": "c", "texto": "Ignorar las normas"}]}, {"id": "his-5b-oa14-c3", "enunciado": "¿Cuál es una organización de la sociedad civil?", "alternativas": [{"id": "a", "texto": "Un supermercado"}, {"id": "b", "texto": "Un banco"}, {"id": "c", "texto": "Una junta de vecinos"}]}],
  },
  leccionBasicaS1("ingles", "ing-5b-oa5", "OA 5", "Rooms of the House and Prepositions", "Unit 2 · The Place Where I Live", "Inglés", "Describir habitaciones de la casa y ubicación de objetos con in, on, under y next to."),
  leccionBasicaS1("ingles", "ing-5b-oa13", "OA 13", "Daily Routines in Simple Present", "Unit 2 · The Place Where I Live", "Inglés", "Expresar rutinas diarias en Simple Present aplicando la regla de -s y don't / doesn't."),
];

export async function sembrarOtrasAsignaturas5bSql(
  c: Pick<Client, "execute">,
): Promise<{ sembradas: number; asignaturasActivadas: string[] }> {
  await c.execute(`
    CREATE TABLE IF NOT EXISTS universal_lessons (
      id TEXT PRIMARY KEY,
      oa_id TEXT NOT NULL UNIQUE,
      level_subject_id TEXT NOT NULL,
      learning_objective_id TEXT,
      knowledge_item_id TEXT,
      version INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      payload_json TEXT NOT NULL,
      updated_at INTEGER
    )
  `);

  const lsRows = (
    await c.execute(
      `SELECT ls.id, s.slug
       FROM level_subjects ls
       JOIN subjects s ON s.id = ls.subject_id
       WHERE ls.level_id = '5b'`,
    )
  ).rows;

  const lsBySlug = new Map<string, string>();
  for (const r of lsRows) {
    lsBySlug.set(String(r.slug).toLowerCase(), String(r.id));
  }

  const ahora = Math.floor(Date.now() / 1000);
  let sembradas = 0;
  const activadas = new Set<string>();
  const ordenPorLs = new Map<string, number>();

  const resolverLs = (clave: string): string | undefined => {
    const directo = lsBySlug.get(clave);
    if (directo) return directo;
    for (const [slug, id] of lsBySlug.entries()) {
      if (slug.startsWith(`${clave}-`)) return id;
    }
    return undefined;
  };

  const todasDefiniciones = [...DEFINICIONES_5B_OTRAS_ASIGNATURAS, ...DEFINICIONES_5B_S1_EXTRA];
  for (const def of todasDefiniciones) {
    const lsId = resolverLs(def.subjectSlug);
    if (!lsId) continue;
    const sortOrder = (ordenPorLs.get(lsId) ?? 0) + 1;
    ordenPorLs.set(lsId, sortOrder);

    const leccion = aLeccionPublica(def);
    const payload = JSON.stringify(leccion);
    const id = `ul-${def.oaId}`;
    const existente = (
      await c.execute({ sql: "SELECT version FROM universal_lessons WHERE oa_id = ? LIMIT 1", args: [def.oaId] })
    ).rows[0];

    if (!existente) {
      await c.execute({
        sql: `INSERT INTO universal_lessons
                (id, oa_id, level_subject_id, learning_objective_id, knowledge_item_id, version, sort_order, payload_json, updated_at)
              VALUES (?, ?, ?, NULL, NULL, ?, ?, ?, ?)`,
        args: [id, def.oaId, lsId, VERSION_CATALOGO_5B_OTRAS, sortOrder, payload, ahora],
      });
      sembradas++;
    } else {
      await c.execute({
        sql: `UPDATE universal_lessons
              SET level_subject_id = ?, version = ?, sort_order = ?, payload_json = ?, updated_at = ?
              WHERE oa_id = ?`,
        args: [lsId, VERSION_CATALOGO_5B_OTRAS, sortOrder, payload, ahora, def.oaId],
      });
      sembradas++;
    }

    await c.execute({
      sql: "UPDATE level_subjects SET delivery_mode = 'aula_universal' WHERE id = ?",
      args: [lsId],
    });
    activadas.add(lsId);
  }

  return { sembradas, asignaturasActivadas: Array.from(activadas) };
}
