import type { Leccion8b } from "./tipos";

export const LECCIONES_8B_INGLES: Leccion8b[] = [
  {
    oaId: "ing-8b-oa9",
    codigo: "OA 9",
    titulo: "Ideas generales e información explícita",
    modulo: "Módulo 1 · Comprensión lectora",
    objetivo: "Identificar idea general, datos explícitos, relaciones lógicas y postura en textos adaptados y auténticos.",
    vocabulario: [
      { termino: "Skimming", definicion: "Lectura rápida de títulos y primeras líneas para captar el tema global.", ejemplo: "Use skimming to find the main idea." },
      { termino: "Scanning", definicion: "Búsqueda veloz de un dato puntual como fechas, cifras o lugares.", ejemplo: "Scan the text for the city name." },
      { termino: "Stance", definicion: "Postura personal de acuerdo o desacuerdo fundamentada con razones.", ejemplo: "I agree with solar energy because it is clean." },
    ],
    microTramo: {
      titulo: "Idea global vs. dato puntual",
      consigna: "Comprueba siempre si una oración abarca todo el párrafo o solo un detalle.",
      contenido: "La idea general integra todas las oraciones del texto; los conectores because, so e if ordenan causa, efecto y condición.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Separar causa y efecto",
      pasos: [
        "Lee la oración: The Wi-Fi failed, so the class used printed guides.",
        "Identifica el conector so, que anuncia el resultado.",
        "Causa: falló el Wi-Fi. Efecto: usaron guías impresas.",
      ],
      errorFrecuente: "Escribir I am agree en lugar de I agree (agree es verbo y no lleva am).",
    },
    tarjetas: [
      { frente: "¿Cómo se dice 'estoy de acuerdo' en inglés?", reverso: "I agree (sin am)." },
      { frente: "¿Qué relación introduce el conector if?", reverso: "Una condición." },
    ],
    diagnostico: {
      enunciado: "En *Students in Valdivia share tablets, download maps and compare river data*, la idea general es:",
      alternativas: [
        "El río de Valdivia es largo",
        "Estudiantes usan tecnología para trabajar en ciencias",
        "Las tabletas necesitan cargadores",
      ],
      correcta: "b",
      explicacion: "La alternativa b abarca las tres acciones descritas en la oración.",
    },
    practica: [
      {
        enunciado: "En *If the connection is stable, both classes chat for twenty minutes*, ¿qué expresa la cláusula con *if*?",
        alternativas: ["Una condición", "Un contraste", "Una fecha exacta"],
        correcta: "a",
        explicacion: "If introduce la condición necesaria para que ocurra el chat.",
        pistas: ["Observa la palabra inicial.", "If equivale a 'si' condicional.", "Marca una condición previa."],
      },
      {
        enunciado: "¿Qué expresión está escrita correctamente para manifestar desacuerdo?",
        alternativas: ["I am disagree because it is slow.", "I disagreeing because it is slow.", "I disagree because it is slow."],
        correcta: "c",
        explicacion: "Disagree es un verbo principal y se conjuga directo con I, sin am.",
        pistas: ["Disagree no es un adjetivo.", "No debe llevar el verbo be delante.", "La forma correcta es I disagree."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En *The bus arrived late, so we missed the opening talk*, el conector *so* introduce:",
        alternativas: ["La consecuencia", "El lugar del evento", "Una opinión personal"],
        correcta: "a",
        explicacion: "So presenta el efecto o resultado de lo ocurrido antes.",
      },
      {
        enunciado: "Para completar una tabla con la hora exacta de un taller conviene aplicar:",
        alternativas: ["Traducir cada adjetivo", "Scanning buscando cifras y horarios", "Inventar una conclusión"],
        correcta: "b",
        explicacion: "Scanning permite ubicar rápidamente datos explícitos como horas y fechas.",
      },
      {
        enunciado: "Un resumen adecuado en octavo básico debe:",
        alternativas: [
          "Copiar todo el primer párrafo",
          "Listar diez palabras sueltas",
          "Condensar tema, dos hechos clave y cierre en 3 o 4 oraciones",
        ],
        correcta: "c",
        explicacion: "Un resumen efectivo sintetiza la idea central y los datos esenciales con brevedad.",
      },
    ],
  },
  {
    oaId: "ing-8b-oa10",
    codigo: "OA 10",
    titulo: "Textos no literarios, hechos y sufijos",
    modulo: "Módulo 1 · Textos no literarios",
    objetivo: "Reconocer propósito, diferencia hecho-opinión, conectores clave y sufijos -er e -ion en textos no literarios.",
    vocabulario: [
      { termino: "Fact", definicion: "Dato objetivo que puede verificarse con evidencia o registros.", ejemplo: "The fair had 64 projects." },
      { termino: "Opinion", definicion: "Juicio de valor o creencia personal que no se prueba como dato único.", ejemplo: "This app is the most fun." },
      { termino: "Suffix -ion", definicion: "Terminación que transforma verbos en sustantivos abstractos.", ejemplo: "inform -> information" },
    ],
    microTramo: {
      titulo: "Hecho, opinión y sufijos",
      consigna: "Verifica si el enunciado es medible o depende del gusto personal.",
      contenido: "Los textos no literarios combinan propósito claro, conectores (so, then, until, also, maybe) y palabras derivadas con -er e -ion.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Derivar sustantivos con -ion",
      pasos: [
        "Observa la palabra pollution en un artículo ambiental.",
        "Identifica el sufijo -ion y la raíz verbal pollute (contaminar).",
        "Concluye que pollution significa contaminación.",
      ],
      errorFrecuente: "Creer que toda frase sin 'I think' es automáticamente un hecho objetivo.",
    },
    tarjetas: [
      { frente: "¿Qué indica el conector until?", reverso: "Un límite de tiempo (hasta que)." },
      { frente: "¿Qué sustantivo con -ion deriva de celebrate?", reverso: "Celebration (celebración)." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de las siguientes oraciones expresa un **hecho** comprobable?",
      alternativas: [
        "Science is the most exciting class.",
        "The library opened in 2018.",
        "Everyone should buy a tablet.",
      ],
      correcta: "b",
      explicacion: "El año de apertura se puede comprobar objetivamente; las otras son valoraciones.",
    },
    practica: [
      {
        enunciado: "Completa con el conector adecuado: *Wait ___ the green light turns on before crossing.*",
        alternativas: ["until", "maybe", "also"],
        correcta: "a",
        explicacion: "Until marca el límite temporal hasta que ocurre la señal.",
        pistas: ["La frase indica cuánto tiempo esperar.", "Equivale a 'hasta que'.", "La palabra correcta es until."],
      },
      {
        enunciado: "El aviso *Join EcoBike today! Save money and ride faster!* tiene como propósito:",
        alternativas: ["Relatar una biografía", "Explicar un gráfico", "Convencer al lector de unirse"],
        correcta: "c",
        explicacion: "Los imperativos y beneficios directos buscan persuadir al lector.",
        pistas: ["Fíjate en los signos de exclamación y Join.", "No entrega fechas biográficas ni ejes.", "Su intención es convencer."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué sustantivo terminado en **-ion** deriva del verbo *invent*?",
        alternativas: ["invention", "inventer", "invently"],
        correcta: "a",
        explicacion: "Al sumar -ion a invent se forma el sustantivo invention (invención).",
      },
      {
        enunciado: "En *The blog shares videos and also offers practice quizzes*, el conector *also* indica:",
        alternativas: ["Límite de tiempo", "Adición de una idea", "Duda o posibilidad"],
        correcta: "b",
        explicacion: "Also suma información adicional a la idea previa.",
      },
      {
        enunciado: "En una encuesta escolar, música obtuvo 42 votos y videojuegos 19. ¿Cuántos votos más tuvo música?",
        alternativas: ["61", "19", "23"],
        correcta: "c",
        explicacion: "La diferencia es 42 menos 19, igual a 23 votos.",
      },
    ],
  },
  {
    oaId: "ing-8b-oa13",
    codigo: "OA 13",
    titulo: "Escritura creativa e informativa multimodal",
    modulo: "Módulo 2 · Expresión escrita",
    objetivo: "Planificar, redactar, editar y enriquecer textos escritos en inglés usando recursos multimodales.",
    vocabulario: [
      { termino: "Brainstorm", definicion: "Lluvia de ideas inicial para reunir datos antes de redactar.", ejemplo: "Brainstorm three facts first." },
      { termino: "Caption", definicion: "Pie de foto breve que explica una imagen dentro de un texto.", ejemplo: "Write a short caption under the map." },
      { termino: "Edit", definicion: "Etapa final de corrección de gramática, ortografía y mayúsculas.", ejemplo: "Edit capital letters before publishing." },
    ],
    microTramo: {
      titulo: "Orden y apoyo visual",
      consigna: "Planifica en 3 bloques y elige un recurso multimodal coherente con el mensaje.",
      contenido: "Usa First, Second, Next y Finally para ordenar ideas, fundamenta con because y revisa sujeto explícito y mayúsculas.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Editar mayúsculas y sujeto",
      pasos: [
        "Borrador: on monday i enjoy read. is very fun.",
        "Corrige mayúsculas y gerundio: On Monday I enjoy reading.",
        "Agrega sujeto explícito: It is very fun.",
      ],
      errorFrecuente: "Omitir el sujeto It en oraciones descriptivas (escribir *Is sunny* en vez de *It is sunny*).",
    },
    tarjetas: [
      { frente: "¿Qué conector cierra una secuencia de pasos?", reverso: "Finally." },
      { frente: "¿Qué recurso multimodal conviene para datos de una encuesta?", reverso: "Un gráfico de barras o circular." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de estas oraciones está correctamente editada en inglés?",
      alternativas: [
        "in october i went to chiloe. is peaceful.",
        "In October, I went to Chiloé. It is peaceful.",
        "In october I went to chiloé. Is peaceful.",
      ],
      correcta: "b",
      explicacion: "Meses, pronombre I y lugares van con mayúscula, y la segunda oración lleva sujeto It.",
    },
    practica: [
      {
        enunciado: "¿Qué opción completa correctamente: *I enjoy ___ about other cultures because it opens my mind*?",
        alternativas: ["learning", "learn", "learned"],
        correcta: "a",
        explicacion: "Después del verbo enjoy se utiliza la forma verbal en -ing.",
        pistas: ["Observa el verbo enjoy.", "Los verbos de gusto como love y enjoy piden gerundio.", "La forma correcta termina en -ing."],
      },
      {
        enunciado: "Si escribes una biografía breve con fechas clave, el recurso multimodal más pertinente es:",
        alternativas: ["Una receta paso a paso", "Un precio de tienda", "Una línea de tiempo ilustrada"],
        correcta: "c",
        explicacion: "La línea de tiempo ordena visualmente los hitos cronológicos de una vida.",
        pistas: ["El texto presenta años y etapas.", "Busca un recurso cronológico.", "Una línea de tiempo organiza fechas."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En el proceso de escritura, ¿qué etapa ocurre inmediatamente después de hacer el borrador (*draft*)?",
        alternativas: ["Revisar ideas y organización (revise)", "Publicar sin leer", "Borrar el plan"],
        correcta: "a",
        explicacion: "Luego del borrador se revisan las ideas y el orden antes de editar detalles finales.",
      },
      {
        enunciado: "¿Qué secuencia de conectores ordena mejor un relato de cuatro pasos?",
        alternativas: [
          "Because, until, maybe, or",
          "First, second, next, finally",
          "Too, also, but, because",
        ],
        correcta: "b",
        explicacion: "First, second, next y finally marcan inicio, continuación y cierre cronológico.",
      },
      {
        enunciado: "¿Por qué se usa *because* al expresar preferencias en un texto escrito?",
        alternativas: [
          "Para indicar una fecha futura",
          "Para reemplazar el título",
          "Para fundamentar la razón de una opinión o gusto",
        ],
        correcta: "c",
        explicacion: "Because introduce la explicación que respalda la postura del escritor.",
      },
    ],
  },
  {
    oaId: "ing-8b-oa16",
    codigo: "OA 16",
    titulo: "Funciones del lenguaje en textos escritos",
    modulo: "Módulo 2 · Lenguaje en uso",
    objetivo: "Aplicar cantidades, comparativos, superlativos, preposiciones, futuro y primera condicional al escribir.",
    vocabulario: [
      { termino: "Superlative", definicion: "Forma que destaca el grado máximo en un grupo de tres o más.", ejemplo: "This is the most modern library." },
      { termino: "First conditional", definicion: "Estructura If + presente, will + verbo para resultados probables.", ejemplo: "If we recycle, we will help Earth." },
      { termino: "Ordinal number", definicion: "Número que indica posición en una serie (first, second, third).", ejemplo: "She won second place." },
    ],
    microTramo: {
      titulo: "Futuro y preposiciones con precisión",
      consigna: "Elige la estructura según tu intención comunicativa.",
      contenido: "Usa in (mes/año), on (día), at (hora); going to para planes, will para predicciones e If + presente para condiciones reales.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Primera condicional sin error",
      pasos: [
        "Condición en presente: If my school uses solar panels,",
        "Resultado con will: we will save energy.",
        "Verifica que will no aparezca dentro de la cláusula con if.",
      ],
      errorFrecuente: "Escribir *If it will rain* en lugar de *If it rains*.",
    },
    tarjetas: [
      { frente: "¿Qué preposición va antes de un día como Saturday?", reverso: "On (on Saturday)." },
      { frente: "¿Cuál es el superlativo irregular de good?", reverso: "The best." },
    ],
    diagnostico: {
      enunciado: "Completa correctamente: *The astronomy club meets ___ 5:00 p.m. ___ Friday ___ December.*",
      alternativas: ["in / at / on", "at / on / in", "on / in / at"],
      correcta: "b",
      explicacion: "Se usa at para horas exactas, on para días y in para meses.",
    },
    practica: [
      {
        enunciado: "Elige la forma correcta de primera condicional: *If we ___ a solar car, we will pollute less.*",
        alternativas: ["buy", "will buy", "bought"],
        correcta: "a",
        explicacion: "La cláusula introducida por if va en presente simple, nunca con will.",
        pistas: ["Fíjate que ya hay will en la segunda parte.", "Tras if se usa presente simple.", "La forma correcta es buy."],
      },
      {
        enunciado: "¿Cuál oración compara correctamente tres ciudades destacando una?",
        alternativas: [
          "Valdivia is more greenest city.",
          "Valdivia is greener of all cities.",
          "Valdivia is the most peaceful city in the region.",
        ],
        correcta: "c",
        explicacion: "Con adjetivos largos en superlativo se usa the most + adjetivo.",
        pistas: ["Peaceful es un adjetivo largo.", "El superlativo lleva the most.", "Evita mezclar more con -est."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué frase usa correctamente el orden de adjetivos y la nacionalidad?",
        alternativas: [
          "a big brown house / They are French.",
          "a brown big house / They are french.",
          "a house big brown / They are French.",
        ],
        correcta: "a",
        explicacion: "El tamaño precede al color antes del sustantivo y las nacionalidades llevan mayúscula.",
      },
      {
        enunciado: "Completa la oración de dirección: *He walked ___ the store to buy milk.*",
        alternativas: ["on", "into", "at"],
        correcta: "b",
        explicacion: "Into expresa movimiento hacia el interior de un lugar.",
      },
      {
        enunciado: "¿Qué oración ubica correctamente el adverbio de frecuencia?",
        alternativas: [
          "I visit always my cousins.",
          "Always I am late never.",
          "I sometimes visit my cousins in winter.",
        ],
        correcta: "c",
        explicacion: "Los adverbios de frecuencia van antes del verbo principal (sometimes visit).",
      },
    ],
  },
];
