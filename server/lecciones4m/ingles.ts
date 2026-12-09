import type { Leccion4m } from "./tipos";

export const LECCIONES_4M_INGLES: Leccion4m[] = [
  {
    oaId: "ing-4m-oa1",
    codigo: "OA 1",
    titulo: "Reading for Specific Purposes",
    modulo: "Módulo 1 · Purposeful Reading & Academic Skills",
    objetivo: "Comprender información relevante para un propósito específico e inferir conclusiones en textos académicos y laborales en inglés.",
    vocabulario: [
      { termino: "Deadline", definicion: "Fecha límite obligatoria para entregar una postulación o proyecto.", ejemplo: "Proposals must be submitted before the October 15 deadline." },
      { termino: "Applicant", definicion: "Persona que postula a una beca, programa o empleo.", ejemplo: "Every applicant needs one teacher recommendation." },
      { termino: "Inference", definicion: "Conclusión lógica deducida a partir de pistas implícitas del texto.", ejemplo: "We can infer that intermediate speakers are welcome to apply." }
    ],
    microTramo: {
      titulo: "Leer con propósito e inferir",
      consigna: "Define qué información buscas antes de leer y distingue datos explícitos de inferencias.",
      contenido: "Al leer convocatorias, becas o informes en inglés, la lectura orientada a metas localiza requisitos, plazos y criterios de selección sin perder tiempo traduciendo palabra por palabra."
    },
    ejemplo: {
      titulo: "Evaluar elegibilidad en una convocatoria de beca",
      pasos: [
        "Localiza plazo (October 15) y documentos exigidos (motivation letter + recommendation).",
        "Detecta la prioridad del jurado (clear practical impact over advanced vocabulary).",
        "Infiere que un estudiante con inglés intermedio y proyecto sólido puede postular."
      ],
      errorFrecuente: "Descartar una oportunidad por no entender dos palabras aisladas sin revisar las pistas de contexto."
    },
    tarjetas: [
      { frente: "Explicit info vs. Inference", reverso: "Lo explícito está dicho literalmente; la inferencia se deduce de pistas del texto." },
      { frente: "Applicant / Fellowship", reverso: "Postulante / beca o programa formativo." },
      { frente: "Prototype", reverso: "Primera versión funcional de prueba de una solución." }
    ],
    diagnostico: {
      enunciado: "En una convocatoria en inglés aparece 'Submission deadline: November 3'. ¿Qué indica esa línea?",
      alternativas: ["El último día permitido para enviar la postulación.", "El nombre de la universidad organizadora.", "La cantidad de palabras del ensayo."],
      correcta: "a",
      explicacion: "'Deadline' significa fecha límite de entrega."
    },
    practica: [
      {
        enunciado: "Un aviso señala: 'Practical impact matters far more than advanced vocabulary.' ¿Qué se puede inferir?",
        alternativas: ["Una propuesta útil y clara tiene prioridad sobre usar palabras rebuscadas.", "Solo pueden postular hablantes nativos de inglés.", "No importa si el proyecto es viable."],
        correcta: "a",
        explicacion: "El jurado valora el impacto práctico y la claridad comunicativa por encima del léxico sofisticado.",
        pistas: ["'Matters far more than' significa 'importa mucho más que'.", "Contrasta impacto práctico frente a vocabulario avanzado.", "Sugiere apertura a niveles intermedios claros."]
      },
      {
        enunciado: "¿Qué estrategia es más eficiente para hallar rápidamente los requisitos de una beca en un folleto de dos páginas?",
        alternativas: ["Scanning buscando subtítulos como 'Requirements', 'Eligibility' y fechas.", "Traducir primero las notas al pie de la última página.", "Leer solo los adjetivos del texto."],
        correcta: "a",
        explicacion: "El scanning orienta la mirada directamente a secciones y palabras clave relevantes para tu objetivo.",
        pistas: ["Tienes un propósito específico: encontrar requisitos.", "Los subtítulos estructuran la información clave.", "Scanning ahorra tiempo y evita distracciones."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué significa 'mentorship' en un programa juvenil internacional?",
        alternativas: ["Acompañamiento y guía por parte de especialistas con experiencia.", "Una multa por atraso en la entrega.", "Un examen únicamente de gramática."],
        correcta: "a",
        explicacion: "Mentorship se refiere a tutoría experta para desarrollar un proyecto o carrera."
      },
      {
        enunciado: "En la oración 'Applicants must submit a recommendation letter', ¿qué expresa el verbo modal 'must'?",
        alternativas: ["Un requisito obligatorio.", "Una sugerencia opcional sin importancia.", "Un hecho ocurrido hace diez años."],
        correcta: "a",
        explicacion: "'Must' indica obligación estricta dentro de las bases de postulación."
      },
      {
        enunciado: "¿Cuándo una inferencia lectora es válida?",
        alternativas: ["Cuando se apoya en pistas concretas del texto y razonamiento coherente.", "Cuando contradice directamente los datos del texto.", "Cuando inventa información sin ningún sustento."],
        correcta: "a",
        explicacion: "Toda inferencia requiere respaldo en indicios verificables del texto leído."
      }
    ]
  },
  {
    oaId: "ing-4m-oa3",
    codigo: "OA 3",
    titulo: "Grammar and Discourse for Critical Expression",
    modulo: "Módulo 1 · Purposeful Reading & Academic Skills",
    objetivo: "Aplicar condicionales reales e hipotéticos y conectores lógicos para analizar opciones y fundamentar decisiones en inglés.",
    vocabulario: [
      { termino: "First Conditional", definicion: "Estructura If + present simple, will + verb para consecuencias futuras probables.", ejemplo: "If I finish early, I will apply for the grant." },
      { termino: "Second Conditional", definicion: "Estructura If + past simple, would + verb para escenarios hipotéticos.", ejemplo: "If our town had a solar lab, teens would train locally." },
      { termino: "Unless", definicion: "Conector condicional equivalente a 'if not' (a menos que).", ejemplo: "Unless we save water, local crops will suffer." }
    ],
    microTramo: {
      titulo: "Condicionales para proyectar escenarios",
      consigna: "Elige First Conditional para planes probables y Second Conditional para hipótesis.",
      contenido: "Dominar condicionales y conectores como 'unless' permite comparar decisiones académicas, laborales y ciudadanas con claridad gramatical en inglés."
    },
    ejemplo: {
      titulo: "Diferenciar plan real de hipótesis",
      pasos: [
        "Si el plan es viable ahora, usa First Conditional (If + presente, will + verbo).",
        "Si es una hipótesis imaginaria, usa Second Conditional (If + pasado, would + verbo).",
        "Verifica que tras 'will' y 'would' el verbo vaya en forma base sin 'to'."
      ],
      errorFrecuente: "Escribir 'If I will study...' colocando 'will' dentro de la cláusula con 'If'."
    },
    tarjetas: [
      { frente: "First Conditional", reverso: "If + present simple, will + infinitive (futuro probable)." },
      { frente: "Second Conditional", reverso: "If + past simple, would + infinitive (hipotético)." },
      { frente: "Unless", reverso: "Equivale a 'if ... not'; no usar doble negación." }
    ],
    diagnostico: {
      enunciado: "Completa en First Conditional: 'If she ____ the workshop, she ____ a certificate.'",
      alternativas: ["completes / will receive", "will complete / receives", "completed / will receive"],
      correcta: "a",
      explicacion: "En First Conditional la cláusula 'If' va en presente simple (completes) y la principal usa 'will + verbo base'."
    },
    practica: [
      {
        enunciado: "Elige la oración correcta en Second Conditional para expresar una hipótesis:",
        alternativas: ["If I lived near the coast, I would study oceanography.", "If I live near the coast, I would studied oceanography.", "If I would live near the coast, I studied oceanography."],
        correcta: "a",
        explicacion: "Second Conditional sigue la fórmula If + past simple (lived), would + verb (study).",
        pistas: ["Después de 'If' va pasado simple, no 'would'.", "Después de 'would' va el verbo en forma base.", "Expresa una situación hipotética presente o futura."]
      },
      {
        enunciado: "¿Qué oración equivale exactamente a 'If we do not verify the data, we will make mistakes'?",
        alternativas: ["Unless we verify the data, we will make mistakes.", "Unless we do not verify the data, we will make mistakes.", "Although we verify the data, we will make mistakes."],
        correcta: "a",
        explicacion: "'Unless' ya contiene la negación ('if not'), por lo que el verbo que sigue va en afirmativo.",
        pistas: ["Unless = if not.", "Evita duplicar la negación con 'do not'.", "'Although' expresa contraste, no condición."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estas fórmulas sirve para dar un consejo cortés en inglés?",
        alternativas: ["If I were you, I would review the scholarship requirements early.", "If I will be you, I review the requirements.", "Unless I were you, I am reviewing."],
        correcta: "a",
        explicacion: "'If I were you, I would...' es una expresión clásica del Second Conditional para aconsejar."
      },
      {
        enunciado: "Identifica el error en: 'If it will rain tomorrow, we will stay inside.'",
        alternativas: ["No debe usarse 'will' después de 'If'; lo correcto es 'If it rains'.", "Falta agregar 'to' después de 'stay'.", "Debe usarse 'yesterday' en vez de 'tomorrow'."],
        correcta: "a",
        explicacion: "En inglés la cláusula condicional de First Conditional siempre usa presente simple."
      },
      {
        enunciado: "¿Qué conector expresa contraste entre dos hechos en un texto argumentativo?",
        alternativas: ["However", "Therefore", "Because"],
        correcta: "a",
        explicacion: "'However' introduce contraste; 'therefore' marca consecuencia y 'because' marca causa."
      }
    ]
  },
  {
    oaId: "ing-4m-oa4",
    codigo: "OA 4",
    titulo: "Fluent Written and Oral Texts for Future Paths",
    modulo: "Módulo 2 · Fluent Communication & Future Paths",
    objetivo: "Producir textos funcionales claros y fluidos en inglés, como cartas de motivación y correos formales, adecuados a su propósito.",
    vocabulario: [
      { termino: "Motivation letter", definicion: "Carta formal breve donde explicas tu interés, fortalezas y metas al postular.", ejemplo: "Her motivation letter highlighted her robotics club experience." },
      { termino: "Formal register", definicion: "Tono respetuoso y preciso sin contracciones ni jerga coloquial.", ejemplo: "Use 'I would like to inquire' instead of 'I wanna ask'." },
      { termino: "Closing phrase", definicion: "Fórmula final cortés antes de la firma en un correo o carta.", ejemplo: "'I look forward to your reply. Best regards,'." }
    ],
    microTramo: {
      titulo: "Cartas de motivación y correos formales",
      consigna: "Estructura tu texto en apertura, experiencia concreta, motivación y cierre formal.",
      contenido: "Para comunicar con fluidez en contextos académicos o laborales en inglés, cuida el registro formal, respalda tus fortalezas con ejemplos concretos y cierra con cortesía estándar."
    },
    ejemplo: {
      titulo: "Mejorar un correo de postulación",
      pasos: [
        "Reemplaza saludos informales ('Hi, I wanna...') por 'Dear Coordinator, I would like to inquire...'.",
        "Sustituye afirmaciones vagas ('I'm good at computers') por evidencia concreta ('spreadsheet analysis and web design').",
        "Cierra con 'I look forward to your reply. Best regards,'."
      ],
      errorFrecuente: "Usar contracciones o expresiones coloquiales ('wanna', 'cause', 'tell me soon') en una carta formal."
    },
    tarjetas: [
      { frente: "Apertura formal", reverso: "Dear Selection Committee, I am writing to apply for..." },
      { frente: "Mostrar experiencia", reverso: "During high school, I collaborated on... / I have strong skills in..." },
      { frente: "Despedida profesional", reverso: "I look forward to hearing from you. Best regards," }
    ],
    diagnostico: {
      enunciado: "¿Cuál de estas aperturas es más adecuada para una carta de motivación dirigida a un comité de becas?",
      alternativas: ["Dear Selection Committee, I am writing to apply for the Youth Science Fellowship.", "Hey guys, I wanna get into your cool science camp!", "Yo! Give me the fellowship please."],
      correcta: "a",
      explicacion: "Mantiene saludo respetuoso, registro formal y enuncia el propósito desde la primera línea."
    },
    practica: [
      {
        enunciado: "¿Qué sección de una carta de motivación conviene respaldar con un logro o proyecto concreto?",
        alternativas: ["Background / Experience (experiencia y fortalezas).", "Únicamente el saludo inicial.", "La firma final con tu nombre."],
        correcta: "a",
        explicacion: "Mostrar evidencias concretas (talleres, tutorías, proyectos) hace creíble tu postulación.",
        pistas: ["Afirmar 'soy responsable' sin ejemplo convence poco.", "Un proyecto o rol concreto demuestra tus habilidades.", "Corresponde al segundo bloque de la carta."]
      },
      {
        enunciado: "¿Cuál frase cierra mejor un correo formal solicitando información sobre una práctica laboral?",
        alternativas: ["I look forward to your reply. Best regards,", "Text me back ASAP! Bye!", "Whatever, see ya later."],
        correcta: "a",
        explicacion: "Expresa expectativa cordial y respeto profesional.",
        pistas: ["Evita abreviaturas informales como ASAP o 'see ya'.", "'Look forward to' significa 'espero con interés'.", "'Best regards' es una despedida formal estándar."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué cambio corrige el registro de 'I'm writing cause I wanna learn coding'?",
        alternativas: ["'I am writing because I would like to develop programming skills.'", "'I'm writing cuz I wanna code fast.'", "'Writing now, want coding.'"],
        correcta: "a",
        explicacion: "Elimina contracciones y jerga ('cause', 'wanna') reemplazándolas por estructuras formales claras."
      },
      {
        enunciado: "¿Cuál es el orden lógico de los cuatro bloques de una carta de motivación breve?",
        alternativas: ["Opening -> Background -> Motivation -> Closing.", "Closing -> Motivation -> Opening -> Background.", "Background -> Closing -> Opening -> Motivation."],
        correcta: "a",
        explicacion: "Ese orden presenta el motivo, demuestra preparación, conecta con el programa y cierra cortésmente."
      },
      {
        enunciado: "¿Por qué conviene evitar oraciones excesivamente largas y enredadas al escribir en inglés formal?",
        alternativas: ["Porque oraciones claras y conectores precisos aumentan la fluidez y reducen errores.", "Porque el inglés formal prohíbe usar verbos.", "Porque los lectores no leen más de una palabra."],
        correcta: "a",
        explicacion: "La claridad y precisión comunicativa son la base de la fluidez escrita."
      }
    ]
  }
];
