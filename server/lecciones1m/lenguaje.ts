import type { Leccion1m } from "./tipos";

export const LECCIONES_1M_LENGUAJE: Leccion1m[] = [
  {
    oaId: "len-1m-oa3",
    codigo: "OA 3",
    titulo: "Análisis profundo de narraciones literarias",
    modulo: "Módulo 1 · Lectura literaria",
    objetivo: "Analizar narraciones considerando conflictos, personajes, perspectiva narrativa, orden temporal, símbolos, tópicos, visión de mundo e intertextualidad.",
    vocabulario: [
      { termino: "In extrema res", definicion: "Inicio del relato desde el final de la historia para luego reconstruir sus causas.", ejemplo: "La novela abre con el juicio y retrocede diez años." },
      { termino: "Intertextualidad", definicion: "Diálogo explícito o implícito de una obra con otros textos o mitos.", ejemplo: "Un relato urbano que reescribe el mito de Ícaro." },
    ],
    microTramo: {
      titulo: "Voz, tiempo y conflicto",
      consigna: "Pregunta siempre qué fuerza choca con cuál y qué oculta o revela el tipo de narrador elegido.",
      contenido: "El narrador en primera persona aporta subjetividad e intimidad; el narrador en tercera persona amplía el panorama. Las analepsis y prolepsis alteran el orden cronológico para crear intriga o tensión trágica.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Orden temporal y símbolo",
      pasos: [
        "Si un cuento parte por el funeral y retrocede veinte años, usa inicio in extrema res y racconto.",
        "El suspenso se desplaza desde el qué pasó hacia el por qué ocurrió.",
        "Un reloj detenido junto al ataúd funciona como símbolo de parálisis emocional.",
      ],
      errorFrecuente: "Confundir al autor real con el narrador ficticio del relato.",
    },
    tarjetas: [
      { frente: "¿Qué diferencia al tema del conflicto narrativo?", reverso: "El tema es una idea abstracta (ej. la codicia); el conflicto es el choque concreto entre dos fuerzas dentro de la historia." },
      { frente: "¿Qué es un tópico literario como el carpe diem?", reverso: "Un motivo heredado de la tradición que invita a aprovechar el presente ante la fugacidad del tiempo." },
    ],
    diagnostico: {
      enunciado: "Un cuento comienza en medio de una persecución nocturna sin explicar qué ocurrió antes. ¿Qué disposición temporal emplea?",
      alternativas: ["Ab ovo", "In media res", "Orden estrictamente lineal"],
      correcta: "b",
      explicacion: "In media res inicia la narración directamente en medio de un acontecimiento ya comenzado.",
    },
    practica: [
      {
        enunciado: "¿Cuál es el principal efecto de utilizar un narrador protagonista en primera persona?",
        alternativas: [
          "Conocer los pensamientos ocultos de todos los personajes sin límite.",
          "Acceder de cerca a la subjetividad de un personaje con información parcial.",
          "Eliminar por completo los conflictos internos de la historia.",
        ],
        correcta: "b",
        explicacion: "La primera persona genera cercanía psicológica, pero filtra los hechos desde el punto de vista limitado de quien narra.",
        pistas: ["Piensa cuánto sabe un personaje que participa en la historia.", "Solo conoce directamente su propia mente.", "Filtra los hechos con subjetividad e información parcial."],
      },
      {
        enunciado: "Cuando una novela del siglo XIX presenta personajes femeninos excluidos de la universidad por costumbre social, el lector crítico debe identificar:",
        alternativas: [
          "Un error de ortografía del narrador.",
          "Prejuicios y estereotipos propios de la visión de mundo de esa época.",
          "Un ejemplo de prolepsis narrativa.",
        ],
        correcta: "b",
        explicacion: "Las obras reflejan creencias y estereotipos históricos que se analizan en relación con su contexto y el presente.",
        pistas: ["Evalúa la relación del texto con su época.", "Se trata de creencias sociales asumidas en ese contexto.", "Corresponde a prejuicios y estereotipos de la visión de mundo."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué recurso temporal ocurre cuando el relato salta brevemente hacia un suceso futuro?",
        alternativas: ["Analepsis", "Prolepsis", "Racconto"],
        correcta: "b",
        explicacion: "La prolepsis o flashforward anticipa acontecimientos posteriores al presente narrativo.",
      },
      {
        enunciado: "El pícaro ingenioso, el avaro obsesivo y la madrastra cruel son ejemplos de:",
        alternativas: ["Personajes tipo", "Narradores testigos", "Acotaciones teatrales"],
        correcta: "a",
        explicacion: "Los personajes tipo condensan rasgos reconocibles y recurrentes de la tradición literaria.",
      },
      {
        enunciado: "Un cuento contemporáneo sobre un joven que construye alas mecánicas y cae por ignorar advertencias establece una relación de:",
        alternativas: ["Intertextualidad con el mito de Ícaro", "Relato ab ovo puro", "Ausencia de conflicto"],
        correcta: "a",
        explicacion: "Dialoga directamente con el mito clásico de Ícaro mediante reescritura simbólica.",
      },
    ],
  },
  {
    oaId: "len-1m-oa5",
    codigo: "OA 5",
    titulo: "El texto dramático y la puesta en escena",
    modulo: "Módulo 1 · Lectura literaria",
    objetivo: "Analizar textos dramáticos leídos o vistos considerando conflicto humano, evolución de personajes, elementos de la tragedia y lenguaje escénico.",
    vocabulario: [
      { termino: "Acotación", definicion: "Indicación del dramaturgo sobre gestos, tonos, luces, vestuario o movimientos en escena.", ejemplo: "(Se detiene frente a la puerta y baja la voz)." },
      { termino: "Anagnórisis", definicion: "Reconocimiento súbito de una verdad decisiva que cambia el rumbo trágico.", ejemplo: "El protagonista descubre demasiado tarde su propia culpa." },
    ],
    microTramo: {
      titulo: "Palabra y escenario",
      consigna: "En teatro nunca leas solo los diálogos: las acotaciones y la puesta en escena completan o contradicen lo que dicen los personajes.",
      contenido: "El conflicto dramático enfrenta fuerzas opuestas en torno a un problema humano. En la tragedia, la hybris, los presagios y la peripecia conducen al desenlace.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Ironía entre diálogo y gesto",
      pasos: [
        "El personaje dice: 'Te deseo lo mejor en tu cargo'.",
        "La acotación indica: '(Rompe en secreto la carta de recomendación)'.",
        "La actuación revela hipocresía y tensión oculta que el diálogo solo no mostraba.",
      ],
      errorFrecuente: "Buscar un narrador tradicional en una obra dramática en lugar de analizar parlamentos y acotaciones.",
    },
    tarjetas: [
      { frente: "¿Qué función cumplen los presagios en una tragedia?", reverso: "Anticipan la catástrofe y aumentan la tensión dramática ante la ceguera del héroe." },
      { frente: "¿Cómo aporta la iluminación al sentido de una obra teatral?", reverso: "Crea atmósferas, aísla psicológicamente a un personaje o marca cambios de tiempo y tensión." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es la función principal de las acotaciones en un texto dramático?",
      alternativas: [
        "Resumir la biografía del autor.",
        "Guiar la puesta en escena mediante gestos, desplazamientos, luz, sonido y escenografía.",
        "Reemplazar completamente los diálogos de los personajes.",
      ],
      correcta: "b",
      explicacion: "Las acotaciones orientan cómo se representa visual y sonoramente el texto sobre el escenario.",
    },
    practica: [
      {
        enunciado: "En una tragedia, un monarca desoye tres advertencias y su orgullo desmedido precipita la ruina de su familia. ¿Qué concepto trágico describe ese orgullo?",
        alternativas: ["Hybris", "Locus amoenus", "Paráfrasis"],
        correcta: "a",
        explicacion: "La hybris designa la desmesura o soberbia que desencadena el error trágico y la caída.",
        pistas: ["Es un término griego propio de la tragedia.", "Significa desmesura u orgullo ciego.", "Corresponde a hybris."],
      },
      {
        enunciado: "Si un director reemplaza una mesa familiar normal por una mesa larguísima que deja a los personajes en extremos opuestos, ¿qué recurso escénico usa para comunicar distancia emocional?",
        alternativas: ["Escenografía y disposición espacial", "Rima consonante", "Narrador omnisciente"],
        correcta: "a",
        explicacion: "La escenografía y la ubicación de los cuerpos comunican visualmente lejanía y fractura familiar.",
        pistas: ["Observa que el objeto pertenece al espacio físico del escenario.", "Comunica distancia sin cambiar el diálogo.", "Es escenografía y disposición espacial."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿En qué se diferencia un aparte de un monólogo?",
        alternativas: [
          "El aparte se dirige brevemente al público suponiendo que los demás en escena no lo oyen.",
          "El aparte siempre dura un acto completo.",
          "El monólogo solo puede decirlo el antagonista.",
        ],
        correcta: "a",
        explicacion: "El aparte crea complicidad directa con el espectador mientras otros personajes están presentes.",
      },
      {
        enunciado: "El punto de máxima tensión dramática donde el choque entre fuerzas ya no puede postergarse se denomina:",
        alternativas: ["Clímax", "Prólogo", "Acotación"],
        correcta: "a",
        explicacion: "El clímax concentra el enfrentamiento decisivo antes del desenlace.",
      },
      {
        enunciado: "Cuando un montaje moderno sobre desobediencia civil retoma el conflicto entre ley estatal y deber familiar de Sófocles, establece intertextualidad con:",
        alternativas: ["Antígona", "El Cantar de Mio Cid", "La Araucana"],
        correcta: "a",
        explicacion: "Antígona encarna clásicamente el choque entre la ley del gobernante y la ley moral familiar.",
      },
    ],
  },
  {
    oaId: "len-1m-oa8",
    codigo: "OA 8",
    titulo: "Formular una interpretación literaria fundamentada",
    modulo: "Módulo 2 · Interpretación y tradición",
    objetivo: "Formular una hipótesis de interpretación coherente sobre obras literarias respaldada en citas, tradición mítica y contexto histórico.",
    vocabulario: [
      { termino: "Hipótesis de sentido", definicion: "Afirmación fundamentada que propone cómo una obra interpreta un problema humano, social o histórico.", ejemplo: "El relato cuestiona que el progreso técnico garantice bienestar." },
      { termino: "Contexto de ambientación", definicion: "Época y lugar en que transcurren los hechos ficcionales de la obra.", ejemplo: "Una novela escrita en 2020 pero ambientada en 1891." },
    ],
    microTramo: {
      titulo: "Interpretar con pruebas",
      consigna: "Una interpretación literaria nunca es un simple gusto personal: requiere hipótesis clara, cita comentada y vínculo con la visión de mundo.",
      contenido: "Distingue el contexto de producción (cuando vivió el autor) del contexto de ambientación (cuando ocurre la historia) y reconoce alusiones a mitos, leyendas o textos sagrados.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Cita explicada",
      pasos: [
        "Enuncia la hipótesis: 'La obra muestra el aislamiento urbano como pérdida de memoria comunitaria'.",
        "Apoya con cita: el protagonista declara que 'nadie recuerda el nombre del árbol que cortaron en la plaza'.",
        "Explica cómo la cita prueba el vínculo entre transformación física y olvido colectivo.",
      ],
      errorFrecuente: "Escribir un resumen de la trama creyendo que equivale a formular una interpretación.",
    },
    tarjetas: [
      { frente: "¿Qué diferencia al contexto de producción del de ambientación?", reverso: "Producción es la época en que escribe el autor; ambientación es la época donde se sitúa la historia." },
      { frente: "¿Por qué una cita textual necesita comentario?", reverso: "Porque la cita por sí sola no argumenta: debes explicar cómo respalda tu hipótesis de sentido." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes enunciados corresponde a una hipótesis de interpretación y no a un resumen?",
      alternativas: [
        "El protagonista viaja en tren desde el sur hasta la capital para buscar empleo.",
        "El viaje en tren simboliza la fractura entre la identidad rural y las exigencias impersonales de la metrópoli.",
        "La novela tiene doce capítulos y fue publicada en 1964.",
      ],
      correcta: "b",
      explicacion: "La respuesta correcta propone un sentido simbólico y social que debe respaldarse con evidencias del texto.",
    },
    practica: [
      {
        enunciado: "Un cuento actual describe a un joven que se tapa los oídos ante anuncios luminosos para no desviarse de su meta. ¿Con qué referente mítico dialoga?",
        alternativas: [
          "Odiseo y el canto de las sirenas.",
          "La fundación de Roma por Rómulo y Remo.",
          "El diluvio universal.",
        ],
        correcta: "a",
        explicacion: "Evoca la estrategia de Odiseo frente a la seducción de las sirenas en la Odisea.",
        pistas: ["Piensa en un viajero que evita escuchar un llamado seductor.", "Pertenece a la Odisea de Homero.", "Es Odiseo y el canto de las sirenas."],
      },
      {
        enunciado: "¿Qué condición es indispensable para que una hipótesis de interpretación sea válida?",
        alternativas: [
          "Coincidir con la opinión de todos los lectores sin excepción.",
          "Ser coherente con las evidencias textuales y el contexto de la obra.",
          "Evitar mencionar citas o escenas concretas del libro.",
        ],
        correcta: "b",
        explicacion: "Pueden existir distintas interpretaciones válidas siempre que se sostengan con pruebas del texto.",
        pistas: ["La literatura admite más de una lectura, pero no cualquier lectura.", "Debe apoyarse en pistas verificables del texto.", "Coherencia con evidencias y contexto."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Si una novela publicada en 2023 transcurre durante la Guerra del Pacífico (1879), el año 1879 corresponde al:",
        alternativas: ["Contexto de ambientación", "Contexto de producción", "Tópico del carpe diem"],
        correcta: "a",
        explicacion: "El año 1879 es la época representada en la ficción; 2023 es el contexto de producción.",
      },
      {
        enunciado: "¿Cuál de estos elementos forma parte de la visión de mundo de una obra?",
        alternativas: [
          "El número de páginas de la edición escolar.",
          "Las creencias sobre justicia, destino y relaciones sociales que estructuran el relato.",
          "El color de la portada del libro.",
        ],
        correcta: "b",
        explicacion: "La visión de mundo expresa la manera en que la obra concibe la existencia y la sociedad.",
      },
      {
        enunciado: "¿Por qué una interpretación desde perspectiva histórica o social enriquece la lectura?",
        alternativas: [
          "Porque conecta los dilemas ficcionales con procesos culturales y conflictos reales.",
          "Porque reemplaza la lectura del texto original.",
          "Porque impide formular un punto de vista personal.",
        ],
        correcta: "a",
        explicacion: "Permite comprender cómo dialoga la literatura con la experiencia humana situada en la historia.",
      },
    ],
  },
  {
    oaId: "len-1m-oa9",
    codigo: "OA 9",
    titulo: "Análisis crítico de textos argumentativos",
    modulo: "Módulo 2 · Discurso argumentativo",
    objetivo: "Analizar y evaluar columnas, cartas, discursos y ensayos identificando tesis, argumentos, hechos y opiniones, organización y recursos discursivos.",
    vocabulario: [
      { termino: "Pregunta retórica", definicion: "Interrogación que no busca respuesta literal, sino reafirmar la postura del autor.", ejemplo: "¿Hasta cuándo postergaremos el cuidado del agua?" },
      { termino: "Oración desiderativa", definicion: "Enunciado que expresa un deseo o anhelo compartido.", ejemplo: "Ojalá se fortalezcan las bibliotecas escolares." },
    ],
    microTramo: {
      titulo: "Tesis, pruebas y modalidad",
      consigna: "Separa siempre qué afirma el autor (tesis), qué datos son verificables (hechos) y qué juicios son valoraciones (opiniones).",
      contenido: "Evalúa si la evidencia es pertinente y suficiente. Observa si la estructura es deductiva (tesis al inicio) o inductiva (tesis al cierre) y cómo actúan preguntas retóricas, deseos y dudas.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Modalidad oracional",
      pasos: [
        "'Ojalá el municipio recupere la plaza' -> oración desiderativa (expresa anhelo).",
        "'Tal vez la medida no alcance para todo el barrio' -> oración dubitativa (matiza con duda).",
        "'¿Acaso los vecinos no merecen áreas verdes?' -> pregunta retórica (presiona la adhesión).",
      ],
      errorFrecuente: "Confundir el tema general del texto con la tesis defendida por el autor.",
    },
    tarjetas: [
      { frente: "¿Cuándo es insuficiente la evidencia de un texto argumentativo?", reverso: "Cuando saca una conclusión general a partir de un solo caso aislado o sin respaldo verificable." },
      { frente: "¿Cómo se reconoce una estructura argumentativa inductiva?", reverso: "Presenta primero casos o evidencias y enuncia la tesis como conclusión al final." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes enunciados corresponde a un hecho verificable y no a una opinión?",
      alternativas: [
        "El nuevo tren rápido es la obra más hermosa del país.",
        "El servicio ferroviario redujo el tiempo de viaje de 4 horas a 2 horas y 40 minutos.",
        "Viajar en bus resulta mucho más aburrido que viajar en tren.",
      ],
      correcta: "b",
      explicacion: "La reducción de tiempo puede comprobarse objetivamente mediante horarios y registros.",
    },
    practica: [
      {
        enunciado: "En una columna de opinión aparece: 'Tal vez esta normativa mejore las cifras en el papel, pero no resolverá el fondo del problema'. ¿Qué recurso discursivo introduce la expresión 'Tal vez'?",
        alternativas: ["Oración dubitativa", "Oración desiderativa", "Cita de autoridad"],
        correcta: "a",
        explicacion: "Tal vez introduce duda o posibilidad para matizar y cuestionar el alcance real de la normativa.",
        pistas: ["Observa el marcador 'tal vez'.", "Expresa incertidumbre o posibilidad.", "Corresponde a oración dubitativa."],
      },
      {
        enunciado: "Si un columnista propone prohibir los plásticos de un solo uso y dedica dos párrafos a describir su comida favorita sin relacionarla con envases, la información falla principalmente en:",
        alternativas: ["Pertinencia", "Ortografía literal", "Uso de acotaciones"],
        correcta: "a",
        explicacion: "La información no es pertinente porque no guarda relación directa con la tesis defendida.",
        pistas: ["Pregúntate si ese contenido sirve para probar la tesis.", "Desvía el foco del argumento.", "Falla en pertinencia."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué intención cumple habitualmente una pregunta retórica en un discurso público?",
        alternativas: [
          "Involucrar al receptor y presentar la postura del emisor como evidente.",
          "Solicitar un dato técnico que el orador desconoce.",
          "Introducir una definición de diccionario.",
        ],
        correcta: "a",
        explicacion: "La pregunta retórica busca adhesión persuasiva sin esperar respuesta literal.",
      },
      {
        enunciado: "Cuando la tesis aparece en el primer párrafo y los siguientes desarrollan las razones, la organización es:",
        alternativas: ["Deductiva o analizante", "Inductiva o sintetizante", "Narrativa in extrema res"],
        correcta: "a",
        explicacion: "La organización deductiva parte desde la tesis general hacia sus fundamentos específicos.",
      },
      {
        enunciado: "¿Cuál de estas oraciones es desiderativa?",
        alternativas: [
          "Quizás llueva durante la ceremonia.",
          "Ojalá todos los colegios cuenten con laboratorio abierto.",
          "El informe se publicó en abril.",
        ],
        correcta: "b",
        explicacion: "Expresa un deseo mediante el marcador ojalá y el verbo en modo subjuntivo.",
      },
    ],
  },
  {
    oaId: "len-1m-oa10",
    codigo: "OA 10",
    titulo: "Lectura crítica de medios de comunicación",
    modulo: "Módulo 3 · Medios y ciudadanía digital",
    objetivo: "Analizar y evaluar noticias, reportajes, cartas al director, publicidad y redes sociales considerando propósitos, persuasión, recursos no lingüísticos y contraste de fuentes.",
    vocabulario: [
      { termino: "Propósito implícito", definicion: "Intención no declarada directamente en un mensaje mediático, como instalar una agenda o incentivar un consumo.", ejemplo: "Un artículo aparentemente informativo que promociona una marca." },
      { termino: "Recurso no lingüístico", definicion: "Elemento visual, gráfico o sonoro que aporta significado al mensaje mediático.", ejemplo: "Gráficos, fotografías, encuadres, tipografía y música." },
    ],
    microTramo: {
      titulo: "Mirar más allá del titular",
      consigna: "Todo mensaje mediático selecciona qué mostrar y qué ocultar; contrastar fuentes y revisar gráficos evita manipulaciones.",
      contenido: "Evalúa humor, estereotipos y apelaciones emocionales, revisa escalas en gráficos y compara cómo distintos medios cubren el mismo acontecimiento.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Gráfico con eje recortado",
      pasos: [
        "Dos empresas tienen 96 % y 97 % de cumplimiento.",
        "Si el gráfico inicia el eje vertical en 95 %, la segunda barra se ve el doble de alta.",
        "El recurso no lingüístico exagera visualmente una diferencia real de apenas 1 %.",
      ],
      errorFrecuente: "Aceptar una publicación viral como verdadera sin verificar fecha, autoría ni otras fuentes.",
    },
    tarjetas: [
      { frente: "¿Por qué conviene comparar dos medios frente a una misma noticia?", reverso: "Para detectar diferencias de enfoque, omisiones y sesgos editoriales en la cobertura." },
      { frente: "¿Cómo operan los estereotipos en la publicidad?", reverso: "Asocian un producto con modelos simplificados de éxito, belleza o aceptación social para persuadir." },
    ],
    diagnostico: {
      enunciado: "Un aviso muestra una bebida gaseosa rodeada de jóvenes riendo en una playa soleada con música alegre. ¿Qué estrategia persuasiva predomina?",
      alternativas: [
        "Apelación emocional asociada a pertenencia y bienestar.",
        "Argumentación estadística de laboratorio.",
        "Refutación de un contraargumento legal.",
      ],
      correcta: "a",
      explicacion: "Asocia el producto con emociones positivas de amistad y felicidad para incentivar su consumo.",
    },
    practica: [
      {
        enunciado: "Dos portales cubren una marcha ciudadana: uno titula 'Masiva jornada familiar por el agua' y otro 'Caos vehicular en el centro por protesta'. ¿Qué evidencia esta comparación?",
        alternativas: [
          "Que ambos hechos ocurrieron en años distintos.",
          "Que distintas fuentes presentan un mismo hecho con enfoques y énfasis diferentes.",
          "Que las noticias nunca pueden tener titulares.",
        ],
        correcta: "b",
        explicacion: "Cada medio prioriza un ángulo distinto del mismo acontecimiento según su línea editorial.",
        pistas: ["Se trata del mismo suceso visto desde dos ángulos.", "Uno enfatiza el motivo y otro la congestión.", "Muestra diferencias de enfoque entre fuentes."],
      },
      {
        enunciado: "¿Cuál de los siguientes elementos es un recurso no lingüístico en un reportaje digital?",
        alternativas: [
          "Un mapa interactivo y una galería fotográfica.",
          "El uso de oraciones desiderativas.",
          "Una cita directa entre comillas.",
        ],
        correcta: "a",
        explicacion: "Mapas, fotografías, gráficos y audio comunican sentido mediante códigos visuales o sonoros.",
        pistas: ["Busca elementos que no sean palabras escritas.", "Mapas e imágenes comunican visualmente.", "Es el mapa interactivo y la galería fotográfica."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué paso es más confiable al recibir una alerta alarmista sin autor en redes sociales?",
        alternativas: [
          "Reenviarla rápido para avisar a los contactos.",
          "Contrastar la información en fuentes oficiales o medios verificados antes de compartir.",
          "Confiar en ella si tiene miles de compartidos.",
        ],
        correcta: "b",
        explicacion: "La viralidad no prueba veracidad; siempre se debe verificar en fuentes primarias confiables.",
      },
      {
        enunciado: "¿Qué propósito explícito distingue a una carta al director respecto de una noticia?",
        alternativas: [
          "Expresar públicamente la opinión fundamentada de un lector sobre un tema de interés.",
          "Vender un producto comercial mediante descuentos.",
          "Publicar resultados deportivos sin comentarios.",
        ],
        correcta: "a",
        explicacion: "La carta al director es un género de opinión ciudadana dentro de los medios de prensa.",
      },
      {
        enunciado: "La exposición constante a anuncios con estándares irreales de apariencia puede afectar principalmente:",
        alternativas: [
          "La percepción de sí mismo y las opciones de consumo del receptor.",
          "El orden alfabético de una bibliografía.",
          "La estructura de los actos de una tragedia clásica.",
        ],
        correcta: "a",
        explicacion: "Los medios y la publicidad influyen en la autopercepción, actitudes y decisiones cotidianas.",
      },
    ],
  },
  {
    oaId: "len-1m-oa14",
    codigo: "OA 14",
    titulo: "Escribir un ensayo persuasivo con rigor",
    modulo: "Módulo 3 · Escritura argumentativa",
    objetivo: "Escribir ensayos persuasivos con hipótesis clara, evidencias pertinentes, contraargumentos, coherencia temática, conclusión consistente y citas formales.",
    vocabulario: [
      { termino: "Contraargumento", definicion: "Objeción contraria a la tesis que el autor expone y refuta para fortalecer su ensayo.", ejemplo: "Aunque algunos temen el costo inicial, el ahorro energético lo compensa." },
      { termino: "Paráfrasis", definicion: "Reelaboración con palabras propias de una idea ajena citando su fuente.", ejemplo: "Según Muñoz (2024), los parques urbanos reducen el estrés juvenil." },
    ],
    microTramo: {
      titulo: "Del esquema al texto final",
      consigna: "Planifica tu tesis, selecciona evidencias concretas y asegúrate de que cada párrafo responda al mismo hilo temático.",
      contenido: "Un ensayo persuasivo articula introducción con tesis, párrafos de desarrollo con citas o datos, refutación de objeciones y conclusión coherente con lo demostrado.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Cita directa corta",
      pasos: [
        "Introduce el argumento propio con tus palabras.",
        "Integra la cita entre comillas con autor, año y página: Según Pérez (2023), 'leer en voz alta fortalece la escucha' (p. 14).",
        "Comenta en la oración siguiente cómo esa evidencia respalda tu tesis.",
      ],
      errorFrecuente: "Agregar argumentos completamente nuevos en la conclusión en vez de sintetizar lo ya probado.",
    },
    tarjetas: [
      { frente: "¿Qué función cumple el conector 'sin embargo' o 'no obstante'?", reverso: "Introduce una oposición o refutación frente a una concesión o contraargumento previo." },
      { frente: "¿Qué debe contener una buena conclusión de ensayo?", reverso: "Retoma la tesis con nuevas palabras, sintetiza los argumentos principales y cierra sin ideas nuevas sin desarrollar." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de las siguientes tesis está mejor formulada para un ensayo persuasivo escolar?",
      alternativas: [
        "La lectura es un tema muy antiguo.",
        "Incorporar talleres de lectura crítica en 1.º Medio mejora la capacidad de detectar desinformación digital.",
        "Los libros tienen muchas páginas y autores variados.",
      ],
      correcta: "b",
      explicacion: "Enuncia una postura acotada, debatible y demostrable con evidencias.",
    },
    practica: [
      {
        enunciado: "Completa el contraargumento con el conector más preciso: '_____ la educación a distancia amplía el acceso geográfico, requiere acompañamiento presencial para evitar el aislamiento'.",
        alternativas: ["Si bien", "Por consiguiente", "En conclusión"],
        correcta: "a",
        explicacion: "Si bien es un conector concesivo ideal para reconocer un punto válido antes de matizarlo o refutarlo.",
        pistas: ["La primera parte concede una ventaja antes de presentar una limitación.", "Necesitas un conector concesivo equivalente a 'aunque'.", "Corresponde a 'Si bien'."],
      },
      {
        enunciado: "¿Por qué es necesario incluir citas y referencias en un formato acordado al escribir un ensayo?",
        alternativas: [
          "Para dar crédito a las fuentes, evitar el plagio y respaldar la credibilidad de los argumentos.",
          "Para alargar artificialmente el número de páginas sin aportar ideas.",
          "Porque las citas reemplazan la necesidad de formular una tesis.",
        ],
        correcta: "a",
        explicacion: "Citar correctamente transparenta el origen de la evidencia y otorga rigor académico al texto.",
        pistas: ["Piensa en honestidad intelectual y verificación.", "Permite saber de dónde provienen los datos.", "Da crédito, evita plagio y respalda credibilidad."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estas prácticas rompe la coherencia temática de un ensayo?",
        alternativas: [
          "Mantener un argumento central por párrafo conectado con la tesis.",
          "Cambiar bruscamente a una anécdota personal sin relación con el tema discutido.",
          "Usar conectores lógicos para enlazar evidencias y conclusiones.",
        ],
        correcta: "b",
        explicacion: "Desviarse hacia digresiones ajenas rompe la unidad temática del texto.",
      },
      {
        enunciado: "Al parafrasear a un autor sin comillas textuales, ¿debes mencionar igualmente su apellido y año?",
        alternativas: [
          "Sí, porque la idea original pertenece a esa fuente.",
          "No, solo se cita cuando se copian palabras exactas.",
          "Solo si el texto tiene más de cien páginas.",
        ],
        correcta: "a",
        explicacion: "Tanto la cita directa como la paráfrasis requieren atribuir la autoría de la fuente.",
      },
      {
        enunciado: "¿Qué caracteriza a una conclusión coherente en un ensayo persuasivo?",
        alternativas: [
          "Contradice la tesis inicial para sorprender al lector.",
          "Sintetiza los argumentos demostrados y reafirma la postura defendida.",
          "Introduce tres argumentos nuevos sin desarrollarlos.",
        ],
        correcta: "b",
        explicacion: "La conclusión cierra el razonamiento en estricta coherencia con la tesis y los argumentos previos.",
      },
    ],
  },
];
