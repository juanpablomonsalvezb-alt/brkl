import type { Leccion2m } from "./tipos";

export const LECCIONES_2M_INGLES: Leccion2m[] = [
  {
    oaId: "ing-2m-oa9",
    codigo: "OA 9",
    titulo: "Reading Comprehension: Globalization, Tech and Sustainability",
    modulo: "Módulo 1 · Comprensión lectora",
    objetivo: "Comprender ideas generales, detalles explícitos, tiempos perfectos y conectores en textos de 2.º Medio.",
    vocabulario: [
      { termino: "Neither... nor...", definicion: "Conector correlativo que niega ambas opciones ('ni... ni...').", ejemplo: "Neither Carla nor Mateo watched the video." },
      { termino: "Unless", definicion: "Conector condicional negativo que equivale a 'a menos que' (if not).", ejemplo: "Waste will grow unless we recycle." },
    ],
    microTramo: {
      titulo: "Tiempos compuestos y conectores",
      consigna: "Identifica qué acción ocurrió primero (Past Perfect: had + participio) y cuál sigue en curso (Present Perfect Continuous: have/has been + -ing).",
      contenido: "Conectores como neither... nor..., as a result, though y unless definen el sentido lógico exacto de los párrafos.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Orden temporal con Past Perfect",
      pasos: [
        "Oración: Diego missed the bus because he had forgotten his card.",
        "Past Perfect (had forgotten) ocurrió primero.",
        "Past Simple (missed) ocurrió después como consecuencia.",
      ],
      errorFrecuente: "Interpretar neither A nor B como si incluyera a ambos sujetos en lugar de excluir a los dos.",
    },
    tarjetas: [
      { frente: "¿Qué diferencia a look for de look after?", reverso: "Look for significa 'buscar'; look after significa 'cuidar'." },
      { frente: "¿Qué indica 'have been installing since 2021'?", reverso: "Una acción que comenzó en 2021 y continúa activa en el presente." },
    ],
    diagnostico: {
      enunciado: "En *Neither Elena nor Tomás attended the global summit*, ¿quién asistió a la cumbre?",
      alternativas: ["Ninguno de los dos", "Ambos asistieron", "Solo Tomás"],
      correcta: "a",
      explicacion: "Neither... nor... niega simultáneamente ambas opciones.",
    },
    practica: [
      {
        enunciado: "En *Before the hub opened, residents had replaced laptops every two years*, ¿qué ocurrió primero?",
        alternativas: [
          "Los residentes reemplazaban sus laptops cada dos años.",
          "Se inauguró el centro comunitario.",
          "Ambas cosas ocurrieron hoy.",
        ],
        correcta: "a",
        explicacion: "El Past Perfect (had replaced) indica una acción anterior a otro momento pasado (opened).",
        pistas: ["Busca el verbo con had + participio.", "Past Perfect marca el hecho más antiguo.", "Primero reemplazaban sus laptops antes de abrir el centro."],
      },
      {
        enunciado: "En *Emissions will rise unless cities expand clean transit*, ¿qué significa *unless*?",
        alternativas: ["A menos que", "Porque", "Aunque"],
        correcta: "a",
        explicacion: "Unless introduce una condición negativa equivalente a if not ('a menos que').",
        pistas: ["Prueba sustituir unless por 'if not'.", "Indica qué debe suceder para evitar que suban las emisiones.", "Equivale a 'a menos que'."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En *Valeria has been volunteering at the shelter for two years*, sabemos que Valeria:",
        alternativas: [
          "Comenzó hace dos años y continúa participando hoy.",
          "Dejó de participar hace diez años.",
          "Empezará el próximo mes.",
        ],
        correcta: "a",
        explicacion: "Present Perfect Continuous + for indica continuidad hasta el presente.",
      },
      {
        enunciado: "El conector *as a result* introduce normalmente:",
        alternativas: ["Una consecuencia o resultado", "Un contraste", "Una pregunta de frecuencia"],
        correcta: "a",
        explicacion: "As a result equivale a 'como resultado / por consiguiente'.",
      },
      {
        enunciado: "¿Qué significa *out of date* en una reseña de software?",
        alternativas: ["Desactualizado u obsoleto", "Recién actualizado", "Gratuito"],
        correcta: "a",
        explicacion: "Out of date es el opuesto de up to date (actualizado).",
      },
    ],
  },
  {
    oaId: "ing-2m-oa10",
    codigo: "OA 10",
    titulo: "Non-Literary Texts: Purpose, Problem-Solution and Idioms",
    modulo: "Módulo 1 · Textos no literarios",
    objetivo: "Analizar textos no literarios identificando propósito, estructura problema-solución, expresiones idiomáticas y colocaciones.",
    vocabulario: [
      { termino: "Above all", definicion: "Marcador de importancia que significa 'por sobre todo / lo más importante'.", ejemplo: "Above all, protect your personal passwords." },
      { termino: "I'd rather", definicion: "Expresión de preferencia ('preferiría') seguida de verbo en forma base.", ejemplo: "I'd rather walk than take a taxi." },
    ],
    microTramo: {
      titulo: "Propósito y estructura",
      consigna: "Identifica primero si el texto informa, reseña, instruye o persuade, y ubica los marcadores de problema (issue, threat) y solución (measure, tackle).",
      contenido: "Aprende colocaciones fijas como make decisions, look after, belong to y not at all para leer con fluidez.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Problema y solución en tecnología",
      pasos: [
        "Problema: privacy threats due to weak passwords.",
        "Señal de solución: To tackle this risk, experts recommend...",
        "Solución: two-step verification and regular updates.",
      ],
      errorFrecuente: "Traducir expresiones como not at all o look after palabra por palabra.",
    },
    tarjetas: [
      { frente: "¿Cuál es la colocación correcta en inglés: make a decision o do a decision?", reverso: "Make a decision." },
      { frente: "¿Qué función cumple una reseña (review)?", reverso: "Evaluar ventajas, desventajas y calidad de un producto, app o servicio." },
    ],
    diagnostico: {
      enunciado: "En un discurso ambiental, la expresión *This is not a distant issue at all* significa:",
      alternativas: [
        "Este no es en absoluto un problema lejano.",
        "Este problema solo afecta a otros continentes.",
        "Todos los problemas son lejanos.",
      ],
      correcta: "a",
      explicacion: "Not... at all refuerza la negación ('para nada / en absoluto').",
    },
    practica: [
      {
        enunciado: "En un artículo tecnológico, las palabras *drawback* y *threat* señalan principalmente:",
        alternativas: ["Un problema o desventaja", "Una solución definitiva", "Una fecha histórica"],
        correcta: "a",
        explicacion: "Drawback (inconveniente) y threat (amenaza) introducen aspectos problemáticos.",
        pistas: ["Son palabras con carga negativa.", "Se contraponen a benefit o solution.", "Señalan un problema o desventaja."],
      },
      {
        enunciado: "¿Qué género no literario busca narrar los logros e influencia de una persona destacada en orden cronológico?",
        alternativas: ["Biography", "Recipe", "Catalog"],
        correcta: "a",
        explicacion: "Una biografía relata la vida, hitos y aportes de un personaje relevante.",
        pistas: ["Usa años, verbos en pasado y vocabulario como achieve y influential.", "Se centra en la vida de un personaje.", "Corresponde a Biography."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué significa el verbo compuesto *look after* en *We must look after coastal ecosystems*?",
        alternativas: ["Cuidar o proteger", "Buscar en internet", "Ignorar"],
        correcta: "a",
        explicacion: "Look after equivale a take care of ('cuidar').",
      },
      {
        enunciado: "La expresión *I'm pleased with the new app* expresa:",
        alternativas: ["Satisfacción con la aplicación", "Rechazo total", "Una duda sobre la fecha"],
        correcta: "a",
        explicacion: "Be pleased with significa estar satisfecho o contento con algo.",
      },
      {
        enunciado: "En un gráfico sobre consumo eléctrico, la frase *Solar energy rose steadily* indica que:",
        alternativas: ["Aumentó de manera constante", "Cayó bruscamente", "Se detuvo por completo"],
        correcta: "a",
        explicacion: "Rose (pasado de rise) + steadily significa subir de forma sostenida.",
      },
    ],
  },
  {
    oaId: "ing-2m-oa13",
    codigo: "OA 13",
    titulo: "Writing Multimodal Texts on Global and Cultural Topics",
    modulo: "Módulo 2 · Expresión escrita",
    objetivo: "Escribir textos claros con apoyo multimodal expresando opiniones, preferencias e información sobre temas globales y culturales.",
    vocabulario: [
      { termino: "Headline & Caption", definicion: "Titular breve y pie explicativo de una imagen en un texto multimodal.", ejemplo: "Caption: Students planting native trees." },
      { termino: "I agree / I disagree", definicion: "Verbos principales para expresar acuerdo o desacuerdo sin usar verbo be.", ejemplo: "I agree with renewable energy policies." },
    ],
    microTramo: {
      titulo: "Opinión y multimodalidad",
      consigna: "Usa I believe that..., I agree/disagree with... e I'd rather + verbo base (sin 'to') para dar postura clara.",
      contenido: "Apoya tus párrafos con titulares breves, subtítulos, pies de imagen y conectores de contraste o consecuencia.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Preferencia correcta",
      pasos: [
        "Incorrecto: I'd rather to read a book.",
        "Regla: would rather siempre va seguido del verbo en forma base sin 'to'.",
        "Correcto: I'd rather read a book than scroll on my phone.",
      ],
      errorFrecuente: "Escribir 'I am agree' en lugar de 'I agree' o agregar 'to' tras 'I'd rather'.",
    },
    tarjetas: [
      { frente: "¿Cómo se expresa correctamente 'Estoy de acuerdo con esa idea'?", reverso: "I agree with that idea (nunca 'I am agree')." },
      { frente: "¿Qué función cumple un caption bajo una foto en un afiche en inglés?", reverso: "Contextualiza y conecta la imagen con el mensaje escrito." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de las siguientes oraciones expresa correctamente una preferencia en inglés?",
      alternativas: [
        "I'd rather ride a bike than drive a car.",
        "I'd rather to ride a bike than drive a car.",
        "I am rather ride a bike.",
      ],
      correcta: "a",
      explicacion: "Would rather se combina directamente con el verbo en infinitivo sin 'to'.",
    },
    practica: [
      {
        enunciado: "¿Cuál oración está escrita sin errores gramaticales?",
        alternativas: [
          "I agree with protecting local wetlands.",
          "I am agree with protecting local wetlands.",
          "Agree with protecting local wetlands.",
        ],
        correcta: "a",
        explicacion: "Agree es un verbo principal y requiere sujeto explícito sin verbo be.",
        pistas: ["En inglés toda oración necesita sujeto explícito.", "Agree no lleva 'am' delante.", "I agree with protecting local wetlands."],
      },
      {
        enunciado: "Completa el contraste: *Online shopping saves time. ______, it increases cardboard waste.*",
        alternativas: ["However", "As a result", "Because"],
        correcta: "a",
        explicacion: "However introduce una idea opuesta o desventaja frente a la ventaja previa.",
        pistas: ["La primera frase es positiva y la segunda es negativa.", "Necesitas un conector de contraste.", "Corresponde a However."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué expresión evita estereotipos al escribir sobre costumbres de otro país?",
        alternativas: [
          "Many families celebrate this festival in autumn.",
          "Every single person there always thinks the same way.",
          "Nobody in that country likes modern music.",
        ],
        correcta: "a",
        explicacion: "Usar cuantificadores precisos como many evita generalizaciones estereotipadas.",
      },
      {
        enunciado: "¿Cuál de estos elementos funciona como recurso multimodal en una infografía escolar?",
        alternativas: [
          "Un gráfico de barras con título y pie explicativo en inglés.",
          "Un párrafo sin puntuación ni espacios.",
          "Una lista de verbos sin contexto.",
        ],
        correcta: "a",
        explicacion: "Integra información visual y texto breve para reforzar la comprensión.",
      },
      {
        enunciado: "¿Qué conector sirve para cerrar un párrafo resumiendo la idea central?",
        alternativas: ["In short,", "Unless,", "Neither,"],
        correcta: "a",
        explicacion: "In short equivale a 'en resumen / en síntesis'.",
      },
    ],
  },
  {
    oaId: "ing-2m-oa16",
    codigo: "OA 16",
    titulo: "Grammar in Action: Perfect Tenses, Reported Speech & Conditionals",
    modulo: "Módulo 2 · Uso del lenguaje",
    objetivo: "Aplicar cuantificadores, prefijos negativos, pronombres reflexivos, Present Perfect Continuous, Past Perfect, Reported Speech y Second Conditional.",
    vocabulario: [
      { termino: "Reported Speech", definicion: "Estilo indirecto que informa lo dicho por otro retrocediendo el tiempo verbal.", ejemplo: "He said he had finished the report." },
      { termino: "Second Conditional", definicion: "Estructura hipotética: If + Past Simple, ... would + verbo base.", ejemplo: "If I were you, I would tell her the truth." },
    ],
    microTramo: {
      titulo: "Precisión gramatical de 2.º Medio",
      consigna: "Nunca uses would dentro de la cláusula con if; usa few con contables y little con incontables; usa told + persona + to en pedidos.",
      contenido: "Domina prefijos (impolite, illegal, incomplete), reflexivos (himself) y la diferencia entre Present Perfect Continuous y Past Perfect.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Reported Speech de una orden",
      pasos: [
        "Directo: 'Wait outside,' the coach told me.",
        "Estructura indirecta: subject + told + person + to + verbo base.",
        "Resultado: The coach told me to wait outside.",
      ],
      errorFrecuente: "Escribir 'If I would be you' o 'She said me to go'.",
    },
    tarjetas: [
      { frente: "¿Cuándo se usa few y cuándo se usa little?", reverso: "Few con sustantivos contables plurales (few chairs); little con incontables (little sugar)." },
      { frente: "¿Cuál es la fórmula del Second Conditional?", reverso: "If + Past Simple, ... would + verbo base." },
    ],
    diagnostico: {
      enunciado: "Completa el consejo hipotético: *If I ______ you, I ______ ask for help.*",
      alternativas: ["were / would", "would be / will", "am / would"],
      correcta: "a",
      explicacion: "El Second Conditional usa Past Simple (were) tras if y would + verbo base en la cláusula principal.",
    },
    practica: [
      {
        enunciado: "Transforma a Reported Speech: *'I lost my keys,' Tomás said.*",
        alternativas: [
          "Tomás said he had lost his keys.",
          "Tomás said he loses his keys.",
          "Tomás told he lost his keys.",
        ],
        correcta: "a",
        explicacion: "En estilo indirecto, Past Simple (lost) retrocede a Past Perfect (had lost).",
        pistas: ["Aplica backshift al verbo lost.", "Past Simple pasa a Past Perfect (had + participio).", "Tomás said he had lost his keys."],
      },
      {
        enunciado: "Elige la opción correcta: *There is ______ sugar left, and only ______ apples in the bowl.*",
        alternativas: ["little / a few", "few / little", "a few / a few"],
        correcta: "a",
        explicacion: "Sugar es incontable (little) y apples es contable plural (a few).",
        pistas: ["Sugar no se cuenta por unidades; apples sí.", "Incontable usa little; contable usa a few.", "little / a few."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de los siguientes adjetivos tiene el prefijo negativo correcto?",
        alternativas: ["impolite, illegal, incomplete", "inpolite, imlegal, ilcomplete", "unlegal, inpolite, ilcomplete"],
        correcta: "a",
        explicacion: "im- ante p, il- ante l e in- ante complete.",
      },
      {
        enunciado: "Completa con el pronombre reflexivo correcto: *He cut ______ while slicing bread.*",
        alternativas: ["himself", "hisself", "themselves"],
        correcta: "a",
        explicacion: "El pronombre reflexivo de tercera persona singular masculina es himself.",
      },
      {
        enunciado: "¿Cuál oración usa correctamente *told* para reportar una instrucción?",
        alternativas: [
          "She told me to go home.",
          "She said me to go home.",
          "She told to go home me.",
        ],
        correcta: "a",
        explicacion: "Tell requiere objeto personal seguido de infinitivo con to (told me to go).",
      },
    ],
  },
];
