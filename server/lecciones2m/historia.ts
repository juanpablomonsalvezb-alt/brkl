import type { Leccion2m } from "./tipos";

export const LECCIONES_2M_HISTORIA: Leccion2m[] = [
  {
    oaId: "his-2m-oa2",
    codigo: "OA 2",
    titulo: "Crisis de 1929, totalitarismos, populismo y Estado de Bienestar",
    modulo: "Módulo 1 · Siglo XX global",
    objetivo: "Analizar la crisis del liberalismo tras 1929 y comparar totalitarismos europeos, populismo latinoamericano y Estado de Bienestar.",
    vocabulario: [
      { termino: "Totalitarismo", definicion: "Régimen de partido único, líder absoluto, propaganda total y terror estatal que suprime libertades.", ejemplo: "Nazismo en Alemania, fascismo en Italia y estalinismo en la URSS." },
      { termino: "Estado de Bienestar", definicion: "Modelo democrático donde el Estado interviene para impulsar empleo, obras públicas y seguridad social.", ejemplo: "Inspirado en el keynesianismo y el New Deal de EE. UU." },
    ],
    microTramo: {
      titulo: "Respuestas a la Gran Depresión",
      consigna: "Distingue las respuestas autoritarias (totalitarismos) de las democráticas intervencionistas (New Deal / Estado de Bienestar) y el populismo/ISI en América Latina.",
      contenido: "Chile fue uno de los países más golpeados por la caída del salitre en 1929 y respondió creando la CORFO en 1939.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Giro estatal en Chile (1939)",
      pasos: [
        "La crisis de 1929 desplomó las exportaciones chilenas de salitre y cobre.",
        "Para superar la vulnerabilidad externa se impulsó el modelo ISI.",
        "En 1939 se creó la CORFO para fomentar energía, acero e industria nacional.",
      ],
      errorFrecuente: "Confundir el Estado de Bienestar (democrático) con los regímenes totalitarios.",
    },
    tarjetas: [
      { frente: "¿Qué institución creó Chile en 1939 para impulsar la industrialización tras la crisis de 1929?", reverso: "La Corporación de Fomento de la Producción (CORFO)." },
      { frente: "¿Qué propuso el economista Keynes frente al desempleo masivo de los años 30?", reverso: "Aumentar el gasto público estatal en obras y empleo para reactivar la demanda." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes rasgos es propio de un régimen totalitario como el nazismo o el fascismo?",
      alternativas: [
        "Partido único, culto al líder, propaganda estatal y supresión de libertades civiles.",
        "Alternancia democrática libre y prensa independiente.",
        "Eliminación de toda policía y ejército.",
      ],
      correcta: "a",
      explicacion: "Los totalitarismos concentraron todo el poder político, cultural y policial en el partido único y su líder.",
    },
    practica: [
      {
        enunciado: "¿Qué política democrática aplicó Franklin D. Roosevelt en Estados Unidos frente a la Gran Depresión?",
        alternativas: ["El New Deal (inversión pública, regulación bancaria y empleo)", "El Pacto de Varsovia", "La proscripción de elecciones"],
        correcta: "a",
        explicacion: "El New Deal impulsó la intervención estatal dentro del marco democrático para reactivar la economía.",
        pistas: ["Fue una respuesta intervencionista dentro de la democracia estadounidense.", "Inspirada en ideas de reactivación del gasto público.", "Corresponde al New Deal."],
      },
      {
        enunciado: "¿Qué caracterizó a los populismos latinoamericanos de mediados del siglo XX (como Vargas, Cárdenas o Perón)?",
        alternativas: [
          "Liderazgo carismático, ampliación de derechos laborales y fomento de la industria nacional (ISI).",
          "Eliminación de todos los sindicatos obreros.",
          "Retorno al monopolio comercial español.",
        ],
        correcta: "a",
        explicacion: "Incorporaron a sectores populares urbanos e impulsaron industrialización sustitutiva de importaciones.",
        pistas: ["Combinaron movilización popular urbana con nacionalismo económico.", "Impulsaron leyes laborales y modelo ISI.", "Liderazgo carismático, derechos laborales e industria nacional."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué Chile fue uno de los países más golpeados del mundo por la crisis de 1929?",
        alternativas: [
          "Por su extrema dependencia de las exportaciones de salitre y cobre hacia mercados internacionales.",
          "Porque no tenía comercio exterior alguno.",
          "Porque estaba en guerra con Estados Unidos.",
        ],
        correcta: "a",
        explicacion: "La caída abrupta de la demanda mundial derrumbó las exportaciones mineras y el fisco chileno.",
      },
      {
        enunciado: "¿Qué principio económico del siglo XIX entró en crisis tras el crac de Wall Street de 1929?",
        alternativas: [
          "La idea liberal clásica de que el mercado se autorregula siempre sin intervención estatal.",
          "La existencia del comercio marítimo.",
          "El uso del dinero fiduciario.",
        ],
        correcta: "a",
        explicacion: "La prolongada recesión demostró la necesidad de regulación y políticas estatales contracíclicas.",
      },
      {
        enunciado: "A diferencia del totalitarismo, el Estado de Bienestar europeo de posguerra:",
        alternativas: [
          "Mantuvo elecciones libres, pluralismo político y libertades individuales junto a protección social.",
          "Prohibió todos los partidos opositores.",
          "Instauró campos de concentración.",
        ],
        correcta: "a",
        explicacion: "Combinó democracia representativa con derechos sociales (salud, educación y pensiones).",
      },
    ],
  },
  {
    oaId: "his-2m-oa4",
    codigo: "OA 4",
    titulo: "Segunda Guerra Mundial, ONU, DD. HH. y descolonización",
    modulo: "Módulo 1 · Siglo XX global",
    objetivo: "Evaluar las consecuencias de la Segunda Guerra Mundial: bipolaridad, declive europeo, ONU, Declaración Universal de DD. HH. y descolonización.",
    vocabulario: [
      { termino: "Descolonización", definicion: "Proceso por el cual territorios de Asia y África se independizaron de imperios europeos tras 1945.", ejemplo: "Independencia de India en 1947." },
      { termino: "Declaración Universal de DD. HH.", definicion: "Documento aprobado por la ONU en 1948 que proclama derechos inherentes a toda persona.", ejemplo: "Respuesta ética universal tras los horrores del Holocausto." },
    ],
    microTramo: {
      titulo: "El mundo después de 1945",
      consigna: "Asocia 1945 con cuatro giros: bipolaridad EE. UU.-URSS, declive europeo, creación de la ONU/DD. HH. y descolonización afroasiática.",
      contenido: "Los juicios de Núremberg y la Declaración de 1948 fijaron límites éticos y penales internacionales frente a crímenes de lesa humanidad.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · De 1945 a 1948",
      pasos: [
        "1945: Conferencias de Yalta y Potsdam, creación de la ONU.",
        "1945-1948: Juicios de Núremberg sancionan crímenes contra la humanidad.",
        "10 dic. 1948: Declaración Universal de los Derechos Humanos.",
      ],
      errorFrecuente: "Confundir la Sociedad de las Naciones (1919) con la ONU (1945) o situar la descolonización en América Latina.",
    },
    tarjetas: [
      { frente: "¿Qué dos superpotencias emergieron como líderes bipolares tras 1945?", reverso: "Estados Unidos y la Unión Soviética (URSS)." },
      { frente: "¿En qué continentes se desarrolló principalmente la descolonización posterior a 1945?", reverso: "En Asia y África." },
    ],
    diagnostico: {
      enunciado: "¿Qué organismo internacional nació en 1945 para preservar la paz y promover los Derechos Humanos reemplazando a la Sociedad de las Naciones?",
      alternativas: ["La Organización de las Naciones Unidas (ONU)", "La OTAN", "El Pacto de Varsovia"],
      correcta: "a",
      explicacion: "La ONU fue fundada en 1945 mediante la Carta de San Francisco.",
    },
    practica: [
      {
        enunciado: "¿Qué principio jurídico fundamental establecieron los Juicios de Núremberg tras la Segunda Guerra Mundial?",
        alternativas: [
          "La responsabilidad penal individual por genocidio y crímenes de lesa humanidad, incluso bajo órdenes estatales.",
          "La inmunidad absoluta de todos los dictadores.",
          "La abolición de todos los tratados internacionales.",
        ],
        correcta: "a",
        explicacion: "Sentaron la base del derecho penal internacional moderno frente a crímenes atroces.",
        pistas: ["Se juzgó a jerarcas nazis por el Holocausto y crímenes de guerra.", "Demostró que obedecer órdenes no excusa crímenes de lesa humanidad.", "Responsabilidad penal individual."],
      },
      {
        enunciado: "¿Por qué la Segunda Guerra Mundial aceleró la descolonización de Asia y África?",
        alternativas: [
          "Debilitó económica y militarmente a los imperios europeos y fortaleció el principio de autodeterminación de los pueblos.",
          "Aumentó el poder colonial de Alemania e Italia.",
          "Prohibió la formación de nuevos países.",
        ],
        correcta: "a",
        explicacion: "Europa agotada ya no pudo sostener sus imperios frente a los movimientos independentistas.",
        pistas: ["Reino Unido y Francia salieron muy debilitados tras 1945.", "La Carta de la ONU promovió la autodeterminación.", "Debilitó a Europa y fortaleció la autodeterminación."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué conferencia de 1955 reunió a países recién independizados de Asia y África para rechazar el colonialismo?",
        alternativas: ["Conferencia de Bandung", "Tratado de Ancón", "Congreso de Viena"],
        correcta: "a",
        explicacion: "Bandung dio impulso al Movimiento de Países No Alineados frente a los dos bloques.",
      },
      {
        enunciado: "¿Qué ocurrió territorialmente con Alemania tras las conferencias de Yalta y Potsdam de 1945?",
        alternativas: [
          "Fue dividida en zonas de ocupación aliadas que dieron paso a dos Estados (RFA y RDA).",
          "Se anexó toda Europa occidental.",
          "Permaneció unificada bajo el régimen nazi.",
        ],
        correcta: "a",
        explicacion: "La división de Alemania y Berlín se volvió el corazón geopolítico de la Guerra Fría.",
      },
      {
        enunciado: "¿En qué año aprobó la Asamblea General de la ONU la Declaración Universal de los Derechos Humanos?",
        alternativas: ["1948", "1914", "1989"],
        correcta: "a",
        explicacion: "Fue adoptada el 10 de diciembre de 1948 en París.",
      },
    ],
  },
  {
    oaId: "his-2m-oa7",
    codigo: "OA 7",
    titulo: "Democratización en Chile: voto femenino y cultura de masas",
    modulo: "Módulo 2 · Chile a mediados del siglo XX",
    objetivo: "Evaluar cómo la conquista del voto femenino, nuevos actores sociales y la cultura de masas ampliaron la democracia chilena a mediados del siglo XX.",
    vocabulario: [
      { termino: "MEMCh", definicion: "Movimiento Pro-Emancipación de las Mujeres de Chile fundado en 1935 (Elena Caffarena) por el sufragio y derechos femeninos.", ejemplo: "Clave en la conquista del voto pleno en 1949." },
      { termino: "Cédula única (1958)", definicion: "Papeleta electoral única estatal que aseguró el secreto del voto y frenó el cohecho.", ejemplo: "Permitió elecciones más libres en campos y ciudades." },
    ],
    microTramo: {
      titulo: "Ampliación ciudadana y cultura compartida",
      consigna: "Recuerda la secuencia: voto municipal femenino (1934), voto pleno femenino (1949), cédula única (1958) y sufragio universal (1970).",
      contenido: "Radio, cine, prensa masiva, deportes (Mundial 1962) y televisión integraron culturalmente al país junto a la expansión educativa.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Del cohecho a la cédula única",
      pasos: [
        "Antes de 1958 cada partido imprimía votos distintos y controlaba a votantes dependientes.",
        "La cédula única estatal de 1958 garantizó el voto secreto.",
        "Fortaleció la limpieza electoral y amplió la representación democrática.",
      ],
      errorFrecuente: "Creer que las mujeres votaron por primera vez en 1949 olvidando el voto municipal de 1934.",
    },
    tarjetas: [
      { frente: "¿En qué año se promulgó el voto femenino pleno para elecciones presidenciales y parlamentarias en Chile?", reverso: "En 1949 (ejercido por primera vez en la elección presidencial de 1952)." },
      { frente: "¿Qué reforma de 1970 completó el sufragio universal en Chile?", reverso: "El derecho a voto para mayores de 18 años y personas no alfabetizadas." },
    ],
    diagnostico: {
      enunciado: "¿Qué reforma electoral de 1958 protegió el secreto del sufragio y combatió eficazmente el cohecho en Chile?",
      alternativas: ["La instauración de la cédula única electoral", "El voto censitario de 1833", "La clausura de registros electorales"],
      correcta: "a",
      explicacion: "Una sola papeleta oficial estatal eliminó el control partidista directo sobre el voto.",
    },
    practica: [
      {
        enunciado: "¿Qué organización feminista liderada por Elena Caffarena jugó un rol protagónico en la conquista del voto femenino pleno en Chile?",
        alternativas: ["El MEMCh (Movimiento Pro-Emancipación de las Mujeres de Chile)", "La Sociedad de las Naciones", "La CORFO"],
        correcta: "a",
        explicacion: "El MEMCh articuló demandas de derechos civiles, laborales y políticos de las mujeres desde 1935.",
        pistas: ["Fue fundada en 1935 por mujeres de diversos sectores.", "Su sigla significa Movimiento Pro-Emancipación de las Mujeres de Chile.", "Es el MEMCh."],
      },
      {
        enunciado: "¿De qué manera contribuyó la expansión de la radio, el cine y la televisión (impulsada en el Mundial de 1962) a la sociedad chilena?",
        alternativas: [
          "Integró culturalmente a distintos sectores sociales y amplió el acceso masivo a información y debate público.",
          "Limitó la cultura exclusivamente a la élite rural.",
          "Eliminó por completo la educación pública.",
        ],
        correcta: "a",
        explicacion: "La cultura de masas conectó al país y fortaleció una esfera pública compartida.",
        pistas: ["Piensa en el alcance nacional de la radio y la TV.", "Permitió compartir noticias, música y debates.", "Integró culturalmente y amplió el debate público."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿En qué año obtuvieron las mujeres chilenas el derecho a votar en elecciones municipales?",
        alternativas: ["1934", "1970", "1833"],
        correcta: "a",
        explicacion: "En 1934 se aprobó el voto municipal femenino, ejercido por primera vez en 1935.",
      },
      {
        enunciado: "¿Qué presidente chileno impulsó la expansión educativa bajo el lema 'Gobernar es educar'?",
        alternativas: ["Pedro Aguirre Cerda", "José Joaquín Prieto", "Augusto Pinochet"],
        correcta: "a",
        explicacion: "El gobierno radical de Pedro Aguirre Cerda (1938-1941) priorizó liceos, escuelas técnicas y alfabetización.",
      },
      {
        enunciado: "¿Qué movimiento de 1967 reflejó el creciente protagonismo juvenil en la vida pública chilena?",
        alternativas: ["La Reforma Universitaria", "La batalla de Lircay", "El Tratado de Ancón"],
        correcta: "a",
        explicacion: "Estudiantes universitarios exigieron cogobierno, apertura social y modernización académica.",
      },
    ],
  },
  {
    oaId: "his-2m-oa8",
    codigo: "OA 8",
    titulo: "La Guerra Fría: mundo bipolar, amenaza nuclear y cultura",
    modulo: "Módulo 1 · Guerra Fría",
    objetivo: "Analizar la Guerra Fría como confrontación bipolar bajo amenaza nuclear y su expresión en política, ciencia, deporte y cultura.",
    vocabulario: [
      { termino: "Mundo bipolar", definicion: "División geopolítica e ideológica entre el bloque occidental (EE. UU.) y el bloque soviético (URSS).", ejemplo: "OTAN frente al Pacto de Varsovia." },
      { termino: "Carrera espacial", definicion: "Competencia tecnológica y propagandística entre la URSS y EE. UU. por dominar el espacio.", ejemplo: "Sputnik (1957), Gagarin (1961) y Apolo 11 (1969)." },
    ],
    microTramo: {
      titulo: "Dos bloques sin choque directo",
      consigna: "Compara ambos sistemas (capitalismo/OTAN vs. economía planificada/Varsovia) y recuerda que la rivalidad abarcó ciencia, deporte, cine y guerras locales.",
      contenido: "El Muro de Berlín (1961) simbolizó la división y la Crisis de los Misiles en Cuba (1962) fue el punto máximo de peligro nuclear.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Disuasión y conflictos locales",
      pasos: [
        "El temor a la destrucción nuclear evitó un choque directo entre EE. UU. y la URSS.",
        "Sin embargo, ambos apoyaron bandos opuestos en Corea y Vietnam.",
        "También compitieron en Juegos Olímpicos, cine y tecnología satelital.",
      ],
      errorFrecuente: "Creer que durante la Guerra Fría no hubo guerras con víctimas o confundir la OTAN con la ONU.",
    },
    tarjetas: [
      { frente: "¿Qué crisis de octubre de 1962 puso al mundo al borde de una guerra nuclear?", reverso: "La Crisis de los Misiles en Cuba." },
      { frente: "¿Qué alianza militar encabezó EE. UU. (1949) y cuál encabezó la URSS (1955)?", reverso: "EE. UU.: OTAN; URSS: Pacto de Varsovia." },
    ],
    diagnostico: {
      enunciado: "¿Por qué se denomina 'Guerra Fría' al enfrentamiento entre Estados Unidos y la URSS entre 1947 y 1991?",
      alternativas: [
        "Porque nunca llegaron a una guerra militar directa abierta entre ambas superpotencias por el riesgo nuclear.",
        "Porque solo ocurrió en zonas polares durante el invierno.",
        "Porque no existió rivalidad ideológica ni carrera armamentista.",
      ],
      correcta: "a",
      explicacion: "Se enfrentaron indirectamente en conflictos locales, diplomacia, ciencia y propaganda bajo disuasión nuclear.",
    },
    practica: [
      {
        enunciado: "¿Cuál de los siguientes hitos refleja cómo la Guerra Fría impactó la ciencia y la tecnología?",
        alternativas: [
          "El lanzamiento del Sputnik (1957), la llegada del Apolo 11 a la Luna (1969) y el origen de ARPANET.",
          "La invención de la imprenta de Gutenberg.",
          "La construcción de las pirámides de Egipto.",
        ],
        correcta: "a",
        explicacion: "La rivalidad estratégica impulsó gigantescas inversiones en satélites, cohetes y computación.",
        pistas: ["Busca avances espaciales e informáticos de 1957-1969.", "Sputnik y Apolo 11 son iconos de la carrera espacial.", "La primera opción."],
      },
      {
        enunciado: "¿Qué plan económico impulsó Estados Unidos tras 1947 para reconstruir Europa Occidental y contener el comunismo?",
        alternativas: ["El Plan Marshall", "El Pacto de Varsovia", "La Perestroika"],
        correcta: "a",
        explicacion: "El Plan Marshall inyectó capitales para reactivar las economías de Europa Occidental.",
        pistas: ["Llevaba el apellido del secretario de Estado estadounidense.", "Buscó reconstruir Europa Occidental tras la guerra.", "Fue el Plan Marshall."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué construcción levantada en 1961 simbolizó físicamente la división bipolar de Europa?",
        alternativas: ["El Muro de Berlín", "El Viaducto del Malleco", "La Muralla China"],
        correcta: "a",
        explicacion: "Separó Berlín Oriental y Occidental durante 28 años hasta su caída en 1989.",
      },
      {
        enunciado: "¿En qué escenarios asiáticos la Guerra Fría derivó en guerras locales sangrientas con intervención de superpotencias?",
        alternativas: ["Corea y Vietnam", "Suiza y Suecia", "Australia y Nueva Zelanda"],
        correcta: "a",
        explicacion: "Las guerras de Corea (1950-1953) y Vietnam (1955-1975) fueron conflictos calientes de la Guerra Fría.",
      },
      {
        enunciado: "¿Cómo se expresó la Guerra Fría en el ámbito deportivo internacional?",
        alternativas: [
          "Mediante boicots olímpicos (Moscú 1980 y Los Ángeles 1984) y uso propagandístico del medallero.",
          "Se suspendieron todos los deportes entre 1947 y 1991.",
          "Solo compitieron países sudamericanos.",
        ],
        correcta: "a",
        explicacion: "El deporte sirvió de vitrina política para exhibir supuesta superioridad ideológica.",
      },
    ],
  },
  {
    oaId: "his-2m-oa10",
    codigo: "OA 10",
    titulo: "América Latina en la Guerra Fría: revolución, reforma y dictaduras",
    modulo: "Módulo 1 · Guerra Fría",
    objetivo: "Caracterizar la tensión latinoamericana entre revolución y reforma, la Revolución Cubana, la influencia de EE. UU., las dictaduras militares y las violaciones a los DD. HH.",
    vocabulario: [
      { termino: "Doctrina de Seguridad Nacional", definicion: "Ideología anticomunista de la Guerra Fría que definió a disidentes políticos como 'enemigo interno'.", ejemplo: "Justificó golpes de Estado y terrorismo estatal en el Cono Sur." },
      { termino: "Operación Cóndor", definicion: "Red secreta de coordinación represiva entre dictaduras sudamericanas desde 1975.", ejemplo: "Persecución y asesinato transfronterizo de opositores exiliados." },
    ],
    microTramo: {
      titulo: "Polarización continental",
      consigna: "Conecta la Revolución Cubana (1959) con la respuesta dual de EE. UU. (Alianza para el Progreso + Doctrina de Seguridad Nacional) y la ola de dictaduras sudamericanas.",
      contenido: "Brasil, Paraguay, Uruguay, Chile y Argentina sufrieron golpes militares, supresión del Estado de Derecho y violaciones sistemáticas a los DD. HH.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Reforma versus revolución",
      pasos: [
        "Revolución Cubana (1959) inspiró movimientos de ruptura radical.",
        "Alianza para el Progreso (1961) promovió reformas moderadas para frenar revoluciones.",
        "Al agudizarse la polarización, golpes militares impusieron dictaduras en el Cono Sur.",
      ],
      errorFrecuente: "Pensar que la dictadura chilena fue un episodio aislado sin vínculo con el contexto latinoamericano de la Guerra Fría.",
    },
    tarjetas: [
      { frente: "¿Qué programa impulsó EE. UU. en 1961 para fomentar reformas sociales y evitar nuevas revoluciones como Cuba?", reverso: "La Alianza para el Progreso." },
      { frente: "¿Qué fue la Operación Cóndor?", reverso: "La coordinación secreta entre servicios de inteligencia de dictaduras sudamericanas para perseguir opositores fuera de sus fronteras." },
    ],
    diagnostico: {
      enunciado: "¿Qué concepto propio de la Doctrina de Seguridad Nacional redefinió el rol de las fuerzas armadas latinoamericanas en los años 60 y 70?",
      alternativas: [
        "La noción de 'enemigo interno' dirigida contra disidentes políticos e ideológicos.",
        "La desmilitarización completa del continente.",
        "El ingreso de América Latina al Pacto de Varsovia.",
      ],
      correcta: "a",
      explicacion: "Desplazó el foco desde fronteras externas hacia la persecución política interior.",
    },
    practica: [
      {
        enunciado: "¿Por qué la Revolución Cubana de 1959 marcó un punto de inflexión en la política latinoamericana?",
        alternativas: [
          "Instaló un gobierno socialista en el continente, polarizando el debate entre vía revolucionaria y vía reformista.",
          "Eliminó la influencia de Estados Unidos en todo el planeta.",
          "Restauró el virreinato colonial español.",
        ],
        correcta: "a",
        explicacion: "Inspiró movimientos de izquierda y detonó una fuerte reacción diplomática y militar anticomunista.",
        pistas: ["Ocurrió muy cerca de Estados Unidos en plena Guerra Fría.", "Desató la tensión entre reforma y revolución.", "Instaló un gobierno socialista y polarizó la región."],
      },
      {
        enunciado: "¿Qué países del Cono Sur sufrieron dictaduras militares con violaciones sistemáticas a los Derechos Humanos en las décadas de 1960 y 1970?",
        alternativas: [
          "Brasil, Paraguay, Uruguay, Chile y Argentina",
          "Costa Rica y Canadá",
          "Portugal y Suiza",
        ],
        correcta: "a",
        explicacion: "Una ola autoritaria cubrió casi todo el Cono Sur sudamericano durante la Guerra Fría.",
        pistas: ["Incluye a Chile y sus vecinos sudamericanos.", "Varios coordinaron la Operación Cóndor.", "Brasil, Paraguay, Uruguay, Chile y Argentina."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué diferencia fundamental existía entre los proyectos reformistas y los revolucionarios en América Latina de los años 60?",
        alternativas: [
          "Los reformistas buscaban cambios graduales dentro de la democracia; los revolucionarios planteaban una ruptura rápida del orden vigente.",
          "Los reformistas prohibían las elecciones.",
          "No existía ninguna diferencia entre ambos.",
        ],
        correcta: "a",
        explicacion: "Discrepaban tanto en el ritmo como en la vía institucional o armada de transformación social.",
      },
      {
        enunciado: "¿Qué rasgo compartieron las dictaduras militares del Cono Sur en el plano jurídico?",
        alternativas: [
          "Supresión del Estado de Derecho, censura y violación sistemática de Derechos Humanos.",
          "Fortalecimiento del Congreso y prensa totalmente libre.",
          "Abolición de los servicios de inteligencia.",
        ],
        correcta: "a",
        explicacion: "Clausuraron parlamentos, proscribieron partidos y cometieron desapariciones, torturas y ejecuciones.",
      },
      {
        enunciado: "¿Qué centro de formación militar estadounidense difundió tácticas contrainsurgentes y anticomunistas en oficiales latinoamericanos?",
        alternativas: ["La Escuela de las Américas", "La Conferencia de Bandung", "La CORFO"],
        correcta: "a",
        explicacion: "Formó a miles de militares de la región bajo la Doctrina de Seguridad Nacional.",
      },
    ],
  },
  {
    oaId: "his-2m-oa11",
    codigo: "OA 11",
    titulo: "Fin de la Guerra Fría, crisis de la URSS y mundo globalizado",
    modulo: "Módulo 1 · Guerra Fría",
    objetivo: "Analizar la crisis de la URSS, Perestroika y Glasnost, la caída del Muro de Berlín (1989), la disolución soviética (1991) y la globalización.",
    vocabulario: [
      { termino: "Perestroika", definicion: "Reforma de reestructuración económica impulsada por Gorbachov desde 1985 para modernizar la URSS.", ejemplo: "Introdujo mayor autonomía productiva y apertura parcial." },
      { termino: "Glasnost", definicion: "Política de transparencia informativa y apertura al debate público impulsada por Gorbachov.", ejemplo: "Permitió criticar a la burocracia y aceleró demandas democráticas." },
    ],
    microTramo: {
      titulo: "1985-1991: el fin bipolar",
      consigna: "Distingue Perestroika (economía) de Glasnost (transparencia) y recuerda la secuencia: Muro de Berlín (1989), reunificación alemana (1990) y disolución de la URSS (1991).",
      contenido: "Tras 1991 se aceleró la globalización económica y digital y el mundo transitó hacia un escenario multipolar.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Causas del colapso soviético",
      pasos: [
        "Estancamiento económico y baja productividad de la planificación central.",
        "Enorme carga financiera del gasto militar y la guerra de Afganistán.",
        "Reformas de Gorbachov abrieron demandas de libertad que disolvieron la URSS en 15 repúblicas.",
      ],
      errorFrecuente: "Creer que Gorbachov quería disolver la URSS o que la URSS desapareció el mismo día que cayó el Muro de Berlín.",
    },
    tarjetas: [
      { frente: "¿En qué año cayó el Muro de Berlín y en qué año se disolvió la URSS?", reverso: "Muro de Berlín: noviembre de 1989; disolución de la URSS: diciembre de 1991." },
      { frente: "¿Qué diferencia hay entre Perestroika y Glasnost?", reverso: "Perestroika = reestructuración económica; Glasnost = transparencia y libertad informativa." },
    ],
    diagnostico: {
      enunciado: "¿Qué líder soviético impulsó la Perestroika y la Glasnost a partir de 1985?",
      alternativas: ["Mijaíl Gorbachov", "Iósif Stalin", "Nikita Jrushchov"],
      correcta: "a",
      explicacion: "Gorbachov lideró el intento de reformar y modernizar el sistema soviético.",
    },
    practica: [
      {
        enunciado: "¿Qué ocurrió geopolíticamente con Alemania un año después de la caída del Muro de Berlín?",
        alternativas: [
          "Se reunificó pacíficamente en octubre de 1990 en un solo Estado alemán.",
          "Se dividió en cuatro nuevos países.",
          "Ingresó al Pacto de Varsovia.",
        ],
        correcta: "a",
        explicacion: "La República Democrática Alemana y la República Federal se integraron en octubre de 1990.",
        pistas: ["El muro cayó en noviembre de 1989.", "Al año siguiente (1990) ambos lados volvieron a ser un solo país.", "Reunificación pacífica en octubre de 1990."],
      },
      {
        enunciado: "¿Qué proceso económico y tecnológico se aceleró globalmente tras el término de la Guerra Fría?",
        alternativas: [
          "La globalización comercial, financiera y digital junto a tratados de libre comercio.",
          "El cierre total de las fronteras comerciales del mundo.",
          "El retorno generalizado al sistema feudal.",
        ],
        correcta: "a",
        explicacion: "El fin de los bloques facilitó cadenas globales de suministro, expansión de internet y comercio internacional.",
        pistas: ["Piensa en internet, tratados de libre comercio e interconexión mundial.", "Es la marca económica de los años 90 y el siglo XXI.", "Globalización comercial, financiera y digital."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿En cuántas repúblicas independientes se disolvió formalmente la Unión Soviética en diciembre de 1991?",
        alternativas: ["15 repúblicas (incluyendo Rusia, Ucrania y países bálticos)", "2 repúblicas", "50 estados"],
        correcta: "a",
        explicacion: "Las 15 repúblicas constituyentes declararon su soberanía poniendo fin a la URSS.",
      },
      {
        enunciado: "¿Qué conflicto militar de los años 80 desgastó gravemente las finanzas y la moral del ejército soviético?",
        alternativas: ["La invasión soviética de Afganistán (1979-1989)", "La Guerra del Pacífico", "La Guerra de Corea"],
        correcta: "a",
        explicacion: "Una década de guerra en Afganistán agotó recursos económicos y respaldo interno en la URSS.",
      },
      {
        enunciado: "¿Cómo evolucionó el equilibrio de poder global desde los años 90 hasta el siglo XXI?",
        alternativas: [
          "De un predominio inicial estadounidense hacia un mundo crecientemente multipolar (con polos como China y la UE).",
          "Regresó al Imperio otomano.",
          "Desaparecieron todos los Estados nacionales.",
        ],
        correcta: "a",
        explicacion: "El ascenso económico de China, la Unión Europea y potencias emergentes configuró un escenario multipolar.",
      },
    ],
  },
  {
    oaId: "his-2m-oa12",
    codigo: "OA 12",
    titulo: "Pobreza, migración campo-ciudad y transformaciones urbanas",
    modulo: "Módulo 2 · Chile a mediados del siglo XX",
    objetivo: "Caracterizar la pobreza y precariedad del Chile de mediados del siglo XX, la migración campo-ciudad, la segregación urbana y las políticas sociales.",
    vocabulario: [
      { termino: "Poblaciones callampa", definicion: "Asentamientos periféricos precarios surgidos rápidamente sin agua potable ni alcantarillado a mediados del siglo XX.", ejemplo: "Reflejaron el déficit habitacional ante la migración campo-ciudad." },
      { termino: "Segregación socioespacial", definicion: "Separación geográfica de la ciudad según nivel de ingresos, concentrando pobreza en periferias.", ejemplo: "Expansión periférica popular frente a barrios acomodados del oriente." },
    ],
    microTramo: {
      titulo: "Un Chile que se volvió urbano",
      consigna: "Conecta el estancamiento rural con la llegada masiva a ciudades, las tomas de terreno (La Victoria 1957) y respuestas como el SNS (1952) y el MINVU (1965).",
      contenido: "Las políticas de salud, nutrición y vivienda social mejoraron indicadores vitales, aunque la segregación urbana dejó huellas duraderas.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Toma de La Victoria (1957)",
      pasos: [
        "Familias hacinadas del Zanjón de la Aguada ocuparon organizadamente terrenos al sur de Santiago.",
        "Visibilizaron la emergencia habitacional frente al Estado.",
        "Consolidaron a los pobladores como un nuevo actor social organizado.",
      ],
      errorFrecuente: "Separar el déficit habitacional urbano de la crisis del campo tradicional.",
    },
    tarjetas: [
      { frente: "¿Qué institución creada en 1952 ayudó a reducir drásticamente la mortalidad infantil en Chile?", reverso: "El Servicio Nacional de Salud (SNS) junto a programas de vacunación y entrega de leche." },
      { frente: "¿Qué buscó el programa 'Operación Sitio' en la década de 1960?", reverso: "Entregar terrenos urbanizados con servicios básicos para enfrentar el déficit habitacional." },
    ],
    diagnostico: {
      enunciado: "¿Qué proceso demográfico agravó el déficit habitacional y dio origen a las 'poblaciones callampa' en Chile a mediados del siglo XX?",
      alternativas: [
        "La masiva migración campo-ciudad.",
        "La emigración de toda la población urbana hacia la Patagonia.",
        "La prohibición estatal de construir viviendas.",
      ],
      correcta: "a",
      explicacion: "Las ciudades crecieron mucho más rápido que su capacidad de ofrecer viviendas y servicios básicos.",
    },
    practica: [
      {
        enunciado: "¿Qué factores impulsaron a miles de familias campesinas chilenas a migrar a ciudades como Santiago, Valparaíso y Concepción?",
        alternativas: [
          "Estancamiento y bajos salarios rurales junto a la búsqueda de empleo industrial, servicios y educación urbana.",
          "La desaparición total de la agricultura en el Valle Central.",
          "Una ley que prohibía vivir en el campo.",
        ],
        correcta: "a",
        explicacion: "Se combinaron factores de expulsión rural con factores de atracción urbana e industrial.",
        pistas: ["Piensa en lo que faltaba en el campo y lo que ofrecía la ciudad.", "El modelo ISI creaba empleos fabriles y escuelas urbanas.", "Estancamiento rural + búsqueda de empleo y educación urbana."],
      },
      {
        enunciado: "¿Qué significado histórico tuvo la toma organizada de la población La Victoria en 1957?",
        alternativas: [
          "Consolidó el movimiento organizado de pobladores exigiendo el derecho a una vivienda digna.",
          "Puso fin inmediato a la migración campo-ciudad.",
          "Fue un proyecto inmobiliario de lujo.",
        ],
        correcta: "a",
        explicacion: "Demostró la capacidad organizativa de las familias sin casa para presionar por políticas habitacionales.",
        pistas: ["Fue liderada por familias del Zanjón de la Aguada.", "Impulsó el protagonismo social de los pobladores.", "Consolidó el movimiento de pobladores por vivienda digna."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué ministerio fue creado en 1965 para coordinar de manera permanente las políticas habitacionales y urbanas?",
        alternativas: ["El Ministerio de Vivienda y Urbanismo (MINVU)", "El Ministerio de Minería exclusivamente", "La Sociedad de las Naciones"],
        correcta: "a",
        explicacion: "El MINVU institucionalizó la planificación urbana y la construcción de viviendas sociales.",
      },
      {
        enunciado: "¿Qué indicador de precariedad era especialmente grave en el Chile de 1950 antes de la expansión del SNS?",
        alternativas: ["Alta mortalidad infantil y desnutrición", "Exceso de vivienda desocupada en periferias", "Sobreoferta de alcantarillado rural"],
        correcta: "a",
        explicacion: "La desnutrición y falta de higiene provocaban altas tasas de mortalidad infantil que luego bajaron con políticas sanitarias.",
      },
      {
        enunciado: "¿Qué proceso impulsado en los años 60 y 70 buscó modernizar el campo y reducir la desigualdad rural?",
        alternativas: ["La Reforma Agraria y la sindicalización campesina", "La Guerra del Pacífico", "El sufragio censitario"],
        correcta: "a",
        explicacion: "Buscó redistribuir tierras improductivas e incorporar derechos laborales en el mundo rural.",
      },
    ],
  },
  {
    oaId: "his-2m-oa15",
    codigo: "OA 15",
    titulo: "El quiebre de la democracia en 1973 e interpretaciones",
    modulo: "Módulo 3 · Quiebre democrático y dictadura",
    objetivo: "Analizar y comparar críticamente distintas interpretaciones historiográficas sobre el golpe de Estado de 1973 y el quiebre democrático.",
    vocabulario: [
      { termino: "Interpretación historiográfica", definicion: "Explicación fundada en fuentes con la que un historiador pondera las causas de un proceso.", ejemplo: "Enfoques que priorizan polarización interna versus presión externa." },
      { termino: "Multicausalidad", definicion: "Principio histórico según el cual los grandes quiebres resultan de múltiples factores convergentes.", ejemplo: "Crisis económica + polarización política + Guerra Fría en 1973." },
    ],
    microTramo: {
      titulo: "Comparar fuentes con rigor",
      consigna: "Distingue siempre entre explicar las causas históricas de 1973 y justificar el quiebre democrático; contrasta factores internos y externos.",
      contenido: "Polarización de tres tercios sin pactos, inflación y paros, choque institucional e intervención estadounidense confluyeron en 1973.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Contraste de dos lecturas",
      pasos: [
        "Lectura A enfatiza el financiamiento encubierto de EE. UU. en la Guerra Fría.",
        "Lectura B enfatiza la falta de acuerdos democráticos entre los partidos chilenos.",
        "El análisis crítico evalúa las evidencias de ambas e integra la multicausalidad.",
      ],
      errorFrecuente: "Reducir el quiebre de 1973 a una sola causa simple o confundir explicación con justificación.",
    },
    tarjetas: [
      { frente: "¿Qué tres grandes factores suelen cruzar las interpretaciones multicausales sobre 1973?", reverso: "Polarización político-institucional interna, crisis económica/social e intervención externa en el marco de la Guerra Fría." },
      { frente: "¿Por qué explicar una causa histórica no equivale a justificar un golpe de Estado?", reverso: "Explicar reconstruye factores con evidencias; justificar implica aprobar moral o políticamente el quiebre democrático." },
    ],
    diagnostico: {
      enunciado: "¿Por qué existen diversas interpretaciones historiográficas sobre el golpe de Estado del 11 de septiembre de 1973?",
      alternativas: [
        "Porque distintos historiadores ponderan con diferente peso factores internos, económicos y externos según sus fuentes y preguntas.",
        "Porque no existe ningún documento ni archivo sobre 1973.",
        "Porque la historia no admite comparación de fuentes.",
      ],
      correcta: "a",
      explicacion: "Los procesos históricos complejos admiten interpretaciones diversas sustentadas en evidencias verificables.",
    },
    practica: [
      {
        enunciado: "Un historiador cita documentos desclasificados de Washington que muestran financiamiento encubierto a paros y prensa opositora en 1972-1973. ¿Qué factor está destacando?",
        alternativas: [
          "El factor externo ligado a la Guerra Fría y la influencia de Estados Unidos.",
          "Exclusivamente el clima agrícola del valle central.",
          "La crisis económica de 1929.",
        ],
        correcta: "a",
        explicacion: "Destaca la dimensión geopolítica internacional de la Guerra Fría sobre la política chilena.",
        pistas: ["Observa el origen de los documentos citados (Washington).", "Corresponde a intervención externa en la Guerra Fría.", "Factor externo ligado a la Guerra Fría."],
      },
      {
        enunciado: "¿Qué evidencia suelen citar las interpretaciones centradas en la responsabilidad política interna previa a 1973?",
        alternativas: [
          "La polarización rígida de proyectos excluyentes y el choque abierto entre Ejecutivo, Congreso y Poder Judicial.",
          "La caída del Muro de Berlín en 1989.",
          "La fundación de la Universidad de Chile en 1842.",
        ],
        correcta: "a",
        explicacion: "Muestran la erosión de los acuerdos democráticos y de la convivencia institucional interna.",
        pistas: ["Busca tensiones dentro del propio sistema político chileno en 1970-1973.", "Incluye falta de pactos entre poderes del Estado.", "Polarización rígida y choque entre poderes."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué fenómenos económicos agravaron la tensión social en Chile durante 1972 y 1973?",
        alternativas: [
          "Alta inflación, desabastecimiento, mercado negro y paralizaciones gremiales.",
          "Deflación prolongada y cierre total del comercio mundial por la Primera Guerra.",
          "Superávit salitrero de 1885.",
        ],
        correcta: "a",
        explicacion: "La crisis económica cotidiana intensificó el enfrentamiento entre partidarios y opositores del gobierno.",
      },
      {
        enunciado: "¿Cuál es la actitud más rigurosa al comparar dos fuentes historiográficas discrepantes?",
        alternativas: [
          "Identificar la tesis y evidencias de cada autor y valorar una explicación multicausal.",
          "Descartar ambas fuentes sin leerlas.",
          "Aceptar sin verificar solo la que confirma la opinión previa.",
        ],
        correcta: "a",
        explicacion: "El método histórico contrasta argumentos y pruebas para lograr una comprensión profunda.",
      },
      {
        enunciado: "¿Qué consenso cívico fundamental deja el estudio del quiebre de 1973 para el Chile actual?",
        alternativas: [
          "Que las crisis políticas deben resolverse siempre por vías democráticas, institucionales y pacíficas.",
          "Que el diálogo político es innecesario en democracia.",
          "Que las elecciones no resuelven conflictos.",
        ],
        correcta: "a",
        explicacion: "Resguardar los canales democráticos evita la violencia y la pérdida de libertades.",
      },
    ],
  },
  {
    oaId: "his-2m-oa16",
    codigo: "OA 16",
    titulo: "Supresión del Estado de Derecho y defensa de los DD. HH.",
    modulo: "Módulo 3 · Quiebre democrático y dictadura",
    objetivo: "Explicar la supresión del Estado de Derecho y violaciones sistemáticas a los DD. HH. en dictadura, valorando las instituciones que defendieron a las víctimas.",
    vocabulario: [
      { termino: "Vicaría de la Solidaridad", definicion: "Institución creada en 1976 por el Arzobispado de Santiago que defendió legalmente y documentó casos de víctimas de la dictadura.", ejemplo: "Presentó miles de recursos de amparo y preservó un archivo clave." },
      { termino: "Informes Rettig y Valech", definicion: "Comisiones oficiales democráticas que acreditaron muertos/desaparecidos (1991) y prisión política/tortura (2004/2011).", ejemplo: "Establecieron la verdad estatal sobre violaciones sistemáticas." },
    ],
    microTramo: {
      titulo: "Estado de Derecho y solidaridad",
      consigna: "Identifica cómo se suprimió el Estado de Derecho (cierre del Congreso, censura, DINA/CNI) y qué rol cumplieron Comité Pro Paz, Vicaría y familiares.",
      contenido: "Las violaciones fueron sistemáticas porque respondieron a organismos estatales con recursos públicos y centros clandestinos.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Archivo de la Vicaría",
      pasos: [
        "Los abogados presentaban recursos de amparo documentando fecha, lugar y testigos de cada detención.",
        "Aunque los tribunales de la época casi siempre los rechazaban, quedó prueba escrita inmediata.",
        "En democracia ese archivo permitió juicios y comisiones de verdad.",
      ],
      errorFrecuente: "Confundir el Informe Rettig (fallecidos/desaparecidos) con el Informe Valech (prisión política y tortura).",
    },
    tarjetas: [
      { frente: "¿Qué organismo ecuménico creado en octubre de 1973 precedió a la Vicaría de la Solidaridad?", reverso: "El Comité Pro Paz (Comité de Cooperación para la Paz en Chile)." },
      { frente: "¿Por qué se califican como 'sistemáticas' las violaciones a los DD. HH. de 1973-1990?", reverso: "Porque fueron ejecutadas de forma organizada mediante aparatos estatales (DINA, CNI) y centros secretos." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de las siguientes medidas evidencia la supresión del Estado de Derecho tras el golpe de 1973?",
      alternativas: [
        "La clausura del Congreso Nacional, proscripción de partidos políticos y censura de prensa.",
        "La aprobación de la cédula única electoral en 1958.",
        "La creación del Ministerio de Vivienda en 1965.",
      ],
      correcta: "a",
      explicacion: "Eliminó la separación de poderes, el pluralismo político y las libertades públicas básicas.",
    },
    practica: [
      {
        enunciado: "¿Qué institución creada por el Arzobispado de Santiago en 1976 prestó defensa jurídica, apoyo médico y registro documental a víctimas de la dictadura?",
        alternativas: ["La Vicaría de la Solidaridad", "La DINA", "La CORFO"],
        correcta: "a",
        explicacion: "Impulsada por el cardenal Raúl Silva Henríquez, continuó y amplió la obra del Comité Pro Paz.",
        pistas: ["Dependía del Arzobispado de Santiago tras disolverse el Comité Pro Paz.", "Llevó la defensa legal y un valioso archivo.", "La Vicaría de la Solidaridad."],
      },
      {
        enunciado: "¿Qué diferenció el trabajo de la Comisión Rettig (1991) del trabajo de la Comisión Valech (2004)?",
        alternativas: [
          "Rettig acreditó detenidos desaparecidos y ejecutados políticos; Valech acreditó víctimas de prisión política y tortura.",
          "Rettig investigó solo temas económicos y Valech solo elecciones.",
          "Ambos fueron realizados durante la dictadura en 1975.",
        ],
        correcta: "a",
        explicacion: "Ambas comisiones de verdad complementaron el reconocimiento oficial de las distintas víctimas.",
        pistas: ["Rettig fue en 1991 (gobierno de Aylwin) y Valech en 2004 (gobierno de Lagos).", "Uno abordó fallecidos/desaparecidos y el otro sobrevivientes de tortura.", "La primera opción."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué organismos represivos operaron centros secretos de detención y persecución política durante la dictadura militar?",
        alternativas: ["La DINA (1974-1977) y posteriormente la CNI (1977-1990)", "El MEMCh y la FECh", "La CORVI y el SNS"],
        correcta: "a",
        explicacion: "Fueron las policías políticas creadas por la Junta Militar para reprimir a la oposición.",
      },
      {
        enunciado: "¿Qué rol cumplieron las Agrupaciones de Familiares de Detenidos Desaparecidos (AFDD) y organismos civiles como CODEPU?",
        alternativas: [
          "Denunciaron las violaciones, buscaron incansablemente a las víctimas y mantuvieron viva la demanda de verdad y justicia.",
          "Apoyaron la censura de prensa.",
          "Dirigieron las privatizaciones económicas.",
        ],
        correcta: "a",
        explicacion: "Fueron actores éticos y ciudadanos centrales en la defensa de la dignidad humana.",
      },
      {
        enunciado: "¿Qué herramienta jurídica presentaban reiteradamente los abogados de DD. HH. para exigir que un detenido apareciera ante un juez?",
        alternativas: ["El recurso de amparo", "El arancel aduanero", "La ley periódica"],
        correcta: "a",
        explicacion: "El recurso de amparo busca proteger la libertad e integridad física frente a detenciones arbitrarias.",
      },
    ],
  },
  {
    oaId: "his-2m-oa17",
    codigo: "OA 17",
    titulo: "Implantación del modelo neoliberal en Chile",
    modulo: "Módulo 3 · Quiebre democrático y dictadura",
    objetivo: "Caracterizar el modelo neoliberal implementado en dictadura y evaluar sus consecuencias económicas y sociales.",
    vocabulario: [
      { termino: "Estado subsidiario", definicion: "Principio según el cual el Estado solo interviene donde los privados no pueden o no quieren actuar.", ejemplo: "Reemplazó al Estado empresario del modelo ISI." },
      { termino: "Plan Laboral (1979)", definicion: "Reforma laboral que flexibilizó contratos y despidos y limitó la negociación colectiva y la huelga.", ejemplo: "Debilitó el poder negociador de los sindicatos." },
    ],
    microTramo: {
      titulo: "Mercado, privatizaciones y balance social",
      consigna: "Identifica las reformas (privatizaciones, rebaja arancelaria, AFP, Isapres, Plan Laboral) y pondera tanto crecimiento exportador como desigualdad y crisis de 1982.",
      contenido: "CODELCO permaneció estatal; la recesión de 1982 disparó el desempleo y obligó al Estado a rescatar bancos privados.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Apertura comercial",
      pasos: [
        "Rebajar aranceles abarató bienes importados y diversificó exportaciones (fruta, salmón, celulosa).",
        "Al mismo tiempo, muchas industrias manufactureras locales no resistieron la competencia y cerraron.",
        "Un balance histórico riguroso considera ambos efectos.",
      ],
      errorFrecuente: "Creer que CODELCO fue privatizada o que el modelo funcionó sin crisis severas como la de 1982.",
    },
    tarjetas: [
      { frente: "¿Qué sistema de pensiones se introdujo en Chile en 1980?", reverso: "El sistema de capitalización individual administrado por privadas (AFP)." },
      { frente: "¿Qué gran empresa estatal minera NO fue privatizada durante la dictadura?", reverso: "CODELCO (Corporación Nacional del Cobre)." },
    ],
    diagnostico: {
      enunciado: "¿Qué cambio fundamental introdujo el modelo neoliberal en Chile respecto del rol del Estado desde 1975?",
      alternativas: [
        "Pasó de un Estado empresario e industrializador (ISI) a un Estado subsidiario que priorizó al libre mercado y privatizó empresas públicas.",
        "Nacionalizó todos los bancos y comercios privados.",
        "Elevó los aranceles al 200 % para cerrar el comercio exterior.",
      ],
      correcta: "a",
      explicacion: "Redujo el tamaño del aparato productivo estatal y entregó al mercado la asignación principal de recursos.",
    },
    practica: [
      {
        enunciado: "¿Qué efecto principal produjo el Plan Laboral de 1979 sobre las relaciones de trabajo en Chile?",
        alternativas: [
          "Flexibilizó contrataciones y despidos, restringiendo el alcance de la huelga y la negociación colectiva.",
          "Implantó negociación ramal obligatoria con control sindical estatal.",
          "Eliminó completamente el trabajo asalariado privado.",
        ],
        correcta: "a",
        explicacion: "Reconfiguró el mercado laboral disminuyendo el peso colectivo de los sindicatos.",
        pistas: ["Fue parte de las 'modernizaciones' neoliberales de fines de los 70.", "Buscó flexibilizar el mercado laboral y acotar huelgas.", "Flexibilizó despidos y restringió negociación y huelga."],
      },
      {
        enunciado: "¿Qué ocurrió en Chile durante la crisis económica de 1982?",
        alternativas: [
          "Quebraron bancos privados, el PIB cayó fuertemente, el desempleo superó el 20 % y el Estado debió rescatar al sistema financiero.",
          "El desempleo bajó a 0 % en todo el país.",
          "Se creó el modelo ISI y la CORFO.",
        ],
        correcta: "a",
        explicacion: "La crisis de 1982 reveló vulnerabilidades del endeudamiento privado y detonó el descontento social.",
        pistas: ["Fue una recesión muy severa que dio paso al PEM y POJH.", "El Estado intervino para salvar a la banca.", "Quiebras bancarias, alto desempleo y rescate estatal."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué reformas en salud y educación aplicó la dictadura en la década de 1980?",
        alternativas: [
          "Creación de Isapres, municipalización de escuelas públicas y sistema de subvención a colegios particulares.",
          "Creación del Servicio Nacional de Salud en 1952.",
          "Gratuidad universitaria universal estatal.",
        ],
        correcta: "a",
        explicacion: "Introdujo competencia privada y descentralización municipal en servicios sociales.",
      },
      {
        enunciado: "¿Qué sector productivo se expandió con fuerza gracias a la apertura comercial desde mediados de los años 80?",
        alternativas: [
          "Las exportaciones de fruta, salmón, celulosa, vino y cobre.",
          "La exportación de salitre natural hacia Alemania.",
          "La fabricación de locomotoras a vapor.",
        ],
        correcta: "a",
        explicacion: "La economía diversificó sus exportaciones de recursos naturales hacia mercados globales.",
      },
      {
        enunciado: "¿Qué programas de empleo de emergencia con salarios mínimos creó el régimen tras la cesantía de 1982?",
        alternativas: ["PEM y POJH", "Plan Marshall y COMECON", "CORVI y SNS"],
        correcta: "a",
        explicacion: "El Programa de Empleo Mínimo (PEM) y el Programa Ocupacional para Jefes de Hogar (POJH) paliaron parcialmente la cesantía extrema.",
      },
    ],
  },
  {
    oaId: "his-2m-oa19",
    codigo: "OA 19",
    titulo: "Recuperación de la democracia en la década de 1980",
    modulo: "Módulo 3 · Retorno a la democracia",
    objetivo: "Explicar los factores que permitieron recuperar la democracia en los años 80: crisis económica, protestas, rearticulación política, Iglesia y comunidad internacional.",
    vocabulario: [
      { termino: "Acuerdo Nacional (1985)", definicion: "Pacto promovido por la Iglesia Católica que reunió a partidos diversos por una transición pacífica a la democracia.", ejemplo: "Impulsado por el cardenal Juan Francisco Fresno." },
      { termino: "Concertación por el No", definicion: "Coalición de 17 partidos opositores que unió fuerzas para vencer en el plebiscito de 1988.", ejemplo: "Articuló apoderados de mesa y la Franja del No." },
    ],
    microTramo: {
      titulo: "Convergencia democrática",
      consigna: "Explica el retorno democrático sumando crisis de 1982, protestas desde 1983, reorganización partidaria, mediación eclesial y observación internacional.",
      contenido: "El plebiscito del 5 de octubre de 1988 rechazó la continuidad de Pinochet y abrió elecciones libres en diciembre de 1989.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · De la protesta al plebiscito",
      pasos: [
        "1983: Jornadas de Protesta Nacional rompen el silencio y el miedo.",
        "1985: Acuerdo Nacional abre diálogo amplio entre sectores políticos.",
        "1988: Inscripción masiva, Concertación por el No y triunfo electoral pacífico.",
      ],
      errorFrecuente: "Confundir el plebiscito de 1988 (Sí o No a Pinochet) con la elección presidencial de 1989.",
    },
    tarjetas: [
      { frente: "¿En qué fecha se realizó el plebiscito donde triunfó la opción No?", reverso: "El 5 de octubre de 1988." },
      { frente: "¿Qué sector laboral convocó la Primera Jornada de Protesta Nacional en mayo de 1983?", reverso: "La Confederación de Trabajadores del Cobre (CTC), sumando luego a pobladores, estudiantes y clase media." },
    ],
    diagnostico: {
      enunciado: "¿Qué acontecimiento económico detonó el descontento masivo que dio origen a las Jornadas de Protesta Nacional en 1983?",
      alternativas: ["La severa crisis económica de 1982", "El crac de Wall Street de 1929", "La Guerra del Pacífico"],
      correcta: "a",
      explicacion: "El desempleo masivo y quiebras de 1982 quebraron el respaldo social al régimen militar.",
    },
    practica: [
      {
        enunciado: "¿Qué papel clave desempeñó la Iglesia Católica chilena en el camino hacia el retorno democrático en 1985?",
        alternativas: [
          "Actuó como mediadora promoviendo el Acuerdo Nacional para la Transición a la Plena Democracia.",
          "Prohibió la inscripción electoral de los ciudadanos.",
          "Dirigió la campaña del Sí.",
        ],
        correcta: "a",
        explicacion: "El cardenal Fresno facilitó un espacio de diálogo amplio entre partidos democráticos de distinto signo.",
        pistas: ["Piensa en el rol mediador del cardenal Juan Francisco Fresno.", "Reunió a oposición y sectores de derecha democrática.", "Promovió el Acuerdo Nacional de 1985."],
      },
      {
        enunciado: "¿Qué decidió directamente la ciudadanía chilena en el plebiscito del 5 de octubre de 1988?",
        alternativas: [
          "Rechazar la continuidad de Augusto Pinochet por ocho años más, obligando a convocar elecciones libres en 1989.",
          "Elegir directamente a Patricio Aylwin como Presidente ese mismo día.",
          "Aprobar la Constitución de 1833.",
        ],
        correcta: "a",
        explicacion: "Al ganar el No (~55 %), el calendario constitucional abrió elecciones presidenciales y parlamentarias en diciembre de 1989.",
        pistas: ["Las opciones en la papeleta eran solo Sí o No.", "La elección presidencial vino al año siguiente.", "Rechazó la continuidad de Pinochet y abrió elecciones en 1989."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cómo contribuyó la comunidad internacional al proceso democrático chileno de 1988?",
        alternativas: [
          "Condenando violaciones a los DD. HH., presionando diplomáticamente y enviando observadores para resguardar elecciones limpias.",
          "Impidiendo la realización del plebiscito.",
          "Aislando a los partidos opositores.",
        ],
        correcta: "a",
        explicacion: "La presión externa y observación internacional dieron garantías clave de transparencia.",
      },
      {
        enunciado: "¿Qué estrategia resultó decisiva para que la oposición venciera en el plebiscito de 1988?",
        alternativas: [
          "Unirse en la Concertación por el No, promover la inscripción masiva y fiscalizar las mesas con apoderados.",
          "Llamar a no inscribirse ni votar.",
          "Dividirse en diecisiete campañas sin coordinación.",
        ],
        correcta: "a",
        explicacion: "La unidad opositora, la franja televisiva y el conteo paralelo aseguraron el triunfo pacífico.",
      },
      {
        enunciado: "¿Qué lema emblemático impulsaron organizaciones feministas chilenas como Mujeres por la Vida en los años 80?",
        alternativas: [
          "'Democracia en el país y en la casa'",
          "'Gobernar es educar'",
          "'Paz Armada'",
        ],
        correcta: "a",
        explicacion: "Vinculó la recuperación de la democracia política con la igualdad y no violencia en la vida cotidiana.",
      },
    ],
  },
  {
    oaId: "his-2m-oa20",
    codigo: "OA 20",
    titulo: "La transición a la democracia: acuerdos, reformas y reparación",
    modulo: "Módulo 3 · Retorno a la democracia",
    objetivo: "Analizar la transición democrática desde 1988: reformas constitucionales, tensiones cívico-militares, consenso democrático y políticas de reparación en DD. HH.",
    vocabulario: [
      { termino: "Enclaves autoritarios", definicion: "Mecanismos heredados de la Constitución de 1980 que limitaban la soberanía popular en los años 90.", ejemplo: "Senadores designados y vitalicios e inamovilidad de comandantes." },
      { termino: "Políticas de reparación", definicion: "Medidas estatales de verdad, salud (PRAIS), pensiones, educación y memoria para víctimas de DD. HH.", ejemplo: "Comisiones Rettig y Valech y Museo de la Memoria." },
    ],
    microTramo: {
      titulo: "Reconstruir instituciones y memoria",
      consigna: "Ubica las 54 reformas de 1989, la asunción de Aylwin (1990), las tensiones militares de los 90, las reformas de 2005 y las políticas de reparación en DD. HH.",
      contenido: "La transición consolidó el consenso en torno a la democracia representativa y eliminó progresivamente los enclaves autoritarios.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Reformas de 1989 y 2005",
      pasos: [
        "1989: 54 reformas consensuadas suavizaron la Constitución de 1980 y fortalecieron los tratados de DD. HH.",
        "1990-1998: persistieron tensiones cívico-militares ('ejercicio de enlace', 'boinazo').",
        "2005: se suprimieron senadores designados/vitalicios y se restituyó la autoridad presidencial sobre comandantes.",
      ],
      errorFrecuente: "Pensar que en marzo de 1990 quedaron eliminados de inmediato todos los enclaves de 1980.",
    },
    tarjetas: [
      { frente: "¿Qué reforma importante al artículo 5 constitucional se aprobó en el plebiscito de 1989?", reverso: "Estableció el deber del Estado de respetar y promover los derechos garantizados por los tratados internacionales vigentes." },
      { frente: "¿Qué enclaves autoritarios eliminó la reforma constitucional de 2005 bajo Ricardo Lagos?", reverso: "Los senadores designados y vitalicios y la inamovilidad de los comandantes en jefe." },
    ],
    diagnostico: {
      enunciado: "¿Quién asumió en marzo de 1990 como el primer Presidente electo democráticamente tras 17 años de dictadura?",
      alternativas: ["Patricio Aylwin Azócar", "Eduardo Frei Montalva", "Arturo Alessandri"],
      correcta: "a",
      explicacion: "Patricio Aylwin venció en diciembre de 1989 y encabezó el primer gobierno de la transición.",
    },
    practica: [
      {
        enunciado: "¿Qué reflejaron episodios como el 'ejercicio de enlace' (1990) y el 'boinazo' (1993) durante los primeros años de transición?",
        alternativas: [
          "Las persistentes tensiones cívico-militares mientras Augusto Pinochet seguía como Comandante en Jefe del Ejército.",
          "La disolución inmediata de las Fuerzas Armadas en 1990.",
          "Un conflicto fronterizo con Bolivia.",
        ],
        correcta: "a",
        explicacion: "Fueron demostraciones de fuerza militar ante investigaciones judiciales y financieras en los años 90.",
        pistas: ["Ocurrieron durante el gobierno de Patricio Aylwin.", "Involucraron acuartelamientos y presencia militar armada en Santiago.", "Reflejaron las tensiones cívico-militares."],
      },
      {
        enunciado: "¿Cuál de las siguientes medidas forma parte de las políticas de reparación en Derechos Humanos implementadas en democracia?",
        alternativas: [
          "Comisiones de verdad (Rettig y Valech), programa de salud PRAIS, becas educativas y sitios de memoria.",
          "La clausura del Congreso Nacional.",
          "La imposición del toque de queda.",
        ],
        correcta: "a",
        explicacion: "Combinaron verdad oficial, reparación material/sanitaria, justicia y memoria histórica.",
        pistas: ["Busca medidas estatales orientadas a las víctimas y sus familias.", "Incluye PRAIS, informes oficiales y el Museo de la Memoria.", "La primera opción."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué caracterizó a la llamada 'democracia de los acuerdos' durante la década de 1990?",
        alternativas: [
          "La búsqueda de consensos negociados entre gobierno y oposición para aprobar reformas tributarias, sociales e institucionales.",
          "La prohibición de debatir leyes en el Parlamento.",
          "El gobierno por decreto sin Congreso.",
        ],
        correcta: "a",
        explicacion: "Buscó estabilidad política, reducción de la pobreza y reformas graduales mediante acuerdos parlamentarios.",
      },
      {
        enunciado: "¿Qué espacio inaugurado en 2010 busca visibilizar las violaciones a los DD. HH. de 1973-1990 para promover el 'Nunca Más'?",
        alternativas: ["El Museo de la Memoria y los Derechos Humanos", "La CORFO", "El Viaducto del Malleco"],
        correcta: "a",
        explicacion: "Preserva archivos, testimonios y memoria histórica al servicio de la educación en DD. HH.",
      },
      {
        enunciado: "¿Qué consenso político clave se consolidó a lo largo de la transición chilena?",
        alternativas: [
          "La valoración transversal de la democracia representativa, las elecciones libres y la alternancia pacífica.",
          "El rechazo a la separación de poderes.",
          "La eliminación de los partidos políticos.",
        ],
        correcta: "a",
        explicacion: "Los distintos sectores convergieron en resolver las disputas políticas dentro del cauce democrático.",
      },
    ],
  },
  {
    oaId: "his-2m-oa22",
    codigo: "OA 22",
    titulo: "Derechos Humanos: atributos, resguardo y grupos vulnerables",
    modulo: "Módulo 4 · Formación ciudadana y DD. HH.",
    objetivo: "Analizar los atributos esenciales de los Derechos Humanos, la institucionalidad que los resguarda y los grupos de especial protección.",
    vocabulario: [
      { termino: "Imprescriptibilidad", definicion: "Principio por el cual los crímenes graves contra los DD. HH. no caducan con el paso del tiempo.", ejemplo: "Pueden investigarse y juzgarse décadas después de cometidos." },
      { termino: "Interdependencia", definicion: "Vínculo entre derechos por el cual garantizar uno facilita ejercer los demás.", ejemplo: "Salud y alimentación adecuada permiten ejercer plenamente la educación." },
    ],
    microTramo: {
      titulo: "Principios e instituciones de resguardo",
      consigna: "Domina los cinco atributos (universalidad, inalienabilidad, indivisibilidad, interdependencia, imprescriptibilidad) y las instituciones nacionales e internacionales.",
      contenido: "Los grupos de especial protección (niñez, mujeres, personas mayores, discapacidad, pueblos indígenas, migrantes) reciben medidas reforzadas para asegurar igualdad real.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Interdependencia y accesibilidad",
      pasos: [
        "Una escuela construye rampas y materiales accesibles para estudiantes con discapacidad.",
        "Protege a un grupo de especial protección superando barreras estructurales.",
        "Garantizar accesibilidad hace efectivo el derecho a la educación y participación.",
      ],
      errorFrecuente: "Creer que los Derechos Humanos dependen de la nacionalidad o que los crímenes de lesa humanidad prescriben.",
    },
    tarjetas: [
      { frente: "¿Qué institución autónoma chilena promueve y protege los Derechos Humanos desde 2009?", reverso: "El Instituto Nacional de Derechos Humanos (INDH), junto a la Defensoría de la Niñez y los tribunales." },
      { frente: "¿Qué tribunal regional dicta sentencias vinculantes en América sobre vulneraciones a la Convención Americana de DD. HH.?", reverso: "La Corte Interamericana de Derechos Humanos (Corte IDH)." },
    ],
    diagnostico: {
      enunciado: "¿Qué atributo de los Derechos Humanos establece que pertenecen a todas las personas sin distinción de origen, género, edad o nacionalidad?",
      alternativas: ["Universalidad", "Opcionalidad", "Temporalidad limitada"],
      correcta: "a",
      explicacion: "La universalidad garantiza que los DD. HH. rigen para todo ser humano por igual.",
    },
    practica: [
      {
        enunciado: "Que no se pueda sacrificar la libertad de expresión a cambio de vivienda, porque todos los derechos tienen igual jerarquía, corresponde al atributo de:",
        alternativas: ["Indivisibilidad", "Prescripción", "Exclusividad estatal"],
        correcta: "a",
        explicacion: "La indivisibilidad afirma que derechos civiles, políticos, económicos y sociales forman un todo inseparable.",
        pistas: ["Significa que no se pueden dividir ni jerarquizar unos sobre otros.", "Todos valen por igual.", "Indivisibilidad."],
      },
      {
        enunciado: "¿Por qué la niñez, las personas con discapacidad y los pueblos indígenas son reconocidos como 'grupos de especial protección'?",
        alternativas: [
          "Porque enfrentan barreras o vulnerabilidades históricas que exigen medidas reforzadas para asegurar igualdad efectiva.",
          "Porque tienen menos derechos que el resto de la población.",
          "Porque no están cubiertos por la Constitución.",
        ],
        correcta: "a",
        explicacion: "Las medidas reforzadas compensan desigualdades estructurales y garantizan el ejercicio real de sus derechos.",
        pistas: ["No crean privilegios injustos, sino equidad ante barreras.", "Buscan asegurar igualdad efectiva.", "Enfrentan vulnerabilidades que requieren medidas reforzadas."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué significa que un crimen de lesa humanidad sea imprescriptible?",
        alternativas: [
          "Que no caduca con el paso del tiempo y puede ser investigado y juzgado en cualquier momento.",
          "Que no puede ser investigado por tribunales.",
          "Que caduca automáticamente a los cinco años.",
        ],
        correcta: "a",
        explicacion: "El derecho internacional impide que el paso del tiempo otorgue impunidad a crímenes atroces.",
      },
      {
        enunciado: "¿Cuál de las siguientes obligaciones corresponde al Estado frente a los Derechos Humanos?",
        alternativas: [
          "Respetar, proteger, garantizar y reparar frente a vulneraciones.",
          "Solo redactarlos sin aplicarlos.",
          "Concederlos únicamente a mayores de 25 años.",
        ],
        correcta: "a",
        explicacion: "El Estado tiene deberes negativos (no abusar) y positivos (garantizar condiciones y justicia).",
      },
      {
        enunciado: "¿Qué recurso constitucional en Chile permite acudir ante una Corte de Apelaciones frente a un acto arbitrario que vulnera garantías fundamentales?",
        alternativas: ["El recurso de protección", "El plebiscito municipal", "La ley de aranceles"],
        correcta: "a",
        explicacion: "El recurso de protección busca restablecer rápidamente el imperio del derecho ante actos ilegales o arbitrarios.",
      },
    ],
  },
  {
    oaId: "his-2m-oa25",
    codigo: "OA 25",
    titulo: "Diversidad social, dignidad humana y convivencia democrática",
    modulo: "Módulo 4 · Formación ciudadana y DD. HH.",
    objetivo: "Reconocer la diversidad inherente a las sociedades como manifestación de libertad y dignidad, rechazando toda discriminación arbitraria.",
    vocabulario: [
      { termino: "Discriminación arbitraria", definicion: "Trato desigual o exclusión injustificada que restringe derechos por origen, género, edad, religión o condición.", ejemplo: "Negar un empleo o matrícula por nacionalidad o discapacidad." },
      { termino: "Pluralismo democrático", definicion: "Convivencia respetuosa de diversas identidades, creencias y opiniones bajo el piso común de los DD. HH.", ejemplo: "Dialogar con argumentos sin descalificar al distinto." },
    ],
    microTramo: {
      titulo: "De los estereotipos a la inclusión",
      consigna: "Distingue estereotipo (imagen fija), prejuicio (juicio previo) y discriminación (acto que vulnera derechos); recuerda la Ley N.º 20.609.",
      contenido: "La diversidad expresa libertad y dignidad humana; el límite de la tolerancia son los discursos de odio y la violencia.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Detener el acoso por origen",
      pasos: [
        "Burlarse de un compañero migrante por su acento parte de un estereotipo y deriva en discriminación.",
        "Vulnera su dignidad y el derecho a una convivencia escolar segura.",
        "La respuesta democrática frena el acoso, activa protocolos y valora la interculturalidad.",
      ],
      errorFrecuente: "Creer que solo existe discriminación cuando hay agresión física o confundir tolerancia con indiferencia.",
    },
    tarjetas: [
      { frente: "¿Qué sanciona la Ley N.º 20.609 (Ley Antidiscriminación) en Chile?", reverso: "Actos de discriminación arbitraria por etnia, nacionalidad, sexo, orientación sexual, religión, edad, discapacidad o situación socioeconómica." },
      { frente: "¿Cuál es el límite ético y legal del pluralismo y la tolerancia democrática?", reverso: "Los discursos de odio, la incitación a la violencia y cualquier acto que vulnere los Derechos Humanos." },
    ],
    diagnostico: {
      enunciado: "Negar el arriendo de una vivienda a una familia únicamente por su nacionalidad o por tener hijos con discapacidad constituye:",
      alternativas: ["Discriminación arbitraria", "Pluralismo democrático", "Inclusión intercultural"],
      correcta: "a",
      explicacion: "Es una exclusión injustificada que vulnera la igualdad en dignidad y derechos.",
    },
    practica: [
      {
        enunciado: "¿Qué diferencia existe entre un estereotipo y un acto de discriminación arbitraria?",
        alternativas: [
          "El estereotipo es una imagen mental simplificada sobre un grupo; la discriminación es la conducta concreta que excluye o restringe derechos.",
          "Son exactamente lo mismo y nunca se relacionan.",
          "El estereotipo siempre está prohibido y la discriminación siempre es legal.",
        ],
        correcta: "a",
        explicacion: "Los estereotipos y prejuicios suelen alimentar conductas discriminatorias concretas.",
        pistas: ["Uno ocurre en las ideas/creencias y el otro en los actos concretos.", "La discriminación vulnera derechos de manera efectiva.", "Estereotipo = imagen mental; discriminación = conducta excluyente."],
      },
      {
        enunciado: "¿Por qué reconocer la diversidad social fortalece a una democracia?",
        alternativas: [
          "Porque expresa la libertad y dignidad de cada persona y enriquece la convivencia y las soluciones colectivas.",
          "Porque obliga a todas las personas a pensar exactamente igual.",
          "Porque elimina la necesidad de leyes comunes.",
        ],
        correcta: "a",
        explicacion: "La democracia pluralista valora las diferencias dentro de un marco compartido de respeto y derechos.",
        pistas: ["Asocia diversidad con libertad, empatía y creatividad colectiva.", "No busca homogeneizar pensamientos.", "Expresa libertad y dignidad y enriquece la convivencia."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué diferencia a la inclusión educativa de un enfoque meramente homogeneizador?",
        alternativas: [
          "Valora distintos ritmos de aprendizaje, culturas y capacidades eliminando barreras de acceso.",
          "Selecciona solo a estudiantes con características idénticas.",
          "Prohíbe el diálogo entre familias y escuela.",
        ],
        correcta: "a",
        explicacion: "La inclusión garantiza participación y aprendizaje respetando la diversidad del estudiantado.",
      },
      {
        enunciado: "¿Por qué los discursos que incitan al odio o a la violencia contra un grupo no están protegidos como simple 'opinión' democrática?",
        alternativas: [
          "Porque niegan la dignidad humana de otros y destruyen las bases de la convivencia democrática.",
          "Porque en democracia no existe libertad de expresión.",
          "Porque solo afectan a personas en otros países.",
        ],
        correcta: "a",
        explicacion: "El ejercicio de la libertad encuentra su límite en el respeto a los Derechos Humanos de los demás.",
      },
      {
        enunciado: "Suponer sin conocerla que una persona mayor no será capaz de aprender herramientas digitales es un ejemplo de:",
        alternativas: ["Estereotipo y prejuicio etario", "Inclusión digital", "Participación ciudadana"],
        correcta: "a",
        explicacion: "Atribuye una limitación fija basada únicamente en la edad de la persona.",
      },
    ],
  },
];
