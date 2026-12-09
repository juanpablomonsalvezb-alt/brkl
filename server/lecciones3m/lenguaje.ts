import type { Leccion3m } from "./tipos";

export const LECCIONES_3M_LENGUAJE: Leccion3m[] = [
  {
    oaId: "len-3m-oa1",
    codigo: "OA 1",
    titulo: "Interpretación Literaria Fundamentada",
    modulo: "Módulo 1 · Interpretación Literaria y Crítica",
    objetivo: "Formular interpretaciones literarias fundamentadas vinculando recursos estéticos, conflictos humanos y contexto cultural.",
    vocabulario: [
      { termino: "Focalización", definicion: "Perspectiva perceptiva desde la cual el narrador filtra la historia.", ejemplo: "La focalización interna restringe lo que el lector sabe a la mente de un personaje." },
      { termino: "Analepsis", definicion: "Salto narrativo hacia el pasado que interrumpe el orden cronológico.", ejemplo: "El recuerdo de infancia explica el temor actual del protagonista." },
      { termino: "Intertextualidad", definicion: "Diálogo explícito o implícito de una obra con mitos u otros textos previos.", ejemplo: "Un poema urbano reinterpreta el viaje de Ulises en clave contemporánea." }
    ],
    microTramo: {
      titulo: "Interpretar con evidencia textual",
      consigna: "Sostén cada hipótesis interpretativa con marcas literarias concretas.",
      contenido: "Interpretar supera el resumen de hechos: une una tesis discutible con el análisis de recursos como focalización, anacronías temporales y símbolos."
    },
    ejemplo: {
      titulo: "De símbolo recurrente a tesis interpretativa",
      pasos: [
        "Detecta el motivo repetido (relojes detenidos y polvo).",
        "Conecta ese motivo con el conflicto del personaje frente al cambio urbano.",
        "Redacta una tesis clara y respáldala con citas breves del relato."
      ],
      errorFrecuente: "Limitarse a resumir el argumento en orden cronológico sin explicar qué significan los recursos estéticos."
    },
    tarjetas: [
      { frente: "Analepsis vs. Prolepsis", reverso: "Analepsis mira al pasado; prolepsis anticipa hechos futuros." },
      { frente: "Tesis interpretativa", reverso: "Propuesta de sentido fundamentada en marcas del texto." },
      { frente: "Intertextualidad", reverso: "Presencia o transformación de un texto previo dentro de una obra nueva." }
    ],
    diagnostico: {
      enunciado: "¿Qué diferencia a una interpretación literaria fundamentada de un simple resumen?",
      alternativas: ["Propone un sentido sobre la obra y lo respalda analizando recursos y marcas textuales.", "Enumera los hechos en el mismo orden sin opinar.", "Copia el primer y último párrafo del libro."],
      correcta: "a",
      explicacion: "Interpretar exige formular una tesis de sentido apoyada en evidencia del propio texto."
    },
    practica: [
      {
        enunciado: "En una novela, el narrador interrumpe el presente para contar un episodio ocurrido diez años antes que explica la desconfianza del protagonista. ¿Qué recurso temporal se empleó?",
        alternativas: ["Analepsis (flashback).", "Prolepsis (anticipación).", "Relato estrictamente lineal."],
        correcta: "a",
        explicacion: "La analepsis retrocede en el tiempo narrativo para iluminar el presente del relato.",
        pistas: ["Observa la dirección del salto temporal: va hacia el pasado.", "Prolepsis apunta hacia el futuro.", "En cine suele llamarse flashback."]
      },
      {
        enunciado: "¿Qué efecto produce cambiar de un narrador omnisciente a uno protagonista en primera persona?",
        alternativas: ["Acerca al lector a la subjetividad del personaje, pero limita la información externa.", "Permite conocer simultáneamente los pensamientos de todos los personajes.", "Elimina cualquier conflicto interno en el relato."],
        correcta: "a",
        explicacion: "La primera persona intensifica la intimidad y parcialidad de la mirada narrada.",
        pistas: ["El narrador protagonista solo sabe lo que vive o percibe.", "Eso aumenta la cercanía emocional.", "También puede volver al narrador poco confiable."]
      }
    ],
    comprobacion: [
      {
        enunciado: "Cuando un cuento moderno reescribe el mito de Ícaro en el mundo financiero actual, estamos frente a un caso de:",
        alternativas: ["Intertextualidad.", "Descripción estrictamente objetiva.", "Monólogo técnico."],
        correcta: "a",
        explicacion: "El texto dialoga con un referente literario anterior para resignificarlo."
      },
      {
        enunciado: "¿Qué hace que un objeto cotidiano (como una llave oxidada) funcione como símbolo en un relato?",
        alternativas: ["Su recurrencia y asociación con un conflicto emocional o temático profundo.", "El solo hecho de aparecer mencionado una vez sin relevancia.", "Su precio comercial en el mercado real."],
        correcta: "a",
        explicacion: "Un símbolo condensa significados que trascienden su valor literal dentro de la obra."
      },
      {
        enunciado: "¿Cuál elemento es indispensable para sostener una tesis interpretativa en un comentario literario?",
        alternativas: ["Evidencia textual concreta (citas o referencias precisas a recursos).", "Adjetivos generales como 'muy bueno' o 'interesante'.", "La biografía completa del editor del libro."],
        correcta: "a",
        explicacion: "Sin evidencia del texto, la interpretación queda como impresión infundada."
      }
    ]
  },
  {
    oaId: "len-3m-oa3",
    codigo: "OA 3",
    titulo: "Lectura Crítica de Géneros No Literarios",
    modulo: "Módulo 1 · Interpretación Literaria y Crítica",
    objetivo: "Analizar críticamente textos no literarios evaluando tesis, respaldo empírico, sesgos y falacias.",
    vocabulario: [
      { termino: "Respaldo", definicion: "Datos, cifras, estudios o testimonios verificables que validan un argumento.", ejemplo: "Una estadística oficial de movilidad sirve como respaldo." },
      { termino: "Falacia ad hominem", definicion: "Descalificación personal al emisor en lugar de refutar su argumento.", ejemplo: "Decir que una propuesta falla solo por la edad de quien la presenta." },
      { termino: "Falso dilema", definicion: "Presentar solo dos opciones extremas ocultando alternativas intermedias.", ejemplo: "Afirmar 'o prohíbes toda pantalla o destruyes la escuela'." }
    ],
    microTramo: {
      titulo: "Auditar argumentos y detectar falacias",
      consigna: "Distingue entre tesis, respaldo verificable y maniobras retóricas engañosas.",
      contenido: "Evaluar columnas, reportajes o discursos implica revisar la calidad de sus pruebas, identificar sesgos de selección y reconocer falacias como ad hominem, falso dilema y generalización apresurada."
    },
    ejemplo: {
      titulo: "Detectar falta de respaldo en una columna",
      pasos: [
        "Identifica la tesis central del emisor.",
        "Revisa si presenta datos verificables o solo impresiones personales.",
        "Señala la falacia (generalización apresurada) y exige evidencia contrastable."
      ],
      errorFrecuente: "Aceptar un argumento solo porque suena elocuente o coincide con nuestra opinión previa."
    },
    tarjetas: [
      { frente: "Ad hominem", reverso: "Ataca a la persona en vez de examinar sus razones." },
      { frente: "Generalización apresurada", reverso: "Extrae una regla general a partir de muy pocos casos." },
      { frente: "Contraargumentación", reverso: "Reconoce y refuta objeciones contrarias con evidencia." }
    ],
    diagnostico: {
      enunciado: "Identifica la falacia en: 'No escuches su informe sobre transporte porque ni siquiera vive en esta comuna'.",
      alternativas: ["Falacia ad hominem.", "Respaldo estadístico.", "Contraargumento válido."],
      correcta: "a",
      explicacion: "Descalifica al emisor por una característica personal en lugar de revisar los datos del informe."
    },
    practica: [
      {
        enunciado: "¿Qué falacia aparece en la frase 'O cerramos todas las fábricas hoy o el planeta desaparecerá mañana'?",
        alternativas: ["Falso dilema.", "Apelación a la evidencia científica.", "Analogía rigurosa."],
        correcta: "a",
        explicacion: "Reduce una discusión compleja a dos polos extremos ignorando soluciones graduales y tecnológicas.",
        pistas: ["Observa la estructura 'O ... o ...'.", "Excluye alternativas intermedias viables.", "Fuerza una elección artificial entre extremos."]
      },
      {
        enunciado: "¿Qué pregunta ayuda mejor a evaluar la confiabilidad de un estudio citado en un reportaje?",
        alternativas: ["¿Quién financió o realizó el estudio, cuándo se publicó y qué muestra analizó?", "¿Tiene colores llamativos la portada del reportaje?", "¿Usa muchas palabras extensas en el primer párrafo?"],
        correcta: "a",
        explicacion: "Origen, fecha, metodología y posibles conflictos de interés determinan el rigor del respaldo.",
        pistas: ["Busca criterios verificables y metodológicos.", "El diseño gráfico no garantiza rigor científico.", "La transparencia de la fuente es clave."]
      }
    ],
    comprobacion: [
      {
        enunciado: "Concluir que 'todos los trenes del país son impuntuales' porque dos viajes se atrasaron corresponde a:",
        alternativas: ["Generalización apresurada.", "Deducción matemática.", "Respaldo representativo."],
        correcta: "a",
        explicacion: "Dos casos aislados no bastan para sostener una afirmación universal."
      },
      {
        enunciado: "¿Cuál es la función de incluir un contraargumento y refutarlo en un ensayo?",
        alternativas: ["Fortalecer la credibilidad mostrando que se examinaron posturas opuestas.", "Confundir al lector cambiando de tema.", "Eliminar la tesis principal del texto."],
        correcta: "a",
        explicacion: "Anticipar objeciones legítimas y responderlas con pruebas hace el argumento más sólido."
      },
      {
        enunciado: "¿Qué indica la presencia de sesgo en una columna informativa?",
        alternativas: ["Selección parcial de hechos y adjetivos cargados para favorecer un solo lado.", "Uso de fuentes diversas y datos contrastables.", "Inclusión de definiciones técnicas claras."],
        correcta: "a",
        explicacion: "El sesgo recorta la realidad para inclinar la percepción del lector."
      }
    ]
  },
  {
    oaId: "len-3m-oa4",
    codigo: "OA 4",
    titulo: "Géneros Discursivos en Comunidades Digitales",
    modulo: "Módulo 2 · Comunidades Digitales y Escritura",
    objetivo: "Analizar críticamente textos multimodales de comunidades digitales evaluando algoritmos, códigos y verificación de fuentes.",
    vocabulario: [
      { termino: "Multimodalidad", definicion: "Combinación de lenguaje verbal, visual, sonoro y espacial para construir sentido.", ejemplo: "Un hilo explicativo integra texto breve, gráficos y enlaces verificables." },
      { termino: "Lectura lateral", definicion: "Estrategia de salir de una publicación para contrastarla en fuentes independientes.", ejemplo: "Antes de reenviar una alerta, revisa el sitio oficial del organismo." },
      { termino: "Cámara de eco", definicion: "Entorno digital donde los algoritmos refuerzan opiniones propias y aíslan visiones distintas.", ejemplo: "Ver solo videos que confirman una misma postura reduce el pensamiento crítico." }
    ],
    microTramo: {
      titulo: "Multimodalidad y verificación digital",
      consigna: "Evalúa códigos visuales, intención algorítmica y fuentes externas antes de validar una publicación.",
      contenido: "Los géneros digitales combinan texto, imagen y audio en entornos mediados por algoritmos. Practicar lectura lateral previene caer en clickbait, desinformación y cámaras de eco."
    },
    ejemplo: {
      titulo: "Verificar una alerta viral sin fuente",
      pasos: [
        "Detecta señales de alerta (sin fecha, tono alarmista, sin organismo emisor).",
        "Aplica lectura lateral consultando medios confiables o canales oficiales.",
        "Evita reenviar contenido no verificado."
      ],
      errorFrecuente: "Creer que una publicación es verdadera solo porque tiene miles de compartidos o una gráfica llamativa."
    },
    tarjetas: [
      { frente: "Lectura lateral", reverso: "Abrir nuevas pestañas para comprobar quién respalda la afirmación." },
      { frente: "Clickbait", reverso: "Titular exagerado que busca clics apelando a sorpresa o indignación." },
      { frente: "Cámara de eco", reverso: "Aislamiento informativo reforzado por algoritmos de recomendación." }
    ],
    diagnostico: {
      enunciado: "¿Qué es la 'lectura lateral' al verificar una noticia viral en redes sociales?",
      alternativas: ["Salir de la publicación y contrastar el dato en fuentes oficiales o medios independientes.", "Leer únicamente los comentarios debajo de la misma publicación.", "Compartirla rápido para preguntar a amigos si es real."],
      correcta: "a",
      explicacion: "Contrastar fuera del sitio original revela si la afirmación tiene respaldo real."
    },
    practica: [
      {
        enunciado: "¿Por qué los algoritmos de redes sociales suelen amplificar publicaciones que generan indignación o miedo?",
        alternativas: ["Porque las emociones intensas aumentan la interacción y el tiempo de permanencia.", "Porque verifican automáticamente la verdad científica de cada frase.", "Porque solo muestran comunicados académicos."],
        correcta: "a",
        explicacion: "Los sistemas de recomendación optimizan clics, comentarios y permanencia, no necesariamente veracidad.",
        pistas: ["Piensa en qué hace que la gente comente o comparta más rápido.", "La viralidad no equivale a verdad.", "El modelo de negocio busca retener atención."]
      },
      {
        enunciado: "¿Qué rasgo hace que un video breve o infografía sea un texto multimodal?",
        alternativas: ["Integra distintos sistemas de signos (texto, imagen, sonido y diseño) en un mismo mensaje.", "Contiene únicamente palabras sin ningún elemento visual.", "Solo puede leerse impreso en papel."],
        correcta: "a",
        explicacion: "La multimodalidad construye sentido coordinando varios modos semióticos.",
        pistas: ["Multi = varios; modal = modos de comunicación.", "Incluye voz, subtítulos, música e imágenes.", "Cada modo aporta matices de significado."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estas señales suele delatar una pieza de desinformación viral?",
        alternativas: ["Ausencia de fecha, fuente verificable y uso de tono alarmista urgente.", "Enlaces directos a informes públicos con metodología abierta.", "Identificación clara del autor y correcciones transparentes."],
        correcta: "a",
        explicacion: "La falta de trazabilidad y la urgencia emocional son marcas típicas de rumores falsos."
      },
      {
        enunciado: "¿Qué riesgo genera quedar atrapado en una 'cámara de eco' digital?",
        alternativas: ["Perder contacto con argumentos diversos y reforzar prejuicios propios.", "Acceder a demasiadas fuentes científicas verificadas.", "Mejorar automáticamente la capacidad de debatir con empatía."],
        correcta: "a",
        explicacion: "La exposición exclusiva a opiniones afines distorsiona la percepción de consenso."
      },
      {
        enunciado: "En un meme crítico sobre contingencia, ¿cómo se construye principalmente el mensaje?",
        alternativas: ["Mediante ironía y conocimiento cultural compartido entre imagen y texto breve.", "Con una demostración algebraica paso a paso.", "A través de una lista exhaustiva de referencias legales."],
        correcta: "a",
        explicacion: "El meme condensa una postura implícita apoyándose en códigos culturales reconocibles por su comunidad."
      }
    ]
  },
  {
    oaId: "len-3m-oa6",
    codigo: "OA 6",
    titulo: "Producción de Textos Coherentes y Cohesionados",
    modulo: "Módulo 2 · Comunidades Digitales y Escritura",
    objetivo: "Planificar, redactar y revisar textos argumentativos y analíticos con coherencia global, cohesión y registro adecuado.",
    vocabulario: [
      { termino: "Coherencia", definicion: "Unidad temática y lógica que conecta todas las partes del texto hacia un propósito.", ejemplo: "Cada párrafo aporta un argumento distinto a favor de la misma tesis." },
      { termino: "Correferencia", definicion: "Mecanismo de cohesión que retoma un referente usando pronombres o sinónimos.", ejemplo: "Sustituir 'la investigación' por 'este estudio' evita repeticiones." },
      { termino: "Conector concesivo", definicion: "Nexo que admite una objeción sin abandonar la tesis central.", ejemplo: "'Aunque el proyecto requiere inversión, sus beneficios superan el costo'." }
    ],
    microTramo: {
      titulo: "Escribir como proceso en tres fases",
      consigna: "Planifica el esquema, enlaza con conectores precisos y edita leyendo en voz alta.",
      contenido: "La calidad de un texto surge de planificar su estructura (introducción, desarrollo y cierre), cuidar la progresión temática con conectores y correferencia, y revisar antes de publicar."
    },
    ejemplo: {
      titulo: "Transformar oraciones sueltas en un párrafo cohesionado",
      pasos: [
        "Fija una oración temática clara.",
        "Conecta razones usando marcadores ('Por una parte... por otra...').",
        "Cierra con un conector conclusivo ('En consecuencia...')."
      ],
      errorFrecuente: "Escribir todo de corrido sin esquema previo y entregar sin revisar puntuación ni repeticiones."
    },
    tarjetas: [
      { frente: "Conectores concesivos", reverso: "Aunque, si bien, a pesar de que." },
      { frente: "Conectores conclusivos", reverso: "Por consiguiente, en síntesis, en consecuencia." },
      { frente: "Progresión temática", reverso: "Equilibrio entre retomar lo conocido y aportar información nueva." }
    ],
    diagnostico: {
      enunciado: "¿Cuál opción presenta un uso adecuado de correferencia para evitar repetición excesiva?",
      alternativas: ["'Gabriela Mistral escribió ensayos lúcidos; la poeta chilena defendió la educación pública.'", "'Gabriela Mistral escribió ensayos; Gabriela Mistral defendió a Gabriela Mistral.'", "'Gabriela Mistral escribió ensayos; el clima de ayer estuvo frío.'"],
      correcta: "a",
      explicacion: "'La poeta chilena' retoma el referente con precisión léxica sin repetir el nombre."
    },
    practica: [
      {
        enunciado: "Elige el conector más preciso: '____ la inteligencia artificial agiliza búsquedas, no sustituye el juicio crítico humano.'",
        alternativas: ["Si bien", "Por lo tanto", "Debido a que"],
        correcta: "a",
        explicacion: "Se reconoce una ventaja para luego introducir un límite; eso exige un conector concesivo como 'Si bien'.",
        pistas: ["Observa la relación entre la primera idea (ventaja) y la segunda (límite).", "'Por lo tanto' marca consecuencia.", "'Si bien' funciona de forma equivalente a 'Aunque'."]
      },
      {
        enunciado: "¿Cuál es la utilidad práctica de leer en voz alta tu borrador durante la revisión?",
        alternativas: ["Detectar cortes de puntuación faltantes, cacofonías y oraciones confusas.", "Aumentar artificialmente el número de páginas.", "Evitar tener que planificar la introducción."],
        correcta: "a",
        explicacion: "El oído percibe inmediatamente pausas faltantes, repeticiones y saltos de sentido.",
        pistas: ["Donde falta aire suele faltar un punto o una coma.", "Permite notar palabras repetidas muy cerca.", "Es una técnica clave de edición final."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué problema presenta un texto cuyas oraciones están bien puntuadas pero cada párrafo habla de un tema inconexo?",
        alternativas: ["Falta de coherencia global.", "Exceso de correferencia.", "Uso correcto de progresión temática."],
        correcta: "a",
        explicacion: "La coherencia exige unidad temática y sentido global articulado."
      },
      {
        enunciado: "¿Qué conector sirve para introducir una conclusión derivada de los argumentos previos?",
        alternativas: ["En consecuencia,", "No obstante,", "Por ejemplo,"],
        correcta: "a",
        explicacion: "'En consecuencia,' vincula las razones expuestas con la conclusión final."
      },
      {
        enunciado: "¿En qué etapa de la escritura conviene definir propósito, destinatario y tesis?",
        alternativas: ["Durante la planificación, antes de redactar el borrador.", "Después de haber entregado la versión definitiva.", "Únicamente al revisar las tildes finales."],
        correcta: "a",
        explicacion: "Definir propósito, público y tesis al planificar orienta toda la redacción posterior."
      }
    ]
  }
];
