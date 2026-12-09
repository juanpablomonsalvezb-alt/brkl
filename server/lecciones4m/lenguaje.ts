import type { Leccion4m } from "./tipos";

export const LECCIONES_4M_LENGUAJE: Leccion4m[] = [
  {
    oaId: "len-4m-oa1",
    codigo: "OA 1",
    titulo: "Interpretación Comparada de Obras Literarias",
    modulo: "Módulo 1 · Interpretación Comparada y Crítica",
    objetivo: "Formular interpretaciones comparando obras literarias de distintas épocas que aborden un mismo tema o conflicto humano.",
    vocabulario: [
      { termino: "Cosmovisión", definicion: "Modo compartido de concebir el mundo, los valores y el sentido humano en una época.", ejemplo: "La tragedia griega refleja una cosmovisión marcada por el destino y la polis." },
      { termino: "Contexto de producción", definicion: "Condiciones históricas, políticas y culturales en las que se escribe una obra.", ejemplo: "Conocer el contexto evita juicios anacrónicos al leer obras clásicas." },
      { termino: "Tesis comparativa", definicion: "Afirmación integradora que articula similitudes y contrastes entre dos obras.", ejemplo: "Ambas obras cuestionan el abuso de poder, pero desde recursos narrativos distintos." }
    ],
    microTramo: {
      titulo: "Comparar obras con criterios explícitos",
      consigna: "Teje semejanzas y diferencias usando ejes comunes en vez de resumir cada texto por separado.",
      contenido: "Una interpretación comparada rigurosa contrasta conflicto central, cosmovisión de época y elecciones estéticas (género, narrador, símbolos) bajo una tesis integradora."
    },
    ejemplo: {
      titulo: "Comparar la desobediencia ética en dos siglos",
      pasos: [
        "Define el conflicto común (conciencia moral frente a autoridad injusta).",
        "Contrasta el contexto clásico de Antígona con el escenario contemporáneo del relato actual.",
        "Redacta una tesis que explique qué permanece y qué cambia en el tratamiento estético."
      ],
      errorFrecuente: "Escribir dos resúmenes independientes pegados uno tras otro sin establecer comparaciones explícitas."
    },
    tarjetas: [
      { frente: "Tres ejes de comparación", reverso: "Conflicto temático, contexto/cosmovisión y recursos estéticos." },
      { frente: "Conectores comparativos", reverso: "Del mismo modo, en cambio, a diferencia de, mientras que." },
      { frente: "Evitar anacronismo", reverso: "Interpretar las normas de una obra considerando su época de producción." }
    ],
    diagnostico: {
      enunciado: "¿Qué hace que un análisis literario comparado sea realmente comparativo y no dos resúmenes sueltos?",
      alternativas: ["Articular ambos textos mediante ejes comunes, conectores de contraste y una tesis integradora.", "Hablar solo de la primera obra y mencionar el título de la segunda al final.", "Copiar la biografía de ambos autores sin leer sus obras."],
      correcta: "a",
      explicacion: "Comparar implica dialogar permanentemente entre los textos a partir de criterios compartidos."
    },
    practica: [
      {
        enunciado: "¿Por qué es importante considerar el contexto de producción al comparar una novela del siglo XIX con una del siglo XXI?",
        alternativas: ["Porque ayuda a comprender cómo las normas y tensiones históricas moldean los dilemas de cada obra.", "Porque impide encontrar cualquier similitud humana entre ambas.", "Porque determina cuántas páginas debe tener cada capítulo."],
        correcta: "a",
        explicacion: "El contexto ilumina por qué los personajes actúan dentro de ciertos límites culturales y sociales.",
        pistas: ["Cada época tiene valores, leyes y expectativas propias.", "Permite valorar tanto continuidades como rupturas.", "Evita interpretaciones superficiales o anacrónicas."]
      },
      {
        enunciado: "Elige el conector más adecuado para marcar una diferencia estética entre dos obras: 'La primera novela usa un tono irónico; ____, la segunda adopta un registro íntimo y melancólico.'",
        alternativas: ["en cambio", "por consiguiente", "del mismo modo"],
        correcta: "a",
        explicacion: "'En cambio' introduce un contraste directo entre dos rasgos opuestos.",
        pistas: ["Observa que irónico y melancólico se contraponen.", "'Del mismo modo' sirve para similitudes.", "'En cambio' marca oposición o contraste."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué concepto designa la visión del mundo, creencias y valores predominantes en la época de una obra?",
        alternativas: ["Cosmovisión.", "Sintaxis.", "Métrica."],
        correcta: "a",
        explicacion: "La cosmovisión expresa cómo una cultura entiende la realidad, la moral y el destino."
      },
      {
        enunciado: "Al comparar dos poemas sobre el exilio, ¿cuál evidencia fortalece mejor la interpretación?",
        alternativas: ["Citar y analizar metáforas o imágenes concretas de ambos poemas.", "Afirmar simplemente que ambos poemas son tristes.", "Indicar únicamente el número de versos sin leerlos."],
        correcta: "a",
        explicacion: "El análisis de recursos estéticos concretos respalda la interpretación comparada."
      },
      {
        enunciado: "¿Cuál de estas tesis es verdaderamente comparativa?",
        alternativas: ["Mientras el relato clásico presenta el destino como inevitable, la obra moderna enfatiza la responsabilidad individual.", "La primera obra fue escrita en Grecia.", "El autor moderno publicó tres novelas en su vida."],
        correcta: "a",
        explicacion: "Plantea una relación interpretativa explícita entre ambas obras en torno a un mismo problema."
      }
    ]
  },
  {
    oaId: "len-4m-oa3",
    codigo: "OA 3",
    titulo: "Evaluación Crítica de Géneros No Literarios",
    modulo: "Módulo 1 · Interpretación Comparada y Crítica",
    objetivo: "Evaluar críticamente textos no literarios aplicando criterios de aceptabilidad, relevancia, suficiencia y análisis de sesgos.",
    vocabulario: [
      { termino: "Aceptabilidad", definicion: "Grado de veracidad, transparencia y confiabilidad de las premisas presentadas.", ejemplo: "Una cifra oficial verificable cumple aceptabilidad; un rumor anónimo no." },
      { termino: "Suficiencia", definicion: "Peso y alcance adecuados de las pruebas para respaldar la conclusión propuesta.", ejemplo: "Un solo testimonio aislado es insuficiente para concluir una tendencia nacional." },
      { termino: "Connotación", definicion: "Carga valorativa o emocional asociada a ciertas palabras elegidas por el emisor.", ejemplo: "Elegir 'agitadores' en vez de 'manifestantes' revela posicionamiento editorial." }
    ],
    microTramo: {
      titulo: "Criterios ARS: Aceptabilidad, Relevancia y Suficiencia",
      consigna: "Audita todo discurso público revisando sus premisas, su vínculo lógico y el peso de su evidencia.",
      contenido: "La prueba ARS permite evaluar objetivamente editoriales, informes y discursos: las premisas deben ser aceptables (verificables), relevantes para la tesis y suficientes para sostener la conclusión."
    },
    ejemplo: {
      titulo: "Auditar un editorial con ARS",
      pasos: [
        "Revisa aceptabilidad: ¿usa fuentes identificables o testimonios anónimos?",
        "Revisa relevancia: ¿responde a la tesis o desvía con ataques emocionales?",
        "Revisa suficiencia: ¿basta un caso aislado para concluir una regla general?"
      ],
      errorFrecuente: "Confundir un estilo elocuente o emotivo con evidencia suficiente y verificable."
    },
    tarjetas: [
      { frente: "Aceptabilidad", reverso: "¿Son verdaderas y verificables las premisas?" },
      { frente: "Relevancia", reverso: "¿Las razones apoyan realmente la tesis central?" },
      { frente: "Suficiencia", reverso: "¿Alcanzan las pruebas para justificar la conclusión?" }
    ],
    diagnostico: {
      enunciado: "Un comentarista concluye que una reforma educacional fracasó basándose únicamente en la anécdota de una sola escuela. ¿Qué criterio argumentativo falla principalmente?",
      alternativas: ["Suficiencia.", "Ortografía.", "Extensión del título."],
      correcta: "a",
      explicacion: "Una sola anécdota resulta insuficiente para sostener una conclusión sobre todo un sistema."
    },
    practica: [
      {
        enunciado: "En un debate sobre salud pública, un expositor responde criticando la vestimenta de su oponente en vez de los datos del informe. ¿Qué criterio ARS incumple?",
        alternativas: ["Relevancia.", "Suficiencia estadística.", "Exactitud bibliográfica."],
        correcta: "a",
        explicacion: "La vestimenta no guarda relación lógica alguna con la validez del informe sanitario (falta de relevancia / ad hominem).",
        pistas: ["Pregúntate si ese comentario tiene que ver con el tema debatido.", "Atacar aspectos irrelevantes desvía la discusión.", "Corresponde a falta de relevancia."]
      },
      {
        enunciado: "¿Cómo delata el lenguaje connotativo un sesgo editorial en una nota informativa?",
        alternativas: ["Usa adjetivos o verbos con carga valorativa para orientar emocionalmente al lector.", "Presenta cifras verificables con su fuente original.", "Define términos técnicos de manera neutral."],
        correcta: "a",
        explicacion: "El léxico connotativo introduce juicios implícitos incluso sin declarar explícitamente una opinión.",
        pistas: ["Compara palabras neutras frente a palabras cargadas emocionalmente.", "La connotación añade valoración subjetiva.", "Es clave detectarla al leer prensa."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuándo incumple un texto el criterio de aceptabilidad?",
        alternativas: ["Cuando se apoya en premisas falsas, cifras inventadas o fuentes no verificables.", "Cuando cita estudios revisados por pares.", "Cuando incluye gráficos claros con metodología pública."],
        correcta: "a",
        explicacion: "Sin premisas confiables y verificables, la aceptabilidad falla."
      },
      {
        enunciado: "¿Por qué conviene contrastar dos medios o informes distintos sobre una misma controversia pública?",
        alternativas: ["Para identificar omisiones, sesgos de encuadre y datos compartidos verificables.", "Para elegir el titular más sensacionalista.", "Para evitar formar una opinión propia."],
        correcta: "a",
        explicacion: "El contraste de fuentes revela qué hechos son sólidos y qué aspectos responden a sesgo editorial."
      },
      {
        enunciado: "Un informe incluye estadísticas actualizadas de una muestra representativa conectadas directamente con su tesis. Esto fortalece:",
        alternativas: ["Aceptabilidad, relevancia y suficiencia en conjunto.", "Únicamente el diseño de portada.", "La ambigüedad del argumento."],
        correcta: "a",
        explicacion: "Datos actuales, pertinentes y representativos satisfacen los tres criterios ARS."
      }
    ]
  },
  {
    oaId: "len-4m-oa5",
    codigo: "OA 5",
    titulo: "Producción de Ensayos y Textos Académicos",
    modulo: "Módulo 2 · Escritura Académica y Ciudadana",
    objetivo: "Planificar, redactar y revisar ensayos académicos breves con tesis delimitada, citas atribuidas y contraargumentación.",
    vocabulario: [
      { termino: "Tesis delimitada", definicion: "Afirmación específica y discutible que guía todo el ensayo.", ejemplo: "El uso guiado de simuladores digitales mejora la comprensión física en enseñanza media." },
      { termino: "Paráfrasis atribuida", definicion: "Explicación de una idea ajena en palabras propias indicando explícitamente su autor.", ejemplo: "Permite integrar respaldo bibliográfico respetando la honestidad académica." },
      { termino: "Hombre de paja", definicion: "Falacia que caricaturiza la postura contraria para refutarla de manera artificial.", ejemplo: "Un buen contraargumento responde a la versión más seria de la objeción." }
    ],
    microTramo: {
      titulo: "Estructura, citas y honestidad académica",
      consigna: "Delimita una tesis clara, atribuye siempre tus fuentes y refuta objeciones reales.",
      contenido: "Un ensayo sólido articula introducción con tesis precisa, desarrollo con argumentos respaldados, contraargumentación honesta y conclusión sintética sin introducir temas nuevos."
    },
    ejemplo: {
      titulo: "Integrar un informe en tu argumento",
      pasos: [
        "Atribuye la fuente explícitamente (autor/institución y año).",
        "Parafrasea el hallazgo con tus propias palabras.",
        "Conecta ese respaldo con tu tesis mediante una oración de análisis propio."
      ],
      errorFrecuente: "Pegar citas largas una tras otra sin comentarlas ni indicar su relación con la tesis."
    },
    tarjetas: [
      { frente: "Cuatro bloques del ensayo", reverso: "Introducción (tesis) -> Desarrollo -> Contraargumento -> Conclusión." },
      { frente: "Evitar plagio", reverso: "Usar comillas para cita literal o paráfrasis propia, siempre citando la fuente." },
      { frente: "Conclusión efectiva", reverso: "Sintetiza argumentos y proyecta implicancias sin abrir temas nuevos." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de las siguientes opciones corresponde a una tesis delimitada y adecuada para un ensayo breve?",
      alternativas: ["Implementar tutorías entre pares en 4.º Medio reduce la deserción en matemáticas.", "La educación existe en muchos países del mundo.", "Las escuelas tienen salas y profesores."],
      correcta: "a",
      explicacion: "Es específica, discutible y demostrable mediante evidencia y argumentos."
    },
    practica: [
      {
        enunciado: "Si explicas con tus propias palabras los resultados de un estudio universitario dentro de tu ensayo, ¿debes mencionar la fuente?",
        alternativas: ["Sí, toda paráfrasis debe atribuir explícitamente al autor o institución para respetar la honestidad académica.", "No, solo las citas entre comillas requieren autor.", "Solo si el autor es famoso internacionalmente."],
        correcta: "a",
        explicacion: "Parafrasear sin atribuir la fuente sigue siendo plagio de ideas.",
        pistas: ["Cambiar las palabras no vuelve tuya la investigación.", "La atribución da respaldo y credibilidad a tu ensayo.", "Es una norma central de honestidad académica."]
      },
      {
        enunciado: "¿Qué error debes evitar al redactar la conclusión de un ensayo académico?",
        alternativas: ["Introducir un tema o argumento completamente nuevo que no fue desarrollado.", "Retomar la tesis mostrando cómo fue respaldada.", "Proyectar una implicancia o pregunta abierta coherente con lo argumentado."],
        correcta: "a",
        explicacion: "La conclusión sintetiza y cierra el recorrido; abrir un tema nuevo rompe la coherencia final.",
        pistas: ["La conclusión cierra el hilo argumentativo.", "Los argumentos nuevos pertenecen al desarrollo.", "Retomar la tesis consolida la unidad del ensayo."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿En qué consiste la falacia del 'hombre de paja' al contraargumentar?",
        alternativas: ["Distorsionar o exagerar la postura contraria para refutarla fácilmente.", "Examinar con honestidad la objeción más fuerte del oponente.", "Citar datos oficiales actualizados."],
        correcta: "a",
        explicacion: "Caricaturizar la postura contraria debilita la seriedad intelectual del ensayo."
      },
      {
        enunciado: "¿Cuál es la mejor manera de integrar una cita textual breve en un párrafo de desarrollo?",
        alternativas: ["Introducirla con contexto, entrecomillarla con su fuente y analizarla con voz propia.", "Dejarla suelta como un párrafo completo sin ninguna explicación.", "Modificar las palabras citadas dentro de las comillas sin avisar."],
        correcta: "a",
        explicacion: "La cita debe dialogar con tu análisis, nunca reemplazar tu voz de autor."
      },
      {
        enunciado: "¿Qué apertura conviene evitar en la introducción de un ensayo formal?",
        alternativas: ["Generalizaciones vacías como 'Desde el comienzo de los tiempos el ser humano...'.", "Presentar una pregunta o contexto preciso que conduzca a la tesis.", "Definir un concepto clave relevante para el debate."],
        correcta: "a",
        explicacion: "Las frases clichés y demasiado amplias restan rigor y precisión desde la primera línea."
      }
    ]
  }
];
