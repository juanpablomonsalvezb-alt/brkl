import type { Leccion3m } from "./tipos";

export const LECCIONES_3M_FILOSOFIA: Leccion3m[] = [
  {
    oaId: "fil-3m-oa1",
    codigo: "OA 1",
    titulo: "El Asombro y el Quehacer Filosófico",
    modulo: "Módulo 1 · Origen y Sentido de la Filosofía",
    objetivo: "Describir las características del quehacer filosófico a partir del asombro, la duda y la formulación de preguntas radicales.",
    vocabulario: [
      { termino: "Asombro", definicion: "Actitud de admiración que rompe lo obvio y despierta la pregunta filosófica.", ejemplo: "Platón y Aristóteles situaron el asombro en el origen de la filosofía." },
      { termino: "Duda metódica", definicion: "Examen crítico de nuestras creencias para distinguir certezas fundamentadas.", ejemplo: "Descartes usó la duda como método para buscar un fundamento sólido." },
      { termino: "Situación límite", definicion: "Experiencia humana inevitable (como la libertad o la finitud) que impulsa la reflexión.", ejemplo: "Karl Jaspers señaló las situaciones límite como motor permanente del filosofar." }
    ],
    microTramo: {
      titulo: "Preguntas filosóficas frente a preguntas fácticas",
      consigna: "Identifica cuándo una pregunta exige medición empírica y cuándo análisis conceptual y argumentación.",
      contenido: "El quehacer filosófico nace del asombro, la duda y el diálogo crítico. Sus preguntas son abiertas, universales y radicales porque indagan los fundamentos del sentido, la justicia o el saber."
    },
    ejemplo: {
      titulo: "Elevar un tema tecnológico a pregunta filosófica",
      pasos: [
        "Observa el hecho cotidiano (los algoritmos recomiendan qué vemos y escuchamos).",
        "Distingue la pregunta empírica (¿cuántas horas se usan redes?) del problema de fondo.",
        "Formula la pregunta filosófica: ¿seguimos siendo libres cuando un sistema moldea nuestros deseos?"
      ],
      errorFrecuente: "Confundir una opinión rápida sin razones con una reflexión filosófica argumentada."
    },
    tarjetas: [
      { frente: "Pregunta empírica vs. filosófica", reverso: "La empírica se resuelve midiendo hechos; la filosófica analiza fundamentos mediante argumentos." },
      { frente: "Tres orígenes según Jaspers", reverso: "Asombro, duda y situaciones límite." },
      { frente: "Mayéutica socrática", reverso: "Diálogo de preguntas que ayuda a examinar ideas y descubrir contradicciones." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de las siguientes preguntas corresponde propiamente a una pregunta filosófica?",
      alternativas: ["¿Qué criterios hacen justa a una norma en una sociedad plural?", "¿Cuántos habitantes registró el último censo en Valdivia?", "¿A qué temperatura hierve el agua a nivel del mar?"],
      correcta: "a",
      explicacion: "Interroga el fundamento de la justicia, un problema conceptual y abierto que exige argumentación."
    },
    practica: [
      {
        enunciado: "Según Platón y Aristóteles, ¿qué experiencia humana da inicio al filosofar?",
        alternativas: ["El asombro ante lo que existe y dejar de darlo por obvio.", "La memorización mecánica de respuestas cerradas.", "La ausencia total de preguntas sobre el mundo."],
        correcta: "a",
        explicacion: "El asombro (thauma) despierta el deseo genuino de comprender por qué las cosas son como son.",
        pistas: ["Piensa en la actitud de admirarse frente a lo cotidiano.", "Lo contrario es dar todo por sentado sin preguntar.", "Karl Jaspers también lo ubica como primer origen."]
      },
      {
        enunciado: "¿Por qué se dice que las preguntas filosóficas son 'radicales'?",
        alternativas: ["Porque van a la raíz o fundamento último de un concepto o problema.", "Porque prohíben el diálogo entre personas distintas.", "Porque se responden únicamente con encuestas de opinión."],
        correcta: "a",
        explicacion: "'Radical' viene de raíz: la filosofía busca los supuestos más profundos de nuestras ideas.",
        pistas: ["Recuerda el origen de la palabra 'radical' (raíz).", "No se queda en la superficie del dato inmediato.", "Cuestiona los supuestos que habitualmente no revisamos."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estos rasgos describe mejor la actitud filosófica?",
        alternativas: ["Examinar críticamente las propias creencias y someterlas al diálogo argumentado.", "Aceptar una idea solo por costumbre o autoridad.", "Evitar cualquier duda para mantener respuestas fijas."],
        correcta: "a",
        explicacion: "La filosofía exige revisión crítica, rigor conceptual y apertura al diálogo."
      },
      {
        enunciado: "¿Qué aporta la 'duda metódica' al pensamiento filosófico?",
        alternativas: ["Permite evaluar qué creencias tienen verdadero fundamento racional.", "Obliga a negar toda posibilidad de diálogo humano.", "Reemplaza la necesidad de aportar razones."],
        correcta: "a",
        explicacion: "Dudar metódicamente es una herramienta para depurar prejuicios y buscar bases sólidas."
      },
      {
        enunciado: "¿Qué diferencia a la filosofía de una charla de opiniones sin fundamento?",
        alternativas: ["La exigencia de coherencia lógica, precisión conceptual y justificación racional.", "Que la filosofía solo usa palabras en latín.", "Que la filosofía nunca se relaciona con la vida actual."],
        correcta: "a",
        explicacion: "Filosofar implica dar razones examinables, no simplemente expresar gustos personales."
      }
    ]
  },
  {
    oaId: "fil-3m-oa3",
    codigo: "OA 3",
    titulo: "Ontología: El Ser y Qué Existe",
    modulo: "Módulo 1 · Origen y Sentido de la Filosofía",
    objetivo: "Formular preguntas ontológicas sobre el ser, el cambio, la permanencia y la distinción entre apariencia y realidad.",
    vocabulario: [
      { termino: "Ontología", definicion: "Rama filosófica que indaga qué es el ser y qué modos de existencia hay.", ejemplo: "Preguntar si los números o los entornos virtuales son reales es un problema ontológico." },
      { termino: "Devenir", definicion: "Flujo permanente de cambio y transformación asociado a Heráclito.", ejemplo: "Todo cambia continuamente, como el agua de un río." },
      { termino: "Sustancia", definicion: "En Aristóteles, el ser concreto compuesto inseparablemente de materia y forma.", ejemplo: "Una mesa concreta une la madera (materia) y su estructura funcional (forma)." }
    ],
    microTramo: {
      titulo: "Permanencia, cambio y niveles de realidad",
      consigna: "Compara cómo distintas tradiciones filosóficas distinguen lo real de lo aparente.",
      contenido: "Desde el contraste entre Heráclito (cambio) y Parménides (permanencia), pasando por las Ideas de Platón y la sustancia de Aristóteles, la ontología ayuda a pensar la identidad y la realidad hoy."
    },
    ejemplo: {
      titulo: "Analizar la paradoja del barco de Teseo",
      pasos: [
        "Plantea el dilema: si se cambian todas las tablas del barco, ¿sigue siendo el mismo?",
        "Contrasta la visión centrada en la materia frente a la continuidad de la forma y función.",
        "Concluye que definir la identidad exige explicitar criterios ontológicos."
      ],
      errorFrecuente: "Reducir lo real únicamente a lo tangible con las manos, olvidando efectos reales de normas, vínculos o entornos digitales."
    },
    tarjetas: [
      { frente: "Heráclito vs. Parménides", reverso: "Heráclito defiende el devenir constante; Parménides afirma un ser inmutable." },
      { frente: "Alegoría de la caverna (Platón)", reverso: "Ilustra el paso desde las sombras sensibles hacia el conocimiento racional." },
      { frente: "Hilemorfismo (Aristóteles)", reverso: "Todo ser físico une materia y forma en una misma sustancia." }
    ],
    diagnostico: {
      enunciado: "¿Qué problema central aborda la ontología dentro de la filosofía?",
      alternativas: ["La pregunta por el ser, la existencia y la naturaleza de la realidad.", "Las reglas de ortografía de un idioma.", "El cálculo de intereses bancarios."],
      correcta: "a",
      explicacion: "La ontología estudia qué significa existir y cómo se estructuran las distintas formas de realidad."
    },
    practica: [
      {
        enunciado: "¿Qué filósofo sostuvo que la realidad se encuentra en cambio constante usando la metáfora del río?",
        alternativas: ["Heráclito.", "Parménides.", "Descartes."],
        correcta: "a",
        explicacion: "Heráclito expresó el devenir señalando que nunca nos bañamos dos veces en el mismo río.",
        pistas: ["Su concepto clave es el 'devenir'.", "Se opone a la idea de un ser completamente inmóvil.", "Es uno de los pensadores presocráticos más célebres."]
      },
      {
        enunciado: "¿En qué se diferencia Aristóteles de Platón respecto al lugar de las esencias o formas?",
        alternativas: ["Aristóteles sostiene que la forma está unida a la materia en las cosas concretas, no en un mundo aparte.", "Aristóteles niega que existan objetos físicos.", "Platón afirma que solo existen los sentidos corporales."],
        correcta: "a",
        explicacion: "Para Aristóteles, materia y forma coexisten inseparablemente en cada sustancia individual.",
        pistas: ["Recuerda el concepto de hilemorfismo.", "Platón hablaba de un mundo inteligible separado.", "Aristóteles baja las formas al mundo concreto."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué simbolizan las sombras en la alegoría de la caverna de Platón?",
        alternativas: ["Las apariencias engañosas tomadas por realidad cuando no se examina críticamente.", "La verdad matemática definitiva.", "Un experimento de física óptica moderna."],
        correcta: "a",
        explicacion: "Platón usa las sombras para representar opiniones superficiales frente al saber racional."
      },
      {
        enunciado: "La paradoja del barco de Teseo plantea principalmente un problema filosófico sobre:",
        alternativas: ["La identidad de un ser a través del cambio material.", "La velocidad de navegación en el Mediterráneo.", "El costo económico de reparar madera."],
        correcta: "a",
        explicacion: "Interroga qué criterio mantiene la identidad cuando cambian las partes materiales."
      },
      {
        enunciado: "¿Por qué la realidad virtual renueva hoy preguntas ontológicas?",
        alternativas: ["Porque genera experiencias y efectos reales sin soporte material tradicional.", "Porque elimina toda necesidad de pensar sobre qué existe.", "Porque demuestra que los seres humanos no sienten emociones."],
        correcta: "a",
        explicacion: "Los espacios digitales muestran que lo real no se agota en lo meramente físico."
      }
    ]
  },
  {
    oaId: "fil-3m-oa4",
    codigo: "OA 4",
    titulo: "Epistemología: Conocimiento, Ciencia y Verdad",
    modulo: "Módulo 2 · Conocimiento y Argumentación",
    objetivo: "Formular preguntas epistemológicas sobre el origen, validez y límites del conocimiento y el método científico.",
    vocabulario: [
      { termino: "Racionalismo", definicion: "Corriente que sitúa en la razón la fuente principal de conocimientos universales.", ejemplo: "René Descartes defendió que las verdades claras y distintas surgen de la razón." },
      { termino: "Empirismo", definicion: "Postura que afirma que el conocimiento del mundo proviene de la experiencia sensible.", ejemplo: "John Locke y David Hume destacaron la observación como base del saber." },
      { termino: "Falsabilidad", definicion: "Criterio de Karl Popper: una teoría es científica si admite pruebas que podrían refutarla.", ejemplo: "Una hipótesis médica que puede contrastarse en ensayos clínicos es falsable." }
    ],
    microTramo: {
      titulo: "Cómo conocemos y qué hace científica a una teoría",
      consigna: "Contrasta racionalismo, empirismo y criticismo, y aplica el criterio de falsabilidad.",
      contenido: "La epistemología pregunta cómo justificamos nuestras creencias. Kant integró experiencia y razón, y Popper propuso la falsabilidad para demarcar ciencia frente a pseudociencia."
    },
    ejemplo: {
      titulo: "Distinguir una hipótesis falsable de una pseudocientífica",
      pasos: [
        "Revisa si la afirmación hace predicciones comprobables (los metales se dilatan con calor).",
        "Detecta si una creencia se blinda con excusas imposibles de refutar.",
        "Concluye que la ciencia progresa arriesgándose a ser corregida por la evidencia."
      ],
      errorFrecuente: "Creer que algo es científico simplemente porque nunca ha podido ser refutado al estar formulado de modo ambiguo."
    },
    tarjetas: [
      { frente: "Conocimiento clásico", reverso: "Creencia verdadera y racionalmente justificada." },
      { frente: "Síntesis de Kant", reverso: "Sin experiencia no hay datos; sin estructuras de la razón no hay orden ni comprensión." },
      { frente: "Falsabilidad (Popper)", reverso: "Capacidad de una hipótesis de ser sometida a pruebas que podrían mostrar su falsedad." }
    ],
    diagnostico: {
      enunciado: "¿Qué sostiene el empirismo sobre el origen del conocimiento humano?",
      alternativas: ["Que todo conocimiento sobre el mundo deriva de la experiencia sensorial y la observación.", "Que nacemos con todas las teorías científicas ya grabadas en la mente.", "Que los sentidos nunca aportan información útil."],
      correcta: "a",
      explicacion: "El empirismo (Locke, Hume) ubica en la experiencia sensible el origen y límite del saber empírico."
    },
    practica: [
      {
        enunciado: "¿Qué criterio propuso Karl Popper para distinguir teorías científicas de afirmaciones pseudocientíficas?",
        alternativas: ["La falsabilidad: posibilidad de diseñar pruebas que puedan refutar la hipótesis.", "La popularidad en encuestas masivas.", "La antigüedad de una tradición escrita."],
        correcta: "a",
        explicacion: "Una afirmación que se explica igual ante cualquier resultado no es falsable ni científica.",
        pistas: ["Piensa en el riesgo de equivocarse frente a un experimento.", "Si una teoría admite cualquier excusa, no puede contrastarse.", "El término técnico es 'falsabilidad'."]
      },
      {
        enunciado: "¿Cómo intentó Immanuel Kant superar la disputa entre racionalistas y empiristas?",
        alternativas: ["Sosteniendo que el conocimiento une los datos de los sentidos con las estructuras de la razón.", "Afirmando que ni la razón ni los sentidos existen.", "Eliminando completamente la observación científica."],
        correcta: "a",
        explicacion: "El criticismo kantiano integra sensibilidad (datos empíricos) y entendimiento (categorías racionales).",
        pistas: ["Kant no elige solo uno de los dos extremos.", "Plantea una síntesis entre experiencia y razón.", "Su postura se conoce como criticismo."]
      }
    ],
    comprobacion: [
      {
        enunciado: "Según la teoría de la verdad por correspondencia, un enunciado es verdadero cuando:",
        alternativas: ["Coincide con los hechos o estado de cosas de la realidad.", "Suena elegante y persuasivo al pronunciarse.", "Es repetido muchas veces por la misma persona."],
        correcta: "a",
        explicacion: "La verdad por correspondencia exige adecuación entre lo afirmado y la realidad."
      },
      {
        enunciado: "¿Por qué una creencia que acierta por pura casualidad (como adivinar una moneda) no cuenta como conocimiento pleno?",
        alternativas: ["Porque carece de justificación racional y evidencia.", "Porque resulta imposible tener creencias verdaderas.", "Porque solo los libros antiguos contienen conocimiento."],
        correcta: "a",
        explicacion: "El conocimiento exige creencia, verdad y justificación fundada."
      },
      {
        enunciado: "¿Qué cuestionó David Hume con el problema de la inducción?",
        alternativas: ["Que observar un fenómeno repetido en el pasado garantice con certeza absoluta que siempre ocurrirá igual.", "Que existan observaciones cotidianas.", "Que las matemáticas puedan sumar números."],
        correcta: "a",
        explicacion: "Hume mostró que esperar que el futuro imite al pasado nace del hábito, no de una demostración lógica necesaria."
      }
    ]
  },
  {
    oaId: "fil-3m-oa6",
    codigo: "OA 6",
    titulo: "Lógica y Argumentación Filosófica",
    modulo: "Módulo 2 · Conocimiento y Argumentación",
    objetivo: "Aplicar herramientas lógicas de argumentación distinguiendo deducción, inducción, validez, solidez y falacias.",
    vocabulario: [
      { termino: "Validez", definicion: "Propiedad lógica donde es imposible que las premisas sean verdaderas y la conclusión falsa.", ejemplo: "El Modus Ponens es siempre válido por su estructura." },
      { termino: "Solidez", definicion: "Cualidad de un argumento que es válido y además posee premisas verdaderas.", ejemplo: "Un argumento sólido garantiza una conclusión verdadera." },
      { termino: "Modus Ponens", definicion: "Regla deductiva válida: Si P entonces Q; ocurre P; por lo tanto ocurre Q.", ejemplo: "Si llueve hay nubes; llueve; luego hay nubes." }
    ],
    microTramo: {
      titulo: "Estructura lógica: deducción, inducción y falacias",
      consigna: "Evalúa por separado si la forma del argumento es válida y si sus premisas son verdaderas.",
      contenido: "En lógica deductiva la conclusión se sigue necesariamente de las premisas; en la inductiva la conclusión es probable. Reconocer Modus Ponens, Modus Tollens y errores formales fortalece tu escritura filosófica."
    },
    ejemplo: {
      titulo: "Evaluar un argumento en forma Modus Ponens",
      pasos: [
        "Separa premisa condicional (Si P entonces Q) y premisa fáctica (P).",
        "Verifica que la conclusión sea Q (forma válida Modus Ponens).",
        "Comprueba la verdad de las premisas para decidir si además es sólido."
      ],
      errorFrecuente: "Afirmar el consecuente ('Si llueve se moja la calle; está mojada; luego llovió'), que es una falacia formal."
    },
    tarjetas: [
      { frente: "Modus Ponens", reverso: "Si P -> Q; P; luego Q (válido)." },
      { frente: "Modus Tollens", reverso: "Si P -> Q; no Q; luego no P (válido)." },
      { frente: "Validez vs. Solidez", reverso: "Validez = forma correcta; Solidez = forma válida + premisas verdaderas." }
    ],
    diagnostico: {
      enunciado: "¿Qué característica distingue a un razonamiento deductivo válido?",
      alternativas: ["Si sus premisas son verdaderas, la conclusión es necesariamente verdadera.", "Su conclusión siempre es solo una probabilidad aproximada.", "No requiere relación entre premisas y conclusión."],
      correcta: "a",
      explicacion: "La deducción válida preserva la verdad de manera necesaria desde las premisas hasta la conclusión."
    },
    practica: [
      {
        enunciado: "Analiza: 'Si entrenas con constancia, mejoras tu resistencia. No mejoraste tu resistencia. Por lo tanto, no entrenaste con constancia.' ¿Qué esquema válido usa?",
        alternativas: ["Modus Tollens.", "Falacia ad hominem.", "Inducción incompleta."],
        correcta: "a",
        explicacion: "Niega el consecuente (no Q) para concluir válidamente la negación del antecedente (no P): Modus Tollens.",
        pistas: ["Observa la forma: Si P -> Q; no Q; luego no P.", "Modus Ponens afirma P; Modus Tollens niega Q.", "Es una regla deductiva clásica válida."]
      },
      {
        enunciado: "¿Por qué es falaz el razonamiento 'Si estudio toda la noche aprobaré; aprobé; por lo tanto, estudié toda la noche'?",
        alternativas: ["Comete la falacia de afirmar el consecuente: se puede aprobar por otras razones.", "Porque utiliza demasiadas palabras.", "Porque es un ejemplo de Modus Tollens."],
        correcta: "a",
        explicacion: "Aprobar (Q) no garantiza que haya ocurrido la causa específica P (pudo haber estudiado bien durante la semana).",
        pistas: ["La forma es: Si P -> Q; Q; luego P.", "Esa forma NO preserva la verdad.", "Existen otras causas posibles para Q."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuándo un argumento deductivo se considera 'sólido'?",
        alternativas: ["Cuando su estructura es válida y todas sus premisas son verdaderas.", "Cuando tiene premisas falsas pero suena convincente.", "Cuando repite la conclusión dos veces."],
        correcta: "a",
        explicacion: "La solidez exige validez formal más verdad material de las premisas."
      },
      {
        enunciado: "Observar que 50 muestras de agua de un río contienen microplásticos y concluir que 'probablemente todo el tramo presenta contaminación' es un razonamiento:",
        alternativas: ["Inductivo.", "Deductivo necesario.", "Circular."],
        correcta: "a",
        explicacion: "Generaliza desde casos particulares hacia una conclusión probable."
      },
      {
        enunciado: "En un ensayo filosófico, ¿cuál es el rol de las premisas?",
        alternativas: ["Entregar razones o fundamentos que respalden la conclusión defendida.", "Adornar el texto sin relación con la tesis.", "Sustituir la necesidad de una conclusión."],
        correcta: "a",
        explicacion: "Las premisas constituyen el soporte lógico del que se infiere la conclusión."
      }
    ]
  }
];
