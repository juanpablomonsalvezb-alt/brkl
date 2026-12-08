import type { Leccion8b } from "./tipos";

export const LECCIONES_8B_CIENCIAS: Leccion8b[] = [
  {
    oaId: "cie-8b-oa2",
    codigo: "OA 2",
    titulo: "La célula, sus organelos y especialización",
    modulo: "Módulo 1 · Biología",
    objetivo: "Relacionar estructuras de células procariontes y eucariontes con su función en tipos celulares especializados.",
    vocabulario: [
      { termino: "Célula procarionte", definicion: "Célula sin núcleo delimitado por membrana ni organelos membranosos.", ejemplo: "Bacterias." },
      { termino: "Mitocondria", definicion: "Organelo donde ocurre la respiración celular para liberar energía (ATP).", ejemplo: "Muy abundante en fibras musculares." },
    ],
    microTramo: {
      titulo: "Estructura y función celular",
      consigna: "Asocia la abundancia de un organelo con el trabajo principal de la célula.",
      contenido: "Las células vegetales suman pared celular, cloroplastos y gran vacuola central, pero también poseen mitocondrias.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Especialización celular",
      pasos: [
        "Observa una célula animal alargada repleta de mitocondrias.",
        "Muchas mitocondrias indican un gasto energético muy alto.",
        "Corresponde a una fibra muscular.",
      ],
      errorFrecuente: "Creer que las células vegetales carecen de mitocondrias por tener cloroplastos.",
    },
    tarjetas: [
      { frente: "¿Qué tres estructuras distinguen a una célula vegetal?", reverso: "Pared celular, cloroplastos y gran vacuola central." },
      { frente: "¿Por qué las células de la raíz no tienen cloroplastos?", reverso: "Porque crecen bajo tierra sin luz solar y no realizan fotosíntesis." },
    ],
    diagnostico: {
      enunciado: "¿Qué estructura está presente en TODAS las células (procariontes y eucariontes)?",
      alternativas: ["Cloroplasto", "Membrana plasmática", "Núcleo con envoltura"],
      correcta: "b",
      explicacion: "Todas las células comparten membrana plasmática, citoplasma, ribosomas y ADN.",
    },
    practica: [
      {
        enunciado: "¿Por qué una fibra muscular cardíaca posee gran cantidad de mitocondrias?",
        alternativas: [
          "Porque requiere liberar gran cantidad de energía para contraerse sin pausa",
          "Porque realiza fotosíntesis",
          "Porque carece de núcleo",
        ],
        correcta: "a",
        explicacion: "Las mitocondrias producen energía química (ATP) indispensable para la contracción muscular.",
        pistas: ["Recuerda qué produce la mitocondria.", "El corazón late continuamente gastando mucha energía.", "Las mitocondrias liberan ATP."],
      },
      {
        enunciado: "¿Qué organelos están muy desarrollados en una célula pancreática que fabrica y secreta enzimas?",
        alternativas: ["Cloroplastos y pared celular", "Cilios y flagelos", "Retículo rugoso y aparato de Golgi"],
        correcta: "c",
        explicacion: "El retículo rugoso sintetiza proteínas (enzimas) y el aparato de Golgi las empaqueta para secretarlas.",
        pistas: ["Las enzimas son proteínas que se exportan fuera de la célula.", "Piensa quién sintetiza y quién empaqueta proteínas.", "Retículo rugoso y aparato de Golgi."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué una lechuga marchita recupera firmeza al remojarla en agua pura?",
        alternativas: [
          "El agua entra por ósmosis y llena la vacuola central dando turgencia",
          "Produce cloroplastos nuevos en minutos",
          "Pierde su pared celular",
        ],
        correcta: "a",
        explicacion: "El agua ingresa por ósmosis hacia las células vegetales, llenando las vacuolas.",
      },
      {
        enunciado: "¿Qué rasgo diferencia principalmente a una bacteria de una célula animal?",
        alternativas: [
          "La bacteria no tiene ADN",
          "La bacteria carece de núcleo rodeado de membrana y de organelos membranosos",
          "La célula animal tiene pared celular rígida",
        ],
        correcta: "b",
        explicacion: "Las bacterias son procariontes: tienen ADN, pero sin envoltura nuclear ni organelos membranosos.",
      },
      {
        enunciado: "Las microvellosidades de las células intestinales cumplen principalmente la función de:",
        alternativas: [
          "Conducir impulsos nerviosos",
          "Realizar fotosíntesis",
          "Aumentar la superficie para absorber nutrientes",
        ],
        correcta: "c",
        explicacion: "Los pliegues de la membrana multiplican el área de absorción intestinal.",
      },
    ],
  },
  {
    oaId: "cie-8b-oa4",
    codigo: "OA 4",
    titulo: "Transporte, gases y respuestas en plantas",
    modulo: "Módulo 1 · Biología",
    objetivo: "Explicar ósmosis radical, xilema, floema, rol de los estomas y respuestas vegetales a estímulos.",
    vocabulario: [
      { termino: "Xilema", definicion: "Tejido conductor que sube agua y sales minerales desde las raíces a las hojas.", ejemplo: "Flujo unidireccional ascendente." },
      { termino: "Estomas", definicion: "Poros regulados por células oclusivas que intercambian gases y vapor de agua.", ejemplo: "Se cierran durante sequía intensa." },
    ],
    microTramo: {
      titulo: "Dos carreteras y una válvula",
      consigna: "Distingue xilema (sube agua y sales) de floema (reparte azúcares en ambos sentidos).",
      contenido: "Los estomas coordinan fotosíntesis, respiración y transpiración; tropismos orientan el crecimiento hacia estímulos.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Estomas en sequía",
      pasos: [
        "En un día muy caluroso y seco la planta pierde agua rápidamente.",
        "Las células oclusivas pierden turgencia y cierran los estomas.",
        "Así reduce la transpiración y evita deshidratarse.",
      ],
      errorFrecuente: "Pensar que las plantas solo hacen fotosíntesis y no respiran.",
    },
    tarjetas: [
      { frente: "¿Qué transporta el floema?", reverso: "Savia elaborada (azúcares) desde las hojas hacia todo el resto de la planta." },
      { frente: "¿Cómo se llama el crecimiento del tallo hacia la luz?", reverso: "Fototropismo positivo." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es la dirección y el contenido del transporte en el **xilema**?",
      alternativas: [
        "Azúcares en ambos sentidos",
        "Agua y sales minerales desde las raíces hacia las hojas",
        "Oxígeno desde las hojas al suelo",
      ],
      correcta: "b",
      explicacion: "El xilema conduce savia bruta (agua y minerales) de modo unidireccional hacia arriba.",
    },
    practica: [
      {
        enunciado: "¿Por qué se marchita una planta común si se riega con agua muy salada?",
        alternativas: [
          "Porque el agua sale de las raíces por ósmosis hacia el suelo más concentrado",
          "Porque la sal bloquea la luz solar",
          "Porque el xilema se transforma en floema",
        ],
        correcta: "a",
        explicacion: "El agua migra por ósmosis hacia la zona con mayor concentración de solutos, deshidratando la raíz.",
        pistas: ["Recuerda hacia dónde se mueve el agua en la ósmosis.", "El agua va hacia donde hay más sal disuelta.", "Sale de la raíz y la planta se deshidrata."],
      },
      {
        enunciado: "Si un poroto germinado en una caja cerrada se curva hacia una rendija por donde entra luz, presenta:",
        alternativas: ["Geotropismo positivo", "Sismonastia", "Fototropismo positivo"],
        correcta: "c",
        explicacion: "Es un crecimiento dirigido hacia el estímulo lumínico (fototropismo positivo).",
        pistas: ["El estímulo es la luz.", "El tallo crece orientado hacia ella.", "Foto = luz, tropismo = crecimiento dirigido."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué estructura vegetal cumple una función análoga a los alvéolos pulmonares en el intercambio de gases?",
        alternativas: ["Los estomas", "Los pelos radicales", "La vacuola"],
        correcta: "a",
        explicacion: "Los estomas permiten el intercambio de CO₂ y O₂ entre la planta y el aire.",
      },
      {
        enunciado: "Si se retira un anillo completo de corteza (dañando el floema) alrededor del tronco de un árbol:",
        alternativas: [
          "Las hojas producen más frutos",
          "Los azúcares dejan de llegar a las raíces y el árbol muere",
          "El agua deja de entrar por las raíces al instante",
        ],
        correcta: "b",
        explicacion: "Al interrumpirse el floema, las raíces dejan de recibir los azúcares necesarios para su respiración.",
      },
      {
        enunciado: "Al cubrir con bolsas plásticas dos ramas idénticas, la expuesta al sol acumula muchas más gotitas de agua que la oscura porque:",
        alternativas: [
          "En la oscuridad las hojas absorben plástico",
          "El sol derrite el xilema",
          "La luz estimula la apertura de estomas aumentando la transpiración",
        ],
        correcta: "c",
        explicacion: "Con luz se abren los estomas y aumenta la liberación de vapor de agua por transpiración.",
      },
    ],
  },
  {
    oaId: "cie-8b-oa5",
    codigo: "OA 5",
    titulo: "Interacción de sistemas del cuerpo humano",
    modulo: "Módulo 1 · Biología",
    objetivo: "Explicar cómo interactúan digestivo, circulatorio, respiratorio y excretor, y cómo prevenir enfermedades.",
    vocabulario: [
      { termino: "Nefrón", definicion: "Unidad funcional del riñón que filtra sangre, reabsorbe lo útil y forma orina.", ejemplo: "Reabsorbe toda la glucosa en personas sanas." },
      { termino: "Difusión alveolar", definicion: "Paso de O₂ a la sangre y de CO₂ al alvéolo según diferencias de concentración.", ejemplo: "Ocurre en los capilares pulmonares." },
    ],
    microTramo: {
      titulo: "Equilibrio de cuatro sistemas",
      consigna: "Sigue el recorrido de un nutriente o gas desde que entra al cuerpo hasta que llega a la célula.",
      contenido: "La sangre conecta absorción intestinal, intercambio alveolar y filtración renal en el nefrón.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Filtración y reabsorción renal",
      pasos: [
        "En el glomérulo del nefrón se filtran agua, sales, urea y glucosa.",
        "En el túbulo renal se reabsorbe toda la glucosa hacia la sangre.",
        "Solo los desechos como urea y el exceso de agua forman la orina.",
      ],
      errorFrecuente: "Creer que el aire espirado es 100 % dióxido de carbono sin oxígeno ni nitrógeno.",
    },
    tarjetas: [
      { frente: "¿Qué función cumplen las plaquetas en la sangre?", reverso: "Participan en la coagulación para detener hemorragias." },
      { frente: "¿Qué hace el diafragma durante la inspiración?", reverso: "Se contrae y baja, ampliando el volumen torácico para que entre aire." },
    ],
    diagnostico: {
      enunciado: "¿Cuál componente sanguíneo se encarga principalmente de defender al organismo contra infecciones?",
      alternativas: ["Eritrocitos", "Leucocitos", "Plaquetas"],
      correcta: "b",
      explicacion: "Los glóbulos blancos (leucocitos) defienden el cuerpo y producen anticuerpos.",
    },
    practica: [
      {
        enunciado: "¿Dónde ocurre la mayor absorción de nutrientes digeridos hacia la sangre?",
        alternativas: ["En el intestino delgado", "En el esófago", "En el estómago"],
        correcta: "a",
        explicacion: "Las vellosidades del intestino delgado absorben los nutrientes hacia los capilares sanguíneos.",
        pistas: ["Busca el órgano con vellosidades.", "Es posterior al estómago.", "Corresponde al intestino delgado."],
      },
      {
        enunciado: "¿Qué consecuencia principal provoca el consumo excesivo y prolongado de sodio (sal)?",
        alternativas: ["Aumento de glóbulos rojos", "Mejora de los alvéolos", "Retención de líquidos e hipertensión arterial"],
        correcta: "c",
        explicacion: "El exceso de sodio retiene agua en el organismo, eleva la presión arterial y sobrecarga los riñones.",
        pistas: ["Afecta al sistema circulatorio y al excretor.", "Se asocia con presión alta.", "Produce retención de líquidos e hipertensión."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es la función de la bilis durante la digestión?",
        alternativas: [
          "Emulsionar grasas en gotitas pequeñas para facilitar la acción de enzimas",
          "Transportar oxígeno por los pulmones",
          "Filtrar urea en el riñón",
        ],
        correcta: "a",
        explicacion: "La bilis divide grandes gotas de lípidos para que las lipasas puedan digerirlas.",
      },
      {
        enunciado: "Durante la espiración (exhalación) normal ocurre que:",
        alternativas: [
          "El diafragma se contrae y baja",
          "El diafragma se relaja y sube, reduciendo el volumen torácico",
          "El aire entra a los pulmones por succión",
        ],
        correcta: "b",
        explicacion: "Al relajarse el diafragma y bajar las costillas disminuye el volumen y sale el aire.",
      },
      {
        enunciado: "¿Por qué el consumo de tabaco daña gravemente el intercambio gaseoso?",
        alternativas: [
          "Porque aumenta el tamaño del estómago",
          "Porque multiplica las plaquetas",
          "Porque destruye paredes alveolares y daña los cilios protectores",
        ],
        correcta: "c",
        explicacion: "El humo irrita vías aéreas, paraliza cilios y reduce la superficie alveolar útil.",
      },
    ],
  },
  {
    oaId: "cie-8b-oa7",
    codigo: "OA 7",
    titulo: "Alimentación, ejercicio y vida saludable",
    modulo: "Módulo 2 · Biología",
    objetivo: "Evaluar factores de un cuerpo saludable y proponer un plan de alimentación, ejercicio y prevención.",
    vocabulario: [
      { termino: "Tasa metabólica basal", definicion: "Energía mínima diaria que gasta el organismo en reposo para funciones vitales.", ejemplo: "Varía según edad, sexo, estatura y peso." },
      { termino: "Factores protectores", definicion: "Hábitos y redes de apoyo que reducen el riesgo de conductas adictivas.", ejemplo: "Deporte, descanso adecuado y diálogo familiar." },
    ],
    microTramo: {
      titulo: "Equilibrio energético y prevención",
      consigna: "Relaciona siempre ingesta calórica con edad, crecimiento y nivel de actividad física.",
      contenido: "La salud integra bienestar físico, mental y social; evitar sustancias adictivas protege el cerebro en maduración.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Ajustar el aporte calórico",
      pasos: [
        "Dos adolescentes tienen igual edad y estatura.",
        "Quien entrena deporte 2 horas diarias tiene mayor gasto energético total.",
        "Por ello requiere mayor aporte de energía y nutrientes que alguien sedentario.",
      ],
      errorFrecuente: "Creer que los vapeadores son inofensivos frente al cigarrillo tradicional.",
    },
    tarjetas: [
      { frente: "¿Qué tres dimensiones abarca la salud integral?", reverso: "Bienestar físico, mental y social." },
      { frente: "¿Para qué sirven los sellos negros en alimentos envasados en Chile?", reverso: "Para identificar rápidamente exceso de azúcares, sodio, grasas saturadas o calorías." },
    ],
    diagnostico: {
      enunciado: "¿Qué afirmación describe correctamente la tasa metabólica basal (TMB)?",
      alternativas: [
        "Es la energía gastada solo al correr",
        "Es la energía mínima que el cuerpo gasta en reposo para sostener funciones vitales",
        "Es el total de agua bebida al día",
      ],
      correcta: "b",
      explicacion: "La TMB corresponde al gasto basal del organismo en reposo (respirar, latir, regular temperatura).",
    },
    practica: [
      {
        enunciado: "¿Por qué son especialmente riesgosos el alcohol y las drogas durante la adolescencia?",
        alternativas: [
          "Porque el cerebro sigue madurando y es más vulnerable a adicción y deterioro cognitivo",
          "Porque solo afectan a personas mayores de 60 años",
          "Porque reemplazan la necesidad de dormir",
        ],
        correcta: "a",
        explicacion: "El desarrollo cerebral continúa más allá de los 20 años, aumentando el daño frente a sustancias psicoactivas.",
        pistas: ["Piensa en el estado de maduración del cerebro adolescente.", "A mayor plasticidad, mayor vulnerabilidad a dependencia.", "Afectan memoria, aprendizaje y autocontrol."],
      },
      {
        enunciado: "¿Cuál de los siguientes hábitos actúa como un factor protector comprobado de salud integral?",
        alternativas: [
          "Saltarse el desayuno todos los días",
          "Reemplazar el agua por bebidas energizantes",
          "Realizar 60 minutos diarios de actividad física y dormir 8 a 9 horas",
        ],
        correcta: "c",
        explicacion: "Ejercicio regular y descanso suficiente fortalecen salud física, metabólica y emocional.",
        pistas: ["Descarta prácticas extremas o estimulantes.", "Busca equilibrio de movimiento y sueño.", "La alternativa c integra ambos hábitos saludables."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué grupo de nutrientes cumple principalmente la función de reparar y construir tejidos?",
        alternativas: ["Proteínas", "Azúcares refinados", "Sodio"],
        correcta: "a",
        explicacion: "Las proteínas aportan aminoácidos para tejidos, músculos, enzimas y defensas.",
      },
      {
        enunciado: "Respecto a los cigarrillos electrónicos (vapeadores), la evidencia científica indica que:",
        alternativas: [
          "No producen dependencia",
          "Contienen nicotina adictiva y aerosoles que dañan el tejido pulmonar",
          "Fortalecen la capacidad aeróbica",
        ],
        correcta: "b",
        explicacion: "Los vapeadores generan dependencia a la nicotina y liberan sustancias irritantes para los pulmones.",
      },
      {
        enunciado: "Un déficit calórico extremo y prolongado durante la adolescencia puede provocar:",
        alternativas: [
          "Mayor estatura inmediata",
          "Mejor memoria a corto plazo",
          "Fatiga, pérdida de masa muscular y alteración del crecimiento",
        ],
        correcta: "c",
        explicacion: "Sin energía ni nutrientes suficientes se comprometen el crecimiento y el rendimiento físico y mental.",
      },
    ],
  },
  {
    oaId: "cie-8b-oa10",
    codigo: "OA 10",
    titulo: "Circuitos domiciliarios, Ohm y eficiencia",
    modulo: "Módulo 2 · Física",
    objetivo: "Analizar circuitos serie y paralelo, aplicar Ohm y Joule y explicar seguridad y eficiencia eléctrica.",
    vocabulario: [
      { termino: "Ley de Ohm", definicion: "Relación V = I × R entre voltaje, intensidad de corriente y resistencia.", ejemplo: "220 V / 22 Ω = 10 A." },
      { termino: "Interruptor diferencial", definicion: "Dispositivo de seguridad que corta la corriente al detectar una fuga hacia tierra o personas.", ejemplo: "Previene electrocución." },
    ],
    microTramo: {
      titulo: "Paralelo y seguridad en casa",
      consigna: "Calcula con V = I × R y P = V × I, y distingue sobrecarga de fuga a tierra.",
      contenido: "Los hogares se cablean en paralelo para que cada artefacto reciba 220 V e independencia de encendido.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Corriente y potencia",
      pasos: [
        "Hervidor de R = 22 Ω conectado a 220 V.",
        "I = V / R = 220 / 22 = 10 A.",
        "P = V × I = 220 × 10 = 2 200 W.",
      ],
      errorFrecuente: "Confundir el automático termomagnético (sobrecarga) con el diferencial (fugas).",
    },
    tarjetas: [
      { frente: "¿En qué unidad se mide la resistencia eléctrica?", reverso: "En ohmios (Ω)." },
      { frente: "¿Qué ocurre en un circuito en serie si se quema una ampolleta?", reverso: "Se abre el único camino y se apagan todas las demás." },
    ],
    diagnostico: {
      enunciado: "Por una resistencia de 44 Ω conectada a 220 V circula una corriente de:",
      alternativas: ["4 A", "5 A", "10 A"],
      correcta: "b",
      explicacion: "Según la Ley de Ohm, I = V / R = 220 / 44 = 5 A.",
    },
    practica: [
      {
        enunciado: "Un calefactor funciona a 220 V con una intensidad de 6 A. ¿Cuál es su potencia eléctrica?",
        alternativas: ["1 320 W", "36,6 W", "226 W"],
        correcta: "a",
        explicacion: "P = V × I = 220 × 6 = 1 320 W.",
        pistas: ["Usa la fórmula de potencia eléctrica.", "P = Voltaje × Corriente.", "Multiplica 220 por 6."],
      },
      {
        enunciado: "¿Por qué las instalaciones eléctricas de las casas se conectan en paralelo?",
        alternativas: [
          "Para que todos los artefactos se apaguen juntos",
          "Para reducir el voltaje a la mitad en cada enchufe",
          "Para que cada artefacto reciba 220 V y funcione de forma independiente",
        ],
        correcta: "c",
        explicacion: "En paralelo cada rama tiene el voltaje completo y si un equipo falla los demás siguen operando.",
        pistas: ["Piensa qué pasa si apagas una lámpara en casa.", "El refrigerador sigue encendido.", "Cada rama en paralelo es independiente."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Una ampolleta LED de 0,01 kW encendida 150 horas al mes consume:",
        alternativas: ["1,5 kWh", "15 kWh", "0,15 kWh"],
        correcta: "a",
        explicacion: "E = P × t = 0,01 kW × 150 h = 1,5 kWh.",
      },
      {
        enunciado: "¿Qué dispositivo del tablero eléctrico protege específicamente a las personas frente a una fuga de corriente?",
        alternativas: ["El medidor de luz", "El interruptor diferencial", "El cable neutro"],
        correcta: "b",
        explicacion: "El diferencial detecta diferencias entre corriente entrante y saliente y corta en milisegundos.",
      },
      {
        enunciado: "¿Por qué una ampolleta LED es mucho más eficiente que una incandescente antigua?",
        alternativas: [
          "Porque usa más voltaje",
          "Porque calienta más la habitación",
          "Porque transforma mucha más energía en luz y desperdicia muy poca en calor",
        ],
        correcta: "c",
        explicacion: "La eficiencia energética consiste en lograr igual iluminación con menor pérdida térmica por efecto Joule.",
      },
    ],
  },
  {
    oaId: "cie-8b-oa11",
    codigo: "OA 11",
    titulo: "Calor, temperatura y transferencia térmica",
    modulo: "Módulo 2 · Física",
    objetivo: "Diferenciar calor y temperatura, convertir escalas térmicas y explicar propagación, dilatación y cambios de estado.",
    vocabulario: [
      { termino: "Equilibrio térmico", definicion: "Estado final en que dos cuerpos en contacto igualan su temperatura y cesa el flujo neto de calor.", ejemplo: "Agua fría y caliente mezcladas." },
      { termino: "Calor latente", definicion: "Energía absorbida o cedida durante un cambio de estado a temperatura constante.", ejemplo: "Fusión del hielo a 0 °C." },
    ],
    microTramo: {
      titulo: "Agitación vs. transferencia",
      consigna: "Recuerda que el calor siempre fluye espontáneamente desde mayor hacia menor temperatura.",
      contenido: "Conducción ocurre en sólidos, convección en fluidos y radiación incluso en el vacío.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Conversión de escalas",
      pasos: [
        "Para pasar 25 °C a Kelvin: suma 273,15 -> 298,15 K.",
        "Para pasar 25 °C a Fahrenheit: 1,8 × 25 + 32 = 45 + 32 = 77 °F.",
        "Verifica que 0 K es el cero absoluto (-273,15 °C).",
      ],
      errorFrecuente: "Pensar que mientras hierve el agua a 100 °C su temperatura sigue subiendo al subir la llama.",
    },
    tarjetas: [
      { frente: "¿Cómo llega el calor del Sol a la Tierra a través del espacio?", reverso: "Por radiación (no requiere medio material)." },
      { frente: "¿Por qué se dejan ranuras (juntas) entre los rieles de tren?", reverso: "Para absorber la dilatación térmica en días calurosos sin deformarse." },
    ],
    diagnostico: {
      enunciado: "¿A cuántos grados Fahrenheit equivale una temperatura de 10 °C?",
      alternativas: ["42 °F", "50 °F", "283 °F"],
      correcta: "b",
      explicacion: "T(°F) = 1,8 × 10 + 32 = 18 + 32 = 50 °F.",
    },
    practica: [
      {
        enunciado: "¿Qué mecanismo de propagación calienta el mango metálico de una cuchara sumergida en sopa hirviendo?",
        alternativas: ["Conducción", "Convección", "Radiación"],
        correcta: "a",
        explicacion: "En un sólido metálico la energía térmica se transfiere partícula a partícula por conducción.",
        pistas: ["El calor viaja a través de un metal sólido.", "No hay desplazamiento de fluido ni vacío.", "Es conducción térmica."],
      },
      {
        enunciado: "Mientras un bloque de hielo puro se está derritiendo a 0 °C absorbiendo calor, su temperatura:",
        alternativas: ["Sube rápidamente a 50 °C", "Baja a -10 °C", "Permanece constante en 0 °C hasta fundirse por completo"],
        correcta: "c",
        explicacion: "La energía absorbida (calor latente de fusión) se invierte en el cambio de estado sin elevar la temperatura.",
        pistas: ["Recuerda el concepto de calor latente.", "Durante un cambio de estado la energía rompe uniones.", "La temperatura se mantiene en 0 °C."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿A cuántos kelvin equivale 100 °C (aproximando 273,15 a 273)?",
        alternativas: ["373 K", "173 K", "212 K"],
        correcta: "a",
        explicacion: "T(K) = 100 + 273 = 373 K.",
      },
      {
        enunciado: "¿Por qué el agua del mar cambia de temperatura mucho más lento que la arena de la playa?",
        alternativas: [
          "Porque el agua no conduce calor",
          "Porque el agua tiene un calor específico mucho mayor que la arena",
          "Porque la arena refleja toda la radiación",
        ],
        correcta: "b",
        explicacion: "Un alto calor específico implica necesitar mucha más energía térmica para variar 1 °C.",
      },
      {
        enunciado: "¿Cuántas calorías requiere 500 g de agua (c = 1 cal/g·°C) para subir de 20 °C a 80 °C?",
        alternativas: ["10 000 cal", "40 000 cal", "30 000 cal"],
        correcta: "c",
        explicacion: "Q = m × c × ΔT = 500 × 1 × 60 = 30 000 calorías.",
      },
    ],
  },
  {
    oaId: "cie-8b-oa12",
    codigo: "OA 12",
    titulo: "Evolución de los modelos atómicos",
    modulo: "Módulo 3 · Química",
    objetivo: "Explicar el paso desde Dalton a Thomson, Rutherford y Bohr a partir de las evidencias experimentales.",
    vocabulario: [
      { termino: "Núcleo atómico", definicion: "Zona central diminuta y densa con carga positiva descubierta por Rutherford.", ejemplo: "Concentra protones y neutrones." },
      { termino: "Nivel cuantizado", definicion: "Capa de energía específica permitida para el electrón en el modelo de Bohr.", ejemplo: "Saltos entre niveles emiten o absorben luz." },
    ],
    microTramo: {
      titulo: "Evidencia que cambia modelos",
      consigna: "Asocia siempre cada modelo con el experimento que obligó a superar el anterior.",
      contenido: "Dalton (indivisible) -> Thomson (electrón) -> Rutherford (núcleo y vacío) -> Bohr (niveles de energía).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Lámina de oro de Rutherford",
      pasos: [
        "Casi todas las partículas alfa atravesaron sin desviarse -> átomo casi vacío.",
        "Unas pocas rebotaron -> núcleo diminuto, denso y positivo.",
        "Así cayó el modelo de esfera maciza uniforme de Thomson.",
      ],
      errorFrecuente: "Creer que el modelo de Bohr fue el primero en descubrir el electrón (fue Thomson).",
    },
    tarjetas: [
      { frente: "¿Qué partícula subatómica descubrió J. J. Thomson?", reverso: "El electrón (carga negativa)." },
      { frente: "¿Qué ocurre según Bohr cuando un electrón baja de un nivel externo a uno interno?", reverso: "Emite energía en forma de luz." },
    ],
    diagnostico: {
      enunciado: "¿Qué científico propuso que el átomo tiene un núcleo pequeño y positivo rodeado mayoritariamente por espacio vacío?",
      alternativas: ["John Dalton", "Ernest Rutherford", "J. J. Thomson"],
      correcta: "b",
      explicacion: "Rutherford dedujo el núcleo denso y el espacio vacío tras el experimento de la lámina de oro.",
    },
    practica: [
      {
        enunciado: "¿Qué experimento permitió a Thomson descubrir los electrones y refutar la indivisibilidad propuesta por Dalton?",
        alternativas: [
          "Experimentos con tubos de rayos catódicos",
          "Observación de células al microscopio",
          "Medición de presión atmosférica",
        ],
        correcta: "a",
        explicacion: "La desviación de los rayos catódicos hacia la placa positiva demostró partículas negativas subatómicas.",
        pistas: ["Thomson estudió descargas eléctricas en tubos al vacío.", "El haz se desviaba hacia la carga positiva.", "Fueron los tubos de rayos catódicos."],
      },
      {
        enunciado: "¿Qué problema del modelo planetario de Rutherford resolvió Niels Bohr en 1913?",
        alternativas: [
          "Explicar la existencia del neutrón",
          "Demostrar que el átomo es macizo",
          "Explicar por qué los electrones no caen al núcleo mediante niveles cuantizados",
        ],
        correcta: "c",
        explicacion: "Bohr propuso niveles estacionarios de energía donde el electrón no irradia continuamente.",
        pistas: ["En Rutherford el electrón debería perder energía y colapsar.", "Bohr propuso órbitas con energía fija.", "Resolvió la estabilidad con niveles cuantizados."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es el orden cronológico correcto de los modelos atómicos clásicos?",
        alternativas: [
          "Dalton -> Thomson -> Rutherford -> Bohr",
          "Thomson -> Dalton -> Bohr -> Rutherford",
          "Dalton -> Rutherford -> Thomson -> Bohr",
        ],
        correcta: "a",
        explicacion: "Dalton (1808), Thomson (1897), Rutherford (1911) y Bohr (1913).",
      },
      {
        enunciado: "Un átomo eléctricamente neutro posee 11 protones en su núcleo. ¿Cuántos electrones tiene en su corteza?",
        alternativas: ["0", "11", "22"],
        correcta: "b",
        explicacion: "En todo átomo neutro el número de electrones iguala al número de protones.",
      },
      {
        enunciado: "¿Qué partículas se encuentran concentradas en el núcleo atómico?",
        alternativas: ["Solo electrones", "Electrones y neutrones", "Protones y neutrones"],
        correcta: "c",
        explicacion: "Protones (+1) y neutrones (0) forman el núcleo; los electrones rodean la corteza.",
      },
    ],
  },
  {
    oaId: "cie-8b-oa14",
    codigo: "OA 14",
    titulo: "Tabla periódica y enlaces químicos",
    modulo: "Módulo 3 · Química",
    objetivo: "Usar la tabla periódica (Z, grupos, períodos y metales/no metales) para predecir propiedades y enlaces químicos.",
    vocabulario: [
      { termino: "Número atómico (Z)", definicion: "Cantidad de protones en el núcleo que define la identidad del elemento y ordena la tabla.", ejemplo: "Carbono tiene Z = 6." },
      { termino: "Enlace iónico", definicion: "Unión por transferencia de electrones entre un metal y un no metal.", ejemplo: "Cloruro de sodio (NaCl)." },
    ],
    microTramo: {
      titulo: "Predecir desde la ubicación",
      consigna: "Ubica si los elementos son metales o no metales antes de predecir el enlace.",
      contenido: "Metal + no metal = iónico; no metal + no metal = covalente (apolar si son iguales, polar si difieren en atracción).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Protones y neutrones",
      pasos: [
        "El sodio (Na) tiene Z = 11 y número másico A = 23.",
        "Protones = 11; electrones (neutro) = 11.",
        "Neutrones = A - Z = 23 - 11 = 12.",
      ],
      errorFrecuente: "Pensar que la tabla periódica actual está ordenada por masa atómica en vez de número atómico Z.",
    },
    tarjetas: [
      { frente: "¿Qué indican las columnas (grupos) de la tabla periódica?", reverso: "Elementos con igual cantidad de electrones de valencia y propiedades químicas similares." },
      { frente: "¿Qué tipo de enlace une a dos átomos de oxígeno en O₂?", reverso: "Enlace covalente apolar." },
    ],
    diagnostico: {
      enunciado: "¿Según qué criterio fundamental están ordenados los elementos en la tabla periódica actual?",
      alternativas: [
        "Orden alfabético de sus símbolos",
        "Número atómico (Z) creciente",
        "Color a temperatura ambiente",
      ],
      correcta: "b",
      explicacion: "La tabla moderna se organiza por número atómico Z (cantidad de protones) creciente.",
    },
    practica: [
      {
        enunciado: "El potasio (K, metal del grupo 1) se combina con el bromo (Br, no metal del grupo 17). ¿Qué tipo de enlace forman?",
        alternativas: ["Enlace iónico", "Enlace covalente apolar", "Enlace covalente polar"],
        correcta: "a",
        explicacion: "Un metal cede un electrón a un no metal formando iones opuestos unidos por enlace iónico.",
        pistas: ["Identifica si son metal y no metal.", "El metal transfiere electrones al no metal.", "Transferencia de electrones = enlace iónico."],
      },
      {
        enunciado: "Un átomo neutro de carbono tiene Z = 6 y número másico A = 12. ¿Cuántos neutrones posee?",
        alternativas: ["12", "18", "6"],
        correcta: "c",
        explicacion: "Neutrones = A - Z = 12 - 6 = 6.",
        pistas: ["A es la suma de protones más neutrones.", "Z es la cantidad de protones.", "Resta 12 - 6."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué los gases nobles del grupo 18 casi no forman enlaces químicos?",
        alternativas: [
          "Porque tienen completa su capa externa de electrones de valencia",
          "Porque carecen de protones",
          "Porque son metales líquidos",
        ],
        correcta: "a",
        explicacion: "Su configuración externa estable les impide ceder o captar electrones con facilidad.",
      },
      {
        enunciado: "¿Qué propiedades caracterizan a los **metales** como el cobre y la plata?",
        alternativas: [
          "Son opacos y aislantes",
          "Tienen brillo metálico y excelente conductividad eléctrica y térmica",
          "Son todos gases a temperatura ambiente",
        ],
        correcta: "b",
        explicacion: "Los metales conducen muy bien calor y electricidad y presentan brillo metálico.",
      },
      {
        enunciado: "¿Qué tipo de enlace mantiene unidos al hidrógeno y al oxígeno en la molécula de agua (H₂O)?",
        alternativas: ["Enlace iónico", "Enlace metálico", "Enlace covalente polar"],
        correcta: "c",
        explicacion: "Ambos son no metales que comparten electrones de modo desigual (el oxígeno atrae más fuerte).",
      },
    ],
  },
];
