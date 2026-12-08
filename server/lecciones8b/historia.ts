import type { Leccion8b } from "./tipos";

export const LECCIONES_8B_HISTORIA: Leccion8b[] = [
  {
    oaId: "his-8b-oa2",
    codigo: "OA 2",
    titulo: "Sociedad medieval y sociedad moderna",
    modulo: "Módulo 1 · Inicios de la Modernidad",
    objetivo: "Comparar la sociedad medieval y la moderna analizando humanismo, imprenta, Reforma, Contrarreforma y Revolución Científica.",
    vocabulario: [
      { termino: "Antropocentrismo", definicion: "Visión humanista que sitúa a la razón y dignidad humana en el eje de la reflexión cultural.", ejemplo: "Erasmo de Róterdam y el Renacimiento." },
      { termino: "Revolución Científica", definicion: "Transformación de los siglos XVI y XVII basada en observación, experimentación y matemática.", ejemplo: "Copérnico, Galileo y Newton." },
    ],
    microTramo: {
      titulo: "Cuatro motores de cambio",
      consigna: "Conecta la imprenta con la expansión tanto de la Reforma como de la ciencia moderna.",
      contenido: "El humanismo valoró la razón sin suprimir la fe; la Reforma dividió la cristiandad occidental y provocó el Concilio de Trento.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Cambio y continuidad",
      pasos: [
        "Cambio: imprenta, telescopio, iglesias protestantes y centralización monárquica.",
        "Continuidad: la mayoría de la población siguió siendo campesina en una sociedad estamental.",
      ],
      errorFrecuente: "Creer que los humanistas del Renacimiento eran ateos.",
    },
    tarjetas: [
      { frente: "¿Qué concilio lideró la Contrarreforma católica?", reverso: "El Concilio de Trento (1545-1563)." },
      { frente: "¿Qué científico defendió el heliocentrismo usando el telescopio?", reverso: "Galileo Galilei." },
    ],
    diagnostico: {
      enunciado: "¿Qué invento de mediados del siglo XV aceleró decisivamente la difusión del humanismo, la Reforma y la ciencia moderna?",
      alternativas: ["La brújula", "La imprenta de tipos móviles", "La máquina a vapor"],
      correcta: "b",
      explicacion: "La imprenta de Gutenberg redujo costos y permitió difundir libros y folletos en lenguas locales por toda Europa.",
    },
    practica: [
      {
        enunciado: "¿Cuál fue una medida central del Concilio de Trento durante la Contrarreforma católica?",
        alternativas: [
          "Prohibir la venta de indulgencias y crear seminarios para formar al clero",
          "Aceptar la ruptura con el Papa",
          "Eliminar todos los sacramentos",
        ],
        correcta: "a",
        explicacion: "Trento corrigió abusos internos y reafirmó los siete sacramentos y la autoridad papal.",
        pistas: ["La Contrarreforma buscó renovar la Iglesia católica por dentro.", "Respondió a la crítica de Lutero contra las indulgencias.", "Creó seminarios y prohibió vender indulgencias."],
      },
      {
        enunciado: "¿Qué principio distingue al método científico moderno surgido con Galileo y Newton?",
        alternativas: [
          "Repetir sin pruebas textos antiguos",
          "Rechazar las matemáticas",
          "Comprobar hipótesis mediante observación sistemática y experimentación",
        ],
        correcta: "c",
        explicacion: "La ciencia moderna exige evidencia empírica verificable y formulación matemática.",
        pistas: ["Piensa cómo trabajó Galileo con su telescopio.", "No se conformó con la autoridad tradicional.", "Combinó observación, experimento y matemática."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué consecuencia inmediata tuvo la Reforma protestante iniciada por Martín Lutero en 1517?",
        alternativas: [
          "La ruptura de la unidad religiosa de la cristiandad occidental",
          "La desaparición del comercio europeo",
          "El fin inmediato de las monarquías",
        ],
        correcta: "a",
        explicacion: "Surgieron iglesias luteranas, calvinistas y anglicanas, rompiendo la unidad medieval.",
      },
      {
        enunciado: "El modelo heliocéntrico propuesto por Nicolás Copérnico sostenía que:",
        alternativas: [
          "La Tierra permanece inmóvil en el centro",
          "La Tierra y los demás planetas giran alrededor del Sol",
          "El universo carece de estrellas",
        ],
        correcta: "b",
        explicacion: "Copérnico reemplazó el geocentrismo medieval situando al Sol en el centro del sistema.",
      },
      {
        enunciado: "¿Por qué la mayoría de los humanistas no eran antirreligiosos?",
        alternativas: [
          "Porque prohibieron leer la Biblia",
          "Porque no estudiaban filosofía",
          "Porque valoraban la razón humana como creación compatible con la fe cristiana",
        ],
        correcta: "c",
        explicacion: "El antropocentrismo valoró al ser humano sin negar a Dios.",
      },
    ],
  },
  {
    oaId: "his-8b-oa3",
    codigo: "OA 3",
    titulo: "El Estado moderno y el poder centralizado",
    modulo: "Módulo 1 · Inicios de la Modernidad",
    objetivo: "Caracterizar el Estado moderno (burocracia, impuestos, ejército profesional) y contrastarlo con la fragmentación feudal.",
    vocabulario: [
      { termino: "Burocracia", definicion: "Cuerpo de funcionarios profesionales pagados por el Estado para administrar el territorio.", ejemplo: "Recaudadores y jueces reales." },
      { termino: "Monarquía parlamentaria", definicion: "Sistema donde el rey gobierna limitado por leyes e impuestos aprobados por un Parlamento.", ejemplo: "Inglaterra tras el Bill of Rights (1689)." },
    ],
    microTramo: {
      titulo: "Centralizar tras el feudalismo",
      consigna: "Compara el poder disperso de los señores feudales con las instituciones permanentes del rey moderno.",
      contenido: "Impuestos centralizados financiaron ejércitos profesionales y burocracia leal al monarca.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Alianza con la burguesía",
      pasos: [
        "La burguesía urbana necesitaba caminos seguros y leyes uniformes.",
        "Apoyó con impuestos y créditos al rey para someter a los señores feudales.",
        "Así nació el Estado centralizado moderno.",
      ],
      errorFrecuente: "Creer que todas las monarquías europeas del siglo XVII fueron absolutas (Inglaterra consolidó el parlamentarismo).",
    },
    tarjetas: [
      { frente: "¿Qué estableció el Bill of Rights inglés de 1689?", reverso: "Que el rey no podía suspender leyes ni cobrar impuestos sin aprobación del Parlamento." },
      { frente: "¿Qué justificaba el 'derecho divino' de los reyes?", reverso: "El absolutismo monárquico, afirmando que la autoridad real provenía directamente de Dios." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes rasgos es propio del **Estado moderno** y NO del feudalismo medieval?",
      alternativas: [
        "Justicia fragmentada en cada feudo",
        "Ejército profesional permanente financiado mediante impuestos centralizados",
        "Ausencia total de fronteras",
      ],
      correcta: "b",
      explicacion: "El Estado moderno reemplazó las huestes feudales por tropas profesionales pagadas con el tesoro estatal.",
    },
    practica: [
      {
        enunciado: "¿Por qué la burguesía comercial apoyó inicialmente la centralización del poder en los reyes?",
        alternativas: [
          "Porque un Estado unificado daba seguridad jurídica, moneda común y menos peajes feudales",
          "Porque quería eliminar el comercio",
          "Porque buscaba volver al trueque rural",
        ],
        correcta: "a",
        explicacion: "Un poder central estable favorecía los negocios, rutas y contratos comerciales.",
        pistas: ["Piensa qué obstaculizaba el comercio en la Edad Media.", "Cada señor feudal cobraba peajes y tenía leyes distintas.", "La unificación real dio reglas claras al comercio."],
      },
      {
        enunciado: "¿En qué se diferenciaba la monarquía parlamentaria inglesa de la monarquía absoluta francesa?",
        alternativas: [
          "En Inglaterra no existía rey",
          "En Francia el Parlamento elegía al monarca",
          "En Inglaterra el poder del rey estaba limitado legalmente por el Parlamento",
        ],
        correcta: "c",
        explicacion: "Tras 1688-1689 el rey inglés debía respetar las leyes e impuestos votados por el Parlamento.",
        pistas: ["Compara a Luis XIV con Inglaterra tras 1689.", "El Bill of Rights puso límites escritos al rey.", "El Parlamento limitaba la autoridad monárquica."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué función cumplió el sistema fiscal centralizado en el Estado moderno?",
        alternativas: [
          "Financiar de forma estable la burocracia, la diplomacia y el ejército permanente",
          "Repartir tierras feudales entre vasallos",
          "Reemplazar el uso de la moneda",
        ],
        correcta: "a",
        explicacion: "Sin impuestos permanentes recaudados por la Corona no era posible sostener instituciones estatales profesionales.",
      },
      {
        enunciado: "¿Qué obra de Nicolás Maquiavelo (1513) separó el análisis político de la moral religiosa medieval?",
        alternativas: ["El contrato social", "El Príncipe", "La Enciclopedia"],
        correcta: "b",
        explicacion: "En El Príncipe, Maquiavelo analizó los mecanismos concretos para construir y conservar un Estado.",
      },
      {
        enunciado: "¿Qué institución nacida en el Estado moderno continúa vigente en los Estados democráticos actuales?",
        alternativas: [
          "El vasallaje feudal",
          "El derecho divino de los reyes",
          "La burocracia pública, fronteras delimitadas y servicio diplomático",
        ],
        correcta: "c",
        explicacion: "Aunque la soberanía pasó al pueblo, la estructura administrativa y diplomática moderna perdura.",
      },
    ],
  },
  {
    oaId: "his-8b-oa4",
    codigo: "OA 4",
    titulo: "Economía mercantilista y comercio mundial",
    modulo: "Módulo 1 · Inicios de la Modernidad",
    objetivo: "Caracterizar el mercantilismo del siglo XVI, la circulación de metales preciosos, la revolución de los precios y la competencia imperial.",
    vocabulario: [
      { termino: "Mercantilismo", definicion: "Política económica estatal orientada a acumular oro y plata mediante balanza comercial favorable.", ejemplo: "Proteccionismo y monopolio colonial." },
      { termino: "Revolución de los precios", definicion: "Alza sostenida de precios (inflación) en Europa durante el siglo XVI por la abundancia de metales americanos.", ejemplo: "Aumento del costo de alimentos y manufacturas." },
    ],
    microTramo: {
      titulo: "Metales, monopolio e inflación",
      consigna: "Relaciona la llegada masiva de plata americana con el alza de precios en Europa.",
      contenido: "El comercio desplazó su centro del Mediterráneo al Atlántico, desatando rivalidades navales, contrabando y banca moderna.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Por qué subieron los precios",
      pasos: [
        "Minas como Potosí inyectaron enormes cantidades de plata en Europa.",
        "El dinero circulante creció mucho más rápido que la producción de bienes.",
        "Cada moneda perdió poder de compra y subieron los precios.",
      ],
      errorFrecuente: "Pensar que la abundancia de plata abarató los productos en Europa.",
    },
    tarjetas: [
      { frente: "¿Qué buscaba el proteccionismo aduanero mercantilista?", reverso: "Cobrar altos aranceles a importaciones extranjeras para proteger la producción propia y evitar salida de oro." },
      { frente: "¿Para qué servía una letra de cambio?", reverso: "Para pagar y cobrar a distancia sin transportar oro físico por mares peligrosos." },
    ],
    diagnostico: {
      enunciado: "Según la doctrina mercantilista del siglo XVI, la riqueza de un reino dependía principalmente de:",
      alternativas: [
        "Eliminar toda intervención del Estado en el comercio",
        "Acumular reservas de oro y plata manteniendo una balanza comercial favorable",
        "Prohibir las exportaciones de manufacturas",
      ],
      correcta: "b",
      explicacion: "El mercantilismo promovió exportar más de lo que se importaba para atraer metales preciosos.",
    },
    practica: [
      {
        enunciado: "¿Qué fenómeno económico europeo fue provocado por la entrada masiva de oro y plata americanos en el siglo XVI?",
        alternativas: [
          "La revolución de los precios (inflación sostenida)",
          "La caída total del comercio atlántico",
          "El regreso al feudalismo agrario",
        ],
        correcta: "a",
        explicacion: "Al multiplicarse las monedas sin crecer al mismo ritmo la oferta de bienes, los precios subieron.",
        pistas: ["Piensa qué ocurre cuando entra muchísimo dinero a una economía con bienes limitados.", "El valor de la moneda baja.", "Se conoce como revolución de los precios."],
      },
      {
        enunciado: "¿Por qué surgieron el contrabando y los corsarios en los puertos americanos durante los siglos XVI y XVII?",
        alternativas: [
          "Porque España permitía libre comercio con todos los países",
          "Porque no había rutas marítimas",
          "Como respuesta de potencias rivales excluidas por el monopolio comercial español",
        ],
        correcta: "c",
        explicacion: "Inglaterra, Francia y Países Bajos disputaron el monopolio ibérico mediante contrabando y corsarios.",
        pistas: ["España obligaba a sus colonias a comerciar solo con la metrópoli.", "Otras potencias querían acceder a ese mercado.", "Usaron contrabando y corsarios."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En el siglo XVI, el principal eje del comercio internacional europeo se desplazó desde el Mediterráneo hacia:",
        alternativas: ["El océano Atlántico", "El mar Báltico únicamente", "El océano Ártico"],
        correcta: "a",
        explicacion: "Las rutas hacia América y África convirtieron al Atlántico en el centro del comercio mundial.",
      },
      {
        enunciado: "¿Qué organismo en Sevilla supervisaba el monopolio comercial entre España y América?",
        alternativas: ["El Parlamento inglés", "La Casa de Contratación", "El Concilio de Trento"],
        correcta: "b",
        explicacion: "La Casa de Contratación controlaba flotas, mercancías, pasajeros e impuestos.",
      },
      {
        enunciado: "¿Por qué gran parte de la plata americana llegada a España terminó en otros países europeos?",
        alternativas: [
          "Porque España prohibió usar monedas de plata",
          "Porque la plata se destruyó en el mar",
          "Porque España financió guerras y compró manufacturas a países con mayor producción industrial",
        ],
        correcta: "c",
        explicacion: "El gasto militar y la compra de productos manufacturados extranjeros drenaron los metales hacia banqueros y talleres europeos.",
      },
    ],
  },
  {
    oaId: "his-8b-oa7",
    codigo: "OA 7",
    titulo: "Impacto de la conquista y debate ético",
    modulo: "Módulo 2 · Conquista y Colonia",
    objetivo: "Evaluar las consecuencias demográficas y culturales de la conquista en América y el debate sobre su legitimidad.",
    vocabulario: [
      { termino: "Sincretismo cultural", definicion: "Fusión creativa de prácticas religiosas y culturales indígenas con tradiciones europeas.", ejemplo: "Fiestas religiosas mestizas." },
      { termino: "Junta de Valladolid", definicion: "Debate jurídico y moral (1550-1551) sobre la legitimidad de la conquista y derechos indígenas.", ejemplo: "Las Casas frente a Sepúlveda." },
    ],
    microTramo: {
      titulo: "Crisis demográfica y dignidad",
      consigna: "Distingue las causas del colapso poblacional indígena y los argumentos de Valladolid.",
      contenido: "Las epidemias fueron la causa principal del desplome demográfico; Las Casas defendió la libertad e igualdad racional indígena.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Debate de Valladolid",
      pasos: [
        "Sepúlveda justificó el sometimiento armado alegando supuesta inferioridad.",
        "Bartolomé de Las Casas defendió que los indígenas son seres humanos libres y racionales.",
        "La postura de Las Casas constituye un antecedente temprano de los derechos humanos.",
      ],
      errorFrecuente: "Creer que las armas de fuego causaron más muertes indígenas que las epidemias.",
    },
    tarjetas: [
      { frente: "¿Cuál fue la principal causa del colapso demográfico indígena del siglo XVI?", reverso: "Las epidemias euroasiáticas (viruela, sarampión, tifus) frente a las cuales no existían defensas." },
      { frente: "¿Qué cultivos americanos transformaron la dieta europea?", reverso: "Papa, maíz, tomate, cacao, porotos y zapallo." },
    ],
    diagnostico: {
      enunciado: "¿Cuál fue el factor que provocó la mayor pérdida de población indígena en América durante el siglo XVI?",
      alternativas: [
        "La falta de cultivos americanos",
        "Las epidemias traídas desde Europa frente a las que no tenían inmunidad",
        "Los terremotos continentales",
      ],
      correcta: "b",
      explicacion: "Enfermedades como la viruela y el sarampión se propagaron masivamente, agravadas por guerras y trabajo forzado.",
    },
    practica: [
      {
        enunciado: "En la Junta de Valladolid (1550-1551), ¿qué defendió Fray Bartolomé de Las Casas?",
        alternativas: [
          "La libertad, racionalidad y evangelización exclusivamente pacífica de los pueblos indígenas",
          "La esclavitud perpetua de los indígenas",
          "La eliminación de toda ley protectora",
        ],
        correcta: "a",
        explicacion: "Las Casas denunció los abusos de la conquista y defendió la dignidad humana de los indígenas.",
        pistas: ["Recuerda quién se enfrentó a Juan Ginés de Sepúlveda.", "Las Casas fue protector de los indígenas.", "Defendió su libertad y trato pacífico."],
      },
      {
        enunciado: "Cuando comunidades indígenas integraron símbolos de su propia cosmovisión dentro de festividades católicas, ocurrió un proceso de:",
        alternativas: ["Aislamiento total", "Despoblación", "Sincretismo cultural"],
        correcta: "c",
        explicacion: "El sincretismo fusiona elementos culturales distintos generando expresiones propias.",
        pistas: ["No se borraron por completo las tradiciones previas.", "Se mezclaron elementos europeos e indígenas.", "Esa mezcla se llama sincretismo."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué el debate de Valladolid se relaciona con la historia de los derechos humanos?",
        alternativas: [
          "Porque planteó que los pueblos conquistados poseen dignidad y derechos por su condición humana",
          "Porque creó la ONU en el siglo XVI",
          "Porque estableció el voto universal",
        ],
        correcta: "a",
        explicacion: "Instaló por primera vez en el derecho moderno la discusión sobre la igualdad humana universal.",
      },
      {
        enunciado: "¿Cuál de los siguientes pares de productos viajó desde América hacia Europa en el intercambio colombino?",
        alternativas: ["Trigo y caballo", "Papa y maíz", "Vaca y olivo"],
        correcta: "b",
        explicacion: "La papa y el maíz son cultivos originarios de América que transformaron la agricultura mundial.",
      },
      {
        enunciado: "Además de las epidemias, ¿qué sistema laboral agravó fuertemente la mortalidad indígena en minas y haciendas?",
        alternativas: ["El salario mínimo", "Las cooperativas libres", "El trabajo forzado de la encomienda y la mita"],
        correcta: "c",
        explicacion: "Las extenuantes jornadas mineras y agrícolas aceleraron el desgaste físico y la mortandad.",
      },
    ],
  },
  {
    oaId: "his-8b-oa11",
    codigo: "OA 11",
    titulo: "Formación de la sociedad colonial americana",
    modulo: "Módulo 2 · Conquista y Colonia",
    objetivo: "Analizar las instituciones, jerarquía social, mestizaje, economía y vida cotidiana en la América y el Chile colonial.",
    vocabulario: [
      { termino: "Hacienda", definicion: "Gran propiedad rural casi autosuficiente que articuló la economía y sociedad del Valle Central chileno.", ejemplo: "Patrón, inquilinos y peones." },
      { termino: "Cabildo", definicion: "Institución colonial de gobierno local donde participaban los vecinos criollos de cada ciudad.", ejemplo: "Cabildo de Santiago." },
    ],
    microTramo: {
      titulo: "Orden imperial y vida cotidiana",
      consigna: "Distingue las instituciones en España de las autoridades en América y los grupos de la pirámide social.",
      contenido: "La sociedad colonial combinó jerarquía estamental con intenso mestizaje; en Chile del siglo XVIII predominó la hacienda triguera.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Inquilino frente a peón",
      pasos: [
        "Inquilino: residía permanentemente en la hacienda recibiendo tierra y vivienda a cambio de trabajo.",
        "Peón: trabajador itinerante contratado temporalmente en cosechas o faenas.",
      ],
      errorFrecuente: "Confundir a los peninsulares (nacidos en España) con los criollos (hijos de españoles nacidos en América).",
    },
    tarjetas: [
      { frente: "¿Qué institución era el máximo tribunal de justicia en América colonial?", reverso: "La Real Audiencia." },
      { frente: "¿Cómo se llamaba el trazado en cuadrícula de las ciudades coloniales?", reverso: "Plano en damero." },
    ],
    diagnostico: {
      enunciado: "¿Qué institución colonial funcionaba en cada ciudad como gobierno local y espacio de representación criolla?",
      alternativas: ["La Casa de Contratación", "El Cabildo", "El Consejo de Indias"],
      correcta: "b",
      explicacion: "El Cabildo administraba los asuntos urbanos locales y reunía a los vecinos criollos.",
    },
    practica: [
      {
        enunciado: "¿Cuál fue el principal motivo de malestar político de los **criollos** durante el siglo XVIII?",
        alternativas: [
          "Tener riqueza e influencia local pero ser excluidos de los altos cargos reservados a peninsulares",
          "No poder poseer tierras en América",
          "Ser obligados a trabajar en la mita indígena",
        ],
        correcta: "a",
        explicacion: "Pese a su poder económico, los puestos máximos de gobierno se asignaban a españoles peninsulares.",
        pistas: ["Recuerda quiénes eran los criollos.", "Tenían haciendas y estudios, pero no accedían a virreyes o gobernadores.", "Ese bloqueo alimentó futuras demandas de autonomía."],
      },
      {
        enunciado: "¿Cuál fue la actividad económica predominante en el Chile colonial durante el siglo XVIII?",
        alternativas: ["Solo lavaderos de oro", "Industria siderúrgica", "Agricultura cerealera (trigo) en torno a la hacienda"],
        correcta: "c",
        explicacion: "En el siglo XVIII el trigo exportado al Perú consolidó la hacienda del Valle Central.",
        pistas: ["Siglo XVI: oro; Siglo XVII: ganadería.", "En el siglo XVIII creció la demanda de granos en Perú.", "El trigo en las haciendas lideró la economía."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué institución radicada en España asesoraba al rey y redactaba las leyes para América?",
        alternativas: ["El Consejo de Indias", "La Real Audiencia", "El Cabildo"],
        correcta: "a",
        explicacion: "El Consejo de Indias era el órgano supremo de gobierno y legislación colonial desde España.",
      },
      {
        enunciado: "En la sociedad colonial chilena, el grupo demográfico que creció hasta volverse mayoritario fue el de los:",
        alternativas: ["Peninsulares", "Mestizos", "Nobles europeos"],
        correcta: "b",
        explicacion: "El mestizaje entre indígenas y españoles conformó el sector más numeroso de la población chilena.",
      },
      {
        enunciado: "En el trazado urbano colonial (plano en damero), ¿qué espacio organizaba el centro político y religioso?",
        alternativas: ["El puerto pesquero", "La estación ferroviaria", "La Plaza de Armas rodeada por iglesia, cabildo y casa de gobierno"],
        correcta: "c",
        explicacion: "Las calles rectas nacían desde la Plaza de Armas como núcleo cívico y religioso.",
      },
    ],
  },
  {
    oaId: "his-8b-oa12",
    codigo: "OA 12",
    titulo: "Convivencia y conflicto en la frontera colonial",
    modulo: "Módulo 2 · Conquista y Colonia",
    objetivo: "Analizar las formas de conflicto y convivencia hispano-mapuche en la frontera del Biobío y el rol de los parlamentos.",
    vocabulario: [
      { termino: "Parlamento", definicion: "Asamblea diplomática solemne entre autoridades españolas y lonkos mapuches para pactar paz y comercio.", ejemplo: "Parlamento de Quilín (1641)." },
      { termino: "Conchavo", definicion: "Comercio o trueque fronterizo de bienes entre comunidades mapuches y población hispano-criolla.", ejemplo: "Ponchos y ganado por hierro y vino." },
    ],
    microTramo: {
      titulo: "Frontera viva del Biobío",
      consigna: "Supera la idea de 'guerra sin pausa': combina conflicto con diplomacia y comercio.",
      contenido: "Tras Curalaba (1598) el Biobío consolidó una frontera donde coexistieron fuertes, parlamentos, comercio y mestizaje.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Parlamento de Quilín (1641)",
      pasos: [
        "España reconoció la autonomía territorial mapuche al sur del río Biobío.",
        "Se pactó paz, comercio regulado e ingreso de misioneros.",
        "Demostró la capacidad política y militar mapuche para negociar de igual a igual.",
      ],
      errorFrecuente: "Pensar que la Guerra de Arauco fue un combate constante sin comercio ni acuerdos.",
    },
    tarjetas: [
      { frente: "¿Qué era el Real Situado?", reverso: "El financiamiento enviado desde el Virreinato del Perú para pagar el ejército profesional en la frontera chilena." },
      { frente: "¿Qué diferenciaba una maloca de un malón?", reverso: "Malocas eran incursiones de saqueo españolas; malones eran incursiones rápidas mapuches." },
    ],
    diagnostico: {
      enunciado: "¿Qué hito de 1598 consolidó al río Biobío como frontera colonial y llevó a crear un ejército profesional en Chile?",
      alternativas: ["El Parlamento de Negrete", "La batalla de Curalaba", "La fundación de Santiago"],
      correcta: "b",
      explicacion: "Tras la victoria mapuche en Curalaba (1598) cayeron las ciudades al sur del Biobío y se estabilizó la frontera.",
    },
    practica: [
      {
        enunciado: "¿Qué acuerdo histórico central se alcanzó en el **Parlamento de Quilín (1641)**?",
        alternativas: [
          "El reconocimiento de la autonomía territorial mapuche al sur del río Biobío",
          "La desaparición del comercio fronterizo",
          "La independencia de Chile respecto de España",
        ],
        correcta: "a",
        explicacion: "Quilín estableció la frontera del Biobío y reconoció formalmente el territorio mapuche independiente.",
        pistas: ["Quilín fue el primer gran tratado diplomático fronterizo.", "Estableció un límite geográfico claro.", "Reconoció la autonomía mapuche al sur del Biobío."],
      },
      {
        enunciado: "¿Qué proponía la estrategia de **guerra defensiva** impulsada por el padre Luis de Valdivia en 1612?",
        alternativas: [
          "Esclavizar a todos los prisioneros",
          "Construir ferrocarriles al sur",
          "Detener los ataques armados y evangelizar pacíficamente mediante misioneros",
        ],
        correcta: "c",
        explicacion: "Buscaba reemplazar la violencia ofensiva por una línea defensiva fija y misiones pacíficas.",
        pistas: ["Se opuso a la guerra ofensiva.", "Fue promovida por un sacerdote jesuita.", "Priorizaba la evangelización pacífica."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué demuestra la existencia del comercio fronterizo (**conchavo**) y de intérpretes (**lenguaraces**)?",
        alternativas: [
          "Que la frontera del Biobío fue un espacio activo de convivencia e intercambio cultural",
          "Que nunca existieron enfrentamientos armados",
          "Que los mapuches abandonaron su idioma",
        ],
        correcta: "a",
        explicacion: "Evidencia que el contacto cotidiano incluyó comercio, mediación cultural y vínculos familiares.",
      },
      {
        enunciado: "¿Qué elemento europeo adoptaron rápidamente los mapuches transformando su economía y defensa?",
        alternativas: ["La imprenta", "El caballo y el ganado", "La máquina a vapor"],
        correcta: "b",
        explicacion: "El dominio del caballo fortaleció tanto su movilidad militar como sus redes ganaderas.",
      },
      {
        enunciado: "¿Cómo se financiaba el ejército profesional permanente instalado en la frontera del Biobío?",
        alternativas: ["Con aportes de Inglaterra", "Con préstamos de Estados Unidos", "Mediante el Real Situado enviado desde el Virreinato del Perú"],
        correcta: "c",
        explicacion: "La Corona destinó el Real Situado desde las arcas peruanas para sostener las tropas fronterizas.",
      },
    ],
  },
  {
    oaId: "his-8b-oa14",
    codigo: "OA 14",
    titulo: "La Ilustración y el proyecto republicano",
    modulo: "Módulo 3 · Ilustración e Independencias",
    objetivo: "Caracterizar los principios de la Ilustración, su crítica al absolutismo y su continuidad en la república actual.",
    vocabulario: [
      { termino: "Soberanía popular", definicion: "Principio según el cual el poder político reside en la ciudadanía y no en un rey.", ejemplo: "Jean-Jacques Rousseau, El contrato social." },
      { termino: "Secularización", definicion: "Separación progresiva entre las instituciones del Estado y el control religioso.", ejemplo: "Leyes civiles iguales para creyentes y no creyentes." },
    ],
    microTramo: {
      titulo: "Razón y límites al poder",
      consigna: "Asocia cada principio ilustrado con el pensador que lo formuló.",
      contenido: "Montesquieu (división de poderes), Rousseau (soberanía popular), Voltaire (tolerancia y expresión) y Locke (derechos naturales).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Separación de poderes",
      pasos: [
        "Ejecutivo administra; Legislativo crea leyes; Judicial juzga.",
        "Ningún poder concentra autoridad absoluta.",
        "Este diseño sigue rigiendo en la República de Chile.",
      ],
      errorFrecuente: "Confundir despotismo ilustrado con democracia o república.",
    },
    tarjetas: [
      { frente: "¿Qué obra de Montesquieu propuso dividir el Estado en tres poderes?", reverso: "El espíritu de las leyes (1748)." },
      { frente: "¿Qué frase resume el despotismo ilustrado?", reverso: "'Todo para el pueblo, pero sin el pueblo' (reformas sin ceder poder absoluto)." },
    ],
    diagnostico: {
      enunciado: "¿Qué pensador ilustrado formuló la teoría de la **separación de poderes** del Estado (Ejecutivo, Legislativo y Judicial)?",
      alternativas: ["Voltaire", "Montesquieu", "Thomas Hobbes"],
      correcta: "b",
      explicacion: "Montesquieu desarrolló el equilibrio de poderes en El espíritu de las leyes (1748).",
    },
    practica: [
      {
        enunciado: "¿A qué principio ilustrado se opuso directamente el concepto de 'derecho divino de los reyes'?",
        alternativas: [
          "Soberanía popular y gobierno sujeto a una Constitución",
          "El comercio marítimo",
          "La existencia de fronteras",
        ],
        correcta: "a",
        explicacion: "La Ilustración afirmó que el poder nace del acuerdo ciudadano y se limita mediante leyes constitucionales.",
        pistas: ["El derecho divino decía que el poder venía solo de Dios al rey.", "Rousseau propuso que el poder pertenece al pueblo.", "Soberanía popular y Constitución."],
      },
      {
        enunciado: "¿Cuál fue el rasgo central del **despotismo ilustrado** en monarquías como la de Carlos III?",
        alternativas: [
          "Abolir la monarquía y elegir presidentes",
          "Entregar todo el poder a los sindicatos",
          "Impulsar reformas educativas y administrativas manteniendo el absolutismo real",
        ],
        correcta: "c",
        explicacion: "Modernizaban la administración y la economía sin aceptar participación ciudadana ni límites al rey.",
        pistas: ["Recuerda la frase 'todo para el pueblo, pero sin el pueblo'.", "Hubo reformas, pero no democracia.", "Se mantuvo el poder absoluto del monarca."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué obra colectiva dirigida por Diderot y d'Alembert buscó reunir y difundir el conocimiento racional del siglo XVIII?",
        alternativas: ["La Enciclopedia", "El Príncipe", "Las Leyes Nuevas"],
        correcta: "a",
        explicacion: "La Enciclopedia difundió ciencia, técnica y pensamiento crítico por Europa y América.",
      },
      {
        enunciado: "¿Qué principio ilustrado defendió principalmente Voltaire frente al Antiguo Régimen?",
        alternativas: [
          "El monopolio comercial colonial",
          "La libertad de expresión y la tolerancia religiosa",
          "Los privilegios feudales",
        ],
        correcta: "b",
        explicacion: "Voltaire combatió la censura y el fanatismo promoviendo libertad de pensamiento y tolerancia.",
      },
      {
        enunciado: "En Chile actual, la existencia de un Congreso, un Ejecutivo y tribunales independientes refleja la continuidad de:",
        alternativas: [
          "El sistema estamental medieval",
          "La encomienda colonial",
          "El ideario político republicano de la Ilustración",
        ],
        correcta: "c",
        explicacion: "La república constitucional moderna hereda directamente la separación de poderes ilustrada.",
      },
    ],
  },
  {
    oaId: "his-8b-oa16",
    codigo: "OA 16",
    titulo: "Independencias americanas e Independencia de Chile",
    modulo: "Módulo 3 · Ilustración e Independencias",
    objetivo: "Explicar la multicausalidad y carácter continental de la independencia, las etapas en Chile y sus cambios y continuidades.",
    vocabulario: [
      { termino: "Juntas de Gobierno", definicion: "Organismos creados en 1810 ante el cautiverio del rey Fernando VII para asumir el gobierno local.", ejemplo: "Primera Junta Nacional de Chile (18-sep-1810)." },
      { termino: "Ejército de los Andes", definicion: "Fuerza combinada liderada por San Martín y O'Higgins que cruzó la cordillera para liberar Chile en 1817.", ejemplo: "Triunfo en Chacabuco." },
    ],
    microTramo: {
      titulo: "De 1810 a la República",
      consigna: "Conecta el detonante europeo de 1808 con las tres etapas chilenas y el marco continental.",
      contenido: "Patria Vieja (1810-1814), Reconquista (1814-1817) y Patria Nueva (1817-1823) sellaron la república con cambios políticos y continuidades sociales.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Cambio y continuidad",
      pasos: [
        "Cambio: fin del dominio español, nacimiento de la República y libertad de comercio.",
        "Continuidad: la hacienda rural y el poder de la élite terrateniente permanecieron intactos.",
      ],
      errorFrecuente: "Creer que el 18 de septiembre de 1810 se declaró de inmediato la independencia total (fue la Primera Junta; el Acta se firmó en 1818).",
    },
    tarjetas: [
      { frente: "¿Qué batalla del 5 de abril de 1818 selló la independencia en el centro de Chile?", reverso: "La Batalla de Maipú." },
      { frente: "¿Qué evento en Europa en 1808 detonó las juntas de gobierno americanas?", reverso: "La invasión napoleónica a España y el cautiverio del rey Fernando VII." },
    ],
    diagnostico: {
      enunciado: "¿Qué acontecimiento externo de 1808 provocó el vacío de poder que detonó las juntas de gobierno en Hispanoamérica?",
      alternativas: [
        "La Primera Guerra Mundial",
        "La invasión de Napoleón a España y la prisión del rey Fernando VII",
        "La invención de la imprenta",
      ],
      correcta: "b",
      explicacion: "Al quedar cautivo el monarca, las colonias formaron juntas locales invocando el retorno temporal de la soberanía al pueblo.",
    },
    practica: [
      {
        enunciado: "¿En qué etapa de la Independencia de Chile se publicó la *Aurora de Chile* (1812) y se fundó el Instituto Nacional (1813)?",
        alternativas: ["Patria Vieja", "Reconquista", "Patria Nueva"],
        correcta: "a",
        explicacion: "Ambos hitos culturales ocurrieron durante la Patria Vieja (1810-1814).",
        pistas: ["Observa los años 1812 y 1813.", "Son anteriores al desastre de Rancagua (1814).", "Corresponden a la Patria Vieja."],
      },
      {
        enunciado: "¿Cuál de los siguientes elementos representó una **continuidad** social tras la Independencia de Chile?",
        alternativas: [
          "La elección de un Congreso republicano",
          "La apertura al comercio libre con Inglaterra",
          "El predominio de la hacienda y del inquilinaje en el campo",
        ],
        correcta: "c",
        explicacion: "Las estructuras agrarias y jerárquicas heredadas de la Colonia continuaron durante el siglo XIX.",
        pistas: ["Busca algo que NO cambió de inmediato al terminar la Colonia.", "El campo chileno mantuvo su estructura rural.", "La hacienda y el inquilinaje siguieron vigentes."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué la Independencia de Chile se comprende como parte de un proceso continental?",
        alternativas: [
          "Porque compartió causas imperiales y requirió campañas conjuntas como el Ejército de los Andes y la Expedición al Perú",
          "Porque fue un conflicto aislado solo en Santiago",
          "Porque ningún otro país americano se independizó en esa época",
        ],
        correcta: "a",
        explicacion: "La emancipación americana estuvo interconectada política y militarmente en todo el continente.",
      },
      {
        enunciado: "¿Qué hito marcó el fin de la Patria Vieja y el inicio de la Reconquista española en octubre de 1814?",
        alternativas: ["La Batalla de Chacabuco", "La Batalla de Rancagua", "La Batalla de Maipú"],
        correcta: "b",
        explicacion: "La derrota patriota en Rancagua permitió la restauración realista entre 1814 y 1817.",
      },
      {
        enunciado: "¿Qué cambio jurídico social relevante se decretó en Chile en 1823?",
        alternativas: [
          "La creación de la encomienda",
          "El cierre del comercio exterior",
          "La abolición definitiva de la esclavitud",
        ],
        correcta: "c",
        explicacion: "Tras la Libertad de Vientres de 1811, en 1823 Chile abolió definitivamente la esclavitud.",
      },
    ],
  },
  {
    oaId: "his-8b-oa18",
    codigo: "OA 18",
    titulo: "Derechos del Hombre y Derechos Humanos",
    modulo: "Módulo 3 · Formación Ciudadana",
    objetivo: "Explicar los principios de la Declaración de 1789, sus límites históricos y su vigencia en los Derechos Humanos actuales.",
    vocabulario: [
      { termino: "Presunción de inocencia", definicion: "Garantía según la cual toda persona es inocente hasta que un tribunal pruebe su culpabilidad.", ejemplo: "Art. 9 de 1789 y juicios actuales." },
      { termino: "Inalienable", definicion: "Derecho que pertenece a la persona y no puede venderse ni ser arrebatado arbitrariamente.", ejemplo: "Dignidad y libertad personal." },
    ],
    microTramo: {
      titulo: "De 1789 a 1948",
      consigna: "Reconoce qué principios nacieron en 1789 y cómo se ampliaron universalmente en 1948.",
      contenido: "La Declaración de 1789 abolió privilegios estamentales; la de 1948 sumó alcance mundial sin exclusiones y derechos sociales.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Ampliación histórica",
      pasos: [
        "1789: consagró derechos civiles y políticos, pero excluyó en la práctica a mujeres y esclavizados.",
        "1791: Olympe de Gouges exigió los derechos de la mujer y la ciudadana.",
        "1948: la ONU aprobó la Declaración Universal para toda la humanidad.",
      ],
      errorFrecuente: "Creer que en 1789 se reconoció de inmediato el voto femenino y los derechos sociales.",
    },
    tarjetas: [
      { frente: "¿Qué autora denunció en 1791 la exclusión de las mujeres de la Declaración de 1789?", reverso: "Olympe de Gouges." },
      { frente: "¿Qué nuevos derechos incorporó la Declaración Universal de 1948 frente a 1789?", reverso: "Derechos económicos, sociales y culturales (educación, salud, trabajo digno) sin distinción de sexo ni origen." },
    ],
    diagnostico: {
      enunciado: "¿Qué cambio jurídico fundamental proclamó el artículo 1 de la Declaración de los Derechos del Hombre y del Ciudadano (1789)?",
      alternativas: [
        "Que la nobleza mantiene privilegios hereditarios",
        "Que las personas nacen y permanecen libres e iguales en derechos",
        "Que solo el rey puede dictar justicia",
      ],
      correcta: "b",
      explicacion: "Abolió los privilegios estamentales del Antiguo Régimen afirmando la igualdad legal.",
    },
    practica: [
      {
        enunciado: "¿Qué derecho proclamado en 1789 sigue vigente cuando un acusado en Chile tiene derecho a defensa y a no ser condenado sin pruebas?",
        alternativas: ["Presunción de inocencia y debido proceso", "Derecho divino", "Monopolio comercial"],
        correcta: "a",
        explicacion: "Los artículos 7 y 9 de 1789 prohibieron detenciones arbitrarias e instalaron la presunción de inocencia.",
        pistas: ["Es una garantía judicial.", "Nadie es culpable sin pruebas ante un tribunal.", "Presunción de inocencia y debido proceso."],
      },
      {
        enunciado: "¿Por qué la Declaración Universal de Derechos Humanos de 1948 amplía el alcance de la de 1789?",
        alternativas: [
          "Porque rige solo en Europa",
          "Porque elimina la libertad de expresión",
          "Porque incluye a todas las personas sin distinción y suma derechos sociales como educación y salud",
        ],
        correcta: "c",
        explicacion: "La carta de la ONU (1948) tiene validez universal e incorpora derechos económicos, sociales y culturales.",
        pistas: ["Piensa quiénes habían quedado excluidos en 1789.", "Además de derechos políticos, suma derechos sociales.", "Abarca a toda la humanidad sin distinción."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué significa que los Derechos Humanos actuales sean **universales**?",
        alternativas: [
          "Que pertenecen a todas las personas por igual, sin importar país, sexo u origen",
          "Que dependen de tener propiedades",
          "Que solo rigen en tiempos de elecciones",
        ],
        correcta: "a",
        explicacion: "La universalidad garantiza que nadie puede ser excluido de sus derechos fundamentales.",
      },
      {
        enunciado: "¿Qué obra redactó Olympe de Gouges en 1791 para visibilizar una gran limitación de la Revolución Francesa?",
        alternativas: [
          "El espíritu de las leyes",
          "La Declaración de los Derechos de la Mujer y de la Ciudadana",
          "La Enciclopedia",
        ],
        correcta: "b",
        explicacion: "Olympe de Gouges exigió igualdad política y jurídica plena para las mujeres.",
      },
      {
        enunciado: "Según el artículo 16 de 1789, una sociedad solo tiene verdadera Constitución cuando:",
        alternativas: [
          "El monarca gobierna sin límites",
          "Se prohíben los periódicos",
          "Están garantizados los derechos y establecida la separación de poderes",
        ],
        correcta: "c",
        explicacion: "Derechos garantizados y separación de poderes son los dos pilares del constitucionalismo moderno.",
      },
    ],
  },
  {
    oaId: "his-8b-oa20",
    codigo: "OA 20",
    titulo: "Criterios que definen una región",
    modulo: "Módulo 4 · Geografía",
    objetivo: "Explicar los criterios físicos, humanos, económicos y administrativos que definen regiones en Chile y América.",
    vocabulario: [
      { termino: "Región homogénea", definicion: "Territorio delimitado por compartir uno o más rasgos uniformes (clima, idioma, relieve).", ejemplo: "Norte Grande o América Latina." },
      { termino: "Región funcional", definicion: "Territorio articulado por flujos de transporte, trabajo y servicios en torno a un núcleo urbano.", ejemplo: "Gran Santiago y comunas vecinas." },
    ],
    microTramo: {
      titulo: "Un territorio, varios mapas",
      consigna: "Identifica siempre qué criterio se usó para trazar una región.",
      contenido: "Chile se divide administrativamente en 16 regiones, 56 provincias y 346 comunas, además de sus regiones naturales y económicas.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Clasificar por criterio",
      pasos: [
        "Cuenca Amazónica -> criterio físico/natural.",
        "América Latina -> criterio histórico-cultural.",
        "Región de Los Ríos -> criterio político-administrativo.",
      ],
      errorFrecuente: "Pensar que una región solo puede definirse por fronteras políticas.",
    },
    tarjetas: [
      { frente: "¿Cuántas regiones político-administrativas tiene Chile actualmente?", reverso: "16 regiones (tras incorporarse Ñuble en 2018)." },
      { frente: "¿Qué criterio distingue a América Anglosajona de América Latina?", reverso: "Un criterio histórico-cultural (idiomas y herencias culturales)." },
    ],
    diagnostico: {
      enunciado: "Clasificar el continente americano en América Anglosajona y América Latina responde principalmente a un criterio:",
      alternativas: ["Climático", "Histórico-cultural", "Volcánico"],
      correcta: "b",
      explicacion: "Se basa en lenguas, historia colonial y rasgos culturales compartidos.",
    },
    practica: [
      {
        enunciado: "¿Cuál es el orden jerárquico correcto de la división político-administrativa de Chile de mayor a menor?",
        alternativas: ["Región -> Provincia -> Comuna", "Comuna -> Región -> Provincia", "Provincia -> Comuna -> Región"],
        correcta: "a",
        explicacion: "Chile se organiza en 16 regiones, subdivididas en 56 provincias y 346 comunas.",
        pistas: ["Parte por la unidad más grande (hay 16).", "Luego viene la división intermedia.", "La unidad básica administrada por una municipalidad es la comuna."],
      },
      {
        enunciado: "Un área metropolitana donde varias comunas vecinas dependen diariamente del transporte, empleos y hospitales de una ciudad central constituye una:",
        alternativas: ["Región climática", "Región exclusivamente histórica", "Región funcional (nodal)"],
        correcta: "c",
        explicacion: "Las regiones funcionales se definen por interacciones y flujos hacia un centro.",
        pistas: ["No se define por clima sino por movimiento diario de personas.", "Gira en torno a un núcleo urbano.", "Se denomina región funcional."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué la ciudad de Antofagasta pertenece al mismo tiempo al Norte Grande, a la Región de Antofagasta y a América Latina?",
        alternativas: [
          "Porque cada clasificación aplica un criterio regional distinto (físico, político-administrativo y cultural)",
          "Porque sus límites cambian cada semana",
          "Porque es un error cartográfico",
        ],
        correcta: "a",
        explicacion: "Las regiones son herramientas analíticas que se superponen según la variable elegida.",
      },
      {
        enunciado: "¿Qué tipo de límite suele ser una franja gradual de transición y no una línea exacta?",
        alternativas: [
          "Un límite comunal en la ley",
          "El paso entre dos regiones climáticas o vegetales",
          "Una frontera aduanera",
        ],
        correcta: "b",
        explicacion: "Los paisajes y climas cambian progresivamente en el espacio formando zonas de transición.",
      },
      {
        enunciado: "La macrozona vitivinícola del Valle Central de Chile es un ejemplo de región definida por criterio:",
        alternativas: ["Solo lingüístico", "Político-electoral", "Económico-productivo"],
        correcta: "c",
        explicacion: "Se delimita a partir de una actividad productiva predominante.",
      },
    ],
  },
  {
    oaId: "his-8b-oa21",
    codigo: "OA 21",
    titulo: "Conectividad, demografía y desafíos regionales",
    modulo: "Módulo 4 · Geografía",
    objetivo: "Analizar problemáticas regionales de Chile como conectividad, aislamiento, centralismo, demografía y migración.",
    vocabulario: [
      { termino: "Centralismo", definicion: "Concentración excesiva de población, decisiones políticas y servicios en la capital respecto de las regiones.", ejemplo: "Relación centro-periferia en Chile." },
      { termino: "Transición demográfica", definicion: "Cambio hacia menor natalidad y mayor esperanza de vida que envejece la población.", ejemplo: "Mayor demanda de salud geriátrica." },
    ],
    microTramo: {
      titulo: "Brechas territoriales en Chile",
      consigna: "Cruza geografía física con indicadores demográficos para evaluar necesidades reales de cada región.",
      contenido: "Aislamiento físico y digital, centralismo, envejecimiento y migración exigen planificación territorial descentralizada.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Comuna aislada y envejecida",
      pasos: [
        "Baja densidad poblacional + un solo camino + 35 % adultos mayores.",
        "Demanda urgente: conectividad vial/digital confiable, telemedicina y transporte subsidiado.",
      ],
      errorFrecuente: "Pensar que la conectividad hoy depende solo de carreteras (la brecha digital rural es igualmente crítica).",
    },
    tarjetas: [
      { frente: "¿Qué tendencia demográfica clave atraviesa actualmente la población chilena?", reverso: "Baja natalidad y alta esperanza de vida, generando un rápido envejecimiento poblacional." },
      { frente: "¿Qué reforma desde 2021 busca impulsar mayor descentralización en Chile?", reverso: "La elección democrática de Gobernadores Regionales." },
    ],
    diagnostico: {
      enunciado: "¿Qué problemática describe la fuerte concentración de población, comercio y sedes institucionales en la Región Metropolitana frente a regiones extremas?",
      alternativas: ["Autonomía rural", "Centralismo (relación centro-periferia)", "Aislamiento insular"],
      correcta: "b",
      explicacion: "El centralismo concentra recursos y decisiones en el centro, generando asimetrías con las demás regiones.",
    },
    practica: [
      {
        enunciado: "En una región chilena cuya natalidad desciende y cuya esperanza de vida supera los 80 años, ¿qué necesidad pública crecerá prioritariamente?",
        alternativas: [
          "Atención médica geriátrica, pensiones y espacios urbanos accesibles",
          "Eliminación de hospitales",
          "Cierre de rutas de transporte público",
        ],
        correcta: "a",
        explicacion: "El envejecimiento demográfico incrementa los requerimientos de salud, cuidados y accesibilidad para personas mayores.",
        pistas: ["Observa qué grupo etario crece en proporción.", "Aumentan las personas mayores.", "Crecen las demandas de salud geriátrica y accesibilidad."],
      },
      {
        enunciado: "¿Por qué la brecha de conectividad digital en comunas rurales agrava el aislamiento territorial?",
        alternativas: [
          "Porque impide sembrar trigo",
          "Porque sube la temperatura local",
          "Porque limita el acceso a educación online, telemedicina y trámites estatales",
        ],
        correcta: "c",
        explicacion: "Sin internet estable, las zonas apartadas quedan excluidas de servicios esenciales a distancia.",
        pistas: ["Piensa qué servicios hoy requieren conexión a internet.", "Educación, salud a distancia y trámites.", "La falta de red profundiza el aislamiento."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es una consecuencia directa de la migración campo-ciudad hacia grandes metrópolis?",
        alternativas: [
          "Envejecimiento y despoblamiento rural junto con mayor presión urbana en la ciudad receptora",
          "Desaparición de las ciudades",
          "Igualdad automática de ingresos",
        ],
        correcta: "a",
        explicacion: "Al emigrar jóvenes desde zonas rurales, el campo envejece mientras las urbes enfrentan mayor demanda de vivienda y transporte.",
      },
      {
        enunciado: "¿Qué desafío concreto exige planificar adecuadamente la llegada de migración laboral a una ciudad regional?",
        alternativas: [
          "Cerrar las escuelas locales",
          "Ampliar oportunamente vivienda, cupos escolares, salud primaria e integración comunitaria",
          "Eliminar el transporte público",
        ],
        correcta: "b",
        explicacion: "Una buena planificación territorial permite integrar el aporte laboral y cultural migrante asegurando servicios dignos.",
      },
      {
        enunciado: "¿Qué factor geográfico dificulta especialmente la conectividad terrestre en regiones como Aysén y Magallanes?",
        alternativas: [
          "La ausencia de agua dulce",
          "La cercanía inmediata a Santiago",
          "Extensas distancias, fiordos, islas y clima riguroso",
        ],
        correcta: "c",
        explicacion: "El relieve desmembrado, grandes distancias y condiciones climáticas exigen transporte marítimo, aéreo y caminos resilientes.",
      },
    ],
  },
  {
    oaId: "his-8b-oa22",
    codigo: "OA 22",
    titulo: "Desarrollo humano y desarrollo sustentable",
    modulo: "Módulo 4 · Geografía",
    objetivo: "Aplicar IDH, ventajas comparativas, inserción internacional y desarrollo sustentable al análisis de las regiones de Chile.",
    vocabulario: [
      { termino: "IDH", definicion: "Índice de Desarrollo Humano que mide bienestar combinando salud, educación e ingreso digno.", ejemplo: "Escala de 0 a 1 creada por el PNUD." },
      { termino: "Desarrollo sustentable", definicion: "Equilibrio entre crecimiento económico, bienestar social y protección ambiental para las futuras generaciones.", ejemplo: "Energías limpias con resguardo de biodiversidad." },
    ],
    microTramo: {
      titulo: "Más allá del ingreso",
      consigna: "Evalúa toda actividad regional revisando sus pilares económico, social y ambiental.",
      contenido: "El IDH supera el PIB como medida de bienestar; agregar valor y cuidar agua y aire hace sustentable la economía regional.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Evaluar un proyecto regional",
      pasos: [
        "Parque eólico genera energía limpia y empleos (positivo).",
        "Si cruza una ruta de aves migratorias, exige reubicación y estudio ambiental.",
        "Solo es sustentable si cuida la biodiversidad junto con producir energía.",
      ],
      errorFrecuente: "Confundir crecimiento económico (más dinero producido) con desarrollo humano sustentable.",
    },
    tarjetas: [
      { frente: "¿Cuáles son las tres dimensiones del IDH?", reverso: "Salud (esperanza de vida), educación (escolaridad) e ingreso digno." },
      { frente: "¿Qué problema ambiental grave afecta a ciudades del sur como Temuco y Coyhaique en invierno?", reverso: "La contaminación atmosférica por humo de leña húmeda." },
    ],
    diagnostico: {
      enunciado: "¿Qué tres dimensiones combina el **Índice de Desarrollo Humano (IDH)** para evaluar la calidad de vida?",
      alternativas: [
        "Solo exportaciones, minería y población",
        "Salud, educación y nivel de vida digno (ingreso)",
        "Superficie territorial, clima y puertos",
      ],
      correcta: "b",
      explicacion: "El IDH evalúa esperanza de vida (salud), años de escolaridad (educación) e ingreso per cápita.",
    },
    practica: [
      {
        enunciado: "¿Por qué la gran radiación solar y los yacimientos de cobre y litio del Norte Grande representan **ventajas comparativas**?",
        alternativas: [
          "Porque son condiciones naturales destacadas que permiten especializarse y competir en mercados internacionales",
          "Porque impiden exportar productos",
          "Porque reemplazan la necesidad de educación",
        ],
        correcta: "a",
        explicacion: "Las ventajas comparativas surgen de recursos y condiciones favorables respecto de otras regiones del mundo.",
        pistas: ["Piensa en qué destaca productivamente al Norte Grande frente a otros países.", "Facilita producir minerales y energía solar a menor costo relativo.", "Eso define una ventaja comparativa."],
      },
      {
        enunciado: "¿Por qué el crecimiento económico por sí solo NO garantiza desarrollo sustentable?",
        alternativas: [
          "Porque el desarrollo sustentable prohíbe todo empleo",
          "Porque los países nunca exportan",
          "Porque producir más dinero puede agotar el agua, contaminar o aumentar desigualdades comprometiendo el futuro",
        ],
        correcta: "c",
        explicacion: "La sustentabilidad exige equilibrar economía, equidad social y preservación ecológica.",
        pistas: ["Recuerda los tres pilares de la sustentabilidad.", "El PIB solo mide producción monetaria.", "Si destruye ecosistemas o excluye personas, no es sustentable."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué estrategia fortalece a las regiones chilenas frente a caídas bruscas de precios internacionales de materias primas?",
        alternativas: [
          "Diversificar la matriz productiva y agregar valor mediante innovación y tecnología local",
          "Exportar un solo producto sin elaborar",
          "Cerrar todos los tratados comerciales",
        ],
        correcta: "a",
        explicacion: "Diversificar y sumar valor agregado reduce la vulnerabilidad ante fluctuaciones de commodities.",
      },
      {
        enunciado: "¿Qué medida concreta ayuda a enfrentar la contaminación del aire invernal en ciudades del centro-sur de Chile?",
        alternativas: [
          "Quemar leña más húmeda",
          "Mejorar aislación térmica de viviendas y avanzar hacia calefacción más limpia",
          "Eliminar las áreas verdes urbanas",
        ],
        correcta: "b",
        explicacion: "Mejor aislación reduce el consumo de combustible y las tecnologías limpias disminuyen material particulado.",
      },
      {
        enunciado: "En la Zona Central de Chile, ¿qué problema socioambiental frena directamente el desarrollo sustentable agrícola y urbano?",
        alternativas: [
          "Exceso de hielo polar",
          "Falta de radiación solar",
          "La megasequía y escasez hídrica en las cuencas",
        ],
        correcta: "c",
        explicacion: "La prolongada escasez de agua exige priorizar consumo humano, tecnificar riego y proteger glaciares y cuencas.",
      },
    ],
  },
];
