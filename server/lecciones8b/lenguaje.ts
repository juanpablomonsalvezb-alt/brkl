import type { Leccion8b } from "./tipos";

export const LECCIONES_8B_LENGUAJE: Leccion8b[] = [
  {
    oaId: "len-8b-oa3",
    codigo: "OA 3",
    titulo: "Análisis profundo de narraciones",
    modulo: "Módulo 1 · Lectura literaria",
    objetivo: "Analizar narraciones considerando conflicto, personajes tipo, símbolos, tópicos literarios y disposición temporal.",
    vocabulario: [
      { termino: "Analepsis", definicion: "Salto temporal hacia el pasado dentro de una narración (flashback o racconto).", ejemplo: "Hacía veinte años había ocurrido el incendio." },
      { termino: "Personaje tipo", definicion: "Figura con rasgos fijos repetidos en la tradición literaria.", ejemplo: "El avaro, el pícaro, la madrastra." },
    ],
    microTramo: {
      titulo: "Voz y tiempo en el relato",
      consigna: "Distingue siempre al autor real del narrador ficticio y observa los verbos que marcan saltos temporales.",
      contenido: "El pretérito pluscuamperfecto y marcadores como 'años antes' anuncian analepsis; los símbolos condensan conflictos.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Detectar una analepsis",
      pasos: [
        "Lee: 'Nadie recordaba que, veinte años atrás, un incendio había destruido su taller.'",
        "Identifica la marca léxica ('veinte años atrás') y verbal ('había destruido').",
        "Concluye que se trata de una analepsis que explica el presente del personaje.",
      ],
      errorFrecuente: "Confundir al narrador en primera persona con la biografía del autor real.",
    },
    tarjetas: [
      { frente: "¿Qué significa iniciar una narración 'in media res'?", reverso: "Comenzar directamente en medio de la acción y explicar después los antecedentes." },
      { frente: "¿Qué expresa el tópico 'carpe diem'?", reverso: "Aprovecha el día / el presente." },
    ],
    diagnostico: {
      enunciado: "Cuando una novela escrita hoy es narrada en primera persona por un marino del siglo XIX, ¿qué afirmación es correcta?",
      alternativas: [
        "El autor real fue marino en el siglo XIX",
        "El narrador es una voz ficticia distinta del autor real",
        "El texto no tiene narrador",
      ],
      correcta: "b",
      explicacion: "El narrador es siempre una creación ficcional del autor.",
    },
    practica: [
      {
        enunciado: "En *Al abrir la maleta, Clara recordó la tarde en que su abuelo había tallado aquel caballo*, el recurso temporal es:",
        alternativas: ["Analepsis", "Prolepsis", "Orden ab ovo estricto"],
        correcta: "a",
        explicacion: "El verbo 'recordó' y 'había tallado' retroceden al pasado: es una analepsis.",
        pistas: ["Observa hacia qué tiempo apunta la escena.", "Aparece el verbo 'había tallado'.", "Un salto hacia el pasado se llama analepsis."],
      },
      {
        enunciado: "Un personaje definido por acumular riquezas y negarse a ayudar a cualquiera corresponde al personaje tipo de:",
        alternativas: ["El sabio", "El pícaro", "El avaro"],
        correcta: "c",
        explicacion: "El avaro se caracteriza por su apego extremo al dinero y su mezquindad.",
        pistas: ["Piensa en el rasgo dominante: acumular dinero.", "El pícaro es ingenioso y astuto.", "El avaro encarna la codicia."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Un relato que comienza por el desenlace final y luego reconstruye cómo ocurrió todo sigue una disposición:",
        alternativas: ["In extrema res", "Ab ovo", "Circular"],
        correcta: "a",
        explicacion: "In extrema res inicia por el final de la historia.",
      },
      {
        enunciado: "Que un personaje exprese un prejuicio dentro de una novela implica necesariamente que:",
        alternativas: [
          "El autor comparte ese prejuicio",
          "El relato muestra esa creencia y puede incluso estar cuestionándola",
          "El texto no es literario",
        ],
        correcta: "b",
        explicacion: "Las obras suelen exponer prejuicios de personajes precisamente para invitar a reflexionar sobre ellos.",
      },
      {
        enunciado: "Un reloj detenido que el protagonista decide guardar al cambiar de actitud funciona en el relato como:",
        alternativas: ["Un narrador testigo", "Una prolepsis", "Un símbolo del estancamiento superado"],
        correcta: "c",
        explicacion: "El objeto concreto representa una idea abstracta ligada a la evolución del personaje.",
      },
    ],
  },
  {
    oaId: "len-8b-oa4",
    codigo: "OA 4",
    titulo: "Análisis e interpretación de poemas",
    modulo: "Módulo 1 · Lectura literaria",
    objetivo: "Interpretar imágenes sensoriales, lenguaje figurado y el efecto de las repeticiones en poemas.",
    vocabulario: [
      { termino: "Anáfora", definicion: "Repetición de una o más palabras al comienzo de versos seguidos.", ejemplo: "Corre el tren... / corre rompiendo..." },
      { termino: "Aliteración", definicion: "Repetición de un mismo sonido consonántico para crear efecto sonoro.", ejemplo: "Susurra el sur sobre la sal." },
    ],
    microTramo: {
      titulo: "Sentidos, figuras y ritmo",
      consigna: "No solo nombres la figura literaria: explica siempre qué sentido y efecto produce.",
      contenido: "Las imágenes sensoriales construyen el temple de ánimo y las repeticiones refuerzan la musicalidad e intensidad.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Interpretar una metáfora",
      pasos: [
        "Verso: 'Sus ventanas son estrellas pequeñas que viajan sin pausa.'",
        "Identifica la metáfora sin nexo 'como'.",
        "Sentido: las luces del tren destacan brillantes en la oscuridad de la noche.",
      ],
      errorFrecuente: "Limitarse a nombrar una figura sin explicar qué aporta a la comprensión del poema.",
    },
    tarjetas: [
      { frente: "¿Qué figura mezcla dos sentidos distintos, como 'voz dulce y azul'?", reverso: "Sinestesia." },
      { frente: "¿Qué efecto suele producir la aliteración de la letra 's'?", reverso: "Evoca susurros, viento o movimiento suave del agua." },
    ],
    diagnostico: {
      enunciado: "En *El viento helado canta en los rieles dormidos*, ¿qué figura literaria predomina?",
      alternativas: ["Hipérbole", "Personificación", "Antítesis"],
      correcta: "b",
      explicacion: "Atribuye acciones y estados humanos (cantar, dormir) al viento y a los rieles.",
    },
    practica: [
      {
        enunciado: "En *Vuelve la sombra al muro / vuelve el silencio al puerto*, la repetición al inicio de ambos versos es:",
        alternativas: ["Anáfora", "Hipérbole", "Sinestesia"],
        correcta: "a",
        explicacion: "Repetir 'vuelve' al principio de versos consecutivos es una anáfora que refuerza la insistencia.",
        pistas: ["Observa la primera palabra de cada verso.", "Se repite al comienzo del verso.", "Esa figura de repetición se llama anáfora."],
      },
      {
        enunciado: "¿Qué sentido sensorial activa principalmente el verso *Golpea el granizo como tambores sobre el zinc*?",
        alternativas: ["Olfato", "Gusto", "Oído"],
        correcta: "c",
        explicacion: "El golpe del granizo comparado con tambores apela directamente a la audición.",
        pistas: ["Piensa qué órgano percibe tambores golpeando.", "Es una imagen sonora.", "Corresponde al oído."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En *Arde en el hielo tu silencio*, contraponer 'arde' y 'hielo' corresponde a una:",
        alternativas: ["Antítesis", "Aliteración", "Comparación"],
        correcta: "a",
        explicacion: "La antítesis enfrenta dos ideas o sensaciones opuestas en un mismo enunciado.",
      },
      {
        enunciado: "¿Qué figura aparece en *Susurra el sur sobre la sal* para imitar el sonido del viento?",
        alternativas: ["Hipérbole", "Aliteración", "Estribillo"],
        correcta: "b",
        explicacion: "La reiteración del sonido /s/ es una aliteración con valor imitativo.",
      },
      {
        enunciado: "¿Quién expresa los sentimientos dentro de un poema?",
        alternativas: ["El narrador omnisciente", "El editor del libro", "El hablante lírico"],
        correcta: "c",
        explicacion: "El hablante lírico es la voz ficticia propia del género lírico.",
      },
    ],
  },
  {
    oaId: "len-8b-oa8",
    codigo: "OA 8",
    titulo: "Interpretación, dilema y visión de mundo",
    modulo: "Módulo 1 · Interpretación literaria",
    objetivo: "Formular interpretaciones literarias fundamentadas considerando dilemas, experiencia personal y contexto histórico.",
    vocabulario: [
      { termino: "Dilema", definicion: "Situación en que un personaje debe elegir entre dos valores que entran en conflicto.", ejemplo: "Cuidar un recurso natural o aliviar una urgencia económica." },
      { termino: "Visión de mundo", definicion: "Conjunto de creencias, valores e ideas propios de una época o cultura.", ejemplo: "Explicar la naturaleza desde la ciencia o desde lo mágico." },
    ],
    microTramo: {
      titulo: "Tesis, evidencia y postura",
      consigna: "Toda interpretación debe sostenerse en marcas concretas del texto.",
      contenido: "Interpretar responde qué significa una obra en diálogo con su época histórica y con tu experiencia.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Diferenciar resumen de interpretación",
      pasos: [
        "Resumen: Elena deja la biblioteca abierta de noche pese a la prohibición.",
        "Interpretación: El gesto representa la lectura como herramienta de libertad frente a la restricción.",
        "Postura: Se fundamenta el valor de esa decisión con razones ligadas al texto.",
      ],
      errorFrecuente: "Opinar 'estoy de acuerdo' sin respaldar la postura con evidencias del relato.",
    },
    tarjetas: [
      { frente: "¿Qué diferencia al contexto de producción del contexto de ambientación?", reverso: "Producción es la época en que se escribió la obra; ambientación es la época donde ocurre la historia." },
      { frente: "¿Cuáles son las tres partes de un párrafo interpretativo sólido?", reverso: "Tesis interpretativa, evidencia textual y postura o valoración." },
    ],
    diagnostico: {
      enunciado: "¿Cuál enunciado corresponde a una **interpretación** y no a un simple resumen?",
      alternativas: [
        "El protagonista guardó libros en un sótano",
        "La obra plantea que preservar la memoria escrita es una forma de resistencia",
        "El cuento tiene tres capítulos cortos",
      ],
      correcta: "b",
      explicacion: "Explica el sentido profundo de las acciones más allá de narrar qué ocurrió literalmente.",
    },
    practica: [
      {
        enunciado: "Una novela escrita en 2026 pero cuya historia transcurre en una salitrera de 1910 tiene como contexto de ambientación:",
        alternativas: ["El norte salitrero de comienzos del siglo XX", "El año 2026", "El futuro lejano"],
        correcta: "a",
        explicacion: "El contexto de ambientación corresponde al tiempo y lugar donde se desarrolla la ficción.",
        pistas: ["Distingue cuándo se escribió de dónde transcurre la trama.", "La trama ocurre en 1910.", "Ese es el contexto de ambientación."],
      },
      {
        enunciado: "Si una interpretación contradice abiertamente el desenlace central del relato, decimos que:",
        alternativas: ["Es más creativa", "No importa porque todo vale", "Carece de coherencia con el análisis textual"],
        correcta: "c",
        explicacion: "Una interpretación válida debe ser coherente con las evidencias de la obra.",
        pistas: ["La interpretación exige respaldo textual.", "No puede ignorar hechos centrales.", "Debe guardar coherencia con el análisis."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Un pescador duda entre revelar un banco de mariscos para aliviar el hambre inmediata o protegerlo de la sobreexplotación. Esto ejemplifica:",
        alternativas: ["Un dilema ético entre dos valores en tensión", "Una aliteración", "Un personaje plano sin conflicto"],
        correcta: "a",
        explicacion: "Enfrenta dos bienes legítimos (subsistencia urgente y sustentabilidad) sin salida simple.",
      },
      {
        enunciado: "¿Qué elemento fortalece directamente tu postura personal frente a un dilema literario?",
        alternativas: [
          "Repetir el título de la obra",
          "Dar razones conectadas con acciones del texto y tu experiencia",
          "Cambiar el final de la historia",
        ],
        correcta: "b",
        explicacion: "Fundamentar con evidencias textuales y reflexión propia vuelve sólida la postura.",
      },
      {
        enunciado: "Identificar si una comunidad ficticia atribuye una sequía a castigos sobrenaturales o a causas climáticas permite analizar:",
        alternativas: ["La rima asonante", "La ortografía", "La visión de mundo representada"],
        correcta: "c",
        explicacion: "Muestra el sistema de creencias con que los personajes comprenden la realidad.",
      },
    ],
  },
  {
    oaId: "len-8b-oa9",
    codigo: "OA 9",
    titulo: "Textos argumentativos y modos verbales",
    modulo: "Módulo 2 · Argumentación",
    objetivo: "Evaluar tesis, argumentos, hechos frente a opiniones y la intención de los modos verbales en textos argumentativos.",
    vocabulario: [
      { termino: "Tesis", definicion: "Postura debatible que el autor defiende en una columna, carta o discurso.", ejemplo: "El municipio debe crear ciclovías protegidas." },
      { termino: "Modo subjuntivo", definicion: "Modo verbal que expresa deseo, duda o posibilidad.", ejemplo: "Ojalá prioricen árboles nativos." },
    ],
    microTramo: {
      titulo: "Indicativo, subjuntivo e imperativo",
      consigna: "Observa cómo el modo verbal revela la intención persuasiva del emisor.",
      contenido: "Indicativo presenta hechos con certeza; subjuntivo plantea deseos o hipótesis; imperativo llama a la acción.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Intención de los modos verbales",
      pasos: [
        "Indicativo ('registraron cuatro olas de calor'): aporta certeza y evidencia.",
        "Subjuntivo ('Ojalá prioricen especies nativas'): expresa deseo o propuesta.",
        "Imperativo ('Protejan el arbolado urbano'): interpela al lector a actuar.",
      ],
      errorFrecuente: "Confundir una opinión dicha con tono seguro con un hecho comprobable.",
    },
    tarjetas: [
      { frente: "¿Qué intención cumple el modo imperativo en un discurso?", reverso: "Exhortar, aconsejar o llamar directamente al lector a realizar una acción." },
      { frente: "¿Qué diferencia a una tesis de un argumento?", reverso: "La tesis es la postura defendida; el argumento es la razón o dato que la sostiene." },
    ],
    diagnostico: {
      enunciado: "En *Apaguen las notificaciones una hora antes de dormir*, el verbo destacado está en modo:",
      alternativas: ["Subjuntivo", "Imperativo", "Indicativo"],
      correcta: "b",
      explicacion: "Apaguen expresa un llamado directo o recomendación de acción (modo imperativo).",
    },
    practica: [
      {
        enunciado: "¿Qué enunciado corresponde a un **hecho** dentro de una columna de opinión?",
        alternativas: [
          "Más del 65 % de los estudiantes encuestados revisa el celular antes de dormir.",
          "Es lamentable que las familias ignoren este problema.",
          "Todos deberían leer novelas antes de acostarse.",
        ],
        correcta: "a",
        explicacion: "Un porcentaje de encuesta es verificable; las otras dos frases expresan valoraciones.",
        pistas: ["Busca el enunciado comprobable con datos.", "Descarta juicios como 'lamentable' o 'deberían'.", "La cifra de encuesta es un hecho."],
      },
      {
        enunciado: "En *Ojalá las autoridades prioricen especies nativas*, el autor usa modo subjuntivo para:",
        alternativas: ["Dar una orden directa", "Confirmar un dato del pasado", "Expresar un deseo o escenario deseable"],
        correcta: "c",
        explicacion: "El subjuntivo ('prioricen' tras 'ojalá') comunica un anhelo o propuesta.",
        pistas: ["Fíjate en la palabra 'Ojalá'.", "No afirma un hecho ya ocurrido ni da una orden.", "Expresa un deseo."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Cuando un columnista usa verbos en indicativo como *confirmaron* y *aumentó un 12 %*, su intención principal es:",
        alternativas: ["Presentar hechos con objetividad y firmeza", "Expresar duda", "Dar una orden al lector"],
        correcta: "a",
        explicacion: "El indicativo comunica certeza y respalda la tesis con realidad verificable.",
      },
      {
        enunciado: "¿Cuál de estas afirmaciones funciona como **tesis** en una carta al director?",
        alternativas: [
          "La biblioteca abre a las nueve.",
          "El municipio debe construir ciclovías protegidas cerca de los colegios.",
          "El invierno tuvo cuatro días de lluvia.",
        ],
        correcta: "b",
        explicacion: "Plantea una postura debatible que requiere argumentos para defenderse.",
      },
      {
        enunciado: "Atacar personalmente a un oponente en vez de responder a sus razones constituye:",
        alternativas: ["Un respaldo estadístico", "Un argumento de autoridad", "Una falacia que no refuta las ideas"],
        correcta: "c",
        explicacion: "Descalificar a la persona no demuestra que sus argumentos sean falsos.",
      },
    ],
  },
  {
    oaId: "len-8b-oa10",
    codigo: "OA 10",
    titulo: "Evaluación crítica de textos mediáticos",
    modulo: "Módulo 2 · Medios de comunicación",
    objetivo: "Analizar propósitos explícitos e implícitos, estereotipos, suficiencia informativa, recursos gráficos y contraste de fuentes.",
    vocabulario: [
      { termino: "Propósito implícito", definicion: "Intención no declarada que se deduce del enfoque, tono o auspicio.", ejemplo: "Vender una bebida dentro de un consejo escolar." },
      { termino: "Suficiencia informativa", definicion: "Grado en que un texto entrega datos, fuentes y contexto necesarios.", ejemplo: "Citar fuente, fecha y cifras verificables." },
    ],
    microTramo: {
      titulo: "Leer lo que dice y lo que calla",
      consigna: "Contrasta siempre dos fuentes y revisa si la imagen o el gráfico respaldan realmente el texto.",
      contenido: "Los medios seleccionan titulares, fotos y datos desde un enfoque; detectar estereotipos y vacíos fortalece tu criterio.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Contrastar dos titulares",
      pasos: [
        "Medio A: 'Nuevo paseo peatonal revitaliza el centro histórico.'",
        "Medio B: 'Cierre vehicular genera congestión en hora punta.'",
        "Ambos cubren el mismo hecho, pero priorizan impactos y públicos distintos.",
      ],
      errorFrecuente: "Aceptar una publicación viral sin verificar fecha, autor ni fuentes.",
    },
    tarjetas: [
      { frente: "¿Cuándo es insuficiente la información de un aviso o nota?", reverso: "Cuando omite fuentes verificables, fechas, contexto o datos clave para respaldar lo que afirma." },
      { frente: "¿Qué función cumple una tabla o mapa en un reportaje?", reverso: "Complementar con evidencia cuantitativa o geográfica lo explicado en el texto." },
    ],
    diagnostico: {
      enunciado: "Un video titulado 'Consejos para estudiar mejor' termina recomendando únicamente una bebida energizante de marca. ¿Cuál es su propósito implícito?",
      alternativas: [
        "Explicar biología del sueño",
        "Persuadir al público para comprar esa marca",
        "Informar fechas de exámenes",
      ],
      correcta: "b",
      explicacion: "Aunque se presenta como consejo educativo, su intención encubierta es comercial.",
    },
    practica: [
      {
        enunciado: "Un aviso que muestra solo a niñas jugando a cocinar y solo a niños construyendo robots reproduce:",
        alternativas: ["Un estereotipo de género", "Un hecho estadístico verificado", "Una cita de autoridad"],
        correcta: "a",
        explicacion: "Asigna roles rígidos y simplificados según el género, excluyendo la diversidad real.",
        pistas: ["Observa la distribución fija de actividades.", "Simplifica qué puede hacer cada grupo.", "Es un estereotipo de género."],
      },
      {
        enunciado: "Una publicación viral afirma 'un jugo duplica tu energía' sin citar estudios ni tabla nutricional. ¿Qué criterio falla principalmente?",
        alternativas: ["La rima del título", "El uso de mayúsculas", "La suficiencia y respaldo de la información"],
        correcta: "c",
        explicacion: "Carece de datos objetivos y fuentes verificables que sostengan su promesa.",
        pistas: ["Pregúntate si hay pruebas reales de la afirmación.", "Faltan datos y fuentes.", "Falla la suficiencia informativa."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Comparar dos medios que cubren una misma noticia permite descubrir principalmente:",
        alternativas: [
          "Cómo varía el enfoque y qué datos decide destacar u omitir cada fuente",
          "Cuál diario tiene letras más grandes",
          "Que los hechos nunca existen",
        ],
        correcta: "a",
        explicacion: "Contrastar fuentes revela el punto de vista y amplía la comprensión del hecho.",
      },
      {
        enunciado: "En un reportaje sobre sequía, un mapa comunal con niveles de lluvia cumple la función de:",
        alternativas: [
          "Reemplazar por completo las entrevistas",
          "Complementar y ubicar geográficamente la evidencia del texto",
          "Distraer al lector con colores",
        ],
        correcta: "b",
        explicacion: "El recurso gráfico aporta información espacial verificable en diálogo con el texto.",
      },
      {
        enunciado: "¿Cuál pregunta ayuda a evaluar si una noticia entrega información suficiente?",
        alternativas: [
          "¿Tiene muchos comentarios graciosos?",
          "¿El titular usa signos de exclamación?",
          "¿Indica fuentes verificables, contexto y más de una mirada?",
        ],
        correcta: "c",
        explicacion: "Fuentes claras, contexto y pluralidad de miradas aseguran suficiencia informativa.",
      },
    ],
  },
  {
    oaId: "len-8b-oa16",
    codigo: "OA 16",
    titulo: "Planificación, escritura, revisión y edición",
    modulo: "Módulo 2 · Escritura",
    objetivo: "Planificar, redactar, revisar, reescribir y editar textos coherentes, cohesionados y adecuados al destinatario.",
    vocabulario: [
      { termino: "Correferencia", definicion: "Sustituir una palabra repetida por sinónimos, expresiones equivalentes o pronombres.", ejemplo: "El reciclaje -> esta práctica." },
      { termino: "Registro formal", definicion: "Nivel de lenguaje cuidado y preciso propio de cartas institucionales o informes.", ejemplo: "Estimada profesora: solicitamos..." },
    ],
    microTramo: {
      titulo: "Reescribir y editar",
      consigna: "Revisa primero coherencia y cohesión; deja tildes y puntuación para la edición final.",
      contenido: "Nunca separes sujeto y verbo con coma y verifica tildes diacríticas como él/el, tú/tu, sí/si y más/mas.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Eliminar repeticiones y coma indebida",
      pasos: [
        "Borrador: 'La lectura digital, tiene ventajas. La lectura digital es liviana.'",
        "Quita la coma entre sujeto y verbo.",
        "Usa correferencia: 'La lectura digital tiene ventajas; esta modalidad resulta liviana.'",
      ],
      errorFrecuente: "Colocar coma entre el sujeto y el verbo principal de la oración.",
    },
    tarjetas: [
      { frente: "¿Cuál es la diferencia entre 'tú' y 'tu'?", reverso: "'Tú' con tilde es pronombre personal; 'tu' sin tilde es posesivo." },
      { frente: "¿Qué conector introduce un contraste u objeción?", reverso: "Sin embargo, no obstante o aunque." },
    ],
    diagnostico: {
      enunciado: "¿Cuál oración está correctamente puntuada?",
      alternativas: [
        "Los estudiantes de octavo, organizaron la feria.",
        "Los estudiantes de octavo organizaron la feria.",
        "Los estudiantes, de octavo organizaron, la feria.",
      ],
      correcta: "b",
      explicacion: "Nunca se coloca coma entre el sujeto ('Los estudiantes de octavo') y su verbo ('organizaron').",
    },
    practica: [
      {
        enunciado: "¿Cuál oración aplica correctamente las tildes diacríticas?",
        alternativas: [
          "Él dijo que sí vendría si tú traes más cuadernos.",
          "El dijo que si vendría si tu traes mas cuadernos.",
          "Él dijo que si vendría sí tú traes más cuadernos.",
        ],
        correcta: "a",
        explicacion: "Llevan tilde él (pronombre), sí (afirmación), tú (pronombre) y más (cantidad); si condicional no lleva tilde.",
        pistas: ["Revisa los pronombres él y tú.", "Sí afirmativo lleva tilde; si condicional no.", "Más de cantidad siempre lleva tilde."],
      },
      {
        enunciado: "Para evitar repetir cuatro veces 'el reciclaje' en un mismo párrafo, el recurso más adecuado es:",
        alternativas: [
          "Eliminar todos los puntos",
          "Cambiar de tema en medio del párrafo",
          "Usar correferencia (sinónimos, pronombres o elipsis)",
        ],
        correcta: "c",
        explicacion: "La correferencia mantiene la cohesión sin repeticiones innecesarias.",
        pistas: ["No se trata de cortar el tema ni quitar puntos.", "Busca cómo referirte al mismo concepto con otras palabras.", "Eso se llama correferencia."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué conector completa mejor la relación de consecuencia en *Llovió intensamente; ___, cerraron el sendero*?",
        alternativas: ["por lo tanto", "aunque", "debido a que"],
        correcta: "a",
        explicacion: "'Por lo tanto' introduce el efecto o consecuencia de la lluvia.",
      },
      {
        enunciado: "Si escribes una solicitud a la dirección del liceo para usar el gimnasio, debes emplear:",
        alternativas: [
          "Registro informal con abreviaturas de chat",
          "Registro formal, claro y respetuoso",
          "Solo signos de exclamación",
        ],
        correcta: "b",
        explicacion: "El registro se adecua al destinatario institucional y al propósito formal.",
      },
      {
        enunciado: "En el proceso de escritura, corregir tildes, concordancia y signos de puntuación corresponde específicamente a la etapa de:",
        alternativas: ["Planificación", "Lluvia de ideas", "Edición"],
        correcta: "c",
        explicacion: "La edición pule los aspectos normativos y ortográficos de la versión final.",
      },
    ],
  },
];
