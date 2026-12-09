import type { Leccion2b } from "./tipos";

export const LECCIONES_2B_CIENCIAS: Leccion2b[] = [
  {
    oaId: "cie-2b-oa3",
    codigo: "OA 3",
    titulo: "Ciclos de Vida de los Animales",
    modulo: "Módulo 1 · Animales y Hábitats",
    objetivo: "Comparar las etapas del ciclo de vida de mamíferos, aves, insectos y anfibios, distinguiendo la metamorfosis.",
    vocabulario: [
      { termino: "Metamorfosis", definicion: "Transformación profunda del cuerpo y forma de vida durante el crecimiento.", ejemplo: "La oruga pasa a crisálida y luego a mariposa adulta." },
      { termino: "Ovíparo", definicion: "Animal que nace a partir de un huevo.", ejemplo: "Las aves, mariposas y ranas son ovíparos." },
      { termino: "Vivíparo", definicion: "Animal que nace vivo desde el vientre de su madre.", ejemplo: "Perros, gatos y pudúes son mamíferos vivíparos." }
    ],
    microTramo: {
      titulo: "Nacemos y crecemos de distintas formas",
      consigna: "Compara si la cría se parece al adulto o si cambia completamente de forma.",
      contenido: "Mamíferos y aves crecen manteniendo una forma parecida a sus padres; insectos como la mariposa y anfibios como la rana atraviesan una metamorfosis completa."
    },
    ejemplo: {
      titulo: "Comparar la rana y el perro",
      pasos: [
        "La rana nace de un huevo en el agua como renacuajo con cola y branquias.",
        "Luego desarrolla patas, pierde la cola y respira con pulmones (metamorfosis).",
        "El perro nace vivo y solo crece en tamaño manteniendo sus cuatro patas."
      ],
      errorFrecuente: "Pensar que todos los animales que nacen de huevo hacen metamorfosis (las aves nacen de huevo pero no hacen metamorfosis)."
    },
    tarjetas: [
      { frente: "Etapas de la mariposa", reverso: "Huevo -> Oruga (larva) -> Pupa (crisálida) -> Mariposa adulta." },
      { frente: "Etapas de la rana", reverso: "Huevo -> Renacuajo acuático -> Rana joven -> Rana adulta." },
      { frente: "Mamíferos", reverso: "Nacen vivos de su madre y se alimentan de leche materna." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de estos animales experimenta metamorfosis durante su ciclo de vida?",
      alternativas: ["La rana y la mariposa.", "El perro y la vaca.", "La gallina y el cóndor."],
      correcta: "a",
      explicacion: "Tanto anfibios (ranas) como muchos insectos (mariposas) transforman profundamente su cuerpo al crecer."
    },
    practica: [
      {
        enunciado: "¿Cuál es el orden correcto del ciclo de vida de una mariposa?",
        alternativas: ["Huevo -> Oruga -> Crisálida (pupa) -> Mariposa adulta.", "Oruga -> Huevo -> Mariposa -> Crisálida.", "Mariposa -> Crisálida -> Huevo -> Oruga."],
        correcta: "a",
        explicacion: "El ciclo inicia en el huevo, nace la oruga, se envuelve en crisálida y emerge la mariposa adulta.",
        pistas: ["Todo ciclo comienza con el huevo.", "Antes de tener alas, la oruga se encierra en una crisálida.", "La etapa final es la mariposa adulta."]
      },
      {
        enunciado: "¿En qué se parece el nacimiento de una gallina al de una rana?",
        alternativas: ["Ambos animales son ovíparos porque nacen de huevos.", "Ambos toman leche materna.", "Ambos tienen cuatro patas desde el primer día."],
        correcta: "a",
        explicacion: "Tanto las aves como los anfibios se reproducen poniendo huevos.",
        pistas: ["Piensa en cómo salen al mundo el polluelo y el renacuajo.", "La palabra 'ovíparo' viene de huevo.", "Solo los mamíferos dan leche."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué cambio importante ocurre cuando un renacuajo se convierte en rana adulta?",
        alternativas: ["Le crecen patas, pierde la cola y desarrolla pulmones para vivir también en tierra.", "Le salen plumas de colores para volar.", "Se transforma en un pez con aletas."],
        correcta: "a",
        explicacion: "La metamorfosis adapta a la rana adulta para desplazarse y respirar fuera del agua."
      },
      {
        enunciado: "¿Cuál animal es vivíparo y se alimenta de leche materna al nacer?",
        alternativas: ["El pudú.", "La tortuga.", "El pingüino."],
        correcta: "a",
        explicacion: "El pudú es un mamífero nativo de Chile; tortugas y pingüinos nacen de huevo."
      },
      {
        enunciado: "¿Para qué sirve la reproducción dentro del ciclo de vida de los animales?",
        alternativas: ["Para dar origen a nuevas crías y asegurar que la especie continúe existiendo.", "Para que el animal deje de respirar.", "Para cambiar el clima de la Tierra."],
        correcta: "a",
        explicacion: "La reproducción permite que nuevas generaciones continúen el ciclo vital de cada especie."
      }
    ]
  },
  {
    oaId: "cie-2b-oa5",
    codigo: "OA 5",
    titulo: "Animales Nativos de Chile y Cuidado de su Hábitat",
    modulo: "Módulo 1 · Animales y Hábitats",
    objetivo: "Identificar animales nativos chilenos en peligro de extinción y proponer acciones concretas para proteger sus hábitats.",
    vocabulario: [
      { termino: "Hábitat", definicion: "Lugar natural donde un ser vivo halla refugio, agua y alimento.", ejemplo: "El bosque húmedo del sur es el hábitat de la ranita de Darwin." },
      { termino: "Animal nativo", definicion: "Especie originaria de un territorio determinado.", ejemplo: "El huemul y el cóndor son animales nativos de Chile." },
      { termino: "Peligro de extinción", definicion: "Situación de riesgo alto en que una especie puede desaparecer para siempre.", ejemplo: "La tala de bosques pone en peligro de extinción a varias especies." }
    ],
    microTramo: {
      titulo: "Cuidar el hogar de nuestra fauna",
      consigna: "Relaciona cada especie chilena con su hábitat y las acciones que la protegen.",
      contenido: "Especies como el huemul, la ranita de Darwin, la chinchilla y el pingüino de Humboldt están amenazadas principalmente por la pérdida de su hábitat, incendios, contaminación y caza."
    },
    ejemplo: {
      titulo: "Visitar un parque nacional con respeto",
      pasos: [
        "Lleva tu basura de regreso a casa.",
        "Camina solo por senderos autorizados y sin mascotas sueltas.",
        "No enciendas fogatas fuera de lugares permitidos para prevenir incendios."
      ],
      errorFrecuente: "Pensar que dar comida humana a animales silvestres los ayuda (en realidad los enferma y altera su conducta)."
    },
    tarjetas: [
      { frente: "Huemul", reverso: "Ciervo nativo de bosques y montañas del sur; aparece en el escudo de Chile." },
      { frente: "Ranita de Darwin", reverso: "Pequeño anfibio nativo de los bosques húmedos del sur." },
      { frente: "Mejor forma de proteger una especie", reverso: "Cuidar y conservar intacto su hábitat natural." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes animales es una especie nativa de Chile en peligro de extinción?",
      alternativas: ["El huemul.", "El león africano.", "El canguro australiano."],
      correcta: "a",
      explicacion: "El huemul es un ciervo nativo del sur de Chile y Argentina seriamente amenazado."
    },
    practica: [
      {
        enunciado: "¿Cuál es una de las principales causas de que la ranita de Darwin esté amenazada en el sur de Chile?",
        alternativas: ["La destrucción y tala del bosque nativo húmedo donde vive.", "La existencia de parques nacionales.", "Las campañas de reciclaje escolar."],
        correcta: "a",
        explicacion: "Al perder su bosque húmedo, la ranita pierde refugio, humedad y alimento.",
        pistas: ["Recuerda qué significa 'hábitat'.", "La ranita necesita humedad y sombra del bosque nativo.", "Sin hábitat la especie no puede sobrevivir."]
      },
      {
        enunciado: "Cuando visitas una reserva natural, ¿qué acción protege mejor a los animales nativos?",
        alternativas: ["Retirar toda tu basura, no hacer fuego y respetar los senderos.", "Dejar restos de galletas para que los zorros coman.", "Llevar perros sueltos a correr por el bosque."],
        correcta: "a",
        explicacion: "Evitar basura, incendios y perturbación protege directamente a la fauna silvestre.",
        pistas: ["Los incendios destruyen miles de hectáreas de hábitat.", "Los perros sueltos pueden atacar pudúes o huemules.", "La regla de oro es no dejar rastro."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué es el 'hábitat' de un animal?",
        alternativas: ["El entorno natural donde encuentra alimento, agua, refugio y espacio para vivir.", "Una jaula pequeña en una tienda.", "Un dibujo en un cuaderno."],
        correcta: "a",
        explicacion: "El hábitat reúne todas las condiciones naturales necesarias para la supervivencia de la especie."
      },
      {
        enunciado: "¿En qué ambiente vive el pingüino de Humboldt en Chile?",
        alternativas: ["En las costas e islas marinas del norte y centro de Chile.", "En las cumbres nevadas más altas de la cordillera.", "En el interior de cuevas del desierto sin mar."],
        correcta: "a",
        explicacion: "El pingüino de Humboldt habita costas rocosas y se alimenta en aguas frías de la corriente de Humboldt."
      },
      {
        enunciado: "¿Para qué existen los Parques Nacionales y Reservas Naturales?",
        alternativas: ["Para proteger y conservar la flora, la fauna nativa y sus hábitats.", "Para construir autopistas dentro de los bosques.", "Para botar residuos industriales."],
        correcta: "a",
        explicacion: "Las áreas silvestres protegidas resguardan ecosistemas clave para las especies amenazadas."
      }
    ]
  },
  {
    oaId: "cie-2b-oa7",
    codigo: "OA 7",
    titulo: "Órganos Vitales: Corazón, Pulmones, Estómago y Esqueleto",
    modulo: "Módulo 2 · Cuerpo Humano y Vida Saludable",
    objetivo: "Ubicar y explicar la función fundamental del corazón, pulmones, estómago, esqueleto y músculos.",
    vocabulario: [
      { termino: "Corazón", definicion: "Órgano muscular ubicado en el pecho que bombea sangre a todo el cuerpo.", ejemplo: "Al correr sientes el corazón latir más rápido." },
      { termino: "Pulmones", definicion: "Órganos esponjosos en el pecho encargados de la respiración.", ejemplo: "Al inspirar entra aire con oxígeno a los pulmones." },
      { termino: "Esqueleto", definicion: "Conjunto de huesos que sostiene el cuerpo y protege órganos delicados.", ejemplo: "Las costillas protegen al corazón y a los pulmones." }
    ],
    microTramo: {
      titulo: "Cada órgano cumple una misión vital",
      consigna: "Ubica en tu cuerpo corazón, pulmones, estómago, huesos y músculos y explica qué hace cada uno.",
      contenido: "El corazón impulsa sangre, los pulmones captan oxígeno del aire, el estómago procesa alimentos, los huesos sostienen y protegen, y los músculos generan el movimiento."
    },
    ejemplo: {
      titulo: "Trabajo en equipo al correr",
      pasos: [
        "Músculos y huesos de las piernas producen la carrera.",
        "Los pulmones respiran más rápido para ingresar más oxígeno.",
        "El corazón bombea más veloz para llevar oxígeno y energía a los músculos."
      ],
      errorFrecuente: "Creer que el estómago está en el pecho o confundir la función de los pulmones (aire) con la del corazón (sangre)."
    },
    tarjetas: [
      { frente: "Corazón", reverso: "Bombea sangre con oxígeno y nutrientes a todo el cuerpo." },
      { frente: "Pulmones", reverso: "Toman aire rico en oxígeno y expulsan aire al respirar." },
      { frente: "Estómago", reverso: "Mezcla y digiere los alimentos en el abdomen." }
    ],
    diagnostico: {
      enunciado: "¿Qué órgano ubicado en el pecho se encarga de bombear sangre a todo el cuerpo?",
      alternativas: ["El corazón.", "El estómago.", "El cráneo."],
      correcta: "a",
      explicacion: "El corazón funciona como una bomba muscular que impulsa sangre constantemente."
    },
    practica: [
      {
        enunciado: "¿Qué huesos del esqueleto protegen al corazón y a los pulmones como una caja resistente?",
        alternativas: ["Las costillas.", "Los huesos de los dedos del pie.", "Los dientes."],
        correcta: "a",
        explicacion: "La caja torácica formada por las costillas protege a los pulmones y al corazón.",
        pistas: ["Toca los lados de tu pecho: sentirás huesos curvos.", "Forman la caja torácica.", "Se llaman costillas."]
      },
      {
        enunciado: "¿Qué función cumple el estómago después de que masticamos y tragamos un alimento?",
        alternativas: ["Mezcla y transforma la comida para que el cuerpo aproveche sus nutrientes.", "Bombea sangre hacia el cerebro.", "Llena el cuerpo de aire al respirar."],
        correcta: "a",
        explicacion: "El estómago forma parte del sistema digestivo y descompone los alimentos.",
        pistas: ["Está ubicado en el abdomen.", "Trabaja cada vez que comes.", "Participa en la digestión."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué parte del cuerpo se contrae y estira junto a los huesos para que puedas doblar el brazo o saltar?",
        alternativas: ["Los músculos.", "El estómago.", "Las uñas."],
        correcta: "a",
        explicacion: "Los músculos tiran de los huesos produciendo todo tipo de movimientos."
      },
      {
        enunciado: "¿Qué órganos se llenan de aire cuando inspiras profundamente?",
        alternativas: ["Los pulmones.", "El corazón.", "El estómago."],
        correcta: "a",
        explicacion: "Los pulmones reciben el aire que entra por la nariz y la tráquea."
      },
      {
        enunciado: "¿Qué hueso del esqueleto protege específicamente al cerebro?",
        alternativas: ["El cráneo.", "Las costillas.", "El fémur."],
        correcta: "a",
        explicacion: "El cráneo envuelve y resguarda al cerebro como un casco natural."
      }
    ]
  },
  {
    oaId: "cie-2b-oa8",
    codigo: "OA 8",
    titulo: "Actividad Física para un Cuerpo Fuerte",
    modulo: "Módulo 2 · Cuerpo Humano y Vida Saludable",
    objetivo: "Explicar cómo la actividad física fortalece músculos, huesos y corazón, proponiendo hábitos activos diarios.",
    vocabulario: [
      { termino: "Actividad física", definicion: "Movimiento corporal que activa músculos, corazón y gasto de energía.", ejemplo: "Saltar la cuerda, nadar o jugar a la pelota son actividades físicas." },
      { termino: "Sedentarismo", definicion: "Pasar demasiadas horas sentado o inactivo frente a pantallas.", ejemplo: "El sedentarismo debilita los músculos y reduce la energía." },
      { termino: "Hidratación", definicion: "Beber agua limpia suficiente para reponer el líquido perdido al moverse.", ejemplo: "Tomar agua después de correr mantiene sano el organismo." }
    ],
    microTramo: {
      titulo: "Moverse todos los días fortalece el cuerpo",
      consigna: "Identifica beneficios del ejercicio y reemplaza horas de pantalla por juego activo.",
      contenido: "Hacer ejercicio a diario fortalece el corazón, hace más firmes huesos y músculos, mejora el ánimo y ayuda a descansar mejor por la noche."
    },
    ejemplo: {
      titulo: "Armar una semana activa y entretenida",
      pasos: [
        "Reserva al menos una hora diaria de movimiento o juego activo.",
        "Alterna actividades: bicicleta, baile, caminata y juegos en la plaza.",
        "Acompaña siempre con agua, frutas y buen descanso nocturno."
      ],
      errorFrecuente: "Pensar que solo los atletas profesionales necesitan hacer actividad física."
    },
    tarjetas: [
      { frente: "Corazón y ejercicio", reverso: "El ejercicio entrena al corazón para bombear sangre con más fuerza." },
      { frente: "Sedentarismo", reverso: "Poca actividad física; conviene reducir horas sentado frente a pantallas." },
      { frente: "Mejor bebida al ejercitarse", reverso: "Agua limpia y fresca, mejor que bebidas azucaradas." }
    ],
    diagnostico: {
      enunciado: "¿Cuál es un beneficio directo de hacer actividad física casi todos los días?",
      alternativas: ["Fortalece el corazón, los músculos y los huesos, y mejora el ánimo.", "Debilita los músculos de las piernas.", "Impide dormir bien por la noche."],
      correcta: "a",
      explicacion: "El ejercicio regular entrena el sistema muscular, óseo y cardiovascular."
    },
    practica: [
      {
        enunciado: "¿Cuál de estas tardes representa un hábito más saludable para un niño de 2.º Básico?",
        alternativas: ["Jugar una hora a la pelota en la plaza, tomar agua y luego descansar.", "Estar cuatro horas seguidas acostado mirando pantallas sin moverse.", "Tomar bebidas azucaradas sin salir nunca a caminar."],
        correcta: "a",
        explicacion: "Combinar juego activo, hidratación con agua y descanso favorece un crecimiento sano.",
        pistas: ["Evita el sedentarismo prolongado.", "El juego al aire libre activa todo el cuerpo.", "El agua es la mejor opción para hidratarse."]
      },
      {
        enunciado: "¿Por qué debemos beber agua cuando hacemos deporte y transpiramos?",
        alternativas: ["Para reponer el líquido que el cuerpo pierde con el sudor y mantenerlo funcionando bien.", "Para que el corazón deje de latir.", "Porque el agua reemplaza al oxígeno de los pulmones."],
        correcta: "a",
        explicacion: "Al transpirar perdemos agua para regular la temperatura corporal; beber agua evita la deshidratación.",
        pistas: ["Cuando corres mucho sudas para refrescarte.", "Ese líquido debe reponerse.", "A eso llamamos hidratación."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué significa llevar una vida 'sedentaria'?",
        alternativas: ["Hacer muy poca actividad física y pasar la mayor parte del día sentado o acostado.", "Caminar todos los días al colegio y jugar en el patio.", "Practicar natación y gimnasia."],
        correcta: "a",
        explicacion: "El sedentarismo es la falta de movimiento regular y afecta negativamente la salud."
      },
      {
        enunciado: "Además de los músculos de brazos y piernas, ¿qué órgano vital del pecho se vuelve más fuerte con el ejercicio?",
        alternativas: ["El corazón.", "Los dientes.", "El cabello."],
        correcta: "a",
        explicacion: "El corazón es un órgano muscular que se fortalece con actividad física aeróbica."
      },
      {
        enunciado: "¿Qué otro hábito acompaña a la actividad física para crecer fuerte y concentrado?",
        alternativas: ["Dormir suficientes horas cada noche y comer alimentos variados.", "No desayunar nunca.", "Quedarse despierto hasta la madrugada."],
        correcta: "a",
        explicacion: "El descanso nocturno repara músculos y ayuda al crecimiento saludable."
      }
    ]
  },
  {
    oaId: "cie-2b-oa9",
    codigo: "OA 9",
    titulo: "Propiedades del Agua y sus Estados",
    modulo: "Módulo 3 · El Agua y sus Propiedades",
    objetivo: "Describir características observables del agua (fluir, adaptarse al recipiente, disolver) y sus cambios de estado.",
    vocabulario: [
      { termino: "Estado sólido", definicion: "Forma del agua congelada (hielo o nieve) que mantiene forma propia.", ejemplo: "Un cubo de hielo conserva su forma cuadrada hasta derretirse." },
      { termino: "Estado líquido", definicion: "Agua que escurre y toma la forma del envase que la contiene.", ejemplo: "El agua de un vaso, de un río o de la lluvia." },
      { termino: "Disolver", definicion: "Integrar una sustancia en el agua hasta que deja de verse separada.", ejemplo: "Al revolver azúcar en agua tibia, el azúcar se disuelve." }
    ],
    microTramo: {
      titulo: "Agua líquida, hielo y vapor",
      consigna: "Observa qué propiedades tiene el agua limpia y cómo cambia con el calor o el frío.",
      contenido: "El agua limpia es transparente, sin olor, escurre, toma la forma del recipiente y disuelve sustancias como sal o azúcar. Con frío se congela (sólido) y con calor se derrite o evapora (gas)."
    },
    ejemplo: {
      titulo: "Observar un cubo de hielo al sol",
      pasos: [
        "El hielo empieza en estado sólido con forma propia.",
        "Con el calor del sol se derrite (fusión) y escurre como líquido.",
        "Al seguir calentándose se evapora lentamente pasando a estado gaseoso."
      ],
      errorFrecuente: "Creer que el agua disuelve absolutamente cualquier material (la arena o las piedras no se disuelven en agua)."
    },
    tarjetas: [
      { frente: "Tres estados del agua", reverso: "Sólido (hielo/nieve), líquido (ríos/lluvia) y gaseoso (vapor)." },
      { frente: "Agregar calor al hielo", reverso: "Lo derrite (pasa de sólido a líquido)." },
      { frente: "Enfriar mucho el agua líquida", reverso: "La congela (pasa de líquido a sólido)." }
    ],
    diagnostico: {
      enunciado: "Si pasas el agua de un vaso redondo a una botella rectangular, ¿qué propiedad del agua líquida observas?",
      alternativas: ["Que escurre y adopta la forma del recipiente que la contiene.", "Que mantiene forma cuadrada como una piedra.", "Que se vuelve de color negro."],
      correcta: "a",
      explicacion: "El agua líquida no tiene forma propia: se adapta a cualquier envase."
    },
    practica: [
      {
        enunciado: "¿Cuál de estas sustancias se disuelve completamente al revolverla en un vaso con agua?",
        alternativas: ["Una cucharadita de sal fina.", "Piedrecitas de río.", "Una moneda de metal."],
        correcta: "a",
        explicacion: "La sal se disuelve en el agua; las piedras y metales no se disuelven.",
        pistas: ["Piensa en qué ocurre cuando pones sal o azúcar en agua y revuelves.", "Las piedras siempre caen al fondo.", "El agua es un gran disolvente, pero no disuelve todo."]
      },
      {
        enunciado: "Cuando pones una cubeta con agua líquida en el congelador y al rato se convierte en hielo, ¿qué cambio ocurrió?",
        alternativas: ["Pasó de estado líquido a estado sólido por enfriamiento.", "Pasó de estado sólido a gaseoso.", "Desapareció por completo."],
        correcta: "a",
        explicacion: "Al enfriarse por debajo de 0 °C, el agua líquida se solidifica (congela) en hielo.",
        pistas: ["El congelador quita calor (enfría).", "El hielo es duro y tiene forma propia.", "Pasó de líquido a sólido."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál característica corresponde al agua pura y limpia?",
        alternativas: ["Es transparente, sin color y sin olor.", "Es siempre dulce y de color verde.", "Es dura como la madera a temperatura ambiente."],
        correcta: "a",
        explicacion: "El agua limpia es incolora, inodora y deja pasar la luz (transparente)."
      },
      {
        enunciado: "¿En qué estado se encuentra el vapor que sale de una tetera con agua hirviendo?",
        alternativas: ["Estado gaseoso.", "Estado sólido.", "Estado congelado."],
        correcta: "a",
        explicacion: "El calor transforma el agua líquida en vapor de agua (estado gaseoso)."
      },
      {
        enunciado: "¿Qué necesitas aplicarle a un trozo de hielo para transformarlo en agua líquida?",
        alternativas: ["Calor.", "Más hielo congelado.", "Oscuridad total."],
        correcta: "a",
        explicacion: "Entregar calor derrite el hielo sólido en agua líquida."
      }
    ]
  },
  {
    oaId: "cie-2b-oa11",
    codigo: "OA 11",
    titulo: "El Ciclo del Agua y su Cuidado Diario",
    modulo: "Módulo 3 · El Agua y sus Propiedades",
    objetivo: "Describir las etapas del ciclo del agua en la naturaleza y proponer acciones cotidianas para cuidarla.",
    vocabulario: [
      { termino: "Evaporación", definicion: "Paso del agua líquida a vapor que sube al cielo por calor del Sol.", ejemplo: "El Sol evapora agua de mares, lagos y ríos." },
      { termino: "Condensación", definicion: "Enfriamiento del vapor en altura que forma diminutas gotas creando las nubes.", ejemplo: "Las nubes nacen por condensación del vapor de agua." },
      { termino: "Precipitación", definicion: "Caída del agua desde las nubes como lluvia, nieve o granizo.", ejemplo: "La lluvia recarga los ríos y riega los campos." }
    ],
    microTramo: {
      titulo: "El viaje continuo del agua",
      consigna: "Sigue las cuatro etapas del ciclo e identifica cómo ahorrar agua dulce en casa.",
      contenido: "El Sol calienta el agua (evaporación), en altura se enfría formando nubes (condensación), cae como lluvia o nieve (precipitación) y vuelve por ríos al mar. Cuidarla es deber de todos."
    },
    ejemplo: {
      titulo: "Ahorrar agua todos los días",
      pasos: [
        "Cierra la llave mientras te cepillas los dientes.",
        "Toma duchas cortas y avisa si una llave gotea.",
        "Riega plantas al atardecer para que el agua no se evapore rápido."
      ],
      errorFrecuente: "Pensar que el agua dulce es infinita solo porque llueve cada año."
    },
    tarjetas: [
      { frente: "1. Evaporación", reverso: "El calor del Sol convierte agua líquida en vapor que sube." },
      { frente: "2. Condensación", reverso: "El vapor se enfría arriba y forma nubes." },
      { frente: "3. Precipitación", reverso: "El agua cae de las nubes como lluvia, nieve o granizo." }
    ],
    diagnostico: {
      enunciado: "¿Qué etapa del ciclo del agua forma las nubes cuando el vapor se enfría en lo alto del cielo?",
      alternativas: ["Condensación.", "Congelación del océano.", "Erosión del viento."],
      correcta: "a",
      explicacion: "Al enfriarse el vapor de agua se condensa en gotitas microscópicas que forman las nubes."
    },
    practica: [
      {
        enunciado: "¿Cuál es la fuente de energía que calienta el agua de mares y ríos para iniciar la evaporación?",
        alternativas: ["El Sol.", "La Luna.", "Los edificios de la ciudad."],
        correcta: "a",
        explicacion: "El calor del Sol impulsa la evaporación que pone en marcha todo el ciclo del agua.",
        pistas: ["Piensa qué seca un charco de agua después de la lluvia.", "Es la gran estrella que nos da calor.", "Sin su calor no habría evaporación."]
      },
      {
        enunciado: "¿Cuál de estas acciones ayuda realmente a ahorrar agua en casa?",
        alternativas: ["Cerrar la llave mientras te jabonas las manos o cepillas los dientes.", "Dejar correr la manguera en la vereda durante una hora.", "Ignorar una llave del baño que gotea todo el día."],
        correcta: "a",
        explicacion: "Cerrar la llave evita desperdiciar varios litros de agua limpia en cada lavado.",
        pistas: ["Usa el agua solo en el momento de enjuagar.", "Las goteras desperdician cientos de litros al mes.", "Ahorrar agua protege un recurso escaso."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué ocurre en la etapa de 'precipitación' del ciclo del agua?",
        alternativas: ["El agua cae desde las nubes hacia la tierra como lluvia, nieve o granizo.", "El agua sube convertida en vapor invisible.", "El agua desaparece fuera del planeta."],
        correcta: "a",
        explicacion: "Cuando las gotas o cristales en las nubes se vuelven pesados, caen por gravedad."
      },
      {
        enunciado: "¿Por qué debemos cuidar el agua dulce si la Tierra tiene enormes océanos?",
        alternativas: ["Porque el agua de los océanos es salada y solo una pequeña parte del planeta es agua dulce disponible.", "Porque los océanos no tienen agua.", "Porque las plantas solo crecen con agua salada."],
        correcta: "a",
        explicacion: "La mayor parte del agua terrestre es salada o está congelada en polos y glaciares."
      },
      {
        enunciado: "¿Cuál es el orden correcto de las etapas del ciclo del agua?",
        alternativas: ["Evaporación -> Condensación -> Precipitación -> Retorno a ríos y mares.", "Precipitación -> Evaporación -> Retorno -> Condensación.", "Condensación -> Retorno -> Evaporación -> Precipitación."],
        correcta: "a",
        explicacion: "El agua sube como vapor, forma nubes, precipita y escurre de vuelta a ríos, lagos y océanos."
      }
    ]
  },
  {
    oaId: "cie-2b-oa12",
    codigo: "OA 12",
    titulo: "El Tiempo Atmosférico y Cómo Medirlo",
    modulo: "Módulo 4 · Tiempo Atmosférico y Estaciones",
    objetivo: "Reconocer elementos del tiempo atmosférico (temperatura, viento, precipitaciones, nubosidad) y los instrumentos que los miden.",
    vocabulario: [
      { termino: "Termómetro", definicion: "Instrumento que mide la temperatura del aire en grados Celsius (°C).", ejemplo: "El termómetro marca 24 °C en una tarde calurosa." },
      { termino: "Pluviómetro", definicion: "Recipiente graduado que mide cuánta agua cayó durante una lluvia.", ejemplo: "El pluviómetro registró 15 milímetros de lluvia." },
      { termino: "Veleta", definicion: "Instrumento que gira con el viento para mostrar desde qué dirección sopla.", ejemplo: "La veleta del techo apunta hacia el sur." }
    ],
    microTramo: {
      titulo: "Observar y medir el tiempo de cada día",
      consigna: "Asocia cada fenómeno del tiempo atmosférico con el instrumento correcto.",
      contenido: "El tiempo atmosférico describe cómo está el aire hoy: temperatura (termómetro), lluvia (pluviómetro), dirección del viento (veleta) y nubosidad."
    },
    ejemplo: {
      titulo: "Interpretar un pronóstico diario",
      pasos: [
        "Lee temperatura mínima (6 °C) y máxima (12 °C) para saber cuánto abrigo llevar.",
        "Revisa si hay lluvia y viento fuerte.",
        "Elige ropa impermeable y abrigo adecuado."
      ],
      errorFrecuente: "Confundir el pluviómetro (que mide cantidad de lluvia) con el termómetro (que mide temperatura)."
    },
    tarjetas: [
      { frente: "Termómetro", reverso: "Mide la temperatura (frío o calor en °C)." },
      { frente: "Pluviómetro", reverso: "Mide la cantidad de lluvia caída." },
      { frente: "Veleta", reverso: "Indica la dirección desde donde sopla el viento." }
    ],
    diagnostico: {
      enunciado: "¿Qué instrumento se usa para medir la temperatura del aire?",
      alternativas: ["El termómetro.", "La veleta.", "El pluviómetro."],
      correcta: "a",
      explicacion: "El termómetro ambiental indica los grados Celsius de frío o calor."
    },
    practica: [
      {
        enunciado: "Si quieres saber cuántos milímetros de lluvia cayeron anoche en tu patio, ¿qué instrumento debes revisar?",
        alternativas: ["El pluviómetro.", "El termómetro.", "Una brújula."],
        correcta: "a",
        explicacion: "El pluviómetro recoge y mide el volumen de agua de lluvia caída.",
        pistas: ["Su nombre viene de 'pluvia' (lluvia).", "Es un vaso graduado en milímetros.", "Mide precipitaciones."]
      },
      {
        enunciado: "¿Qué indica una veleta instalada en lo alto de una casa?",
        alternativas: ["La dirección desde donde sopla el viento.", "Cuántos centímetros de nieve cayeron.", "La temperatura del agua de la piscina."],
        correcta: "a",
        explicacion: "La veleta gira libremente con el aire para señalar los puntos cardinales del viento.",
        pistas: ["Tiene una flecha que gira con el aire.", "Suele tener las letras N, S, E, O.", "Muestra dirección del viento."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estos fenómenos es una precipitación sólida formada por bolitas de hielo?",
        alternativas: ["El granizo.", "La brisa suave.", "El sol despejado."],
        correcta: "a",
        explicacion: "El granizo cae desde nubes de tormenta en forma de hielo sólido."
      },
      {
        enunciado: "Si el cielo tiene muchas nubes grises y no se ve el Sol, decimos que el día está:",
        alternativas: ["Nublado.", "Completamente despejado.", "Sin atmósfera."],
        correcta: "a",
        explicacion: "La nubosidad describe cuántas nubes cubren el cielo ese día."
      },
      {
        enunciado: "¿Por qué es útil consultar el pronóstico del tiempo antes de salir de paseo?",
        alternativas: ["Para elegir ropa adecuada y prevenir riesgos ante lluvias, frío o calor extremo.", "Para cambiar la dirección del viento con las manos.", "Porque el tiempo atmosférico nunca cambia."],
        correcta: "a",
        explicacion: "Conocer el pronóstico nos permite cuidarnos y organizar bien nuestras actividades."
      }
    ]
  },
  {
    oaId: "cie-2b-oa14",
    codigo: "OA 14",
    titulo: "Las Estaciones del Año y los Seres Vivos",
    modulo: "Módulo 4 · Tiempo Atmosférico y Estaciones",
    objetivo: "Relacionar las cuatro estaciones del año con el tiempo atmosférico y las adaptaciones de plantas y animales.",
    vocabulario: [
      { termino: "Migración", definicion: "Viaje estacional de animales hacia lugares con mejor clima y alimento.", ejemplo: "Las golondrinas migran al llegar el otoño." },
      { termino: "Hibernación", definicion: "Sueño profundo invernal donde el animal ahorra energía hasta la primavera.", ejemplo: "El monito del monte hiberna en los bosques fríos del sur." },
      { termino: "Árbol caduco", definicion: "Árbol cuyas hojas cambian de color y caen en otoño para brotar en primavera.", ejemplo: "El roble y el álamo son árboles de hoja caduca." }
    ],
    microTramo: {
      titulo: "Cuatro estaciones, distintas adaptaciones",
      consigna: "Reconoce primavera, verano, otoño e invierno y cómo se preparan plantas y animales.",
      contenido: "A medida que cambian la luz solar y la temperatura en cada estación, las plantas brotan, fructifican o sueltan hojas, y los animales migran, hibernan o cambian su pelaje."
    },
    ejemplo: {
      titulo: "Cómo pasan el invierno distintos animales",
      pasos: [
        "Las golondrinas migran hacia regiones más cálidas con insectos.",
        "El monito del monte hiberna para ahorrar energía durante el frío.",
        "Zorros y caballos desarrollan pelaje más grueso."
      ],
      errorFrecuente: "Confundir las fechas de las estaciones de Chile (hemisferio sur) con las de países del hemisferio norte."
    },
    tarjetas: [
      { frente: "Primavera en Chile", reverso: "Septiembre a diciembre: brotan flores y días más largos." },
      { frente: "Verano en Chile", reverso: "Diciembre a marzo: días largos y temperaturas más altas." },
      { frente: "Otoño e Invierno en Chile", reverso: "Marzo a junio (caen hojas) y junio a septiembre (frío y lluvias)." }
    ],
    diagnostico: {
      enunciado: "¿En qué estación del año en Chile suelen caer las hojas de muchos árboles y los días se hacen más frescos?",
      alternativas: ["En otoño.", "En verano.", "En primavera."],
      correcta: "a",
      explicacion: "En otoño disminuyen las horas de luz y la temperatura, por lo que los árboles caducos sueltan sus hojas."
    },
    practica: [
      {
        enunciado: "¿Qué estrategia usan aves como las golondrinas cuando llega el frío del invierno y faltan insectos?",
        alternativas: ["Migración hacia zonas más cálidas con alimento.", "Hibernación bajo el mar.", "Perder todas sus plumas para quedarse quietas."],
        correcta: "a",
        explicacion: "Las aves migratorias viajan cada año buscando clima favorable y alimento.",
        pistas: ["Viajan largas distancias volando en bandadas.", "Vuelven cuando regresa la primavera.", "Esa estrategia se llama migración."]
      },
      {
        enunciado: "¿Qué ocurre con un animal que hiberna durante el invierno, como el monito del monte?",
        alternativas: ["Entra en un reposo profundo bajando su actividad para ahorrar energía hasta que vuelva el calor.", "Corre más rápido todos los días bajo la nieve.", "Se transforma en un ave."],
        correcta: "a",
        explicacion: "La hibernación permite sobrevivir al frío cuando escasea la comida.",
        pistas: ["Hiber- viene de invierno.", "Duerme profundamente en un refugio abrigado.", "Ahorra energía hasta la primavera."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿En qué estación del año en Chile ocurren los días más largos y las temperaturas más calurosas?",
        alternativas: ["En verano (diciembre a marzo).", "En invierno (junio a septiembre).", "En otoño (marzo a junio)."],
        correcta: "a",
        explicacion: "En el hemisferio sur el verano se extiende entre diciembre y marzo."
      },
      {
        enunciado: "¿Qué diferencia a un árbol de hoja perenne (como el pino o el araucaria) de un árbol caduco?",
        alternativas: ["El árbol perenne conserva sus hojas verdes durante todo el año.", "El árbol perenne nunca tiene raíces.", "El árbol caduco no crece en la tierra."],
        correcta: "a",
        explicacion: "Los árboles perennes renuevan sus hojas poco a poco sin quedar desnudos en otoño."
      },
      {
        enunciado: "¿Qué estación viene justo después del invierno y trae brotes nuevos y flores?",
        alternativas: ["La primavera.", "El otoño.", "Otro invierno igual."],
        correcta: "a",
        explicacion: "El ciclo anual sigue el orden: primavera -> verano -> otoño -> invierno -> primavera."
      }
    ]
  }
];
