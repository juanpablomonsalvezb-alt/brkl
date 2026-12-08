import type { Leccion1m } from "./tipos";

export const LECCIONES_1M_HISTORIA: Leccion1m[] = [
  {
    oaId: "his-1m-oa1",
    codigo: "OA 1",
    titulo: "Ideas liberales y republicanas en el siglo XIX",
    modulo: "Módulo 1 · Siglo XIX y Estado-nación",
    objetivo: "Explicar los principios liberales y republicanos y sus expresiones políticas y económicas durante el siglo XIX.",
    vocabulario: [
      { termino: "Constitucionalismo", definicion: "Sistema que limita el poder de los gobernantes mediante una Constitución escrita.", ejemplo: "Cartas constitucionales que garantizan separación de poderes." },
      { termino: "Sufragio censitario", definicion: "Derecho a voto restringido a varones con propiedad, renta o alfabetización.", ejemplo: "Sistema electoral inicial de las repúblicas del siglo XIX." },
    ],
    microTramo: {
      titulo: "Contra el absolutismo",
      consigna: "Asocia el ideario republicano y liberal con soberanía popular, separación de poderes, igualdad legal, abolicionismo y libre mercado.",
      contenido: "El liberalismo tuvo una dimensión política (constituciones, parlamento, libertades públicas) y una económica (fin de monopolios y libre mercado).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Separación de poderes",
      pasos: [
        "En el absolutismo el rey dictaba leyes, gobernaba y juzgaba sin contrapesos.",
        "El liberalismo dividió el Estado en Ejecutivo, Legislativo y Judicial.",
        "Así cada poder fiscaliza al otro y resguarda derechos individuales.",
      ],
      errorFrecuente: "Pensar que las constituciones liberales tempranas concedieron sufragio universal inmediato a toda la población.",
    },
    tarjetas: [
      { frente: "¿En qué año abolió Chile definitivamente la esclavitud?", reverso: "En 1823 (tras la libertad de vientres de 1811)." },
      { frente: "¿Qué buscaba el parlamentarismo del siglo XIX?", reverso: "Fortalecer la representación ciudadana y limitar el poder arbitrario del Ejecutivo." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes principios caracteriza al ideario republicano y liberal del siglo XIX?",
      alternativas: [
        "Soberanía popular, separación de poderes e igualdad ante la ley.",
        "Derecho divino de los reyes y privilegios estamentales hereditarios.",
        "Monopolio comercial absoluto controlado por la corona.",
      ],
      correcta: "a",
      explicacion: "El liberalismo y republicanismo reemplazaron el absolutismo por constituciones, derechos y equilibrio de poderes.",
    },
    practica: [
      {
        enunciado: "¿Por qué las constituciones escritas fueron una exigencia central de las revoluciones liberales del siglo XIX?",
        alternativas: [
          "Porque fijaban límites legales a la autoridad y garantizaban derechos individuales.",
          "Porque prohibían la existencia de parlamentos y elecciones.",
          "Porque restablecían los monopolios coloniales.",
        ],
        correcta: "a",
        explicacion: "El constitucionalismo sometió a gobernantes y gobernados al imperio de la ley.",
        pistas: ["Piensa en frenar abusos de poder.", "Una carta escrita fija reglas y derechos.", "Limita la autoridad y garantiza derechos individuales."],
      },
      {
        enunciado: "¿Qué característica tenía el sufragio censitario predominante en la primera mitad del siglo XIX?",
        alternativas: [
          "Restringía el voto a hombres con determinados requisitos de renta, propiedad o alfabetización.",
          "Incluía el voto femenino y universal desde 1810.",
          "Se aplicaba únicamente en monarquías absolutas.",
        ],
        correcta: "a",
        explicacion: "La ampliación de la ciudadanía política fue una conquista gradual posterior.",
        pistas: ["'Censitario' alude a un censo de patrimonio o renta.", "Excluía a mujeres y sectores sin propiedades.", "Restringía el voto por requisitos económicos y educativos."],
      },
    ],
    comprobacion: [
      {
        enunciado: "La eliminación de monopolios coloniales y la apertura de puertos al comercio internacional expresaron el principio de:",
        alternativas: ["Libre mercado", "Absolutismo real", "Feudalismo agrario"],
        correcta: "a",
        explicacion: "El liberalismo económico defendió la libertad de comercio, empresa y propiedad privada.",
      },
      {
        enunciado: "¿Con qué principio liberal se vincula directamente el movimiento abolicionista del siglo XIX?",
        alternativas: [
          "Igualdad ante la ley y derechos individuales de libertad.",
          "Concentración de poderes en el monarca.",
          "Sufragio censitario.",
        ],
        correcta: "a",
        explicacion: "Cuestionó la contradicción entre proclamar derechos universales y mantener la esclavitud.",
      },
      {
        enunciado: "La oleada revolucionaria europea de 1848 conocida como la 'Primavera de los Pueblos' exigía principalmente:",
        alternativas: [
          "Constituciones, libertades públicas, ampliación del sufragio y soberanía nacional.",
          "El retorno al Imperio romano.",
          "La prohibición de la imprenta.",
        ],
        correcta: "a",
        explicacion: "Articuló demandas liberales, democráticas y nacionalistas en toda Europa.",
      },
    ],
  },
  {
    oaId: "his-1m-oa3",
    codigo: "OA 3",
    titulo: "Surgimiento del Estado-nación en Europa y América Latina",
    modulo: "Módulo 1 · Siglo XIX y Estado-nación",
    objetivo: "Analizar la reorganización geopolítica de Europa y América Latina a partir del surgimiento del Estado-nación en el siglo XIX.",
    vocabulario: [
      { termino: "Estado-nación", definicion: "Organización política soberana que busca coincidir con una comunidad cultural e histórica común.", ejemplo: "Unificación de Italia (1861) y Alemania (1871)." },
      { termino: "Federalismo", definicion: "Organización estatal que otorga autonomía política y normativa a estados o provincias.", ejemplo: "Debate centralismo vs. federalismo en América Latina." },
    ],
    microTramo: {
      titulo: "Unificación, separación y fronteras",
      consigna: "Distingue procesos nacionalistas unificadores (Italia, Alemania) de separatistas (Grecia, Bélgica) y la fragmentación americana.",
      contenido: "En América Latina la disolución de la Gran Colombia, las disputas entre centralistas y federalistas y las campañas sobre territorios indígenas reconfiguraron el mapa.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Italia y Alemania versus Gran Colombia",
      pasos: [
        "En Europa central, reinos y principados dispersos se unificaron en Italia (1861-1870) y Alemania (1871).",
        "En Sudamérica, la Gran Colombia se disolvió en 1830 en tres repúblicas distintas.",
        "En ambos continentes el nacionalismo redibujó fronteras y símbolos patrios.",
      ],
      errorFrecuente: "Confundir Estado (instituciones y leyes) con nación (comunidad cultural e identitaria).",
    },
    tarjetas: [
      { frente: "¿Qué países europeos surgieron por unificación de múltiples estados en el siglo XIX?", reverso: "Italia (1861-1870) y Alemania (1871)." },
      { frente: "¿En qué países actuales se dividió la Gran Colombia en 1830?", reverso: "Colombia (Nueva Granada), Venezuela y Ecuador." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes pares corresponde a procesos de unificación nacional en la Europa del siglo XIX?",
      alternativas: ["Italia y Alemania", "Grecia y Bélgica", "Portugal y España"],
      correcta: "a",
      explicacion: "Italia y Alemania unificaron decenas de reinos y principados en grandes Estados nacionales.",
    },
    practica: [
      {
        enunciado: "La independencia de Grecia frente al Imperio otomano y de Bélgica frente a los Países Bajos en 1830 son ejemplos de nacionalismo:",
        alternativas: ["Separatista", "Colonial mercantilista", "Feudal"],
        correcta: "a",
        explicacion: "Ambos pueblos se separaron de estados mayores para fundar Estados-nación independientes.",
        pistas: ["No unieron varios reinos, sino que se separaron de un dominio previo.", "Buscaban independencia propia.", "Es nacionalismo separatista."],
      },
      {
        enunciado: "¿Qué reflejó la 'Campaña del Desierto' en Argentina durante el siglo XIX?",
        alternativas: [
          "La expansión militar estatal para someter territorios indígenas y consolidar soberanía nacional.",
          "La unión pacífica de todos los países sudamericanos.",
          "La independencia de Bélgica en 1830.",
        ],
        correcta: "a",
        explicacion: "Fue una política estatal de ocupación territorial con severo impacto sobre pueblos originarios.",
        pistas: ["Fue una política territorial del Estado argentino en la Pampa y Patagonia.", "Implicó desplazamiento y sometimiento indígena.", "Buscó consolidar soberanía estatal por vía militar."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué tensión política marcó el debate interno de muchas nuevas repúblicas latinoamericanas?",
        alternativas: ["Centralismo versus federalismo", "Monarquía otomana versus feudalismo", "Guerra Fría"],
        correcta: "a",
        explicacion: "Se discutió intensamente si concentrar el gobierno en la capital o otorgar autonomía provincial.",
      },
      {
        enunciado: "¿Qué herramientas usaron los Estados del siglo XIX para construir sentido de pertenencia nacional?",
        alternativas: [
          "Educación pública, lengua común, himnos, banderas e historia patria.",
          "Supresión de todas las escuelas y mapas.",
          "Eliminación de las fronteras estatales.",
        ],
        correcta: "a",
        explicacion: "Las instituciones estatales difundieron símbolos y relatos comunes para cohesionar a la población.",
      },
      {
        enunciado: "¿Qué diferencia conceptual existe entre Estado y nación?",
        alternativas: [
          "Estado es la estructura política-jurídica soberana; nación es la comunidad unida por lazos culturales e identidad.",
          "Son exactamente lo mismo en cualquier contexto.",
          "Nación significa únicamente el poder judicial.",
        ],
        correcta: "a",
        explicacion: "Dentro de un mismo Estado pueden coexistir diversas tradiciones culturales o naciones.",
      },
    ],
  },
  {
    oaId: "his-1m-oa7",
    codigo: "OA 7",
    titulo: "La Primera Guerra Mundial y sus consecuencias globales",
    modulo: "Módulo 1 · Crisis del orden decimonónico",
    objetivo: "Analizar causas, carácter de guerra total, impacto en la sociedad civil y consecuencias geopolíticas de la Primera Guerra Mundial.",
    vocabulario: [
      { termino: "Guerra total", definicion: "Conflicto que moviliza toda la economía, tecnología y población civil hacia el esfuerzo bélico.", ejemplo: "Fábricas reconvertidas y racionamiento en 1914-1918." },
      { termino: "Paz Armada", definicion: "Período previo a 1914 marcado por carrera armamentista y alianzas rivales en Europa.", ejemplo: "Triple Entente frente a la Triple Alianza." },
    ],
    microTramo: {
      titulo: "1914-1918: quiebre del siglo XIX",
      consigna: "Conecta causas profundas (imperialismo, alianzas, nacionalismo) con consecuencias (fin de imperios, URSS, ascenso de EE. UU. y voto femenino).",
      contenido: "La entrada masiva de mujeres al trabajo sostuvo la retaguardia y aceleró derechos políticos; la destrucción industrial quebró la fe en el progreso indefinido.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Impacto en el rol femenino",
      pasos: [
        "Millones de hombres fueron reclutados hacia las trincheras.",
        "Las mujeres ocuparon fábricas, transporte, hospitales y oficinas.",
        "Esto impulsó el movimiento sufragista y la conquista del voto femenino tras 1918.",
      ],
      errorFrecuente: "Atribuir la guerra únicamente al atentado de Sarajevo sin mencionar las causas estructurales previas.",
    },
    tarjetas: [
      { frente: "¿Qué cuatro imperios desaparecieron al terminar la Primera Guerra Mundial?", reverso: "Los imperios alemán, austrohúngaro, ruso y otomano." },
      { frente: "¿Qué tratado impuso duras condiciones a Alemania en 1919?", reverso: "El Tratado de Versalles." },
    ],
    diagnostico: {
      enunciado: "¿Cuál fue el impacto social más visible de la Primera Guerra Mundial sobre las mujeres en Europa y Estados Unidos?",
      alternativas: [
        "Su incorporación masiva al trabajo industrial y público, fortaleciendo la conquista del voto femenino.",
        "Su exclusión total de hospitales y oficinas durante el conflicto.",
        "La desaparición definitiva del movimiento feminista.",
      ],
      correcta: "a",
      explicacion: "La movilización general abrió masivamente el empleo femenino y aceleró la ampliación ciudadana.",
    },
    practica: [
      {
        enunciado: "¿Qué potencia económica consolidó su liderazgo mundial como principal acreedor al finalizar la Primera Guerra Mundial?",
        alternativas: ["Estados Unidos", "El Imperio austrohúngaro", "El Imperio otomano"],
        correcta: "a",
        explicacion: "Sin combates en su territorio, Estados Unidos financió a los aliados y emergió como primera potencia económica.",
        pistas: ["No sufrió destrucción de sus fábricas ni ciudades.", "Ingresó en 1917 y financió la reconstrucción europea.", "Fue Estados Unidos."],
      },
      {
        enunciado: "¿Por qué la Primera Guerra Mundial provocó la crisis de la 'idea de progreso' del siglo XIX?",
        alternativas: [
          "Porque la ciencia y la industria se emplearon para la destrucción masiva y millones de muertes.",
          "Porque se prohibió toda investigación tecnológica en Europa.",
          "Porque no hubo avances en transporte ni comunicaciones.",
        ],
        correcta: "a",
        explicacion: "Gases tóxicos, ametralladoras y tanques mostraron que el progreso técnico no garantizaba bienestar moral.",
        pistas: ["En el siglo XIX se creía que la ciencia traería paz y felicidad automáticas.", "Las trincheras mostraron el uso letal de la industria.", "La ciencia y la industria sirvieron para la destrucción masiva."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué acontecimiento de 1917 transformó a Rusia y dio paso al surgimiento de la URSS?",
        alternativas: ["La Revolución Rusa", "La unificación alemana", "El Tratado de Ancón"],
        correcta: "a",
        explicacion: "La Revolución de 1917 derrocó al zarismo e instauró el primer Estado socialista.",
      },
      {
        enunciado: "¿Cómo afectó el desarrollo del salitre sintético durante la Gran Guerra a la economía chilena?",
        alternativas: [
          "Redujo drásticamente la demanda mundial del salitre natural chileno tras 1918.",
          "Duplicó para siempre el monopolio salitrero de Chile.",
          "No tuvo ningún efecto en América Latina.",
        ],
        correcta: "a",
        explicacion: "Alemania sintetizó nitratos artificialmente, golpeando las exportaciones salitreras chilenas.",
      },
      {
        enunciado: "¿Cuál de los siguientes factores corresponde a una causa estructural de la Gran Guerra?",
        alternativas: [
          "Imperialismo, carrera armamentista y sistema de alianzas rivales.",
          "La crisis bursátil de 1929.",
          "La caída del Muro de Berlín.",
        ],
        correcta: "a",
        explicacion: "Esas tensiones acumuladas durante décadas estallaron en cadena en 1914.",
      },
    ],
  },
  {
    oaId: "his-1m-oa8",
    codigo: "OA 8",
    titulo: "Formación de la República de Chile y Constitución de 1833",
    modulo: "Módulo 2 · República de Chile siglo XIX",
    objetivo: "Analizar los debates políticos de la década de 1820 y los factores de estabilidad institucional bajo la Constitución de 1833.",
    vocabulario: [
      { termino: "Pipiolos y pelucones", definicion: "Principales facciones políticas de la década de 1820: liberales (pipiolos) y conservadores (pelucones).", ejemplo: "Se enfrentaron en la guerra civil de 1829-1830." },
      { termino: "Leyes periódicas", definicion: "Atribución del Congreso de 1833 para aprobar regularmente presupuesto, impuestos y fuerzas armadas.", ejemplo: "Herramienta clave de fiscalización parlamentaria." },
    ],
    microTramo: {
      titulo: "De los ensayos a 1833",
      consigna: "Comprende que 1823-1830 fue un aprendizaje político y que la Constitución de 1833 combinó Ejecutivo fuerte, voto censitario y Estado unitario.",
      contenido: "Tras la batalla de Lircay (1830), el orden portaliano subordinó al ejército al poder civil y dio estabilidad temprana a Chile.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Poder presidencial en 1833",
      pasos: [
        "El Presidente duraba 5 años con reelección inmediata (gobiernos de 10 años).",
        "Podía decretar estado de sitio, vetar leyes y nombrar intendentes.",
        "La ciudadanía era censitaria: hombres alfabetizados con patrimonio o renta.",
      ],
      errorFrecuente: "Creer que Diego Portales fue Presidente de Chile (fue ministro clave, nunca Presidente).",
    },
    tarjetas: [
      { frente: "¿Qué batalla de 1830 selló el triunfo conservador-estanquero sobre los liberales?", reverso: "La batalla de Lircay (abril de 1830)." },
      { frente: "¿Durante cuántos años rigió la Constitución de 1833?", reverso: "Más de 90 años, desde 1833 hasta 1925." },
    ],
    diagnostico: {
      enunciado: "¿Qué bando político defendía la descentralización y la autonomía de las provincias en 1826?",
      alternativas: ["Los federalistas", "Los o'higginistas", "Los estanqueros"],
      correcta: "a",
      explicacion: "Liderados por José Miguel Infante, impulsaron las Leyes Federales de 1826.",
    },
    practica: [
      {
        enunciado: "¿Cuál era una característica central de la Constitución chilena de 1833?",
        alternativas: [
          "Establecía un Ejecutivo muy fuerte con reelección inmediata, Estado unitario y voto censitario.",
          "Implantaba un régimen federal con voto universal femenino.",
          "Eliminaba por completo al Congreso Nacional.",
        ],
        correcta: "a",
        explicacion: "Concentró amplias atribuciones en el Presidente manteniendo un Congreso con leyes periódicas.",
        pistas: ["Fue redactada bajo predominio conservador-portaliano.", "Exigía renta y lectura para votar.", "Ejecutivo fuerte, Estado unitario y voto censitario."],
      },
      {
        enunciado: "¿Qué principio clave impulsó Diego Portales para alcanzar estabilidad institucional en Chile?",
        alternativas: [
          "Un gobierno fuerte, impersonal y respetuoso de la autoridad civil por sobre los caudillos militares.",
          "La disolución del Estado central en ocho repúblicas independientes.",
          "El retorno a la corona española.",
        ],
        correcta: "a",
        explicacion: "El ideal portaliano buscó institucionalizar el orden subordinando las armas al poder civil.",
        pistas: ["Portales desconfiaba del caudillismo personalista.", "Creó la Guardia Nacional como contrapeso.", "Promovió un gobierno fuerte e impersonal bajo poder civil."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué herramienta de la Constitución de 1833 permitió luego al Congreso limitar al Presidente?",
        alternativas: ["Las leyes periódicas (presupuesto, impuestos y fuerzas armadas)", "Las Leyes Federales de 1826", "El veto absoluto presidencial"],
        correcta: "a",
        explicacion: "Sin aprobación parlamentaria del presupuesto, el Ejecutivo no podía gobernar normalmente.",
      },
      {
        enunciado: "¿Qué avance social se promulgó en 1823 durante el gobierno de Ramón Freire?",
        alternativas: ["La abolición definitiva de la esclavitud en Chile", "La jornada laboral de 8 horas", "El voto femenino"],
        correcta: "a",
        explicacion: "Chile fue uno de los primeros países de América en abolir totalmente la esclavitud en 1823.",
      },
      {
        enunciado: "¿Qué religión estableció como oficial la Constitución de 1833?",
        alternativas: ["La católica, apostólica y romana", "Estado laico sin religión oficial", "Libertad total de cultos públicos desde 1833"],
        correcta: "a",
        explicacion: "El artículo 5 consagró la religión católica excluyendo el ejercicio público de cualquier otra (reformado décadas después).",
      },
    ],
  },
  {
    oaId: "his-1m-oa10",
    codigo: "OA 10",
    titulo: "Inserción económica de Chile, hacienda y salitre",
    modulo: "Módulo 2 · República de Chile siglo XIX",
    objetivo: "Explicar la inserción primario-exportadora de Chile en el siglo XIX, la persistencia de la hacienda e inquilinaje y la economía salitrera.",
    vocabulario: [
      { termino: "Inquilinaje", definicion: "Relación laboral rural de la hacienda donde campesinos recibían casa y tierra a cambio de trabajo obligatorio.", ejemplo: "Base laboral predominante en el Valle Central del siglo XIX." },
      { termino: "Fichas salitreras", definicion: "Medio de pago emitido por oficinas salitreras válido solo en la pulpería de la misma empresa.", ejemplo: "Limitaba la libertad económica del obrero pampino." },
    ],
    microTramo: {
      titulo: "Dos caras de una misma economía",
      consigna: "Conecta el dinamismo exportador (plata, cobre, trigo, salitre) con la persistencia de la hacienda rural y la precariedad obrera en la pampa.",
      contenido: "El Estado chileno financió obras públicas mediante impuestos aduaneros al salitre, pero quedó vulnerable a crisis externas y sustitutos sintéticos.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Trigo hacia California y Australia",
      pasos: [
        "Las fiebres del oro (1848-1860) dispararon la demanda de alimentos en el Pacífico.",
        "Las haciendas del Valle Central exportaron grandes volúmenes de trigo y harina.",
        "Pese al auge comercial, mantuvieron técnicas tradicionales y trabajo de inquilinos.",
      ],
      errorFrecuente: "Pensar que las oficinas salitreras eran en su mayoría de propiedad estatal chilena (predominaba capital privado extranjero y el Estado cobraba impuestos).",
    },
    tarjetas: [
      { frente: "¿Cómo obtenía recursos el Estado chileno del auge del salitre?", reverso: "Mediante impuestos aduaneros cobrados por cada quintal exportado." },
      { frente: "¿Qué diferencia al inquilino del peón en la hacienda decimonónica?", reverso: "El inquilino residía establemente en la hacienda; el peón era trabajador temporal y móvil." },
    ],
    diagnostico: {
      enunciado: "¿Cómo se insertó principalmente Chile en el mercado internacional durante el siglo XIX?",
      alternativas: [
        "Exportando materias primas (trigo, plata, cobre, salitre) e importando manufacturas industriales.",
        "Exportando automóviles y locomotoras hacia Gran Bretaña.",
        "Cerrando completamente sus puertos al comercio exterior.",
      ],
      correcta: "a",
      explicacion: "Chile adoptó un modelo primario-exportador articulado con las potencias industriales atlánticas.",
    },
    practica: [
      {
        enunciado: "¿Qué caracterizaba a la hacienda del Valle Central durante el siglo XIX?",
        alternativas: [
          "Gran propiedad rural con relaciones paternalistas basadas en el inquilinaje y escasa mecanización.",
          "Fábrica urbana altamente automatizada con sindicatos legales.",
          "Cooperativa indígena autónoma en el altiplano.",
        ],
        correcta: "a",
        explicacion: "La hacienda combinó producción agrícola exportadora con una estructura social tradicional y jerárquica.",
        pistas: ["Se ubicaba en el campo del Chile central.", "Su fuerza laboral estable eran los inquilinos.", "Gran propiedad rural paternalista con inquilinaje."],
      },
      {
        enunciado: "¿Por qué la dependencia fiscal del salitre volvía vulnerable a la economía chilena?",
        alternativas: [
          "Porque una caída de precios o la invención de sustitutos sintéticos desplomaba los ingresos del Estado.",
          "Porque el salitre no tenía demanda en Europa.",
          "Porque Chile prohibió exportar minerales en 1885.",
        ],
        correcta: "a",
        explicacion: "La monoexportación expone todo el presupuesto nacional a ciclos y cambios tecnológicos externos.",
        pistas: ["Piensa qué pasa cuando más de la mitad del fisco depende de un solo producto.", "El salitre sintético afectó gravemente ese ingreso.", "Cualquier crisis o sustituto desplomaba el presupuesto estatal."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué el pago con fichas en la pampa perjudicaba a las familias obreras?",
        alternativas: [
          "Solo podían cambiarse en la pulpería de la empresa, a precios fijados por el propio empleador.",
          "Tenían mayor valor que el oro en Santiago.",
          "Permitían ahorrar fácilmente en bancos extranjeros.",
        ],
        correcta: "a",
        explicacion: "El sistema de fichas creaba un monopolio de consumo dentro de la oficina salitrera.",
      },
      {
        enunciado: "¿Para qué se utilizaba principalmente el salitre chileno en Europa a fines del siglo XIX?",
        alternativas: [
          "Como fertilizante agrícola y materia prima para explosivos.",
          "Como combustible para trenes eléctricos.",
          "Para fabricar telas de algodón.",
        ],
        correcta: "a",
        explicacion: "Su alto contenido de nitratos lo hizo esencial para la agricultura europea y la industria química.",
      },
      {
        enunciado: "¿Qué mercados impulsaron el auge exportador del trigo chileno entre 1848 y 1860?",
        alternativas: ["California y Australia", "Rusia y Japón", "Egipto e India"],
        correcta: "a",
        explicacion: "Las fiebres del oro en California y Australia demandaron trigo y harina desde puertos chilenos.",
      },
    ],
  },
  {
    oaId: "his-1m-oa12",
    codigo: "OA 12",
    titulo: "Exploración del territorio, ciencia y administración estatal",
    modulo: "Módulo 2 · Conformación territorial",
    objetivo: "Describir el rol de misiones científicas, la Universidad de Chile, censos y redes de transporte en el conocimiento y control del territorio en el siglo XIX.",
    vocabulario: [
      { termino: "Misiones científicas", definicion: "Expediciones contratadas por el Estado para levantar mapas, estudiar flora, fauna y minerales.", ejemplo: "Claudio Gay, Ignacio Domeyko y Rodulfo Philippi." },
      { termino: "Censo nacional", definicion: "Recuento estadístico periódico de habitantes, oficios y condiciones del país.", ejemplo: "Base para administrar provincias, escuelas y elecciones." },
    ],
    microTramo: {
      titulo: "Ciencia y soberanía",
      consigna: "Recuerda que mapas, censos, ferrocarriles y la Universidad de Chile fueron instrumentos estatales clave para conocer e integrar el territorio.",
      contenido: "Entre 1810 y 1890 el territorio bajo control efectivo del Estado se expandió hacia Magallanes, la Araucanía, el Norte Grande y Rapa Nui.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Claudio Gay e Ignacio Domeyko",
      pasos: [
        "Claudio Gay cartografió el país y catalogó su flora, fauna e historia.",
        "Ignacio Domeyko impulsó la minería científica y fue rector de la Universidad de Chile.",
        "Sus trabajos permitieron explotar recursos y respaldar límites estatales.",
      ],
      errorFrecuente: "Creer que las fronteras actuales de Chile existían ya plenamente controladas en 1810.",
    },
    tarjetas: [
      { frente: "¿En qué año se fundó la Universidad de Chile y quién fue su primer rector?", reverso: "En 1842; su primer rector fue Andrés Bello." },
      { frente: "¿Qué inauguró la línea Caldera-Copiapó en 1851?", reverso: "El primer ferrocarril de Chile, clave para exportar minerales e integrar el territorio." },
    ],
    diagnostico: {
      enunciado: "¿Por qué el Estado chileno contrató a científicos como Claudio Gay e Ignacio Domeyko en el siglo XIX?",
      alternativas: [
        "Para explorar el territorio, levantar mapas, identificar recursos naturales y fortalecer la educación científica.",
        "Para impedir la construcción de ferrocarriles y puertos.",
        "Para redactar leyes exclusivamente europeas sin relación con Chile.",
      ],
      correcta: "a",
      explicacion: "Conocer científicamente el país era indispensable para administrarlo, explotar sus riquezas y fijar fronteras.",
    },
    practica: [
      {
        enunciado: "¿Qué función estratégica cumplieron los censos y la Oficina de Estadística creada en 1843?",
        alternativas: [
          "Cuantificar la población y sus características para planificar impuestos, escuelas y administración estatal.",
          "Reemplazar completamente al Poder Judicial.",
          "Prohibir la migración interna entre provincias.",
        ],
        correcta: "a",
        explicacion: "Los datos demográficos permitieron al Estado gobernar con información precisa sobre el país.",
        pistas: ["Un censo cuenta y caracteriza habitantes.", "Sirve para tomar decisiones públicas informadas.", "Permitió planificar impuestos, escuelas y administración."],
      },
      {
        enunciado: "¿Cómo aportaron el ferrocarril y el telégrafo a la consolidación del Estado chileno decimonónico?",
        alternativas: [
          "Integraron mercados regionales, aceleraron las comunicaciones oficiales y facilitaron el control administrativo.",
          "Aislaron aún más a las provincias del centro del país.",
          "Solo se usaron para paseos recreativos en Santiago.",
        ],
        correcta: "a",
        explicacion: "Acortaron drásticamente los tiempos de traslado de bienes, personas y órdenes gubernamentales.",
        pistas: ["Piensa en conectividad física y de información.", "Reducen distancias entre Santiago y provincias.", "Integraron mercados y aceleraron la administración estatal."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué hito de 1843 consolidó tempranamente la presencia chilena en el extremo austral?",
        alternativas: [
          "La toma de posesión del estrecho de Magallanes y fundación de Fuerte Bulnes.",
          "La firma del Tratado de Lima.",
          "La fundación del Partido Obrero Socialista.",
        ],
        correcta: "a",
        explicacion: "La expedición de la goleta Ancud aseguró la soberanía en el paso bioceánico austral.",
      },
      {
        enunciado: "¿Qué institución fundada en 1842 centralizó la educación y promovió estudios geográficos y científicos sobre Chile?",
        alternativas: ["La Universidad de Chile", "La Sociedad de las Naciones", "La FOCh"],
        correcta: "a",
        explicacion: "La Universidad de Chile fue pilar del proyecto educativo y científico estatal del siglo XIX.",
      },
      {
        enunciado: "¿Qué acuerdo limítrofe de 1881 fijó la frontera cordillerana principal entre Chile y Argentina?",
        alternativas: ["El Tratado de Límites de 1881", "El Tratado de Versalles", "El Tratado de Ancón"],
        correcta: "a",
        explicacion: "Estableció las altas cumbres que dividen aguas y el reparto de Tierra del Fuego y el estrecho.",
      },
    ],
  },
  {
    oaId: "his-1m-oa14",
    codigo: "OA 14",
    titulo: "La ocupación de la Araucanía y el pueblo mapuche",
    modulo: "Módulo 2 · Conformación territorial",
    objetivo: "Explicar la ocupación de la Araucanía como política estatal y analizar sus impactos territoriales, económicos y culturales sobre la sociedad mapuche.",
    vocabulario: [
      { termino: "Reducciones (Títulos de Merced)", definicion: "Pequeñas porciones de tierra asignadas a comunidades mapuche tras la ocupación estatal.", ejemplo: "Representaron cerca del 5-6 % de su territorio histórico." },
      { termino: "Wallmapu", definicion: "Territorio ancestral mapuche que conservaba autonomía al sur del Biobío antes de 1860.", ejemplo: "Fue incorporado por vía militar y administrativa entre 1862 y 1883." },
    ],
    microTramo: {
      titulo: "Política estatal y despojo territorial",
      consigna: "Analiza el proceso integrando motivaciones estatales (trigo, continuidad territorial) con las consecuencias sufridas por las comunidades mapuche.",
      contenido: "El Estado combinó campañas militares, fundación de ciudades (Angol, Temuco), ferrocarril, remate de tierras a privados y reubicación en reducciones.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · De la autonomía a las reducciones",
      pasos: [
        "Antes de 1860 el pueblo mapuche mantenía autonomía política y ganadería extensiva.",
        "Entre 1862 y 1883 el ejército avanzó fundando fuertes, ciudades y tendiendo rieles.",
        "La Comisión Radicadora confinó a las familias en pequeños lotes, empobreciendo su economía.",
      ],
      errorFrecuente: "Pensar que la Araucanía era un territorio despoblado o que las reducciones conservaron la mayoría de las tierras mapuche.",
    },
    tarjetas: [
      { frente: "¿Por qué la historiografía actual usa 'Ocupación' en lugar de 'Pacificación' de la Araucanía?", reverso: "Porque el término 'Ocupación' refleja fielmente la intervención militar estatal sobre un territorio autónomo y poblado." },
      { frente: "¿Qué ciudad estratégica fue fundada en 1881 durante la fase final de la campaña?", reverso: "Temuco (junto al río Cautín)." },
    ],
    diagnostico: {
      enunciado: "¿Qué interés económico impulsó al Estado chileno a ocupar la Araucanía en la segunda mitad del siglo XIX?",
      alternativas: [
        "Incorporar tierras fértiles para expandir la producción de trigo y ganadería.",
        "Extraer salitre del desierto de Atacama.",
        "Construir un canal interoceánico en el Biobío.",
      ],
      correcta: "a",
      explicacion: "La expansión agrícola y la conectividad territorial con el sur fueron motivaciones centrales.",
    },
    practica: [
      {
        enunciado: "¿Qué impacto tuvo el sistema de reducciones (Títulos de Merced) sobre el pueblo mapuche?",
        alternativas: [
          "Redujo drásticamente su territorio ancestral, provocó empobrecimiento y pérdida de autonomía política.",
          "Amplió las tierras ganaderas mapuche hasta Santiago.",
          "Reconoció un Estado mapuche independiente.",
        ],
        correcta: "a",
        explicacion: "Las comunidades quedaron confinadas a una pequeña fracción de sus tierras mientras el resto fue rematado a privados y colonos.",
        pistas: ["Evalúa qué porcentaje de tierras conservaron.", "Pasaron de ganadería extensiva a minifundios.", "Sufrieron pérdida territorial, empobrecimiento y pérdida de autonomía."],
      },
      {
        enunciado: "Además de la acción militar, ¿qué instrumentos utilizó el Estado para consolidar su control en la Araucanía?",
        alternativas: [
          "Fundación de ciudades, extensión del ferrocarril y remate de tierras a privados y colonos.",
          "Abolición de los ferrocarriles en el sur.",
          "Entrega de autonomía fiscal a los lonkos.",
        ],
        correcta: "a",
        explicacion: "Infraestructura, urbanización y legislación de propiedad aseguraron el control estatal permanente.",
        pistas: ["Piensa en cómo se pobló y conectó la zona tras los fuertes.", "Se fundaron ciudades como Temuco y llegó el tren.", "Fundación de ciudades, ferrocarril y remate de tierras."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué río marcaba históricamente la frontera norte del territorio autónomo mapuche antes de 1860?",
        alternativas: ["El río Biobío", "El río Loa", "El río Mapocho"],
        correcta: "a",
        explicacion: "Desde el período colonial, el Biobío operaba como frontera reconocida en parlamentos.",
      },
      {
        enunciado: "¿Qué obra de ingeniería inaugurada en 1890 simbolizó la llegada del ferrocarril a la Araucanía?",
        alternativas: ["El Viaducto del Malleco", "El puerto de Iquique", "El ferrocarril Arica-La Paz"],
        correcta: "a",
        explicacion: "Permitió cruzar el río Malleco e integrar ferroviariamente la región con el centro del país.",
      },
      {
        enunciado: "¿Por qué estudiar la ocupación de la Araucanía es clave para entender el Chile actual?",
        alternativas: [
          "Porque explica el origen histórico de demandas territoriales y de reconocimiento del pueblo mapuche.",
          "Porque no dejó ninguna consecuencia después de 1890.",
          "Porque fue un conflicto exclusivo con potencias europeas.",
        ],
        correcta: "a",
        explicacion: "El despojo de tierras y la radicación del siglo XIX siguen gravitando en el debate público contemporáneo.",
      },
    ],
  },
  {
    oaId: "his-1m-oa15",
    codigo: "OA 15",
    titulo: "La Guerra del Pacífico y sus proyecciones",
    modulo: "Módulo 2 · Conformación territorial",
    objetivo: "Analizar causas económicas y diplomáticas de la Guerra del Pacífico, sus impactos en Chile y su proyección en las relaciones vecinales.",
    vocabulario: [
      { termino: "Tratado de Ancón (1883)", definicion: "Acuerdo de paz entre Chile y Perú que cedió Tarapacá a Chile.", ejemplo: "Tacna y Arica se resolvieron definitivamente en el Tratado de Lima (1929)." },
      { termino: "Tratado de Paz y Amistad (1904)", definicion: "Acuerdo definitivo entre Chile y Bolivia tras la Guerra del Pacífico.", ejemplo: "Fijó fronteras, libre tránsito comercial y ferrocarril Arica-La Paz." },
    ],
    microTramo: {
      titulo: "Salitre, fronteras y vecindad",
      consigna: "Distingue las causas económicas profundas (riqueza salitrera) del detonante (impuesto de 10 centavos de 1878) y los tratados con Perú y Bolivia.",
      contenido: "La victoria amplió el territorio nacional con Tarapacá y Antofagasta, disparó los ingresos fiscales por salitre y marcó las relaciones vecinales hasta hoy.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Tratados con Perú vs. Bolivia",
      pasos: [
        "Con Perú: Tratado de Ancón (1883) y Tratado de Lima (1929: Tacna a Perú, Arica a Chile).",
        "Con Bolivia: Pacto de Tregua (1884) y Tratado de Paz y Amistad (1904).",
        "Distinguir ambos procesos evita confundir los acuerdos diplomáticos.",
      ],
      errorFrecuente: "Confundir el Tratado de Ancón (con Perú) con el Tratado de 1904 (con Bolivia).",
    },
    tarjetas: [
      { frente: "¿Qué recurso mineral fue el centro económico de la Guerra del Pacífico?", reverso: "El salitre del desierto de Atacama." },
      { frente: "¿Qué resolvió el Tratado de Lima de 1929 entre Chile y Perú?", reverso: "Devolvió Tacna a Perú y ratificó la soberanía chilena sobre Arica." },
    ],
    diagnostico: {
      enunciado: "¿Qué medida detonó directamente la crisis diplomática que llevó a la Guerra del Pacífico en 1879?",
      alternativas: [
        "El impuesto boliviano de 10 centavos por quintal de salitre exportado, considerado contrario al Tratado de 1874.",
        "La firma del Tratado de Versalles.",
        "La construcción del ferrocarril Caldera-Copiapó.",
      ],
      correcta: "a",
      explicacion: "El Tratado de 1874 prohibía alzar tributos a empresas chilenas en Antofagasta durante 25 años.",
    },
    practica: [
      {
        enunciado: "¿Cuál fue una consecuencia económica inmediata para el Estado chileno tras incorporar Tarapacá y Antofagasta?",
        alternativas: [
          "Un enorme incremento de los ingresos fiscales gracias a los impuestos de exportación del salitre.",
          "La desaparición total de la minería en el norte del país.",
          "La suspensión de todas las obras públicas hasta 1930.",
        ],
        correcta: "a",
        explicacion: "Los tributos salitreros financiaron ferrocarriles, escuelas, puertos y expansión estatal.",
        pistas: ["El Norte Grande concentraba las mayores reservas mundiales de salitre.", "El fisco cobraba derechos de exportación.", "Disparó los ingresos fiscales del Estado chileno."],
      },
      {
        enunciado: "¿Qué pacto secreto firmado en 1873 amplió el conflicto de 1879 involucrando a Perú?",
        alternativas: [
          "El tratado defensivo entre Perú y Bolivia.",
          "La Triple Entente europea.",
          "El Pacto de Tregua de 1884.",
        ],
        correcta: "a",
        explicacion: "La alianza defensiva peruano-boliviana llevó a la declaración de guerra entre Chile y ambos países.",
        pistas: ["Se firmó seis años antes del conflicto entre dos países vecinos.", "Unió diplomática y militarmente a Lima y La Paz.", "Fue el tratado defensivo entre Perú y Bolivia."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué consecuencia geopolítica dejó el Tratado de Paz y Amistad de 1904 para Bolivia?",
        alternativas: [
          "Fijó la frontera definitiva dejando a Bolivia sin salida soberana al mar, con libre tránsito comercial por puertos chilenos.",
          "Entregó Tarapacá a Bolivia.",
          "Anuló el ferrocarril Arica-La Paz.",
        ],
        correcta: "a",
        explicacion: "Consolidó la mediterraneidad boliviana y estableció facilidades de tránsito y el ferrocarril hacia Arica.",
      },
      {
        enunciado: "¿Qué transformación social interna impulsó en Chile la anexión del Norte Grande salitrero?",
        alternativas: [
          "Migración masiva de trabajadores hacia la pampa y formación de un numeroso proletariado minero.",
          "Despoblamiento total de las ciudades portuarias del norte.",
          "Fin del trabajo asalariado en todo el país.",
        ],
        correcta: "a",
        explicacion: "Miles de peones del centro y sur poblaron las oficinas salitreras y puertos del norte.",
      },
      {
        enunciado: "¿Qué campañas militares aseguraron inicialmente el dominio marítimo chileno en 1879?",
        alternativas: [
          "Los combates navales de Iquique y Angamos.",
          "La batalla de Lircay.",
          "La batalla del Somme.",
        ],
        correcta: "a",
        explicacion: "Tras Angamos (octubre 1879), Chile obtuvo el control del mar para desplegar sus tropas hacia el norte.",
      },
    ],
  },
  {
    oaId: "his-1m-oa18",
    codigo: "OA 18",
    titulo: "La cuestión social, movimiento obrero y sectores medios",
    modulo: "Módulo 3 · Cambio de siglo en Chile",
    objetivo: "Analizar el origen y características de la cuestión social en Chile, las luchas obreras, las primeras leyes sociales y el protagonismo de los sectores medios.",
    vocabulario: [
      { termino: "Conventillo", definicion: "Vivienda urbana colectiva y hacinada de inicios del siglo XX con precarias condiciones sanitarias.", ejemplo: "Foco frecuente de epidemias y alta mortalidad infantil." },
      { termino: "Mancomunal", definicion: "Organización obrera chilena que combinaba socorro mutuo con acción sindical y huelgas.", ejemplo: "Activa en puertos y oficinas salitreras desde 1900." },
    ],
    microTramo: {
      titulo: "Precariedad y organización popular",
      consigna: "Vincula la ausencia de leyes laborales y el hacinamiento urbano con el surgimiento de mutuales, mancomunales, huelgas y la legislación de 1924.",
      contenido: "Mientras los sectores obreros presionaban por derechos laborales, la expansión educativa y estatal fortaleció a los sectores medios en la política chilena.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Evolución de la organización obrera",
      pasos: [
        "Mutuales: cajas solidarias de salud y educación entre artesanos.",
        "Mancomunales y sociedades de resistencia: huelgas por salarios y jornada de 8 horas.",
        "FOCh y Partido Obrero Socialista: representación nacional de demandas trabajadoras.",
      ],
      errorFrecuente: "Creer que las leyes sociales surgieron sin presión ni movilización previa de los trabajadores.",
    },
    tarjetas: [
      { frente: "¿Qué trágico episodio represivo ocurrió en diciembre de 1907 en el Norte Grande?", reverso: "La matanza de la Escuela Santa María de Iquique contra obreros salitreros en huelga." },
      { frente: "¿Qué consagraron las leyes laborales aprobadas en septiembre de 1924?", reverso: "Contrato de trabajo, jornada de 8 horas, sindicalización y seguro obrero." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes factores explica directamente la cuestión social en Chile a fines del siglo XIX?",
      alternativas: [
        "Migración campo-ciudad, hacinamiento en conventillos y ausencia de legislación laboral protectora.",
        "Exceso de leyes de protección salarial y jornadas de 4 horas diarias.",
        "Ausencia total de migración hacia las ciudades y la pampa.",
      ],
      correcta: "a",
      explicacion: "El rápido crecimiento urbano y salitrero sin regulación estatal agravó la precariedad popular.",
    },
    practica: [
      {
        enunciado: "¿Qué diferencia existía entre una mutual y una mancomunal a inicios del siglo XX?",
        alternativas: [
          "La mutual brindaba ayuda solidaria interna; la mancomunal sumaba organización sindical y huelgas para exigir derechos.",
          "La mutual era dirigida por el Ejército y la mancomunal por el Senado.",
          "Ambas estaban prohibidas por los propios obreros.",
        ],
        correcta: "a",
        explicacion: "Las mancomunales dieron un paso hacia la presión gremial y la negociación frente a empleadores.",
        pistas: ["Piensa en ayuda mutua vs. acción reivindicativa.", "Las mancomunales impulsaron huelgas en puertos y pampa.", "Mutuales = socorro solidario; mancomunales = acción sindical y huelga."],
      },
      {
        enunciado: "¿Qué proceso impulsó el crecimiento de los sectores medios en Chile a comienzos del siglo XX?",
        alternativas: [
          "La expansión de la educación fiscal, los servicios urbanos y la administración estatal.",
          "El cierre de todas las escuelas y universidades públicas.",
          "El retorno obligatorio de toda la población a las haciendas.",
        ],
        correcta: "a",
        explicacion: "Liceos fiscales, universidades, ferrocarriles y burocracia formaron una amplia clase media.",
        pistas: ["Profesores, técnicos, empleados públicos y profesionales formaban este sector.", "La educación pública fue su principal motor de movilidad.", "Expansión educativa, servicios y burocracia estatal."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué derecho estableció la llamada 'Ley de la Silla' promulgada en 1914?",
        alternativas: [
          "Obligó a los comercios a disponer asientos y tiempo de almuerzo para sus empleados.",
          "Estableció el voto universal femenino.",
          "Creó la Universidad de Chile.",
        ],
        correcta: "a",
        explicacion: "Fue una de las primeras leyes laborales chilenas orientadas a mejorar condiciones en el comercio.",
      },
      {
        enunciado: "¿Quién fundó en 1912 el Partido Obrero Socialista (POS) en Iquique?",
        alternativas: ["Luis Emilio Recabarren", "Diego Portales", "Claudio Gay"],
        correcta: "a",
        explicacion: "Recabarren fue líder obrero, periodista y promotor de la organización política de los trabajadores.",
      },
      {
        enunciado: "¿Qué candidato presidencial de 1920 canalizó el descontento de sectores medios y populares frente a la oligarquía parlamentaria?",
        alternativas: ["Arturo Alessandri Palma", "José Joaquín Prieto", "Ramón Freire"],
        correcta: "a",
        explicacion: "Alessandri impulsó un programa de reformas sociales y laborales que culminó en la década de 1920.",
      },
    ],
  },
  {
    oaId: "his-1m-oa20",
    codigo: "OA 20",
    titulo: "Funcionamiento del mercado y factores que lo alteran",
    modulo: "Módulo 4 · Formación económica",
    objetivo: "Explicar cómo la oferta y la demanda determinan precios y analizar impactos del monopolio, colusión, inflación, deflación, aranceles y externalidades.",
    vocabulario: [
      { termino: "Colusión", definicion: "Acuerdo ilegal entre empresas competidoras para fijar precios altos o repartirse el mercado.", ejemplo: "Pacto secreto entre firmas para no bajar precios de un bien básico." },
      { termino: "Inflación", definicion: "Alza generalizada y sostenida del nivel de precios que reduce el poder de compra del dinero.", ejemplo: "Con el mismo salario se compran menos alimentos al cabo de un año." },
    ],
    microTramo: {
      titulo: "Precios y fallas de mercado",
      consigna: "Distingue el ajuste normal de oferta y demanda de distorsiones como monopolio, colusión, inflación y externalidades negativas.",
      contenido: "Cuando sube la escasez el precio tiende a subir; la falta de competencia daña al consumidor y las externalidades trasladan costos ambientales a terceros.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Escasez tras una helada",
      pasos: [
        "Una helada destruye parte de la cosecha de limones -> disminuye la oferta.",
        "La demanda de las familias se mantiene similar -> hay escasez al precio anterior.",
        "El precio tiende a subir hasta un nuevo equilibrio.",
      ],
      errorFrecuente: "Confundir un alza temporal de un solo alimento con inflación generalizada.",
    },
    tarjetas: [
      { frente: "¿En qué se diferencia un monopolio de una colusión?", reverso: "Monopolio = un solo oferente; colusión = varios competidores que pactan ilegalmente actuar como uno." },
      { frente: "¿Qué es un arancel?", reverso: "Un impuesto aplicado a productos importados al ingresar al país." },
    ],
    diagnostico: {
      enunciado: "Si tres empresas que dominan un rubro acuerdan en secreto mantener precios altos para evitar competir entre sí, cometen:",
      alternativas: ["Colusión", "Deflación", "Equilibrio competitivo"],
      correcta: "a",
      explicacion: "La colusión es un acuerdo ilícito entre competidores que perjudica directamente a los consumidores.",
    },
    practica: [
      {
        enunciado: "¿Qué ocurre normalmente con el precio de un bien si aumenta bruscamente la demanda mientras la oferta no puede crecer de inmediato?",
        alternativas: ["Tiende a subir", "Cae a cero", "Permanece congelado por ley natural"],
        correcta: "a",
        explicacion: "El exceso de demanda genera escasez relativa y presiona el precio al alza.",
        pistas: ["Muchos compradores compiten por pocas unidades disponibles.", "Hay escasez temporal.", "El precio tiende a subir."],
      },
      {
        enunciado: "Una industria descarga humo tóxico sobre un barrio vecino sin pagar por los daños sanitarios causados. En economía esto constituye una:",
        alternativas: ["Externalidad negativa", "Deflación", "Reducción arancelaria"],
        correcta: "a",
        explicacion: "Una externalidad negativa traspasa costos ambientales o de salud a terceros fuera del precio de mercado.",
        pistas: ["El daño afecta a terceros ajenos a la compraventa.", "Ese costo no está incluido en el precio del producto.", "Es una externalidad negativa."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué una deflación prolongada puede perjudicar a la economía de un país?",
        alternativas: [
          "Posterga el consumo esperando precios más bajos, frena la inversión y puede aumentar el desempleo.",
          "Duplica automáticamente todos los salarios reales.",
          "Elimina la necesidad de dinero.",
        ],
        correcta: "a",
        explicacion: "La caída sostenida de precios paraliza decisiones de gasto y reduce la actividad productiva.",
      },
      {
        enunciado: "¿Qué efecto produce elevar los aranceles a productos importados?",
        alternativas: [
          "Encarece esos bienes importados para los consumidores y protege a productores locales.",
          "Hace gratuitos todos los productos extranjeros.",
          "Elimina el comercio interior.",
        ],
        correcta: "a",
        explicacion: "El arancel suma un impuesto en frontera que eleva el precio del producto importado.",
      },
      {
        enunciado: "¿Qué significa el precio de equilibrio en un mercado competitivo?",
        alternativas: [
          "El precio al cual la cantidad ofrecida iguala exactamente a la cantidad demandada.",
          "El precio más alto que pueda cobrar un monopolio.",
          "El precio fijado siempre igual a cero.",
        ],
        correcta: "a",
        explicacion: "En el punto de equilibrio no existe ni escasez ni excedente sin vender.",
      },
    ],
  },
  {
    oaId: "his-1m-oa23",
    codigo: "OA 23",
    titulo: "Respuestas políticas frente a la cuestión social",
    modulo: "Módulo 3 · Cambio de siglo en Chile",
    objetivo: "Comparar las posturas del liberalismo, socialismo, anarquismo, comunismo y socialcristianismo frente a la cuestión social y conflictos actuales.",
    vocabulario: [
      { termino: "Socialcristianismo", definicion: "Corriente inspirada en la encíclica Rerum Novarum (1891) que exige salario justo y dignidad obrera con cooperación entre clases.", ejemplo: "Impulsó sindicatos cristianos y leyes de descanso dominical." },
      { termino: "Anarquismo", definicion: "Corriente que rechaza toda autoridad estatal y capitalista, promoviendo acción directa y autogestión.", ejemplo: "Sociedades de resistencia obreras de inicios del siglo XX." },
    ],
    microTramo: {
      titulo: "Cinco miradas ante un mismo problema",
      consigna: "Compara cada corriente preguntando: ¿qué papel asigna al Estado, a la propiedad privada y al método de transformación?",
      contenido: "Liberalismo prioriza mercado y libertad individual; socialcristianismo exige ética y salario justo; socialismo impulsa reformas y redistribución; comunismo plantea revolución y propiedad colectiva; anarquismo rechaza el Estado.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Distinguir anarquismo y comunismo",
      pasos: [
        "Ambas corrientes criticaron duramente la explotación capitalista.",
        "El comunismo propuso tomar y transformar el Estado para socializar la economía.",
        "El anarquismo rechazó por completo el Estado y las elecciones, apostando por la autogestión directa.",
      ],
      errorFrecuente: "Tratar anarquismo y comunismo como idénticos pese a su profunda discrepancia sobre el Estado.",
    },
    tarjetas: [
      { frente: "¿Qué encíclica papal de 1891 dio base al socialcristianismo moderno?", reverso: "Rerum Novarum, promulgada por León XIII." },
      { frente: "¿Qué corriente defendía originalmente la mínima intervención estatal en contratos laborales?", reverso: "El liberalismo clásico." },
    ],
    diagnostico: {
      enunciado: "¿Qué corriente frente a la cuestión social rechazaba tanto a los patrones como al Estado y a los partidos electorales, promoviendo la huelga directa?",
      alternativas: ["El anarquismo", "El socialcristianismo", "El liberalismo clásico"],
      correcta: "a",
      explicacion: "El anarquismo se opone a toda forma de autoridad estatal y electoral, priorizando acción directa y autogestión.",
    },
    practica: [
      {
        enunciado: "Un texto de 1895 señala que el empleador tiene el deber moral de pagar un salario justo que sustente a la familia obrera, promoviendo la armonía entre capital y trabajo. ¿A qué corriente corresponde?",
        alternativas: ["Socialcristianismo", "Anarquismo", "Comunismo revolucionario"],
        correcta: "a",
        explicacion: "Refleja los principios de la encíclica Rerum Novarum y la doctrina social cristiana.",
        pistas: ["Apela al deber moral y la cooperación entre clases, no a la lucha armada.", "Se inspira en la encíclica Rerum Novarum de 1891.", "Corresponde al socialcristianismo."],
      },
      {
        enunciado: "¿En qué se diferenció principalmente el socialismo democrático/reformista del liberalismo clásico frente a la cuestión social?",
        alternativas: [
          "El socialismo exigía intervención activa del Estado, leyes laborales y redistribución, mientras el liberalismo clásico defendía Estado mínimo.",
          "El socialismo buscaba eliminar todas las leyes laborales.",
          "Ambos proponían abolir por completo el Congreso.",
        ],
        correcta: "a",
        explicacion: "Sus diagnósticos discrepaban sobre la legitimidad y alcance de la regulación estatal en la economía.",
        pistas: ["Compara el rol del Estado en ambas doctrinas.", "El liberalismo clásico prefería no regular contratos.", "El socialismo exigía Estado activo y derechos laborales."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué propuso el comunismo inspirado en Marx frente a la propiedad de fábricas y medios de producción?",
        alternativas: [
          "Superar el capitalismo mediante transformación revolucionaria y propiedad colectiva de los medios de producción.",
          "Mantener intacto el monopolio privado sin sindicatos.",
          "Resolver el problema solo con caridad individual.",
        ],
        correcta: "a",
        explicacion: "El comunismo identificaba la propiedad privada capitalista como raíz estructural de la explotación.",
      },
      {
        enunciado: "¿Qué enseñanza cívica deja estudiar las diversas respuestas a la cuestión social?",
        alternativas: [
          "Que los problemas sociales complejos admiten múltiples respuestas políticas que deben debatirse democráticamente.",
          "Que solo existe una ideología válida en la historia.",
          "Que los conflictos sociales nunca cambian las leyes.",
        ],
        correcta: "a",
        explicacion: "El pluralismo político refleja distintos valores y diagnósticos frente a problemas comunes.",
      },
      {
        enunciado: "¿Qué partido obrero chileno fundado en 1912 pasó a denominarse Partido Comunista de Chile en 1922?",
        alternativas: ["El Partido Obrero Socialista (POS)", "El Partido Pelucón", "El Partido Federalista"],
        correcta: "a",
        explicacion: "El POS fundado por Recabarren adhirió a la Internacional Comunista en 1922.",
      },
    ],
  },
  {
    oaId: "his-1m-oa24",
    codigo: "OA 24",
    titulo: "Pueblos indígenas y Estado de Chile: diversidad y convivencia",
    modulo: "Módulo 4 · Formación ciudadana",
    objetivo: "Evaluar relaciones históricas y actuales de conflicto y convivencia entre el Estado chileno y los pueblos originarios, valorando la diversidad cultural.",
    vocabulario: [
      { termino: "Interculturalidad", definicion: "Convivencia basada en el respeto, diálogo horizontal y valoración mutua entre culturas diversas.", ejemplo: "Educación intercultural bilingüe en escuelas de Chile." },
      { termino: "Convenio 169 de la OIT", definicion: "Tratado internacional ratificado por Chile en 2008 que reconoce derechos colectivos y consulta previa indígena.", ejemplo: "Consulta ante proyectos que afecten territorios originarios." },
    ],
    microTramo: {
      titulo: "Multiculturalidad viva",
      consigna: "Reconoce la diversidad territorial de los pueblos originarios de norte a sur y distingue políticas pasadas de asimilación frente a enfoques interculturales actuales.",
      contenido: "Aymara, Quechua, Lickanantay, Colla, Diaguita, Rapa Nui, Mapuche, Kawésqar y Yagán (más Chango y Selk'nam) son comunidades vivas con desafíos actuales de reconocimiento.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Asimilación versus interculturalidad",
      pasos: [
        "En el siglo XIX y parte del XX la escuela buscó homogeneizar prohibiendo lenguas originarias.",
        "Hoy la interculturalidad promueve revitalizar mapudungun, aymara, quechua y rapanui.",
        "El respeto a la diversidad fortalece la democracia.",
      ],
      errorFrecuente: "Referirse a los pueblos indígenas únicamente en tiempo pasado como si ya no existieran hoy.",
    },
    tarjetas: [
      { frente: "¿Qué ley de 1993 reconoció legalmente a los pueblos indígenas y creó la CONADI?", reverso: "La Ley Indígena N.º 19.253." },
      { frente: "¿Qué pueblos canoeros habitan históricamente los canales del extremo austral chileno?", reverso: "Kawésqar y Yagán." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes grupos reúne pueblos originarios del norte de Chile?",
      alternativas: [
        "Aymara, Quechua, Atacameño (Lickanantay), Colla y Diaguita",
        "Kawésqar, Yagán y Rapa Nui",
        "Solo Mapuche y Kawésqar",
      ],
      correcta: "a",
      explicacion: "Corresponden a los pueblos de tradición andina y nortina presentes en el Norte Grande y Norte Chico.",
    },
    practica: [
      {
        enunciado: "¿Qué derecho clave consagra el Convenio 169 de la OIT ratificado por Chile en 2008?",
        alternativas: [
          "El derecho a consulta previa de los pueblos indígenas ante medidas que los afecten directamente.",
          "La obligación de abandonar sus lenguas originarias.",
          "La prohibición de la educación bilingüe.",
        ],
        correcta: "a",
        explicacion: "El Convenio 169 establece estándares internacionales de participación, consulta y respeto cultural.",
        pistas: ["Es un tratado internacional sobre derechos indígenas.", "Exige escuchar a las comunidades antes de medidas que las afecten.", "Consagra el derecho a consulta previa."],
      },
      {
        enunciado: "¿Qué diferencia a una relación intercultural de una política de asimilación?",
        alternativas: [
          "La interculturalidad valora y dialoga con las culturas diversas en igualdad; la asimilación busca borrarlas en una cultura única.",
          "Ambas prohíben las tradiciones locales.",
          "La interculturalidad solo aplica a museos históricos.",
        ],
        correcta: "a",
        explicacion: "La interculturalidad promueve convivencia respetuosa sin exigir la pérdida de identidad propia.",
        pistas: ["Asimilar significa absorber y homogeneizar.", "Interculturalidad significa diálogo entre culturas vivas.", "Valora y dialoga en igualdad en vez de borrar diferencias."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿A qué tradición cultural pertenece el pueblo Rapa Nui?",
        alternativas: ["Cultura polinésica insular", "Tradición altiplánica andina", "Pueblos canoeros fueguinos"],
        correcta: "a",
        explicacion: "Rapa Nui forma parte del triángulo polinésico del océano Pacífico, incorporado a Chile en 1888.",
      },
      {
        enunciado: "¿Qué proceso de fines del siglo XIX generó tensiones culturales sobre comunidades aymara y quechua en Tarapacá y Arica?",
        alternativas: ["La política de chilenización escolar y administrativa", "El Tratado de Versalles", "La Ley Indígena de 1993"],
        correcta: "a",
        explicacion: "Tras la Guerra del Pacífico el Estado promovió la asimilación nacional en las nuevas provincias del norte.",
      },
      {
        enunciado: "¿Dónde viven actualmente las personas pertenecientes a pueblos indígenas en Chile?",
        alternativas: [
          "Tanto en comunidades rurales ancestrales como en ciudades a lo largo de todo el país.",
          "Exclusivamente en islas deshabitadas.",
          "Únicamente fuera del territorio chileno.",
        ],
        correcta: "a",
        explicacion: "Gran parte de la población indígena habita hoy tanto territorios ancestrales como centros urbanos.",
      },
    ],
  },
  {
    oaId: "his-1m-oa25",
    codigo: "OA 25",
    titulo: "Industrialización, impacto ambiental y desarrollo sostenible",
    modulo: "Módulo 4 · Medio ambiente y presente",
    objetivo: "Analizar el impacto histórico y actual de la industrialización sobre el medio ambiente y relacionarlo con el debate por el desarrollo sostenible.",
    vocabulario: [
      { termino: "Economía circular", definicion: "Modelo productivo que prioriza reparar, reutilizar y reciclar para minimizar residuos y extracción.", ejemplo: "Alternativa al modelo lineal de usar y botar." },
      { termino: "Zonas de sacrificio", definicion: "Territorios con alta concentración de industrias contaminantes que dañan salud y ecosistemas locales.", ejemplo: "Reflejan desigualdad socioambiental." },
    ],
    microTramo: {
      titulo: "De la máquina a vapor al clima actual",
      consigna: "Conecta la quema industrial de carbón y petróleo desde los siglos XVIII-XIX con el calentamiento global, la lluvia ácida y la urgencia sostenible actual.",
      contenido: "El desarrollo sostenible articula transición a energías limpias, economía circular y justicia socioambiental para no perjudicar a futuras generaciones.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Modelo lineal versus circular",
      pasos: [
        "Modelo lineal: extraer recursos -> fabricar bienes desechables -> acumular basura y CO2.",
        "Modelo circular: diseñar productos durables, reparables y reciclables con energía limpia.",
        "Reduce simultáneamente emisiones, residuos y presión sobre ecosistemas.",
      ],
      errorFrecuente: "Pensar que la contaminación industrial afecta por igual a todos los grupos sociales sin desigualdad territorial.",
    },
    tarjetas: [
      { frente: "¿Qué informe internacional de 1987 consolidó el concepto de desarrollo sostenible?", reverso: "El Informe Brundtland (Nuestro Futuro Común)." },
      { frente: "¿Qué acuerdo climático global de 2015 compromete a los países a limitar el calentamiento global?", reverso: "El Acuerdo de París." },
    ],
    diagnostico: {
      enunciado: "¿Por qué la Revolución Industrial marca un punto de inflexión en la historia ambiental del planeta?",
      alternativas: [
        "Porque masificó la quema de combustibles fósiles, la urbanización acelerada y las emisiones globales de CO2.",
        "Porque eliminó por completo el uso de carbón y petróleo.",
        "Porque redujo la población de todas las ciudades europeas.",
      ],
      correcta: "a",
      explicacion: "El uso intensivo de energía fósil y la producción a gran escala dispararon la huella ecológica humana.",
    },
    practica: [
      {
        enunciado: "¿Qué evidencia la existencia de 'zonas de sacrificio' ambiental en el debate actual?",
        alternativas: [
          "Que los impactos de la contaminación industrial suelen concentrarse de forma desigual en comunidades vulnerables.",
          "Que el cambio climático no afecta la salud humana.",
          "Que la lluvia ácida solo existió en el siglo XVIII.",
        ],
        correcta: "a",
        explicacion: "Muestra el estrecho vínculo entre deterioro ambiental y desigualdad socioeconómica.",
        pistas: ["Observa quién vive junto a complejos altamente contaminantes.", "Implica vulneración del derecho a un ambiente limpio.", "Evidencia desigualdad socioambiental."],
      },
      {
        enunciado: "¿Cuál de las siguientes medidas avanza directamente hacia el desarrollo sostenible frente a la crisis industrial?",
        alternativas: [
          "Reemplazar termoeléctricas a carbón por energías renovables e impulsar la economía circular.",
          "Aumentar la superproducción de plásticos de un solo uso.",
          "Eliminar las áreas verdes urbanas para expandir carreteras.",
        ],
        correcta: "a",
        explicacion: "Reduce emisiones de gases de efecto invernadero y minimiza la generación de residuos.",
        pistas: ["Busca medidas que bajen emisiones y residuos.", "Energías limpias + reciclaje/reparación.", "Transición renovable y economía circular."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué problema ambiental se origina cuando óxidos de azufre y nitrógeno industriales reaccionan con la humedad atmosférica?",
        alternativas: ["Lluvia ácida", "Especiación biológica", "Deflación económica"],
        correcta: "a",
        explicacion: "La lluvia ácida acidifica aguas y suelos, dañando bosques y biodiversidad.",
      },
      {
        enunciado: "¿Qué impacto espacial generó la industrialización en el equilibrio urbano-rural?",
        alternativas: [
          "Aceleró la migración hacia las ciudades, redujo áreas verdes y transformó profundamente los usos del suelo.",
          "Hizo desaparecer todas las ciudades industriales.",
          "Detuvo el crecimiento demográfico mundial.",
        ],
        correcta: "a",
        explicacion: "La concentración fabril impulsó una urbanización masiva con fuerte presión ambiental.",
      },
      {
        enunciado: "¿Qué busca equilibrar el desarrollo sostenible?",
        alternativas: [
          "Bienestar social, viabilidad económica y preservación de los ecosistemas para futuras generaciones.",
          "Únicamente la máxima extracción minera en el menor tiempo posible.",
          "La eliminación de toda tecnología limpia.",
        ],
        correcta: "a",
        explicacion: "Integra equidad social, economía responsable y respeto por los límites ecológicos.",
      },
    ],
  },
];
