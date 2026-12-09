import type { Leccion3m } from "./tipos";

export const LECCIONES_3M_CIENCIAS: Leccion3m[] = [
  {
    oaId: "cie-3m-m1-oa1",
    codigo: "M1 OA 1",
    titulo: "Salud Integral y Factores de Riesgo",
    modulo: "Módulo 1 · Bienestar y Salud",
    objetivo: "Analizar factores biológicos, ambientales y sociales que influyen en la salud humana y fundamentar conductas preventivas.",
    vocabulario: [
      { termino: "Determinante de salud", definicion: "Condición biológica, conductual, ambiental o social que incide en el bienestar.", ejemplo: "El acceso a agua potable y áreas verdes es un determinante ambiental." },
      { termino: "Factor modificable", definicion: "Hábito o exposición que puede cambiarse mediante decisiones personales o colectivas.", ejemplo: "El descanso nocturno y el ejercicio físico son factores modificables." },
      { termino: "Prevención primaria", definicion: "Acciones orientadas a evitar que una enfermedad se desarrolle.", ejemplo: "Mantener ambientes libres de humo previene enfermedades respiratorias." }
    ],
    microTramo: {
      titulo: "Salud multidimensional y prevención",
      consigna: "Distingue determinantes biológicos, estilos de vida y entorno social en cada situación.",
      contenido: "La salud integra dimensiones físicas, mentales y sociales. Aunque factores como la herencia genética no son modificables, los hábitos cotidianos y la calidad del entorno inciden decisivamente en el riesgo."
    },
    ejemplo: {
      titulo: "Analizar factores combinados en crisis asmáticas",
      pasos: [
        "Identifica el factor ambiental (alta concentración de material particulado PM2,5).",
        "Reconoce el factor conductual modificable (humo de tabaco en interiores).",
        "Propone acciones complementarias de protección personal y comunitaria."
      ],
      errorFrecuente: "Pensar que la salud depende únicamente de la genética o solo de acudir al médico cuando ya existe enfermedad."
    },
    tarjetas: [
      { frente: "Factor no modificable", reverso: "Edad, carga genética y antecedentes hereditarios." },
      { frente: "Factor modificable", reverso: "Alimentación, sueño, actividad física y ambientes libres de humo." },
      { frente: "Salud integral (OMS)", reverso: "Bienestar físico, mental y social, no solo ausencia de enfermedad." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes corresponde a un factor de riesgo modificable para enfermedades crónicas?",
      alternativas: ["Sedentarismo y privación crónica de sueño.", "Edad cronológica de la persona.", "Antecedentes genéticos familiares."],
      correcta: "a",
      explicacion: "El sedentarismo y los hábitos de sueño pueden modificarse mediante cambios de rutina y apoyo comunitario."
    },
    practica: [
      {
        enunciado: "Una comuna reduce la contaminación por leña húmeda y habilita ciclovías seguras. ¿Qué dimensión de los determinantes de salud está mejorando principalmente?",
        alternativas: ["Entorno físico y condiciones comunitarias.", "Herencia genética de la población.", "Únicamente la cirugía de urgencia."],
        correcta: "a",
        explicacion: "Mejorar la calidad del aire y el espacio urbano modifica el entorno físico y facilita estilos de vida activos.",
        pistas: ["Observa que son intervenciones sobre el aire y la infraestructura urbana.", "No alteran el ADN de las personas.", "Impactan a toda la comunidad de manera preventiva."]
      },
      {
        enunciado: "¿Por qué la privación crónica de sueño durante la adolescencia se considera un riesgo para la salud integral?",
        alternativas: ["Altera la regulación hormonal, la memoria y el equilibrio emocional.", "Aumenta automáticamente la capacidad pulmonar.", "Elimina la necesidad de una alimentación equilibrada."],
        correcta: "a",
        explicacion: "Dormir poco eleva el cortisol, perjudica la consolidación de la memoria y aumenta la vulnerabilidad emocional.",
        pistas: ["Piensa en lo que ocurre en el cerebro durante el descanso profundo.", "Relaciona el sueño con el estrés y la atención.", "El sueño reparador es un factor protector clave."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estas acciones ejemplifica prevención primaria?",
        alternativas: ["Promover actividad física regular y alimentación equilibrada en escuelas.", "Realizar rehabilitación tras un infarto.", "Operar una fractura compleja en urgencias."],
        correcta: "a",
        explicacion: "La prevención primaria actúa antes de que aparezca la enfermedad."
      },
      {
        enunciado: "Según el enfoque de determinantes de la salud, ¿por qué dos personas con la misma predisposición genética pueden tener distinta evolución?",
        alternativas: ["Porque interactúan hábitos diarios, entorno ambiental y acceso a controles.", "Porque la genética no tiene ningún papel en la biología.", "Porque las enfermedades ocurren completamente al azar."],
        correcta: "a",
        explicacion: "La expresión del riesgo resulta de la interacción entre biología, estilos de vida y entorno."
      },
      {
        enunciado: "¿Qué efecto tiene el consumo temprano de tabaco o vapeadores en adolescentes?",
        alternativas: ["Daña tejidos respiratorios y genera dependencia a la nicotina.", "Fortalece la capacidad cardiovascular.", "No produce efectos medibles en el cerebro en desarrollo."],
        correcta: "a",
        explicacion: "La nicotina genera adicción rápida y los aerosoles irritan y dañan las vías respiratorias."
      }
    ]
  },
  {
    oaId: "cie-3m-m1-oa3",
    codigo: "M1 OA 3",
    titulo: "Agentes Infecciosos y Salud Pública",
    modulo: "Módulo 1 · Bienestar y Salud",
    objetivo: "Analizar con evidencia los mecanismos de transmisión de agentes infecciosos y la eficacia de las medidas de prevención.",
    vocabulario: [
      { termino: "Virus", definicion: "Partícula infecciosa con material genético que necesita una célula huésped para replicarse.", ejemplo: "El virus de la influenza se previene mediante vacunación estacional." },
      { termino: "Resistencia antimicrobiana", definicion: "Capacidad de bacterias de sobrevivir a antibióticos que antes las eliminaban.", ejemplo: "Interrumpir un antibiótico sin indicación médica favorece cepas resistentes." },
      { termino: "Inmunidad de rebaño", definicion: "Protección colectiva que frena la propagación cuando una alta fracción de la población está inmunizada.", ejemplo: "Protege indirectamente a recién nacidos que aún no reciben ciertas vacunas." }
    ],
    microTramo: {
      titulo: "Patógenos, contagio y protección colectiva",
      consigna: "Distingue entre infecciones bacterianas y virales y explica cómo se corta la cadena de transmisión.",
      contenido: "Bacterias, virus, hongos y protozoos requieren estrategias específicas. Los antibióticos solo combaten bacterias; las vacunas entrenan la memoria inmunológica y protegen a toda la comunidad."
    },
    ejemplo: {
      titulo: "Controlar un brote respiratorio viral",
      pasos: [
        "Identifica la vía de contagio (gotículas y aerosoles en salas cerradas).",
        "Descarta antibióticos por tratarse de un virus.",
        "Aplica ventilación cruzada, lavado de manos y vacunación preventiva."
      ],
      errorFrecuente: "Creer que los antibióticos curan resfríos comunes o la influenza."
    },
    tarjetas: [
      { frente: "Antibióticos", reverso: "Solo actúan contra bacterias; son ineficaces frente a virus." },
      { frente: "Vacuna", reverso: "Entrena linfocitos de memoria sin provocar la enfermedad grave." },
      { frente: "Vector biológico", reverso: "Organismo como un mosquito o vinchuca que transmite un patógeno." }
    ],
    diagnostico: {
      enunciado: "¿Por qué NO se deben recetar ni tomar antibióticos para tratar un resfrío común causado por un virus?",
      alternativas: ["Porque los antibióticos atacan estructuras bacterianas y no afectan a los virus.", "Porque los virus son siempre más grandes que las bacterias.", "Porque los antibióticos solo funcionan en verano."],
      correcta: "a",
      explicacion: "Los antibióticos bloquean procesos exclusivos de bacterias; usarlos contra virus es inútil y promueve resistencia."
    },
    practica: [
      {
        enunciado: "¿Cómo generan protección duradera las vacunas?",
        alternativas: ["Estimulan células de memoria inmune que reconocen rápidamente al patógeno real.", "Eliminan todas las bacterias beneficiosas del intestino.", "Reemplazan permanentemente el sistema circulatorio."],
        correcta: "a",
        explicacion: "Al exponer antígenos seguros, el sistema adaptativo produce anticuerpos y linfocitos de memoria.",
        pistas: ["Piensa en el sistema inmune adaptativo.", "La memoria inmunológica permite responder más rápido ante una infección real.", "No requieren causar la enfermedad grave para proteger."]
      },
      {
        enunciado: "En una comunidad, la cobertura de vacunación contra el sarampión baja del 95% al 70%. ¿Qué consecuencia epidemiológica es más probable?",
        alternativas: ["Aumenta el riesgo de brotes al debilitarse la inmunidad de rebaño.", "El virus desaparece automáticamente por falta de vacunas.", "Los antibióticos se vuelven más efectivos contra el sarampión."],
        correcta: "a",
        explicacion: "Con menos personas inmunes, el virus encuentra más huéspedes susceptibles y retoma la transmisión.",
        pistas: ["El sarampión es un virus muy contagioso.", "La inmunidad colectiva depende de mantener coberturas altas.", "Más susceptibles implica cadenas de contagio más largas."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de los siguientes pares asocia correctamente el agente infeccioso con un ejemplo?",
        alternativas: ["Protozoo - enfermedad de Chagas (Trypanosoma cruzi).", "Virus - tuberculosis.", "Bacteria - sarampión."],
        correcta: "a",
        explicacion: "La enfermedad de Chagas es causada por el protozoo Trypanosoma cruzi; la tuberculosis es bacteriana y el sarampión es viral."
      },
      {
        enunciado: "¿Qué práctica contribuye directamente a frenar la resistencia bacteriana?",
        alternativas: ["Usar antibióticos solo con receta médica y completar la dosis indicada.", "Guardar sobrantes de antibióticos para futuros resfríos.", "Suspender el antibiótico apenas desaparece la fiebre el primer día."],
        correcta: "a",
        explicacion: "Completar el esquema prescrito evita que sobrevivan bacterias parcialmente resistentes."
      },
      {
        enunciado: "¿Cuál medida corta eficazmente la transmisión de infecciones gastrointestinales?",
        alternativas: ["Lavado de manos con jabón y consumo de agua potable segura.", "Aumentar el volumen de la música ambiental.", "Tomar vitaminas sin lavar frutas ni verduras."],
        correcta: "a",
        explicacion: "La higiene de manos y el saneamiento del agua bloquean la vía fecal-oral."
      }
    ]
  },
  {
    oaId: "cie-3m-m2-oa1",
    codigo: "M2 OA 1",
    titulo: "Química Cotidiana: Beneficios y Riesgos",
    modulo: "Módulo 2 · Seguridad, Prevención y Autocuidado",
    objetivo: "Investigar sustancias químicas de uso cotidiano evaluando rotulado SGA, incompatibilidades y manejo seguro de residuos.",
    vocabulario: [
      { termino: "Pictograma SGA", definicion: "Símbolo internacional en rombo rojo que alerta riesgos químicos en envases.", ejemplo: "El símbolo de llama advierte que el líquido es inflamable." },
      { termino: "Incompatibilidad química", definicion: "Reacción peligrosa al mezclar dos productos que libera gases tóxicos o calor.", ejemplo: "Cloro con ácido muriático libera gas cloro irritante." },
      { termino: "Hoja de Datos de Seguridad", definicion: "Ficha técnica con riesgos, almacenamiento y primeros auxilios de una sustancia.", ejemplo: "En laboratorios y empresas se consulta antes de manipular solventes." }
    ],
    microTramo: {
      titulo: "Etiquetas, mezclas prohibidas y residuos",
      consigna: "Lee siempre el rótulo SGA antes de usar un químico y evita mezclar productos de limpieza.",
      contenido: "El Sistema Globalmente Armonizado (SGA) estandariza las advertencias de peligro. Mantener envases originales, ventilar espacios y no mezclar cloro con ácidos o amoníaco previene intoxicaciones."
    },
    ejemplo: {
      titulo: "Prevenir intoxicación por gas cloro",
      pasos: [
        "Reconoce que mezclar cloro (hipoclorito) con ácido antisarro libera gas cloro tóxico.",
        "Usa un solo producto a la vez en un espacio ventilado.",
        "Enjuaga con agua abundante antes de aplicar cualquier otro limpiador."
      ],
      errorFrecuente: "Creer que mezclar dos productos de limpieza distintos duplica el poder desinfectante sin riesgo."
    },
    tarjetas: [
      { frente: "Cloro + ácido o vinagre", reverso: "Libera gas cloro tóxico para las vías respiratorias." },
      { frente: "Cloro + amoníaco", reverso: "Forma cloraminas irritantes y peligrosas." },
      { frente: "Regla de envases", reverso: "Nunca trasvasar químicos a botellas de bebidas o alimentos." }
    ],
    diagnostico: {
      enunciado: "¿Por qué es peligroso mezclar cloro doméstico con ácido muriático o vinagre al limpiar un baño?",
      alternativas: ["Porque reaccionan liberando gas cloro tóxico e irritante.", "Porque el agua se congela instantáneamente.", "Porque neutraliza totalmente el olor sin ningún efecto químico."],
      correcta: "a",
      explicacion: "El hipoclorito de sodio en medio ácido libera gas cloro (Cl2), muy dañino al inhalarse."
    },
    practica: [
      {
        enunciado: "Un envase de destapacañerías muestra el pictograma SGA de corrosión (gotas dañando una superficie y una mano). ¿Qué precaución es indispensable?",
        alternativas: ["Usar guantes, proteger ojos y evitar contacto directo con la piel.", "Aplicarlo con las manos descubiertas para sentir la temperatura.", "Guardarlo en una botella de jugo sin etiqueta."],
        correcta: "a",
        explicacion: "Las sustancias corrosivas provocan quemaduras químicas rápidas en piel y mucosas.",
        pistas: ["El símbolo corrosivo advierte daño directo a tejidos vivos.", "Requiere barreras físicas como guantes y ventilación.", "Siempre debe permanecer en su envase original cerrado."]
      },
      {
        enunciado: "¿Qué debes hacer con pilas agotadas y medicamentos vencidos?",
        alternativas: ["Llevarlos a puntos limpios o contenedores autorizados de residuos peligrosos.", "Tirarlos al alcantarillado con agua caliente.", "Enterrarlos en el jardín junto a residuos orgánicos."],
        correcta: "a",
        explicacion: "Las pilas liberan metales pesados y los fármacos contaminan aguas si se desechan en basura común o desagües.",
        pistas: ["Piensa en el impacto sobre suelos y napas subterráneas.", "Son residuos que requieren gestión diferenciada.", "Existen puntos de acopio específicos en municipios y farmacias."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es el objetivo principal del Sistema Globalmente Armonizado (SGA)?",
        alternativas: ["Unificar internacionalmente las etiquetas y pictogramas de peligro químico.", "Aumentar el precio de los detergentes domésticos.", "Eliminar el uso de agua en la limpieza."],
        correcta: "a",
        explicacion: "El SGA permite reconocer de inmediato los riesgos químicos en cualquier país."
      },
      {
        enunciado: "¿Qué práctica doméstica causa con frecuencia intoxicaciones accidentales en niños pequeños?",
        alternativas: ["Trasvasar detergentes o solventes a botellas de bebidas.", "Guardar los productos en repisas altas con llave.", "Leer las instrucciones antes de diluir un limpiador."],
        correcta: "a",
        explicacion: "Los envases de bebidas confunden a niños y adultos provocando ingestión accidental."
      },
      {
        enunciado: "¿Qué precaución exige un producto con pictograma de 'inflamable' como un diluyente o aerosol?",
        alternativas: ["Mantenerlo lejos de llamas, chispas y fuentes de calor en un lugar ventilado.", "Calentarlo antes de aplicarlo.", "Almacenarlo junto a la cocina encendida."],
        correcta: "a",
        explicacion: "Sus vapores pueden encenderse fácilmente ante cualquier fuente de ignición."
      }
    ]
  },
  {
    oaId: "cie-3m-m2-oa3",
    codigo: "M2 OA 3",
    titulo: "Gestión de Riesgos Naturales y Antrópicos",
    modulo: "Módulo 2 · Seguridad, Prevención y Autocuidado",
    objetivo: "Analizar amenazas naturales y humanas en Chile mediante modelos de riesgo para proponer medidas de prevención y autocuidado.",
    vocabulario: [
      { termino: "Amenaza", definicion: "Fenómeno geofísico, hidrometeorológico o humano capaz de provocar daños.", ejemplo: "Un sismo de gran magnitud o un incendio forestal son amenazas." },
      { termino: "Vulnerabilidad", definicion: "Grado de exposición y fragilidad de una comunidad frente a una amenaza.", ejemplo: "Construir viviendas en una quebrada activa eleva la vulnerabilidad." },
      { termino: "Resiliencia", definicion: "Capacidad de una comunidad para resistir, adaptarse y recuperarse tras una emergencia.", ejemplo: "Contar con planes de evacuación ensayados aumenta la resiliencia." }
    ],
    microTramo: {
      titulo: "Riesgo = Amenaza x Vulnerabilidad",
      consigna: "Identifica qué parte del desastre depende del fenómeno físico y cuál depende de decisiones humanas.",
      contenido: "No podemos detener las placas tectónicas, pero sí reducir el riesgo bajando la vulnerabilidad mediante normas sísmicas, ordenamiento territorial y preparación comunitaria."
    },
    ejemplo: {
      titulo: "Evaluar riesgo de aluvión en una quebrada",
      pasos: [
        "Distingue la amenaza (lluvias intensas con isoterma cero alta).",
        "Identifica la vulnerabilidad (casas emplazadas en el cauce seco).",
        "Define mitigación (zonificación segura, obras de contención y rutas hacia altura)."
      ],
      errorFrecuente: "Llamar 'desastre natural' a daños que en realidad se deben a construir en zonas de alto riesgo sin prevención."
    },
    tarjetas: [
      { frente: "Riesgo = Amenaza x Vulnerabilidad", reverso: "Reducir la vulnerabilidad disminuye drásticamente el daño." },
      { frente: "Tsunami en la costa", reverso: "Evacuar a pie hacia zona segura sobre cota 30 metros si el sismo impide mantenerse en pie." },
      { frente: "Tres fases de gestión", reverso: "Antes (prevención), durante (respuesta) y después (recuperación resiliente)." }
    ],
    diagnostico: {
      enunciado: "Si dos ciudades sufren un terremoto de igual magnitud, pero solo una sufre colapsos masivos por construcciones precarias, ¿qué factor explica la diferencia?",
      alternativas: ["La mayor vulnerabilidad estructural de la segunda ciudad.", "Que la amenaza no existió en la primera ciudad.", "Que las normas de construcción no influyen en los sismos."],
      correcta: "a",
      explicacion: "Ante una misma amenaza sísmica, el nivel de daño depende directamente de la vulnerabilidad."
    },
    practica: [
      {
        enunciado: "En una localidad costera ocurre un sismo tan fuerte que cuesta mantenerse en pie. ¿Cuál es la conducta de autocuidado correcta?",
        alternativas: ["Evacuar de inmediato a pie hacia una zona segura en altura sin esperar la confirmación oficial.", "Bajar a la playa a observar si el mar se recoge.", "Usar el automóvil por la avenida costera para salir rápido."],
        correcta: "a",
        explicacion: "Un sismo que impide mantenerse en pie es alerta natural de tsunami; la evacuación debe ser inmediata y a pie hacia altura.",
        pistas: ["No esperes a ver el mar recogerse: puede ser tarde.", "Los autos generan congestión y bloquean vías de escape.", "Dirígete a pie sobre la cota de seguridad (30 metros)."]
      },
      {
        enunciado: "¿Qué medida corresponde a la fase de prevención (antes de la emergencia) frente a incendios forestales en zonas de interfaz urbano-rural?",
        alternativas: ["Construir cortafuegos, despejar maleza seca y evitar quemas no autorizadas.", "Esperar a que el fuego llegue a las casas para planificar la salida.", "Acumular ramas secas junto a los techos."],
        correcta: "a",
        explicacion: "El manejo del combustible vegetal y los cortafuegos disminuyen la propagación antes de que ocurra el incendio.",
        pistas: ["La prevención actúa antes de que se inicie el siniestro.", "Reducir material seco cercano a viviendas corta la continuidad del fuego.", "La planificación anticipada salva vidas."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué fenómeno tectónico origina la alta sismicidad y volcanismo en Chile?",
        alternativas: ["La subducción de la placa de Nazca bajo la placa Sudamericana.", "La separación de placas en medio del desierto.", "Únicamente las mareas lunares."],
        correcta: "a",
        explicacion: "El borde convergente con subducción acumula energía tectónica y genera magmatismo andino."
      },
      {
        enunciado: "¿Qué es un aluvión (remoción en masa) frecuente en quebradas chilenas?",
        alternativas: ["Un flujo rápido de agua, barro y rocas desencadenado por lluvias intensas en pendiente.", "Un viento seco que sopla solo en la costa.", "Una onda sísmica de baja frecuencia."],
        correcta: "a",
        explicacion: "Cuando llueve intensamente en zonas altas con pendiente, el suelo saturado arrastra sedimentos y rocas por las quebradas."
      },
      {
        enunciado: "¿Por qué se recomienda tener un kit de emergencia familiar para 72 horas?",
        alternativas: ["Porque los servicios básicos y caminos pueden demorar días en restablecerse tras un desastre.", "Porque reemplaza la necesidad de evacuar zonas peligrosas.", "Porque solo sirve durante lluvias leves."],
        correcta: "a",
        explicacion: "Contar con agua, linterna, radio a pilas y botiquín asegura autonomía básica durante las primeras 72 horas."
      }
    ]
  }
];
