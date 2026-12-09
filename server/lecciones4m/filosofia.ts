import type { Leccion4m } from "./tipos";

export const LECCIONES_4M_FILOSOFIA: Leccion4m[] = [
  {
    oaId: "fil-4m-oa1",
    codigo: "OA 1",
    titulo: "Alcances, Límites y Fines de la Filosofía",
    modulo: "Módulo 1 · Alcances de la Filosofía y Praxis",
    objetivo: "Explicar los alcances, límites y fines de la filosofía en diálogo con la ciencia, la técnica y la vida contemporánea.",
    vocabulario: [
      { termino: "Racionalidad instrumental", definicion: "Cálculo de medios eficientes para lograr un objetivo sin cuestionar el valor del fin.", ejemplo: "Optimizar un algoritmo sin evaluar si discrimina personas." },
      { termino: "Racionalidad crítica", definicion: "Examen reflexivo sobre la justicia, el sentido y los fines de nuestras decisiones.", ejemplo: "La bioética cuestiona qué límites morales deben regir la edición genética." },
      { termino: "Autonomía intelectual", definicion: "Capacidad de pensar y juzgar con criterios propios bien fundamentados.", ejemplo: "Cultivar pensamiento filosófico fortalece la autonomía frente a la manipulación." }
    ],
    microTramo: {
      titulo: "Filosofía, ciencia y técnica",
      consigna: "Distingue lo que aporta cada saber y por qué se necesitan mutuamente.",
      contenido: "La ciencia explica cómo funcionan los fenómenos y la técnica diseña herramientas; la filosofía examina fundamentos, valores y sentidos que la medición por sí sola no resuelve."
    },
    ejemplo: {
      titulo: "Colaboración entre ciencia y filosofía en salud",
      pasos: [
        "La ciencia y la ingeniería desarrollan un modelo predictivo para urgencias médicas.",
        "La filosofía examina equidad, transparencia y responsabilidad humana de sus decisiones.",
        "Juntas garantizan soluciones eficaces y éticamente justas."
      ],
      errorFrecuente: "Creer que el avance científico vuelve innecesaria a la filosofía o que la filosofía puede sustituir experimentos empíricos."
    },
    tarjetas: [
      { frente: "Alcance de la filosofía", reverso: "Clarificar conceptos, examinar supuestos y deliberar sobre valores y fines." },
      { frente: "Límite de la filosofía", reverso: "No reemplaza la observación ni el experimento científico empírico." },
      { frente: "Racionalidad instrumental vs. crítica", reverso: "Instrumental busca medios rápidos; crítica evalúa la validez ética de los fines." }
    ],
    diagnostico: {
      enunciado: "¿Qué diferencia central distingue el aporte de la filosofía frente al de la técnica?",
      alternativas: ["La técnica resuelve cómo hacer algo eficientemente; la filosofía interroga si debemos hacerlo y con qué sentido.", "La filosofía sustituye completamente el cálculo matemático.", "La técnica se ocupa únicamente de poemas antiguos."],
      correcta: "a",
      explicacion: "La filosofía examina fines, valores y fundamentos que la mera eficiencia técnica no decide."
    },
    practica: [
      {
        enunciado: "Un equipo diseña un sistema de reconocimiento facial muy rápido, pero sin evaluar su impacto sobre la privacidad ciudadana. ¿Qué tipo de racionalidad predominó?",
        alternativas: ["Racionalidad instrumental.", "Racionalidad ética crítica.", "Diálogo filosófico interdisciplinario."],
        correcta: "a",
        explicacion: "Se concentró solo en la eficiencia del medio técnico sin examinar sus consecuencias éticas.",
        pistas: ["Observa que se optimizó el instrumento sin evaluar el fin.", "Faltó la pregunta ética sobre derechos y privacidad.", "Esa mirada se llama racionalidad instrumental."]
      },
      {
        enunciado: "¿Cuál es un límite legítimo del quehacer filosófico?",
        alternativas: ["No puede determinar mediante pura reflexión datos empíricos como la masa de un planeta sin observación científica.", "No puede dialogar con problemas actuales.", "No puede formular argumentos lógicos."],
        correcta: "a",
        explicacion: "Las preguntas empíricas requieren observación y medición científica; la filosofía aporta análisis conceptual y crítico.",
        pistas: ["Cada disciplina tiene su propio método y alcance.", "Medir fenómenos físicos corresponde a las ciencias empíricas.", "Reconocer límites fortalece el diálogo interdisciplinario."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué la filosofía sigue siendo relevante en la era de la inteligencia artificial?",
        alternativas: ["Porque ayuda a definir criterios de justicia, responsabilidad, sesgos y sentido humano.", "Porque prohíbe usar computadoras.", "Porque reemplaza a la programación de software."],
        correcta: "a",
        explicacion: "Las decisiones tecnológicas de alto impacto exigen marcos éticos y conceptuales claros."
      },
      {
        enunciado: "¿Qué significa desarrollar 'autonomía intelectual' gracias a la filosofía?",
        alternativas: ["Evaluar ideas y discursos con criterio propio argumentado en lugar de aceptar consignas sin examen.", "Rechazar cualquier diálogo con otras personas.", "Repetir de memoria respuestas sin comprenderlas."],
        correcta: "a",
        explicacion: "La autonomía intelectual es la capacidad de pensar por cuenta propia dando razones examinables."
      },
      {
        enunciado: "¿Cómo se relacionan idealmente las ciencias empíricas y la filosofía?",
        alternativas: ["De manera complementaria: las ciencias aportan evidencia y la filosofía examina fundamentos, métodos y valores.", "Como enemigas irreconciliables.", "Reemplazándose por completo la una a la otra."],
        correcta: "a",
        explicacion: "El diálogo interdisciplinario enriquece tanto el rigor científico como la pertinencia filosófica."
      }
    ]
  },
  {
    oaId: "fil-4m-oa2",
    codigo: "OA 2",
    titulo: "Filosofía de la Praxis: Ética y Política",
    modulo: "Módulo 1 · Alcances de la Filosofía y Praxis",
    objetivo: "Formular y analizar problemas éticos y políticos contrastando ética de la virtud, deontología y utilitarismo.",
    vocabulario: [
      { termino: "Deontología", definicion: "Ética del deber formulada por Kant que evalúa acciones por principios universales y respeto a la dignidad.", ejemplo: "Tratar a toda persona como un fin en sí misma y nunca solo como un medio." },
      { termino: "Utilitarismo", definicion: "Ética consecuencialista que juzga una acción según cuánto bienestar colectivo produce.", ejemplo: "Bentham y Mill evaluaron normas buscando maximizar felicidad y reducir sufrimiento." },
      { termino: "Velo de ignorancia", definicion: "Experimento mental de John Rawls para diseñar reglas justas sin saber qué posición ocuparás en la sociedad.", ejemplo: "Promueve principios imparciales que protegen a los más desventajados." }
    ],
    microTramo: {
      titulo: "Tres tradiciones éticas ante dilemas reales",
      consigna: "Compara el enfoque de virtud (carácter), deber (principios) y consecuencias (bienestar).",
      contenido: "Aristóteles centra la ética en virtudes y prudencia; Kant en el deber universal y la dignidad; el utilitarismo en consecuencias de bienestar colectivo; Rawls en la justicia imparcial."
    },
    ejemplo: {
      titulo: "Evaluar inversión municipal con marcos éticos",
      pasos: [
        "Desde el utilitarismo, evalúa qué proyecto reduce mayor sufrimiento y amplía bienestar.",
        "Desde Kant, prioriza la salud como deber ligado a la dignidad humana.",
        "Desde Rawls, favorece a quienes se encuentran en situación más vulnerable."
      ],
      errorFrecuente: "Confundir ética filosófica (reflexión racional sobre normas) con simple preferencia personal sin argumentos."
    },
    tarjetas: [
      { frente: "Aristóteles (Virtud)", reverso: "Prudencia, carácter justo y búsqueda del término medio." },
      { frente: "Kant (Deontología)", reverso: "Imperativo categórico: universalizar la norma y respetar la dignidad humana." },
      { frente: "Mill / Bentham (Utilitarismo)", reverso: "Evaluar acciones por sus consecuencias de bienestar general." }
    ],
    diagnostico: {
      enunciado: "¿Qué tradición ética sostiene que una acción es correcta si cumple un deber universal y respeta a cada persona como fin en sí misma?",
      alternativas: ["La ética deontológica de Immanuel Kant.", "El utilitarismo consecuencialista puro.", "El relativismo extremo."],
      correcta: "a",
      explicacion: "Kant fundamenta la moral en el deber racional y el imperativo categórico."
    },
    practica: [
      {
        enunciado: "¿Cuál es una objeción filosófica clásica contra el utilitarismo puro?",
        alternativas: ["Podría justificar vulnerar derechos de una minoría si eso produjera satisfacción a una mayoría.", "Ignora por completo las consecuencias de las acciones.", "Prohíbe cualquier política de salud pública."],
        correcta: "a",
        explicacion: "Al mirar solo la suma total de bienestar, el utilitarismo simple puede chocar con derechos individuales inviolables.",
        pistas: ["Piensa en qué pasa cuando el beneficio de muchos cuesta la injusticia hacia unos pocos.", "Contrasta bienestar agregado frente a derechos fundamentales.", "Es una crítica célebre planteada por pensadores como Rawls."]
      },
      {
        enunciado: "¿Para qué diseñó John Rawls el experimento mental del 'velo de ignorancia'?",
        alternativas: ["Para elegir principios de justicia imparciales sin estar sesgados por privilegios propios.", "Para impedir que los ciudadanos estudien economía.", "Para defender privilegios hereditarios."],
        correcta: "a",
        explicacion: "Sin saber si nacerás rico, pobre, sano o vulnerable, elegirías reglas justas que resguarden libertades y a los más desventajados.",
        pistas: ["El velo oculta tu posición social, ingresos y talentos.", "Eso obliga a pensar con imparcialidad.", "Busca fundamentar la justicia como equidad."]
      }
    ],
    comprobacion: [
      {
        enunciado: "En la ética de Aristóteles, ¿cómo se adquiere una virtud como la valentía o la justicia?",
        alternativas: ["Mediante el hábito constante y la práctica guiada por la prudencia.", "Por pura suerte genética sin esfuerzo alguno.", "Leyendo una sola regla sin aplicarla nunca."],
        correcta: "a",
        explicacion: "Para Aristóteles, la virtud es una disposición del carácter forjada por la práctica prudente."
      },
      {
        enunciado: "¿Qué implica el 'imperativo categórico' de Kant en su formulación de la universalidad?",
        alternativas: ["Actuar solo según una regla que puedas querer válidamente como ley universal para todos.", "Hacer excepciones personales cada vez que convenga.", "Decidir únicamente por miedo al castigo."],
        correcta: "a",
        explicacion: "Si una acción (como mentir al prometer) no puede universalizarse sin contradecirse, es moralmente incorrecta."
      },
      {
        enunciado: "¿Qué significa el término filosófico 'praxis'?",
        alternativas: ["Acción humana libre, consciente y orientada por valores dentro de la vida social.", "Un fenómeno físico puramente automático sin intención.", "Una lista de definiciones sin aplicación práctica."],
        correcta: "a",
        explicacion: "La praxis integra reflexión y acción transformadora en los ámbitos ético y político."
      }
    ]
  },
  {
    oaId: "fil-4m-oa4",
    codigo: "OA 4",
    titulo: "Evaluación de Argumentos Filosóficos",
    modulo: "Módulo 2 · Argumentación y Proyección Filosófica",
    objetivo: "Evaluar argumentos filosóficos identificando premisas implícitas y aplicando contraejemplos, analogías y reducción al absurdo.",
    vocabulario: [
      { termino: "Premisa implícita", definicion: "Supuesto no enunciado explícitamente pero necesario para conectar premisas y conclusión.", ejemplo: "Decir 'es antiguo, luego es bueno' oculta la premisa 'todo lo antiguo es bueno'." },
      { termino: "Contraejemplo", definicion: "Caso concreto que cumple las condiciones de una tesis universal pero refuta su conclusión.", ejemplo: "Leyes históricas injustas refutan la tesis 'todo lo legal es moralmente justo'." },
      { termino: "Reducción al absurdo", definicion: "Estrategia que asume la tesis rival para demostrar que conduce a una contradicción.", ejemplo: "Mostrar que afirmar 'no existe ninguna verdad' se contradice a sí mismo." }
    ],
    microTramo: {
      titulo: "Reconstruir, probar y refutar argumentos",
      consigna: "Saca a la luz supuestos ocultos y pon a prueba toda afirmación universal con contraejemplos.",
      contenido: "Evaluar textos filosóficos exige aplicar el principio de caridad, reconstruir premisas implícitas y usar herramientas como contraejemplos, distinciones conceptuales y reducción al absurdo."
    },
    ejemplo: {
      titulo: "Refutar una apelación a la tradición",
      pasos: [
        "Identifica premisa explícita (dura 300 años) y conclusión (debe mantenerse).",
        "Explicita la premisa oculta ('todo lo antiguo es justo').",
        "Presenta un contraejemplo histórico (la esclavitud) para invalidar ese supuesto."
      ],
      errorFrecuente: "Rechazar un texto filosófico sin reconstruir honestamente su argumento (incumpliendo el principio de caridad)."
    },
    tarjetas: [
      { frente: "Principio de caridad", reverso: "Interpretar el argumento ajeno en su versión más fuerte antes de evaluarlo." },
      { frente: "Contraejemplo", reverso: "Un solo caso válido basta para refutar una afirmación universal ('todos...')." },
      { frente: "Reducción al absurdo", reverso: "Asumir P para derivar una contradicción y así probar no-P." }
    ],
    diagnostico: {
      enunciado: "¿Cuál es la premisa implícita en el argumento: 'Esa ley fue aprobada por el Congreso; por lo tanto, es moralmente justa'?",
      alternativas: ["Toda ley aprobada por el Congreso es automáticamente moralmente justa.", "El Congreso nunca discute leyes.", "La moral no tiene relación con las personas."],
      correcta: "a",
      explicacion: "Sin ese supuesto oculto, pasar de 'es legal' a 'es moralmente justa' no queda justificado."
    },
    practica: [
      {
        enunciado: "¿Qué herramienta filosófica se aplica cuando respondes a 'Todos los avances tecnológicos siempre mejoran la vida humana' señalando las armas químicas?",
        alternativas: ["Contraejemplo.", "Apelación a la tradición.", "Tautología vacía."],
        correcta: "a",
        explicacion: "Un contraejemplo concreto refuta de inmediato una generalización universal ('todos...').",
        pistas: ["La tesis usa un cuantificador universal ('todos').", "Basta un caso real en contra para mostrar que la regla falla.", "Ese recurso se denomina contraejemplo."]
      },
      {
        enunciado: "¿Qué exige el 'principio de caridad' al leer o debatir con un autor filosófico?",
        alternativas: ["Comprender y reconstruir su argumento en su forma más coherente y sólida antes de criticarlo.", "Estar de acuerdo con todo lo que dice sin analizarlo.", "Ridiculizar sus palabras para ganar aplausos rápidos."],
        correcta: "a",
        explicacion: "El principio de caridad evita la falacia del hombre de paja y eleva el rigor intelectual del debate.",
        pistas: ["Se opone directamente a caricaturizar al rival.", "Permite criticar la verdadera tesis del autor.", "Hace más honesto y fecundo el diálogo."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cómo funciona una demostración o refutación por 'reducción al absurdo'?",
        alternativas: ["Supone momentáneamente verdadera la tesis contraria y muestra que conduce a una contradicción lógica.", "Repite la propia opinión en voz más alta.", "Cambia el tema de conversación sin responder."],
        correcta: "a",
        explicacion: "Si asumir P genera una contradicción imposible, entonces P debe ser falsa."
      },
      {
        enunciado: "¿Para qué sirve hacer una 'distinción conceptual' en un debate filosófico?",
        alternativas: ["Para aclarar sentidos diferentes de un mismo término ambiguo (como libertad negativa frente a positiva).", "Para confundir al interlocutor con tecnicismos innecesarios.", "Para eliminar toda conclusión del argumento."],
        correcta: "a",
        explicacion: "Muchos desacuerdos nacen de usar la misma palabra con significados distintos."
      },
      {
        enunciado: "¿Cuándo resulta fuerte un argumento filosófico por analogía?",
        alternativas: ["Cuando las similitudes entre los dos casos comparados son pertinentes y esenciales para la conclusión.", "Cuando los dos casos solo se parecen en un detalle superficial.", "Cuando omite diferencias decisivas que invalidan la comparación."],
        correcta: "a",
        explicacion: "La solidez de una analogía depende de la relevancia real de sus semejanzas."
      }
    ]
  },
  {
    oaId: "fil-4m-oa5",
    codigo: "OA 5",
    titulo: "Impacto de las Ideas Filosóficas en la Vida Actual",
    modulo: "Módulo 2 · Argumentación y Proyección Filosófica",
    objetivo: "Evaluar el impacto concreto de ideas de ontología, epistemología y ética en instituciones, ciencia y desafíos actuales.",
    vocabulario: [
      { termino: "Principio de responsabilidad", definicion: "Deber ético formulado por Hans Jonas de resguardar las condiciones de vida para futuras generaciones.", ejemplo: "Fundamenta leyes contra residuos tóxicos persistentes y crisis climática." },
      { termino: "Principio precautorio", definicion: "Criterio ético y jurídico que llama a prevenir daños graves aunque persista incertidumbre científica.", ejemplo: "Exigir pruebas de seguridad antes de liberar sustancias potencialmente peligrosas." },
      { termino: "Bioética", definicion: "Reflexión interdisciplinaria que aplica principios éticos a la medicina, investigación clínica y ecología.", ejemplo: "El consentimiento informado protege la autonomía de los pacientes." }
    ],
    microTramo: {
      titulo: "Ideas filosóficas que estructuran el mundo moderno",
      consigna: "Rastrea cómo conceptos éticos, políticos y epistemológicos operan en leyes, ciencia y tecnología.",
      contenido: "La dignidad kantiana sostiene los derechos humanos, el contrato social y la separación de poderes organizan democracias, la contrastación empírica guía la ciencia y la ética de Jonas orienta la sustentabilidad."
    },
    ejemplo: {
      titulo: "Aplicar responsabilidad intergeneracional",
      pasos: [
        "Evalúa si una tecnología deja daños irreversibles para quienes aún no nacen.",
        "Aplica el principio de responsabilidad de Jonas y el criterio precautorio.",
        "Exige alternativas limpias antes de aprobar su implementación."
      ],
      errorFrecuente: "Suponer que las ideas filosóficas son puras teorías abstractas sin efectos reales en la política, el derecho o la ciencia."
    },
    tarjetas: [
      { frente: "Consentimiento informado", reverso: "Aplicación bioética directa de la autonomía y dignidad de cada persona." },
      { frente: "Hans Jonas", reverso: "Ética de la responsabilidad hacia las generaciones futuras y la biosfera." },
      { frente: "Separación de poderes", reverso: "Idea filosófica política (Locke, Montesquieu) plasmada en constituciones modernas." }
    ],
    diagnostico: {
      enunciado: "¿Qué principio ético fundamenta el 'consentimiento informado' en hospitales y ensayos clínicos?",
      alternativas: ["El respeto a la autonomía y dignidad de cada persona como fin en sí misma.", "La obligación de ocultar riesgos médicos al paciente.", "El beneficio económico exclusivo de los laboratorios."],
      correcta: "a",
      explicacion: "El consentimiento informado traduce la dignidad y autonomía filosófica en un derecho sanitario concreto."
    },
    practica: [
      {
        enunciado: "¿Qué plantea el principio de responsabilidad de Hans Jonas frente al poder de la tecnología moderna?",
        alternativas: ["Que debemos evaluar los efectos a largo plazo de nuestras acciones para preservar una vida humana digna en el planeta.", "Que solo importan los resultados inmediatos de la próxima semana.", "Que las generaciones futuras carecen de toda consideración ética."],
        correcta: "a",
        explicacion: "Jonas amplió la ética tradicional para incluir la responsabilidad por el futuro ecológico y tecnológico.",
        pistas: ["Piensa en el horizonte temporal: generaciones futuras.", "La tecnología actual puede alterar ecosistemas enteros por siglos.", "Exige prudencia y cuidado de la biosfera."]
      },
      {
        enunciado: "¿Cómo impacta la epistemología científica (falsabilidad y revisión por pares) en la vida cotidiana de los ciudadanos?",
        alternativas: ["Permite exigir evidencia verificable antes de aprobar vacunas, medicamentos o políticas públicas.", "Impide que se publiquen investigaciones médicas.", "Sustituye la evidencia por rumores en redes sociales."],
        correcta: "a",
        explicacion: "Los estándares epistemológicos protegen la salud y seguridad mediante pruebas reproducibles y revisión crítica.",
        pistas: ["Piensa en cómo se aprueba un nuevo medicamento.", "Requiere ensayos contrastables y revisión independiente.", "Separa conocimiento validado de pseudociencia."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué idea de la filosofía política moderna sustenta directamente la existencia de poderes Ejecutivo, Legislativo y Judicial independientes?",
        alternativas: ["La división de poderes formulada por pensadores como Locke y Montesquieu.", "El absolutismo monárquico sin leyes.", "La ausencia total de Constitución."],
        correcta: "a",
        explicacion: "Las constituciones democráticas institucionalizaron la división de poderes para resguardar libertades."
      },
      {
        enunciado: "¿Qué orienta el 'principio precautorio' en materia ambiental y tecnológica?",
        alternativas: ["Adoptar medidas protectoras cuando existe riesgo de daño grave o irreversible, aunque falte certeza científica absoluta.", "Esperar a que ocurra una catástrofe irreversible antes de regular.", "Aprobar toda tecnología nueva sin evaluaciones previas."],
        correcta: "a",
        explicacion: "Ante peligros severos e irreversibles, la prudencia ética y jurídica prima sobre la inacción."
      },
      {
        enunciado: "En conclusión, ¿cómo inciden la ontología, la epistemología y la ética en la sociedad contemporánea?",
        alternativas: ["Definen marcos de derechos, criterios de verdad científica y límites éticos para nuestras instituciones.", "Permanecen completamente aisladas de las leyes y la cultura.", "Solo tuvieron relevancia en la Antigüedad griega."],
        correcta: "a",
        explicacion: "Las grandes instituciones modernas encarnan debates filosóficos vivos que siguen evolucionando."
      }
    ]
  }
];
