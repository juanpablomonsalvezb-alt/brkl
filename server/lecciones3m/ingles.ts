import type { Leccion3m } from "./tipos";

export const LECCIONES_3M_INGLES: Leccion3m[] = [
  {
    oaId: "ing-3m-oa1",
    codigo: "OA 1",
    titulo: "Central Ideas Across Cultures",
    modulo: "Módulo 1 · Reading & Global Perspectives",
    objetivo: "Comprender información central y relaciones lógicas en textos escritos en inglés sobre intereses juveniles y contextos culturales.",
    vocabulario: [
      { termino: "Main idea", definicion: "Idea central que articula el sentido global de un texto.", ejemplo: "The main idea of the article is youth-led community spaces." },
      { termino: "Skimming", definicion: "Lectura rápida para captar el tema general y la intención.", ejemplo: "She used skimming to identify the topic before reading carefully." },
      { termino: "Linking word", definicion: "Conector que señala contraste, causa, adición o consecuencia.", ejemplo: "Although funds were tight, the project succeeded." }
    ],
    microTramo: {
      titulo: "Leer con propósito y conectores",
      consigna: "Identifica la idea principal y el tipo de relación que marca cada conector.",
      contenido: "Para comprender textos en inglés sin traducir cada término, combina skimming (vista general), scanning (búsqueda de datos) y lectura de conectores como Although, Because y Consequently."
    },
    ejemplo: {
      titulo: "Comparar dos iniciativas juveniles",
      pasos: [
        "Lee el título y la primera oración para ubicar la idea central.",
        "Clasifica en una tabla qué hace cada ciudad (Helsinki presta equipos; Valparaíso organiza tutorías).",
        "Verifica qué conector une causa y efecto (Consequently anuncia el resultado)."
      ],
      errorFrecuente: "Confundir un ejemplo aislado con la idea central de todo el artículo."
    },
    tarjetas: [
      { frente: "Skimming vs. Scanning", reverso: "Skimming capta la idea global; scanning localiza un dato específico." },
      { frente: "Although / However", reverso: "Conectores de contraste entre dos ideas." },
      { frente: "Consequently / Therefore", reverso: "Conectores que introducen una consecuencia." }
    ],
    diagnostico: {
      enunciado: "¿Qué estrategia de lectura conviene aplicar primero para saber de qué trata un artículo en inglés en pocos segundos?",
      alternativas: ["Skimming: revisar titular, subtítulos y primera oración.", "Traducir cada palabra con diccionario desde el inicio.", "Memorizar solo las fechas sin leer las oraciones."],
      correcta: "a",
      explicacion: "El skimming permite obtener una visión panorámica del tema y propósito antes de leer en detalle."
    },
    practica: [
      {
        enunciado: "Completa la oración: '____ the budget was small, the students built a bilingual library.'",
        alternativas: ["Although", "Therefore", "Because of"],
        correcta: "a",
        explicacion: "Existe contraste entre presupuesto pequeño y lograr construir la biblioteca; 'Although' introduce esa concesión.",
        pistas: ["Observa si la segunda idea contradice lo esperado por la primera.", "'Therefore' marca consecuencia, no contraste.", "'Although' significa 'aunque'."]
      },
      {
        enunciado: "En un texto que explica causas y efectos, ¿qué función cumple el conector 'Consequently'?",
        alternativas: ["Introducir una consecuencia derivada de la idea anterior.", "Agregar un ejemplo contrario.", "Presentar el título de una obra."],
        correcta: "a",
        explicacion: "'Consequently' equivale a 'en consecuencia' y conecta una causa previa con su resultado.",
        pistas: ["Fíjate en la raíz 'consequence'.", "Suele ubicarse al inicio de la oración que muestra el resultado.", "Cumple una función similar a 'Therefore'."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de las siguientes opciones describe mejor un 'supporting detail'?",
        alternativas: ["Un dato, cifra o ejemplo que respalda la idea central.", "El título completo del periódico.", "Una palabra que no pertenece al tema."],
        correcta: "a",
        explicacion: "Los supporting details entregan evidencia concreta que sostiene la main idea."
      },
      {
        enunciado: "Elige el conector adecuado: 'Mentoring was free; ____, more students attended on weekends.'",
        alternativas: ["therefore", "although", "however"],
        correcta: "a",
        explicacion: "La gratuidad produjo mayor asistencia; 'therefore' expresa esa relación de causa y efecto."
      },
      {
        enunciado: "¿Para qué sirve un organizador gráfico comparativo al leer textos de dos culturas?",
        alternativas: ["Para visualizar similitudes y diferencias de forma ordenada.", "Para reemplazar la lectura completa del texto.", "Para eliminar todos los verbos del artículo."],
        correcta: "a",
        explicacion: "Una tabla o matriz permite contrastar rasgos comunes y particulares con claridad."
      }
    ]
  },
  {
    oaId: "ing-3m-oa3",
    codigo: "OA 3",
    titulo: "Critical Reading and Summarizing",
    modulo: "Módulo 1 · Reading & Global Perspectives",
    objetivo: "Analizar artículos en inglés, distinguir hechos de opiniones y resumir información construyendo una postura crítica fundamentada.",
    vocabulario: [
      { termino: "Summary", definicion: "Resumen breve en palabras propias que conserva solo las ideas centrales.", ejemplo: "Write a three-sentence summary of the article." },
      { termino: "Passive voice", definicion: "Estructura que destaca la acción o proceso más que quien la ejecuta.", ejemplo: "Digital platforms are used daily by teenagers." },
      { termino: "Critical stance", definicion: "Postura personal argumentada frente a un texto leído.", ejemplo: "In my view, balanced habits work better than total bans." }
    ],
    microTramo: {
      titulo: "Distinguir hechos, opiniones y resumir",
      consigna: "Identifica evidencia verificable frente a juicios de valor antes de formular tu postura.",
      contenido: "Al analizar artículos en inglés, observa marcadores de opinión (In my view, should), voz pasiva para procesos (are recycled, was designed) y redacta resúmenes breves parafraseando sin copiar."
    },
    ejemplo: {
      titulo: "Sintetizar un artículo con postura propia",
      pasos: [
        "Resume el beneficio y el problema central en dos oraciones propias.",
        "Identifica la propuesta del autor (balanced digital habits).",
        "Agrega tu posición con una razón concreta usando 'because'."
      ],
      errorFrecuente: "Copiar frases literales del artículo y presentarlas como resumen propio."
    },
    tarjetas: [
      { frente: "Fact vs. Opinion", reverso: "Fact es verificable con datos; opinion expresa valoración o recomendación." },
      { frente: "Voz pasiva en presente", reverso: "am / is / are + participio pasado (ej. are used, is recycled)." },
      { frente: "Verbos modales de consejo", reverso: "should / ought to expresan recomendación fundamentada." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de estas oraciones corresponde a una opinión y no a un hecho verificable?",
      alternativas: ["Schools should ban phones completely during breaks.", "The survey included 400 high school students in 2024.", "The report was published in March."],
      correcta: "a",
      explicacion: "El uso de 'should' expresa una recomendación valorativa, no un dato comprobable."
    },
    practica: [
      {
        enunciado: "¿Qué oración está escrita en voz pasiva?",
        alternativas: ["Digital platforms are used daily by teenagers.", "Teenagers use digital platforms every day.", "Researchers studied sleep patterns last year."],
        correcta: "a",
        explicacion: "'are used' combina verbo 'be' más participio pasado, enfocando el objeto (digital platforms).",
        pistas: ["Busca la estructura 'be + participio pasado'.", "Fíjate si aparece el agente con 'by'.", "En las otras dos opciones el sujeto realiza la acción directamente."]
      },
      {
        enunciado: "¿Qué característica define un buen resumen (summary) en inglés?",
        alternativas: ["Ser breve, conservar las ideas principales y usar palabras propias.", "Incluir todos los ejemplos y citas textuales del original.", "Cambiar el sentido del artículo para inventar datos nuevos."],
        correcta: "a",
        explicacion: "Resumir exige fidelidad al contenido esencial y paráfrasis concisa.",
        pistas: ["Un resumen siempre es más corto que el texto original.", "Debe reflejar lo que dice el autor, sin inventar.", "Parafrasear evita copiar oraciones completas."]
      }
    ],
    comprobacion: [
      {
        enunciado: "Completa la postura crítica: '____ my view, phone-free study blocks help students focus better.'",
        alternativas: ["In", "At", "Under"],
        correcta: "a",
        explicacion: "La expresión idiomática correcta en inglés es 'In my view'."
      },
      {
        enunciado: "¿Qué expresa el verbo modal 'might' en un artículo científico?",
        alternativas: ["Posibilidad moderada o hipótesis.", "Obligación estricta e indiscutible.", "Una acción terminada en el pasado."],
        correcta: "a",
        explicacion: "'might' señala posibilidad, muy común cuando se plantean hipótesis o proyecciones."
      },
      {
        enunciado: "Antes de escribir una respuesta crítica sobre un texto, ¿qué tres elementos conviene identificar?",
        alternativas: ["Público objetivo, propósito y evidencia presentada.", "Solo la cantidad de páginas y el color del título.", "Únicamente las palabras más difíciles del texto."],
        correcta: "a",
        explicacion: "Conocer audiencia, propósito y respaldo permite evaluar la solidez del argumento."
      }
    ]
  },
  {
    oaId: "ing-3m-oa4",
    codigo: "OA 4",
    titulo: "Writing Clear Paragraphs with Identity",
    modulo: "Módulo 2 · Writing & Cultural Identity",
    objetivo: "Planificar, redactar y revisar párrafos breves y coherentes en inglés adecuando estructura, conectores y registro.",
    vocabulario: [
      { termino: "Topic sentence", definicion: "Oración inicial que anuncia la idea central del párrafo.", ejemplo: "Local fairs reflect the culinary diversity of southern Chile." },
      { termino: "Register", definicion: "Grado de formalidad elegido según destinatario y contexto.", ejemplo: "Formal emails avoid contractions such as don't or can't." },
      { termino: "Proofreading", definicion: "Revisión final de gramática, cohesión y ortografía antes de entregar.", ejemplo: "Always save five minutes for proofreading your paragraph." }
    ],
    microTramo: {
      titulo: "Estructura y registro del párrafo",
      consigna: "Organiza cada párrafo en oración temática, desarrollo con conectores y cierre.",
      contenido: "Un párrafo claro en inglés respeta la unidad temática, selecciona el registro formal o informal según público y propósito (PAC), y enlaza ideas con conectores variados."
    },
    ejemplo: {
      titulo: "Redactar un párrafo sobre una tradición local",
      pasos: [
        "Define propósito, audiencia y registro (blog escolar internacional, semiformal).",
        "Escribe la topic sentence con el tema central.",
        "Desarrolla dos detalles con 'First' e 'In addition' y cierra con 'Overall'."
      ],
      errorFrecuente: "Mezclar temas inconexos en el mismo párrafo o usar registro demasiado informal en una carta académica."
    },
    tarjetas: [
      { frente: "Tres partes del párrafo", reverso: "Topic sentence + Supporting sentences + Concluding sentence." },
      { frente: "Trío PAC", reverso: "Purpose (propósito), Audience (público) y Context (contexto)." },
      { frente: "Registro formal", reverso: "Evita contracciones (cannot, do not) y usa conectores como Therefore o Furthermore." }
    ],
    diagnostico: {
      enunciado: "¿Cuál es la función de la 'topic sentence' en un párrafo en inglés?",
      alternativas: ["Presentar la idea central que guiará todo el párrafo.", "Cerrar el texto con una despedida informal.", "Enumerar todas las palabras del diccionario."],
      correcta: "a",
      explicacion: "La topic sentence fija el foco del párrafo y orienta al lector desde la primera línea."
    },
    practica: [
      {
        enunciado: "¿Cuál de estas oraciones usa un registro formal adecuado para un correo académico?",
        alternativas: ["I cannot attend the meeting; therefore, I will send my report today.", "Hey! I can't make it, so I'll drop the file later.", "Sorry folks, totally forgot about the meeting!"],
        correcta: "a",
        explicacion: "Evita contracciones ('cannot', 'will') y emplea un conector formal ('therefore').",
        pistas: ["Observa si hay contracciones como can't o I'll.", "Compara el tono de saludo y despedida.", "El registro formal privilegia precisión y cortesía."]
      },
      {
        enunciado: "¿Qué conector sirve mejor para introducir la oración de cierre (concluding sentence)?",
        alternativas: ["In short,", "For example,", "However,"],
        correcta: "a",
        explicacion: "'In short,' sintetiza las ideas previas y marca el cierre del párrafo.",
        pistas: ["'For example' introduce un detalle específico.", "'However' introduce un contraste.", "Busca una expresión que signifique 'en resumen'."]
      }
    ],
    comprobacion: [
      {
        enunciado: "Si un párrafo trata sobre música tradicional chilena, ¿qué oración rompe la unidad temática?",
        alternativas: ["Last Tuesday I bought a new skateboard online.", "Folk instruments like the charango enrich regional festivals.", "Moreover, young bands fuse traditional rhythms with rock."],
        correcta: "a",
        explicacion: "Comprar un skateboard no guarda relación con la idea central del párrafo."
      },
      {
        enunciado: "¿Qué debes revisar durante la etapa de 'proofreading'?",
        alternativas: ["Concordancia sujeto-verbo, puntuación, conectores y ortografía.", "Únicamente el tamaño de la fuente del documento.", "Cambiar el idioma del texto completo."],
        correcta: "a",
        explicacion: "El proofreading garantiza claridad, precisión gramatical y fluidez final."
      },
      {
        enunciado: "¿Qué significa adecuar el texto al 'Audience'?",
        alternativas: ["Ajustar tono, vocabulario y explicaciones pensando en quién lo leerá.", "Escribir siempre con el mismo tono sin importar el lector.", "Usar palabras muy extensas aunque confundan al lector."],
        correcta: "a",
        explicacion: "Considerar al lector define si el lenguaje debe ser formal, cercano o explicativo."
      }
    ]
  }
];
