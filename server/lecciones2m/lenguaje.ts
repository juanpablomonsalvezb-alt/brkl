import type { Leccion2m } from "./tipos";

export const LECCIONES_2M_LENGUAJE: Leccion2m[] = [
  {
    oaId: "len-2m-oa3",
    codigo: "OA 3",
    titulo: "Estructuras y recursos de la narrativa en 2.º Medio",
    modulo: "Módulo 1 · Narrativa contemporánea",
    objetivo: "Analizar narraciones considerando conflictos, personajes, visión del narrador, caja china, historia paralela, indicios, flashback e intertextualidad.",
    vocabulario: [
      { termino: "Caja china", definicion: "Técnica narrativa en que una historia principal contiene otra historia relatada por un personaje.", ejemplo: "Un viajero en un tren cuenta la historia secreta de un relojero." },
      { termino: "Indicio", definicion: "Pista sutil sembrada en el relato que cobra significado pleno en un giro posterior.", ejemplo: "Mencionar al inicio que un personaje es zurdo para resolver un misterio al final." },
    ],
    microTramo: {
      titulo: "Arquitectura del relato",
      consigna: "Distingue caja china (historia dentro de otra) de historia paralela (dos tramas alternadas) y observa cómo la mirada del narrador sesga los hechos.",
      contenido: "Flashbacks, indicios, símbolos y diálogos intertextuales construyen capas profundas de sentido en la narrativa de 2.º Medio.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Caja china versus historia paralela",
      pasos: [
        "Caja china: personaje A abre un cuaderno y lee el relato vivido por personaje B.",
        "Historia paralela: capítulos impares narran 1920 y capítulos pares narran 2026 en alternancia.",
        "Ambos recursos amplían perspectivas y enriquecen el conflicto central.",
      ],
      errorFrecuente: "Confundir historia paralela con caja china o creer ciegamente en un narrador subjetivo.",
    },
    tarjetas: [
      { frente: "¿Qué efecto produce el uso de indicios en un cuento o novela?", reverso: "Crea intriga, verosimilitud y recompensa la lectura atenta cuando el desenlace une las pistas." },
      { frente: "¿Qué caracteriza a una novela con historia paralela?", reverso: "Desarrolla dos o más tramas simultáneas en alternancia que se contrastan o convergen." },
    ],
    diagnostico: {
      enunciado: "Una novela alterna capítulos sobre una médica en 1920 y su bisnieta en 2026 hasta unir ambas vidas al final. ¿Qué recurso estructural utiliza?",
      alternativas: ["Historia paralela", "Caja china", "Narración estrictamente lineal simple"],
      correcta: "a",
      explicacion: "La historia paralela presenta dos líneas narrativas en alternancia que dialogan y convergen.",
    },
    practica: [
      {
        enunciado: "En un cuento, un anciano relata junto a una fogata la aventura de otro navegante que a su vez escuchó una leyenda en una isla. ¿Qué técnica narrativa aparece?",
        alternativas: ["Caja china (relato enmarcado)", "Monólogo dramático", "Crónica periodística"],
        correcta: "a",
        explicacion: "Inserta relatos unos dentro de otros como cajas concéntricas.",
        pistas: ["Una historia contiene dentro de sí otra historia.", "Se asemeja a cajas una dentro de otra.", "Corresponde a caja china."],
      },
      {
        enunciado: "Al inicio de un relato policial se menciona de pasada que la cerradura estaba rayada por dentro; al final ese detalle prueba que nadie entró desde afuera. Ese detalle funciona como:",
        alternativas: ["Indicio", "Tópico del carpe diem", "Acotación"],
        correcta: "a",
        explicacion: "Es una pista sutil sembrada temprano que explica el desenlace.",
        pistas: ["No declara la solución de inmediato, solo deja una pista.", "Cobra sentido completo al final.", "Es un indicio."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué ocurre cuando un relato usa un narrador de focalización interna marcado por los celos?",
        alternativas: [
          "El lector recibe los hechos filtrados por la subjetividad del personaje y debe leer entre líneas.",
          "Se garantiza objetividad absoluta sobre todos los personajes.",
          "Desaparece cualquier conflicto en la obra.",
        ],
        correcta: "a",
        explicacion: "La visión subjetiva del narrador condiciona cómo se interpretan las conductas ajenas.",
      },
      {
        enunciado: "¿Qué recurso temporal interrumpe brevemente el presente narrativo para mostrar un recuerdo decisivo?",
        alternativas: ["Flashback", "Prolepsis", "Epílogo"],
        correcta: "a",
        explicacion: "El flashback (analepsis breve) evoca un episodio pasado que ilumina el presente.",
      },
      {
        enunciado: "Cuando una novela moderna reescribe al personaje tipo del 'avaro' para criticar la especulación financiera actual, emplea:",
        alternativas: ["Actualización de personaje tipo e intertextualidad", "Ausencia de visión de mundo", "Relato sin conflicto"],
        correcta: "a",
        explicacion: "Retoma un arquetipo de la tradición literaria resignificándolo en el presente.",
      },
    ],
  },
  {
    oaId: "len-2m-oa5",
    codigo: "OA 5",
    titulo: "Textos dramáticos, atmósfera y lenguaje escénico",
    modulo: "Módulo 1 · Drama y escena",
    objetivo: "Analizar obras dramáticas considerando conflicto humano, evolución de personajes, atmósfera teatral y puesta en escena.",
    vocabulario: [
      { termino: "Atmósfera dramática", definicion: "Clima emocional y sensorial de una obra creado por diálogos, pausas, acciones y acotaciones.", ejemplo: "Atmósfera opresiva, inquietante o melancólica." },
      { termino: "Puesta en escena", definicion: "Conjunto de signos visuales y sonoros (luz, sonido, vestuario, escenografía, actuación) del montaje.", ejemplo: "Foco frío y silencio prolongado durante una confesión." },
    ],
    microTramo: {
      titulo: "Atmósfera y escena",
      consigna: "No confundas el lugar físico con la atmósfera: observa cómo silencios, ritmo de diálogos y acotaciones crean el clima emocional.",
      contenido: "Iluminación, sonido, vestuario, escenografía y actuación interpretan el texto y potencian la evolución de los personajes.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Construir atmósfera opresiva",
      pasos: [
        "Acotación: comedor en penumbra y tic-tac acelerado del reloj.",
        "Acción física: cerrar la ventana con llave mientras el padre da la espalda.",
        "Efecto: genera clima asfixiante y autoritario que refleja el conflicto familiar.",
      ],
      errorFrecuente: "Describir la atmósfera diciendo solo el lugar ('una casa') sin nombrar el clima emocional ('opresiva', 'tensa').",
    },
    tarjetas: [
      { frente: "¿Qué diferencia al espacio físico de la atmósfera en una obra teatral?", reverso: "El espacio físico es el lugar concreto; la atmósfera es el clima emocional y sensorial que envuelve la escena." },
      { frente: "¿Qué función puede cumplir un silencio largo indicado en una acotación?", reverso: "Comunica tensión, incomunicación, culpa o temor con más fuerza que un diálogo." },
    ],
    diagnostico: {
      enunciado: "En una escena teatral, la acotación indica: *(La luz parpadea hasta quedar en penumbra; solo se escucha una gotera constante mientras el protagonista revisa tres veces la cerradura)*. ¿Qué construyen principalmente estos recursos?",
      alternativas: ["Una atmósfera de suspenso y encierro", "Un narrador omnisciente", "Un resumen histórico"],
      correcta: "a",
      explicacion: "Iluminación inestable, sonido repetitivo y gesto nervioso construyen un clima de inquietud.",
    },
    practica: [
      {
        enunciado: "Un personaje comienza defendiendo ciegamente la autoridad de su jefe y al final renuncia para denunciar el abuso. Este cambio corresponde a:",
        alternativas: [
          "Evolución del personaje principal frente al conflicto.",
          "Un error de continuidad del dramaturgo.",
          "Un recurso de caja china.",
        ],
        correcta: "a",
        explicacion: "Muestra transformación psicológica y ética a lo largo de la acción dramática.",
        pistas: ["Observa el contraste entre el acto I y el acto final.", "Sus convicciones cambian ante el dilema.", "Es evolución del personaje principal."],
      },
      {
        enunciado: "¿Cómo aporta el vestuario al sentido de una puesta en escena?",
        alternativas: [
          "Comunica época, estatus social, rasgo psicológico o transformación interior del personaje.",
          "Sirve únicamente para abrigar a los actores.",
          "Reemplaza la necesidad de conflicto dramático.",
        ],
        correcta: "a",
        explicacion: "El vestuario es un signo visual clave que caracteriza y evoluciona junto al personaje.",
        pistas: ["Piensa en un traje impecable al inicio y desgastado al final.", "Transmite información simbólica al espectador.", "Comunica época, estatus y transformación."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué elementos textuales construyen la atmósfera directamente en el guion dramático?",
        alternativas: ["Diálogos, monólogos, acciones y acotaciones", "Solo el índice de capítulos", "Las notas al pie bibliográficas"],
        correcta: "a",
        explicacion: "La interacción entre palabra, silencio, movimiento e indicaciones escénicas crea la atmósfera.",
      },
      {
        enunciado: "Una obra actual sobre dos jóvenes de familias enfrentadas por un conflicto territorial establece intertextualidad con:",
        alternativas: ["Romeo y Julieta", "La Iliada exclusivamente", "Un manual técnico"],
        correcta: "a",
        explicacion: "Actualiza el tópico trágico clásico del amor enfrentado a la rivalidad familiar.",
      },
      {
        enunciado: "¿Qué revela analizar prejuicios presentes en una obra dramática del siglo XIX?",
        alternativas: [
          "La visión de mundo de su época y su contraste crítico con los valores actuales.",
          "Que las obras antiguas no tienen conflicto.",
          "Que el teatro carece de contexto cultural.",
        ],
        correcta: "a",
        explicacion: "Conecta el texto con las normas históricas de su tiempo y con la reflexión contemporánea.",
      },
    ],
  },
  {
    oaId: "len-2m-oa8",
    codigo: "OA 8",
    titulo: "Construcción de interpretaciones literarias críticas",
    modulo: "Módulo 2 · Interpretación literaria",
    objetivo: "Formular interpretaciones literarias coherentes basadas en hipótesis de sentido, citas comentadas, alusiones míticas y contexto histórico.",
    vocabulario: [
      { termino: "Alusión mítica", definicion: "Referencia a un mito, leyenda o texto sagrado que amplifica el sentido de una obra.", ejemplo: "Evocar a Sísifo para criticar la rutina laboral sin fin." },
      { termino: "Crítica sustentada", definicion: "Valoración interpretativa respaldada en citas textuales comentadas y contexto.", ejemplo: "Vincular una cita clave con la hipótesis propuesta." },
    ],
    microTramo: {
      titulo: "Hipótesis, cita y contexto",
      consigna: "Una interpretación válida nunca contradice la letra del texto y siempre explica cómo sus citas prueban la hipótesis.",
      contenido: "Reconoce huellas de mitos, leyendas o textos sagrados y relaciona la obra con su contexto histórico de creación y ambientación.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Mito de Sísifo en un cuento urbano",
      pasos: [
        "Hipótesis: el cuento critica la alienación de la rutina burocrática.",
        "Evidencia: cada lunes el oficinista empuja el mismo carro de expedientes que vuelve a vaciarse.",
        "Alusión: actualiza el mito de Sísifo en el mundo laboral moderno.",
      ],
      errorFrecuente: "Resumir la trama sin enunciar una hipótesis ni comentar la evidencia citada.",
    },
    tarjetas: [
      { frente: "¿Por qué una novela futurista refleja el contexto de producción de su autor?", reverso: "Porque proyecta temores, conflictos políticos y dilemas tecnológicos reales de la época en que fue escrita." },
      { frente: "¿Qué hace coherente a una interpretación literaria?", reverso: "Que dialogue con el conjunto de la obra y se respalde en citas, símbolos y contexto verificables." },
    ],
    diagnostico: {
      enunciado: "Un relato describe un rascacielos donde los habitantes hablan lenguas distintas y no logran coordinarse para terminar la obra. ¿A qué texto tradicional alude principalmente?",
      alternativas: ["La Torre de Babel", "El mito de Narciso", "La leyenda del Trauco"],
      correcta: "a",
      explicacion: "Retoma el relato bíblico de la Torre de Babel para simbolizar incomunicación y desmesura.",
    },
    practica: [
      {
        enunciado: "¿Cuál de los siguientes enunciados corresponde a una hipótesis de interpretación literaria?",
        alternativas: [
          "El internado funciona como metáfora de una institución rígida que reprime la autonomía juvenil.",
          "La novela tiene tres capítulos y se publicó en 1978.",
          "El protagonista llega al internado un lunes de mayo.",
        ],
        correcta: "a",
        explicacion: "Propone un sentido simbólico y crítico que debe fundamentarse con citas del texto.",
        pistas: ["Descarta datos editoriales y hechos literales simples.", "Busca una propuesta de sentido profundo.", "La primera opción formula una hipótesis interpretativa."],
      },
      {
        enunciado: "¿Por qué pueden coexistir dos interpretaciones distintas y válidas sobre una misma obra literaria?",
        alternativas: [
          "Porque los textos literarios son polisémicos y admiten distintas lecturas siempre que estén fundamentadas en evidencias.",
          "Porque en literatura cualquier opinión sin pruebas vale lo mismo.",
          "Porque las obras literarias no tienen contexto histórico.",
        ],
        correcta: "a",
        explicacion: "La polisemia permite múltiples enfoques (social, histórico, personal) sujetos al rigor de la evidencia textual.",
        pistas: ["Piensa en la riqueza de sentidos del lenguaje literario.", "Exige igualmente coherencia y respaldo textual.", "Polisemia + fundamentación en evidencias."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué paso falta si un estudiante formula su hipótesis y pega una cita entre comillas sin agregar nada más?",
        alternativas: [
          "El análisis o comentario que explica cómo esa cita demuestra la hipótesis.",
          "Cambiar la hipótesis por un resumen.",
          "Eliminar las comillas de la cita.",
        ],
        correcta: "a",
        explicacion: "Toda cita debe interpretarse explícitamente para probar la lectura propuesta.",
      },
      {
        enunciado: "Una novela publicada en 1949 que retrata un Estado futurista de vigilancia total refleja principalmente en su contexto de producción:",
        alternativas: [
          "La preocupación de posguerra frente a los regímenes totalitarios del siglo XX.",
          "La vida cotidiana de la Edad Media europea.",
          "Un manual de programación informática actual.",
        ],
        correcta: "a",
        explicacion: "Conecta el año de escritura (1949) con los temores políticos históricos de su época.",
      },
      {
        enunciado: "¿Qué aporta reconocer una leyenda local o cuento folclórico dentro de una novela moderna?",
        alternativas: [
          "Permite comprender símbolos culturales y memorias comunitarias que enriquecen el sentido.",
          "Obliga a descartar la perspectiva personal del lector.",
          "Convierte la novela en un artículo científico.",
        ],
        correcta: "a",
        explicacion: "Ilumina las raíces culturales e intertextuales sobre las que se construye el relato.",
      },
    ],
  },
  {
    oaId: "len-2m-oa9",
    codigo: "OA 9",
    titulo: "Evaluación argumentativa: falacias, modalizadores y retórica",
    modulo: "Módulo 2 · Argumentación crítica",
    objetivo: "Evaluar textos argumentativos detectando falacias, modalizadores de certeza, recursos emocionales, léxico valorativo y figuras retóricas.",
    vocabulario: [
      { termino: "Falacia ad hominem", definicion: "Descalificación personal al emisor en lugar de refutar sus argumentos.", ejemplo: "No escuchen su plan porque viste anticuado." },
      { termino: "Modalizador de certeza", definicion: "Expresión que marca el grado de seguridad del emisor sobre lo afirmado.", ejemplo: "Sin duda, indiscutiblemente (certeza) vs. quizás, es probable (duda)." },
    ],
    microTramo: {
      titulo: "Auditar la validez argumentativa",
      consigna: "Busca falacias (ad hominem, generalización apresurada, exageración, estereotipos) y mide el grado de certeza de los modalizadores.",
      contenido: "El léxico valorativo y figuras como la ironía inclinan emocionalmente al receptor; refuta siempre los argumentos, nunca a la persona.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Detectar modalizador y falacia",
      pasos: [
        "Texto: 'Indudablemente este proyecto fracasará; un vecino se quejó y eso prueba que nadie lo apoya.'",
        "Modalizador: 'Indudablemente' expresa certeza absoluta sin matiz.",
        "Falacia: generalización apresurada a partir de un solo caso.",
      ],
      errorFrecuente: "Creer que un modalizador de certeza ('es evidente') equivale a una prueba verificada.",
    },
    tarjetas: [
      { frente: "¿Qué caracteriza a la falacia de generalización apresurada?", reverso: "Establecer una conclusión universal a partir de uno o muy pocos casos aislados." },
      { frente: "¿Cómo opera el léxico valorativo en una columna de opinión?", reverso: "Selecciona adjetivos o sustantivos con fuerte carga positiva o negativa para orientar el juicio del lector." },
    ],
    diagnostico: {
      enunciado: "En un debate, un participante responde: 'No debemos considerar la propuesta de transporte de Juan porque él llegó diez minutos tarde a la reunión'. ¿Qué falla argumentativa comete?",
      alternativas: ["Descalificación personal (ad hominem)", "Cita de autoridad", "Modalización dubitativa"],
      correcta: "a",
      explicacion: "Ataca la conducta personal de Juan sin analizar ni refutar el contenido de su propuesta.",
    },
    practica: [
      {
        enunciado: "¿Qué grado de certeza expresa el enunciado: 'Es probable que la nueva biblioteca incremente gradualmente el hábito lector'?",
        alternativas: [
          "Certeza moderada o posibilidad (modalización cautelosa).",
          "Certeza absoluta e indiscutible.",
          "Descalificación personal.",
        ],
        correcta: "a",
        explicacion: "'Es probable' matiza la afirmación como una hipótesis razonable, no como un hecho seguro.",
        pistas: ["Fíjate en la expresión 'Es probable'.", "Deja abierta la posibilidad en vez de afirmar certeza total.", "Expresa certeza moderada o posibilidad."],
      },
      {
        enunciado: "¿Qué falla argumentativa aparece en: 'Si permitimos que los estudiantes elijan un libro propio al año, pronto nadie volverá a leer clásicos y colapsará la cultura'?",
        alternativas: ["Exageración / pendiente resbaladiza sin pruebas", "Argumento estadístico", "Refutación rigurosa"],
        correcta: "a",
        explicacion: "Exagera una consecuencia catastrófica sin demostrar una cadena causal real.",
        pistas: ["Lleva una medida moderada a un desastre extremo sin evidencias.", "Apela al miedo mediante hipérbole.", "Corresponde a exageración / pendiente resbaladiza."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En la frase 'Esta medida mezquina asfixia a los vecinos', las palabras 'mezquina' y 'asfixia' son ejemplos de:",
        alternativas: ["Léxico valorativo y lenguaje figurado", "Datos estadísticos neutros", "Conectores temporales"],
        correcta: "a",
        explicacion: "Expresan un juicio negativo intenso para persuadir emocionalmente al lector.",
      },
      {
        enunciado: "¿Cuál de los siguientes enunciados utiliza un estereotipo como falla argumentativa?",
        alternativas: [
          "'No deberíamos encargarle el presupuesto porque los músicos no entienden de números.'",
          "'Según el balance anual, el presupuesto creció un 8 %.'",
          "'Quizás convenga revisar dos cotizaciones antes de decidir.'",
        ],
        correcta: "a",
        explicacion: "Atribuye una incapacidad fija a un grupo profesional mediante un prejuicio infundado.",
      },
      {
        enunciado: "¿Cuál es la forma rigurosa de refutar una columna de opinión con la que discrepas?",
        alternativas: [
          "Señalar las debilidades lógicas o insuficiencias de sus argumentos y aportar evidencias contrarias.",
          "Insultar al autor en los comentarios.",
          "Ignorar completamente sus argumentos sin mencionarlos.",
        ],
        correcta: "a",
        explicacion: "La refutación sólida responde a las razones con evidencia y lógica.",
      },
    ],
  },
  {
    oaId: "len-2m-oa10",
    codigo: "OA 10",
    titulo: "Medios de comunicación: propaganda, crónicas y recursos",
    modulo: "Módulo 3 · Medios y discurso público",
    objetivo: "Evaluar noticias, reportajes, cartas al director, propaganda y crónicas analizando evidencias, estrategias persuasivas y recursos lingüísticos y no lingüísticos.",
    vocabulario: [
      { termino: "Propaganda", definicion: "Mensaje mediático de finalidad ideológica, política o cívica para promover valores o conductas.", ejemplo: "Campaña pública para donar sangre o prevenir incendios." },
      { termino: "Crónica periodística", definicion: "Relato de hechos reales en orden temporal con mirada interpretativa y recursos literarios.", ejemplo: "Crónica de un viaje o acontecimiento cultural." },
    ],
    microTramo: {
      titulo: "Lo dicho, lo omitido y lo visual",
      consigna: "Distingue propaganda (causas/ideas) de publicidad (productos) y analiza tanto recursos verbales (imperativo, extranjerismos) como no lingüísticos.",
      contenido: "Audita siempre qué evidencias se entregan y qué voces o datos se omiten al comparar distintas fuentes sobre un mismo hecho.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Eslogan de campaña vial",
      pasos: [
        "Texto: '¡Deja el celular ahora! Un segundo offline vale una vida.'",
        "Recursos lingüísticos: imperativo ('¡Deja!'), extranjerismo ('offline') y contraste metafórico.",
        "Género: propaganda cívica orientada a prevenir accidentes.",
      ],
      errorFrecuente: "Usar propaganda y publicidad como sinónimos o analizar solo imágenes ignorando los recursos lingüísticos.",
    },
    tarjetas: [
      { frente: "¿Qué diferencia a la publicidad de la propaganda?", reverso: "La publicidad busca vender bienes o servicios; la propaganda promueve ideas, valores o conductas sociales/políticas." },
      { frente: "¿Qué busca detectar un lector crítico al revisar evidencias omitidas?", reverso: "Datos de contexto, cifras base o voces afectadas que el medio dejó fuera alterando el enfoque." },
    ],
    diagnostico: {
      enunciado: "Un afiche del Ministerio de Salud dice: '¡Vacúnate hoy y protege a tu comunidad!'. ¿A qué género y recurso lingüístico corresponde?",
      alternativas: [
        "Propaganda cívica con uso del modo imperativo.",
        "Publicidad comercial de lujo.",
        "Crónica literaria en pasado.",
      ],
      correcta: "a",
      explicacion: "Promueve una conducta de salud pública sin fin comercial y apela directamente mediante verbos en imperativo.",
    },
    practica: [
      {
        enunciado: "Un titular anuncia 'Ventas suben 400 %' sin aclarar que solo pasaron de 2 a 10 unidades. ¿Qué aspecto crítico del OA 10 debes evaluar?",
        alternativas: [
          "Las evidencias que se omiten para apoyar una afirmación.",
          "La rima consonante del titular.",
          "El uso de acotaciones teatrales.",
        ],
        correcta: "a",
        explicacion: "Omitir la base numérica real distorsiona el impacto real del porcentaje presentado.",
        pistas: ["Falta información clave para interpretar el 400 %.", "Se esconde la cifra real de unidades.", "Corresponde a evidencias omitidas."],
      },
      {
        enunciado: "¿Por qué muchos anuncios juveniles combinan expresiones populares chilenas con anglicismos como 'full', 'trendy' o 'online'?",
        alternativas: [
          "Para generar cercanía identitaria con lo local y proyectar modernidad o tendencia global.",
          "Porque no existen equivalentes en español.",
          "Para volver incomprensible el producto.",
        ],
        correcta: "a",
        explicacion: "Combinan recursos lingüísticos con intención persuasiva dirigida a un público específico.",
        pistas: ["Los modismos acercan al receptor y el inglés connota modernidad.", "Son elecciones deliberadas de persuasión.", "Generan cercanía identitaria y proyectan tendencia global."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué rasgo distingue a una crónica periodística respecto de una noticia breve?",
        alternativas: [
          "Narra hechos reales con secuencia temporal, descripciones vívidas y mirada personal del cronista.",
          "Inventa hechos fantásticos sin base real.",
          "Se limita exclusivamente a una tabla numérica.",
        ],
        correcta: "a",
        explicacion: "La crónica une investigación real con recursos expresivos y narrativos.",
      },
      {
        enunciado: "Si dos medios cubren una misma medida económica destacando uno los beneficios y otro solo los costos, el lector crítico debe:",
        alternativas: [
          "Comparar similitudes y diferencias entre ambas fuentes para formarse una visión más completa.",
          "Elegir al azar el titular más llamativo.",
          "Descartar toda información escrita.",
        ],
        correcta: "a",
        explicacion: "Contrastar múltiples fuentes permite detectar enfoques, sesgos y omisiones.",
      },
      {
        enunciado: "¿Cuál de los siguientes es un recurso no lingüístico en un reportaje audiovisual?",
        alternativas: ["Música tensa de fondo y encuadre fotográfico", "Uso de verbos en imperativo", "Expresiones populares"],
        correcta: "a",
        explicacion: "Audio, color, diseño y encuadre comunican significado por vías no verbales.",
      },
    ],
  },
  {
    oaId: "len-2m-oa14",
    codigo: "OA 14",
    titulo: "Escritura de ensayos persuasivos con recursos de apoyo",
    modulo: "Módulo 3 · Escritura ensayística",
    objetivo: "Escribir ensayos persuasivos con tesis, evidencias, contraargumentos, recursos de interés (anécdotas, citas, síntesis, infografías) y referencias.",
    vocabulario: [
      { termino: "Recurso de comprensión", definicion: "Elemento como anécdota, síntesis, tabla o infografía que aclara y vuelve atractivo el ensayo.", ejemplo: "Abrir con una anécdota breve antes de presentar cifras." },
      { termino: "Refutación", definicion: "Respuesta fundamentada que demuestra por qué la tesis propia prevalece sobre un contraargumento.", ejemplo: "Conceder un costo inicial y probar el ahorro a largo plazo." },
    ],
    microTramo: {
      titulo: "Persuadir con claridad y atractivo",
      consigna: "Enriquece tu ensayo con anécdotas, citas pertinentes y síntesis visuales conectadas siempre a tu tesis.",
      contenido: "Incluye al menos un contraargumento refutado con pruebas, mantén coherencia temática y cita de manera consistente.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Gancho inicial con anécdota",
      pasos: [
        "Anécdota: un estudiante recibe cuatro notificaciones escolares a medianoche.",
        "Tesis: regular la desconexión digital nocturna protege la salud y el aprendizaje.",
        "Evidencia: cita autor-año de un estudio sobre sueño adolescente.",
      ],
      errorFrecuente: "Incluir un contraargumento sin refutarlo o pegar imágenes sin relación con el argumento.",
    },
    tarjetas: [
      { frente: "¿Qué ocurre si presentas un contraargumento en tu ensayo pero no lo refutas?", reverso: "Debilitas tu propia tesis al dejar la objeción sin respuesta." },
      { frente: "¿Qué datos mínimos lleva una referencia bibliográfica en formato autor-año?", reverso: "Apellido e inicial del autor, año, título de la obra, ciudad y editorial (o enlace/fuente)." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es la principal ventaja de abrir un ensayo persuasivo con una anécdota breve pertinente al tema?",
      alternativas: [
        "Capta el interés del lector y conecta un problema abstracto con una situación humana concreta.",
        "Reemplaza la necesidad de incluir evidencias y citas.",
        "Permite omitir la tesis principal.",
      ],
      correcta: "a",
      explicacion: "Una anécdota bien elegida atrapa la atención y prepara naturalmente el enunciado de la tesis.",
    },
    practica: [
      {
        enunciado: "¿Qué par de conectores estructura mejor un bloque de contraargumento y refutación?",
        alternativas: [
          "Si bien... / Sin embargo...",
          "Primero... / Segundo...",
          "Porque... / Ya que...",
        ],
        correcta: "a",
        explicacion: "Si bien introduce la concesión justa y sin embargo abre la refutación fundamentada.",
        pistas: ["Necesitas un conector concesivo y luego uno adversativo.", "Primero reconoces la objeción y luego la respondes.", "Si bien... / Sin embargo..."],
      },
      {
        enunciado: "En un ensayo sobre consumo energético juvenil, ¿qué función cumple incluir una tabla de síntesis o infografía?",
        alternativas: [
          "Favorecer la comprensión rápida de datos comparativos que respaldan la argumentación.",
          "Rellenar espacio sin conexión con los párrafos.",
          "Sustituir la conclusión del ensayo.",
        ],
        correcta: "a",
        explicacion: "Los recursos visuales y de síntesis clarifican información compleja y fortalecen la persuasión.",
        pistas: ["Son recursos del OA 14 para mejorar comprensión e interés.", "Deben apoyar directamente los datos del ensayo.", "Facilitan comprender datos comparativos."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué criterio debe cumplir el formato de citas y referencias a lo largo de un ensayo?",
        alternativas: [
          "Aplicar un mismo formato acordado de manera uniforme tanto en el cuerpo como al final.",
          "Cambiar de formato en cada párrafo.",
          "Citar solo si el autor es famoso.",
        ],
        correcta: "a",
        explicacion: "La consistencia formal da rigor académico y permite verificar cada fuente.",
      },
      {
        enunciado: "¿Cuál de estas prácticas mantiene la coherencia temática de un ensayo?",
        alternativas: [
          "Asegurar que cada párrafo, anécdota y gráfico apoye directamente la hipótesis central.",
          "Agregar una digresión extensa sobre otro tema en el penúltimo párrafo.",
          "Cambiar la tesis en la conclusión.",
        ],
        correcta: "a",
        explicacion: "Todos los recursos del ensayo deben converger hacia la defensa de la misma hipótesis.",
      },
      {
        enunciado: "Una conclusión coherente en un ensayo de 2.º Medio debe:",
        alternativas: [
          "Retomar la tesis con nuevas palabras, sintetizar los argumentos demostrados y cerrar con proyección.",
          "Introducir dos argumentos inéditos sin evidencias.",
          "Repetir palabra por palabra la introducción.",
        ],
        correcta: "a",
        explicacion: "Sintetiza lo probado cerrando el ciclo argumentativo con unidad y fuerza.",
      },
    ],
  },
];
