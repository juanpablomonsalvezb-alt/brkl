import type { Leccion1m } from "./tipos";

export const LECCIONES_1M_INGLES: Leccion1m[] = [
  {
    oaId: "ing-1m-oa9",
    codigo: "OA 9",
    titulo: "Comprensión lectora: trabajo, estudios y cultura",
    modulo: "Módulo 1 · Comprensión lectora",
    objetivo: "Comprender ideas generales, información explícita, relaciones temporales y conectores en textos adaptados y auténticos.",
    vocabulario: [
      { termino: "Although", definicion: "Conector de contraste o concesión que equivale a 'aunque'.", ejemplo: "Although it was demanding, she passed." },
      { termino: "So that", definicion: "Conector de propósito o finalidad que equivale a 'para que'.", ejemplo: "Arrive early so that we can talk." },
    ],
    microTramo: {
      titulo: "Tiempos y conectores al leer",
      consigna: "Fíjate si una acción terminó en el pasado (ago / used to) o continúa hoy (has/have + since/for).",
      contenido: "Although marca contraste, so that expresa finalidad y According to... atribuye una idea a una fuente externa.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Continuidad presente",
      pasos: [
        "Lee: Javiera has lived in Punta Arenas since 2020. Before, she used to live in Talca.",
        "Present Perfect (has lived) indica que sigue viviendo en Punta Arenas hoy.",
        "Used to live confirma que ya no vive en Talca.",
      ],
      errorFrecuente: "Usar although y but juntos en la misma oración.",
    },
    tarjetas: [
      { frente: "¿Qué expresa el conector so that?", reverso: "Propósito o finalidad ('para que')." },
      { frente: "¿Qué indica 'According to specialists...'?", reverso: "Que la idea pertenece a una fuente externa citada, no solo a la opinión del autor." },
    ],
    diagnostico: {
      enunciado: "En *Camila has worked as a solar technician since 2022. She used to repair bicycles*, ¿cuál es su trabajo actual?",
      alternativas: ["Reparar bicicletas", "Técnica en energía solar", "No trabaja actualmente"],
      correcta: "b",
      explicacion: "Has worked + since 2022 indica continuidad presente; used to repair indica un oficio pasado.",
    },
    practica: [
      {
        enunciado: "En *They check the solar panels twice a week so that local towns receive reliable power*, el conector *so that* introduce:",
        alternativas: ["El propósito o finalidad", "Un contraste", "Un hábito pasado"],
        correcta: "a",
        explicacion: "So that explica para qué realizan la revisión de los paneles.",
        pistas: ["Pregúntate para qué revisan los paneles.", "So that equivale a 'para que'.", "Introduce el propósito."],
      },
      {
        enunciado: "¿Cuál oración usa correctamente el conector *although*?",
        alternativas: [
          "Although it is cheap, but I am not sure.",
          "Although but it is cheap, I am not sure.",
          "Although it is cheap, I am not sure.",
        ],
        correcta: "c",
        explicacion: "Although ya expresa el contraste y nunca se combina con but en la misma oración.",
        pistas: ["Evita duplicar el contraste.", "No uses although y but juntos.", "La tercera oración es la correcta."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En *Both engineers and technicians collaborate on wind turbines*, la estructura *both... and...* expresa:",
        alternativas: ["Adición enfática de dos elementos", "Exclusión mutua", "Una fecha pasada"],
        correcta: "a",
        explicacion: "Both... and... incluye enfáticamente a ambos grupos ('tanto... como...').",
      },
      {
        enunciado: "La expresión *part-time job* en un texto sobre estudiantes universitarios significa:",
        alternativas: ["Trabajo de tiempo completo", "Trabajo de jornada parcial o medio tiempo", "Beca de posgrado"],
        correcta: "b",
        explicacion: "Part-time se refiere a una jornada laboral parcial compatible con estudios.",
      },
      {
        enunciado: "En *According to recent reports, e-learning has grown rapidly*, la frase inicial sirve para:",
        alternativas: [
          "Expresar un deseo futuro",
          "Dar una orden al lector",
          "Atribuir el dato a una fuente externa",
        ],
        correcta: "c",
        explicacion: "According to ('según') cita informes o especialistas que respaldan la afirmación.",
      },
    ],
  },
  {
    oaId: "ing-1m-oa10",
    codigo: "OA 10",
    titulo: "Textos no literarios, afijos y adjetivos -ed/-ing",
    modulo: "Módulo 1 · Textos no literarios",
    objetivo: "Analizar avisos, catálogos y reseñas usando prefijos de oposición, sufijos de ocupaciones y adjetivos -ed/-ing.",
    vocabulario: [
      { termino: "Adjetivos -ing / -ed", definicion: "-ing describe cosas o situaciones; -ed describe cómo se siente una persona.", ejemplo: "The job is tiring / I am tired." },
      { termino: "Prefijos ir-/dis-/un-", definicion: "Partículas iniciales que forman el antónimo de un adjetivo.", ejemplo: "responsible -> irresponsible" },
    ],
    microTramo: {
      titulo: "Afijos y emociones precisas",
      consigna: "Comprueba si describes una situación (-ing) o el sentimiento de una persona (-ed).",
      contenido: "Prefijos ir-, dis- y un- crean antónimos; sufijos -er, -or, -ist e -ian nombran profesiones.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Elegir -ed o -ing",
      pasos: [
        "La exhibición despierta interés -> The exhibit is interesting (-ing).",
        "El visitante experimenta interés -> The visitor is interested (-ed).",
      ],
      errorFrecuente: "Escribir 'I am boring' (soy aburrido) en vez de 'I am bored' (estoy aburrido).",
    },
    tarjetas: [
      { frente: "¿Cuál es el antónimo con prefijo de respectful?", reverso: "Disrespectful." },
      { frente: "¿Qué profesión nombra la palabra compuesta firefighter?", reverso: "Bombero." },
    ],
    diagnostico: {
      enunciado: "Elige la opción correcta: *The twelve-hour shift was very ___, so the nurse felt ___.*",
      alternativas: ["tired / tiring", "tiring / tired", "tiring / tiring"],
      correcta: "b",
      explicacion: "El turno provoca cansancio (tiring); la enfermera experimenta el cansancio (tired).",
    },
    practica: [
      {
        enunciado: "¿Cuál es la forma correcta del antónimo de *responsible* y *reliable* usando prefijos?",
        alternativas: ["irresponsible / unreliable", "disresponsible / irreliable", "unresponsible / disreliable"],
        correcta: "a",
        explicacion: "Antes de r se usa ir- (irresponsible); con reliable se usa un- (unreliable).",
        pistas: ["Observa que responsible empieza con r.", "Con r el prefijo negativo habitual es ir-.", "Reliable forma su opuesto con un-."],
      },
      {
        enunciado: "En un catálogo educativo, ¿cuál frase corresponde a un **hecho** verificable?",
        alternativas: [
          "This is the most exciting course in the country!",
          "Everyone will love our teachers.",
          "The course lasts 12 weeks and includes 24 live lessons.",
        ],
        correcta: "c",
        explicacion: "La duración en semanas y la cantidad de clases son datos objetivos comprobables.",
        pistas: ["Busca cifras medibles.", "Descarta superlativos comerciales o promesas.", "12 weeks y 24 live lessons son hechos."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué sufijo forma nombres de ocupaciones como *pianist*, *journalist* y *scientist*?",
        alternativas: ["-ist", "-less", "-tion"],
        correcta: "a",
        explicacion: "El sufijo -ist identifica personas dedicadas a una disciplina, arte o profesión.",
      },
      {
        enunciado: "¿Cuál oración expresa correctamente 'estoy muy interesado en robótica'?",
        alternativas: ["I am very interesting in robotics.", "I am very interested in robotics.", "I have very interest in robotics."],
        correcta: "b",
        explicacion: "Para el sentimiento o interés personal se usa el adjetivo terminado en -ed (interested).",
      },
      {
        enunciado: "El texto *Part-time Guide needed. Send your CV before March 20* tiene como propósito:",
        alternativas: [
          "Relatar una biografía histórica",
          "Explicar un fenómeno físico",
          "Reclutar postulantes para un puesto laboral",
        ],
        correcta: "c",
        explicacion: "Es un aviso de empleo (job ad) orientado a recibir postulaciones.",
      },
    ],
  },
  {
    oaId: "ing-1m-oa13",
    codigo: "OA 13",
    titulo: "Escritura multimodal: voz pasiva, hábitos y opinión",
    modulo: "Módulo 2 · Expresión escrita",
    objetivo: "Escribir textos informativos y creativos usando voz pasiva, used to, need to/needn't y recursos multimodales.",
    vocabulario: [
      { termino: "Past passive", definicion: "Estructura was/were + participio pasado (+ by) para destacar la obra o proceso.", ejemplo: "This song was composed by Violeta Parra." },
      { termino: "Needn't", definicion: "Modal que indica falta de necesidad; va seguido directo de verbo base sin 'to'.", ejemplo: "You needn't bring paper." },
    ],
    microTramo: {
      titulo: "Procesos y contrastes históricos",
      consigna: "Usa was/were + participio para obras y procesos, y didn't use to (sin d) para hábitos pasados.",
      contenido: "Combina conectores First of all, although, so that y and last con un apoyo visual coherente.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Activa a pasiva",
      pasos: [
        "Activa: Gabriela Mistral wrote this poem in 1922.",
        "Objeto pasa a sujeto: This poem...",
        "Pasiva: This poem was written by Gabriela Mistral in 1922.",
      ],
      errorFrecuente: "Escribir 'didn't used to' o 'needn't to bring'.",
    },
    tarjetas: [
      { frente: "¿Cómo se niega 'I used to work there'?", reverso: "I didn't use to work there (sin 'd' en use)." },
      { frente: "¿Qué lleva después de needn't?", reverso: "Verbo base directo, sin 'to' (You needn't worry)." },
    ],
    diagnostico: {
      enunciado: "¿Cuál oración expresa correctamente la voz pasiva en pasado?",
      alternativas: [
        "These murals was painted by teenagers.",
        "These murals were painted by teenagers.",
        "These murals were paint by teenagers.",
      ],
      correcta: "b",
      explicacion: "Con sujeto plural (murals) se usa were + participio pasado (painted).",
    },
    practica: [
      {
        enunciado: "Elige la oración gramaticalmente correcta sobre ausencia de necesidad:",
        alternativas: [
          "You needn't bring a dictionary today.",
          "You needn't to bring a dictionary today.",
          "You needn't bringing a dictionary today.",
        ],
        correcta: "a",
        explicacion: "Needn't funciona como verbo modal y lleva infinitivo sin to.",
        pistas: ["Needn't no usa la preposición to.", "El verbo que sigue va en forma base.", "La opción a es correcta."],
      },
      {
        enunciado: "¿Cuál oración describe correctamente un hábito pasado negativo?",
        alternativas: [
          "Our town didn't used to have solar lamps.",
          "Our town not use to have solar lamps.",
          "Our town didn't use to have solar lamps.",
        ],
        correcta: "c",
        explicacion: "Al usar el auxiliar didn't, el verbo use vuelve a su forma base sin d.",
        pistas: ["El pasado ya está marcado en didn't.", "Por eso use pierde la d final.", "Didn't use to."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Transforma a voz pasiva: *A Chilean engineer designed this bridge.*",
        alternativas: [
          "This bridge was designed by a Chilean engineer.",
          "This bridge were designed by a Chilean engineer.",
          "This bridge designed by a Chilean engineer.",
        ],
        correcta: "a",
        explicacion: "Sujeto singular (this bridge) usa was + participio (designed) + by.",
      },
      {
        enunciado: "¿Qué par de conectores ordena adecuadamente el inicio y el cierre de una serie de ideas?",
        alternativas: [
          "Although ... because",
          "First of all ... and last",
          "Since ... ago",
        ],
        correcta: "b",
        explicacion: "First of all abre la exposición y and last introduce el punto final.",
      },
      {
        enunciado: "Si escribes un artículo comparando cómo estudiaban tus abuelos frente al e-learning actual, el mejor recurso multimodal es:",
        alternativas: [
          "Una receta de cocina",
          "Un recibo de compra",
          "Una infografía comparativa 'antes vs. hoy' con pies de foto breves",
        ],
        correcta: "c",
        explicacion: "Una infografía comparativa refuerza visualmente el contraste temporal del texto.",
      },
    ],
  },
  {
    oaId: "ing-1m-oa16",
    codigo: "OA 16",
    titulo: "Present Perfect, relativas y funciones de 1.º Medio",
    modulo: "Módulo 2 · Lenguaje en uso",
    objetivo: "Usar Present Perfect con for/since, cláusulas relativas (who, which, where), cantidades y orden de adjetivos.",
    vocabulario: [
      { termino: "For vs. Since", definicion: "For expresa duración (for 3 years); since expresa punto de inicio (since 2021).", ejemplo: "I have lived here since 2021." },
      { termino: "Relative clause", definicion: "Oración introducida por who, which o where que precisa o amplía información.", ejemplo: "The engineer who built the bridge." },
    ],
    microTramo: {
      titulo: "Duración y precisión",
      consigna: "Usa Present Perfect con for/since y Past Simple con ago.",
      contenido: "Who refiere a personas, which a objetos/ideas y where a lugares; los adjetivos siguen orden opinión-tamaño/edad-color-material-propósito.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Orden de adjetivos",
      pasos: [
        "Palabras: old, musical, wooden, instrument.",
        "Edad (old) -> Material (wooden) -> Propósito (musical).",
        "Resultado: an old wooden musical instrument.",
      ],
      errorFrecuente: "Usar 'since 4 years' en lugar de 'for 4 years', o mezclar Present Perfect con 'ago'.",
    },
    tarjetas: [
      { frente: "¿Qué pregunta pide la duración de una actividad?", reverso: "How long...? (How long have you studied English?)." },
      { frente: "¿Cuándo van entre comas las cláusulas con who o which?", reverso: "Cuando entregan información adicional no esencial para identificar al sujeto." },
    ],
    diagnostico: {
      enunciado: "Completa correctamente: *Diego has played the guitar ___ 2021, and they have been friends ___ four years.*",
      alternativas: ["for / since", "since / for", "ago / for"],
      correcta: "b",
      explicacion: "2021 es un punto de inicio (since); four years es una duración (for).",
    },
    practica: [
      {
        enunciado: "Completa con el pronombre relativo correcto: *Valparaíso is the coastal city ___ my cousin studies architecture.*",
        alternativas: ["where", "who", "which"],
        correcta: "a",
        explicacion: "Where se refiere al lugar donde ocurre la acción (studies architecture).",
        pistas: ["El antecedente es 'city' (un lugar).", "La acción ocurre dentro de ese lugar.", "El pronombre relativo de lugar es where."],
      },
      {
        enunciado: "¿Cuál oración está en el tiempo verbal correcto?",
        alternativas: [
          "I have visited Chiloé five years ago.",
          "I visit Chiloé since five years.",
          "I visited Chiloé five years ago.",
        ],
        correcta: "c",
        explicacion: "La expresión ago siempre exige Past Simple (visited), nunca Present Perfect.",
        pistas: ["Observa la palabra ago al final.", "Ago marca un pasado cerrado.", "Exige Past Simple (visited)."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué descripción respeta el orden natural de los adjetivos en inglés?",
        alternativas: [
          "a small silver metal lamp",
          "a metal silver small lamp",
          "a lamp small metal silver",
        ],
        correcta: "a",
        explicacion: "Tamaño (small) precede a color (silver) y este a material (metal) antes del sustantivo.",
      },
      {
        enunciado: "Completa correctamente con *enough*: *We have ___ time, and the room is ___.*",
        alternativas: ["time enough / enough warm", "enough / warm enough", "enough / enough warm"],
        correcta: "b",
        explicacion: "Enough va antes de sustantivos (enough time) y después de adjetivos (warm enough).",
      },
      {
        enunciado: "Completa la cláusula relativa sobre una persona: *Elena is the engineer ___ designed the solar roof.*",
        alternativas: ["where", "which", "who"],
        correcta: "c",
        explicacion: "Who se utiliza para referirse a personas.",
      },
    ],
  },
];
