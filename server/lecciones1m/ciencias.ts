import type { Leccion1m } from "./tipos";

export const LECCIONES_1M_CIENCIAS: Leccion1m[] = [
  {
    oaId: "cie-1m-oa2",
    codigo: "OA 2",
    titulo: "Evidencias de la evolución y selección natural",
    modulo: "Eje Biología · Evolución",
    objetivo: "Interpretar evidencias fósiles, anatómicas, embriológicas y moleculares de la evolución y explicar la selección natural de Darwin y Wallace.",
    vocabulario: [
      { termino: "Estructura homóloga", definicion: "Órgano con igual origen evolutivo pero distinta función actual.", ejemplo: "Brazo humano, aleta de ballena y ala de murciélago." },
      { termino: "Especiación", definicion: "Proceso por el cual una población aislada origina una nueva especie reproductivamente separada.", ejemplo: "Pinzones que divergieron en islas distintas." },
    ],
    microTramo: {
      titulo: "Pruebas y mecanismo evolutivo",
      consigna: "Recuerda que la selección natural actúa sobre variación genética ya existente; el ambiente no fabrica mutaciones a pedido.",
      contenido: "Fósiles, homología anatómica, embriología y secuencias de ADN confirman ancestro común. Darwin y Wallace propusieron independientemente la selección natural.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Resistencia bacteriana",
      pasos: [
        "En una población de bacterias ya existen algunas con mutaciones resistentes al antibiótico.",
        "El antibiótico elimina a las sensibles y permite que las resistentes se reproduzcan.",
        "La población evoluciona entre generaciones aumentando la frecuencia de resistencia.",
      ],
      errorFrecuente: "Decir que un organismo individual evoluciona porque 'necesita' adaptarse.",
    },
    tarjetas: [
      { frente: "¿Qué diferencia a una estructura homóloga de una análoga?", reverso: "Homóloga = mismo origen evolutivo; análoga = misma función pero distinto origen (ej. ala de insecto y de ave)." },
      { frente: "¿Quiénes formularon independientemente la teoría de selección natural en 1858?", reverso: "Charles Darwin y Alfred Russel Wallace." },
    ],
    diagnostico: {
      enunciado: "El brazo humano, la aleta de una ballena y el ala de un murciélago comparten el mismo patrón óseo básico. Estas estructuras son:",
      alternativas: ["Estructuras homólogas", "Estructuras análogas sin ancestro común", "Fósiles vivientes"],
      correcta: "a",
      explicacion: "Comparten origen evolutivo heredado de un ancestro mamífero común, adaptándose a funciones distintas.",
    },
    practica: [
      {
        enunciado: "Si la especie A comparte 97 % de su ADN con B y 82 % con C, ¿qué conclusión evolutiva es correcta?",
        alternativas: [
          "A y B comparten un ancestro común más reciente que A y C.",
          "A y C pertenecen necesariamente a la misma especie.",
          "El ADN no aporta evidencia sobre el parentesco evolutivo.",
        ],
        correcta: "a",
        explicacion: "Mayor similitud molecular refleja menor tiempo de divergencia desde un ancestro compartido.",
        pistas: ["Compara el porcentaje de similitud genética.", "Más coincidencia significa separación más reciente.", "A y B tienen ancestro común más cercano."],
      },
      {
        enunciado: "¿Cuál de los siguientes enunciados corresponde correctamente a la selección natural?",
        alternativas: [
          "Los individuos con rasgos heredables ventajosos en su ambiente dejan mayor descendencia.",
          "Los animales modifican voluntariamente su ADN para sobrevivir al frío.",
          "Todas las especies permanecen idénticas desde su origen.",
        ],
        correcta: "a",
        explicacion: "La selección natural opera mediante reproducción diferencial de variaciones heredables favorables.",
        pistas: ["Descarta cambios voluntarios del ADN.", "Busca variación heredable + mayor descendencia.", "La primera opción describe la selección natural."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué fenómeno ocurre cuando una barrera geográfica separa una población hasta que sus descendientes ya no pueden reproducirse entre sí?",
        alternativas: ["Especiación", "Bioacumulación", "Combustión"],
        correcta: "a",
        explicacion: "El aislamiento geográfico y reproductivo prolongado conduce a la formación de nuevas especies.",
      },
      {
        enunciado: "Las alas de una mariposa y las alas de un águila sirven para volar pero tienen orígenes evolutivos distintos. Son estructuras:",
        alternativas: ["Análogas", "Homólogas", "Vestigiales"],
        correcta: "a",
        explicacion: "Las estructuras análogas surgen por evolución convergente hacia una función similar.",
      },
      {
        enunciado: "¿Cuál es la unidad sobre la que se observa la evolución a lo largo de generaciones?",
        alternativas: ["La población", "Una célula aislada en un día", "Un solo individuo durante su vida"],
        correcta: "a",
        explicacion: "La evolución consiste en cambios en las frecuencias genéticas de una población a través de generaciones.",
      },
    ],
  },
  {
    oaId: "cie-1m-oa4",
    codigo: "OA 4",
    titulo: "Organización ecológica e interacciones en Chile",
    modulo: "Eje Biología · Ecología",
    objetivo: "Explicar niveles de organización biológica y caracterizar interacciones intraespecíficas e interespecíficas en ecosistemas de Chile.",
    vocabulario: [
      { termino: "Comunidad", definicion: "Conjunto de poblaciones de distintas especies que coexisten en un área.", ejemplo: "Guanacos, pumas, coirón y cóndores de la estepa patagónica." },
      { termino: "Mutualismo", definicion: "Interacción (+ / +) en que ambas especies obtienen beneficio mutuo.", ejemplo: "Picaflor polinizando flores de copihue." },
    ],
    microTramo: {
      titulo: "Niveles y signos ecológicos",
      consigna: "Distingue población (1 especie), comunidad (varias especies) y ecosistema (comunidad + factores abióticos).",
      contenido: "Depredación y parasitismo son (+ / -), competencia es siempre (- / -), mutualismo es (+ / +) y comensalismo es (+ / 0).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Quintral sobre quisco",
      pasos: [
        "El quintral absorbe agua y sales minerales desde el cactus hospedero.",
        "El quintral se beneficia (+) y el cactus se debilita (-) sin morir de inmediato.",
        "Se clasifica como parasitismo interespecífico (+ / -).",
      ],
      errorFrecuente: "Clasificar la competencia como (+ / -) cuando en realidad perjudica a ambos competidores (- / -).",
    },
    tarjetas: [
      { frente: "¿Qué agrega el nivel de ecosistema respecto de una comunidad?", reverso: "Incorpora los factores abióticos (clima, agua, suelo, luz) y sus intercambios." },
      { frente: "¿Qué signos describen al comensalismo?", reverso: "(+ / 0): una especie se beneficia y la otra no resulta beneficiada ni perjudicada." },
    ],
    diagnostico: {
      enunciado: "Todos los guanacos que habitan un valle de Magallanes constituyen un ejemplo de:",
      alternativas: ["Población", "Comunidad", "Organismo"],
      correcta: "a",
      explicacion: "Una población agrupa a individuos de una misma especie que comparten espacio y tiempo.",
    },
    practica: [
      {
        enunciado: "El picaflor chico obtiene néctar del chilco mientras transporta su polen a otras flores. ¿Qué interacción ecológica ocurre?",
        alternativas: ["Mutualismo (+ / +)", "Comensalismo (+ / 0)", "Parasitismo (+ / -)"],
        correcta: "a",
        explicacion: "Ambas especies obtienen un beneficio directo (alimento para el ave, polinización para la planta).",
        pistas: ["Pregunta si el ave gana y si la planta también gana.", "Ambos obtienen beneficio (+ / +).", "Es mutualismo."],
      },
      {
        enunciado: "El visón introducido y el chungungo nativo disputan los mismos peces y crustáceos en la costa sur. ¿Qué interacción es?",
        alternativas: ["Competencia interespecífica (- / -)", "Mutualismo (+ / +)", "Comensalismo (+ / 0)"],
        correcta: "a",
        explicacion: "Dos especies distintas compiten por el mismo recurso limitado, perjudicándose mutuamente.",
        pistas: ["Son dos especies distintas buscando el mismo alimento.", "La disputa por recurso escaso es competencia.", "Corresponde a competencia interespecífica (- / -)."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Dos lobos marinos machos luchan por territorio en una lobería. Esta interacción es:",
        alternativas: ["Competencia intraespecífica", "Depredación interespecífica", "Mutualismo"],
        correcta: "a",
        explicacion: "Ocurre entre individuos pertenecientes a la misma especie.",
      },
      {
        enunciado: "¿En qué se diferencia el parasitismo de la depredación?",
        alternativas: [
          "El parásito suele vivir a expensas del hospedero sin matarlo de inmediato.",
          "En el parasitismo ambas especies se benefician.",
          "La depredación solo ocurre entre plantas.",
        ],
        correcta: "a",
        explicacion: "El depredador caza y mata a su presa; el parásito depende de mantener vivo al hospedero durante un tiempo.",
      },
      {
        enunciado: "El conjunto de araucarias, zorros, choroyes, suelo volcánico y nieve en Conguillío corresponde a un:",
        alternativas: ["Ecosistema", "Organismo", "Individuo"],
        correcta: "a",
        explicacion: "Integra la comunidad de seres vivos junto con los factores abióticos del entorno.",
      },
    ],
  },
  {
    oaId: "cie-1m-oa6",
    codigo: "OA 6",
    titulo: "Ciclos biogeoquímicos, energía y bioacumulación",
    modulo: "Eje Biología · Materia y energía",
    objetivo: "Explicar los ciclos del agua, carbono, nitrógeno y fósforo, el flujo de energía trófica y la bioacumulación de contaminantes.",
    vocabulario: [
      { termino: "Regla del 10 %", definicion: "Proporción aproximada de energía que pasa de un nivel trófico al siguiente.", ejemplo: "De 1000 kcal en plantas, cerca de 100 kcal llegan a herbívoros." },
      { termino: "Biomagnificación", definicion: "Aumento de la concentración de un tóxico persistente al ascender en la red trófica.", ejemplo: "Mercurio altamente concentrado en grandes depredadores marinos." },
    ],
    microTramo: {
      titulo: "Materia cíclica, energía unidireccional",
      consigna: "Recuerda el contraste: la materia se recicla gracias a descomponedores, la energía se pierde como calor y los tóxicos persistentes se concentran hacia la cima.",
      contenido: "Las bacterias fijadoras incorporan N2 al ciclo del nitrógeno; el ciclo del fósforo no tiene fase gaseosa relevante; la sobrefertilización provoca eutrofización.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Pirámide energética",
      pasos: [
        "Productores fijan 20 000 kcal.",
        "Consumidores primarios aprovechan el 10 %: 2000 kcal.",
        "Consumidores secundarios aprovechan el 10 % de eso: 200 kcal.",
      ],
      errorFrecuente: "Pensar que la energía se recicla en círculo cerrado igual que el agua o el carbono.",
    },
    tarjetas: [
      { frente: "¿Qué organismos devuelven los minerales de restos orgánicos al suelo?", reverso: "Los descomponedores (hongos y bacterias)." },
      { frente: "¿Qué ciclo biogeoquímico carece de una fase gaseosa atmosférica relevante?", reverso: "El ciclo del fósforo (es principalmente sedimentario)." },
    ],
    diagnostico: {
      enunciado: "Si los productores de un ecosistema marino fijan 10 000 kcal, ¿cuánta energía aproximada queda disponible para los consumidores secundarios?",
      alternativas: ["100 kcal", "1000 kcal", "10 kcal"],
      correcta: "a",
      explicacion: "Primarios reciben 10 % (1000 kcal) y secundarios reciben 10 % de 1000 = 100 kcal.",
    },
    practica: [
      {
        enunciado: "En una bahía contaminada con mercurio viven algas, choritos, peces medianos y lobos marinos. ¿En cuál esperarías mayor concentración de mercurio por gramo de tejido?",
        alternativas: ["Lobos marinos", "Algas", "Choritos"],
        correcta: "a",
        explicacion: "Por biomagnificación, el mercurio se concentra cada vez más al subir de nivel hasta los depredadores tope.",
        pistas: ["El mercurio no se excreta fácilmente.", "Se acumula al comer muchos individuos del nivel inferior.", "El depredador tope (lobo marino) concentra más."],
      },
      {
        enunciado: "¿Qué organismos son indispensables para transformar el nitrógeno gaseoso (N2) del aire en formas asimilables por las plantas?",
        alternativas: ["Bacterias fijadoras de nitrógeno", "Aves rapaces", "Peces herbívoros"],
        correcta: "a",
        explicacion: "Las plantas no pueden absorber directamente el N2 atmosférico sin la acción de bacterias fijadoras.",
        pistas: ["Son microorganismos del suelo o de raíces de leguminosas.", "Convierten N2 en amonio o nitratos.", "Son las bacterias fijadoras de nitrógeno."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué proceso provoca la proliferación excesiva de algas y pérdida de oxígeno en lagos tras el exceso de fertilizantes?",
        alternativas: ["Eutrofización", "Especiación", "Refracción"],
        correcta: "a",
        explicacion: "El exceso de nitratos y fosfatos dispara algas cuya descomposición agota el oxígeno disuelto.",
      },
      {
        enunciado: "¿Qué ocurre con cerca del 90 % de la energía al pasar de un nivel trófico al siguiente?",
        alternativas: [
          "Se emplea en metabolismo y se disipa como calor al ambiente.",
          "Se transforma en átomos de fósforo.",
          "Regresa intacta al Sol.",
        ],
        correcta: "a",
        explicacion: "La respiración celular disipa gran parte de la energía en forma de calor.",
      },
      {
        enunciado: "¿Qué proceso biológico retira CO2 de la atmósfera en el ciclo del carbono?",
        alternativas: ["Fotosíntesis", "Combustión de carbón", "Respiración animal"],
        correcta: "a",
        explicacion: "Productores capturan CO2 atmosférico para sintetizar compuestos orgánicos.",
      },
    ],
  },
  {
    oaId: "cie-1m-oa8",
    codigo: "OA 8",
    titulo: "Impacto humano, fenómenos naturales y sustentabilidad",
    modulo: "Eje Biología · Sustentabilidad",
    objetivo: "Evaluar efectos de acciones humanas y fenómenos naturales en ecosistemas y recursos, proponiendo medidas de desarrollo sustentable.",
    vocabulario: [
      { termino: "Mitigación climática", definicion: "Acciones destinadas a reducir las emisiones de gases de efecto invernadero.", ejemplo: "Reemplazar centrales a carbón por energía solar y eólica." },
      { termino: "Adaptación climática", definicion: "Medidas para reducir la vulnerabilidad de comunidades frente a impactos climáticos en curso.", ejemplo: "Riego tecnificado y protección de humedales contra crecidas." },
    ],
    microTramo: {
      titulo: "Sustentabilidad y recursos",
      consigna: "Distingue recursos renovables de no renovables y recuerda que un recurso renovable también se agota si se sobreexplota.",
      contenido: "El desarrollo sustentable equilibra dimensiones ambiental, social y económica. Proteger humedales y bosque nativo reduce riesgos frente a sequías e inundaciones.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Mitigación versus adaptación",
      pasos: [
        "Electrificar buses urbanos baja las emisiones de CO2 -> mitigación.",
        "Restaurar un humedal costero para absorber marejadas -> adaptación.",
        "Ambas estrategias se complementan en la planificación territorial.",
      ],
      errorFrecuente: "Pensar que reemplazar bosque nativo por monocultivos exóticos equivale a conservar la biodiversidad.",
    },
    tarjetas: [
      { frente: "¿Cuándo puede agotarse un recurso renovable como una pesquería?", reverso: "Cuando su tasa de extracción supera su velocidad natural de reproducción." },
      { frente: "¿Qué tres dimensiones integra el desarrollo sustentable?", reverso: "Ambiental, social y económica, resguardando recursos para futuras generaciones." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes recursos corresponde a un recurso natural no renovable?",
      alternativas: ["Litio y petróleo", "Energía solar", "Energía eólica"],
      correcta: "a",
      explicacion: "Los minerales y combustibles fósiles tienen reservas finitas a escala humana.",
    },
    practica: [
      {
        enunciado: "Instalar sistemas de riego por goteo para enfrentar la megasequía en valles agrícolas corresponde principalmente a una medida de:",
        alternativas: ["Adaptación al cambio climático", "Combustión incompleta", "Bioacumulación"],
        correcta: "a",
        explicacion: "Ajusta la actividad humana para convivir de forma resiliente con menor disponibilidad hídrica.",
        pistas: ["No reduce directamente emisiones globales, sino que enfrenta un impacto ya presente.", "Ayuda a la comunidad a resistir la sequía.", "Es adaptación al cambio climático."],
      },
      {
        enunciado: "¿Qué beneficio ambiental y de reducción de riesgos aporta conservar un humedal urbano?",
        alternativas: [
          "Filtra agua, alberga biodiversidad y amortigua inundaciones por lluvias intensas.",
          "Aumenta la erosión costera y elimina aves migratorias.",
          "Incrementa las emisiones industriales de azufre.",
        ],
        correcta: "a",
        explicacion: "Los humedales actúan como esponjas naturales y refugios clave de biodiversidad.",
        pistas: ["Piensa en la función del humedal como esponja ante crecidas.", "Protege tanto fauna como barrios cercanos.", "Filtra agua, alberga biodiversidad y amortigua inundaciones."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Reemplazar calefactores a leña húmeda por bombas de calor alimentadas con energía solar es una acción de:",
        alternativas: ["Mitigación y cuidado de la salud", "Sobreexplotación pesquera", "Deforestación"],
        correcta: "a",
        explicacion: "Disminuye emisiones contaminantes locales y gases de efecto invernadero.",
      },
      {
        enunciado: "¿Por qué la tala rasa de bosque nativo en laderas aumenta el riesgo de aluviones?",
        alternativas: [
          "Las raíces dejan de retener el suelo y el agua escurre sin freno arrastrando sedimentos.",
          "Los árboles producen terremotos bajo la cordillera.",
          "La falta de árboles detiene la evaporación oceánica.",
        ],
        correcta: "a",
        explicacion: "La cobertura vegetal nativa estabiliza el suelo y regula la escorrentía superficial.",
      },
      {
        enunciado: "¿Qué define al desarrollo sustentable?",
        alternativas: [
          "Satisfacer necesidades actuales sin comprometer los recursos de las futuras generaciones.",
          "Explotar todos los recursos no renovables al máximo ritmo posible.",
          "Prohibir cualquier actividad productiva humana.",
        ],
        correcta: "a",
        explicacion: "Equilibra bienestar humano, viabilidad económica y regeneración ecosistémica.",
      },
    ],
  },
  {
    oaId: "cie-1m-oa10",
    codigo: "OA 10",
    titulo: "El sonido: cualidades, fenómenos acústicos y tecnología",
    modulo: "Eje Física · Ondas y sonido",
    objetivo: "Explicar cualidades y fenómenos del sonido (eco, resonancia, efecto Doppler) mediante el modelo ondulatorio y sus aplicaciones tecnológicas.",
    vocabulario: [
      { termino: "Efecto Doppler", definicion: "Cambio aparente de la frecuencia percibida cuando la fuente o el receptor se mueven.", ejemplo: "Sirena más aguda al acercarse y más grave al alejarse." },
      { termino: "Resonancia", definicion: "Aumento notable de amplitud cuando un objeto recibe vibraciones en su frecuencia natural.", ejemplo: "Caja acústica de una guitarra amplificando la cuerda." },
    ],
    microTramo: {
      titulo: "Onda mecánica longitudinal",
      consigna: "Asocia tono con frecuencia, intensidad con amplitud y timbre con forma de onda; recuerda que el sonido requiere medio material.",
      contenido: "El sonido viaja más rápido en sólidos que en líquidos y gases (~340 m/s en aire). Ecógrafo y sonar emplean reflexión de ondas sonoras.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Profundidad con sonar",
      pasos: [
        "Rapidez en agua = 1500 m/s; tiempo del eco = 0,4 s.",
        "Distancia ida y vuelta = 1500 · 0,4 = 600 m.",
        "Divide por 2: profundidad = 300 m.",
      ],
      errorFrecuente: "Olvidar dividir por 2 en problemas de eco o creer que un sonido más fuerte viaja más rápido.",
    },
    tarjetas: [
      { frente: "¿Qué parámetro de la onda determina si un sonido es agudo o grave?", reverso: "La frecuencia (medida en Hertz): alta frecuencia = agudo; baja frecuencia = grave." },
      { frente: "¿Qué rango de frecuencias percibe aproximadamente el oído humano?", reverso: "Entre 20 Hz y 20 000 Hz." },
    ],
    diagnostico: {
      enunciado: "Un violín y una flauta tocan exactamente la misma nota al mismo volumen, pero los distingues claramente gracias a su:",
      alternativas: ["Timbre", "Rapidez de propagación", "Efecto Doppler"],
      correcta: "a",
      explicacion: "El timbre depende de la forma de onda y los armónicos propios de cada instrumento.",
    },
    practica: [
      {
        enunciado: "Un barco emite un pulso de sonar (v = 1500 m/s en agua) y recibe el eco 0,6 s después. ¿A qué profundidad está el fondo marino?",
        alternativas: ["450 m", "900 m", "250 m"],
        correcta: "a",
        explicacion: "Distancia total ida y vuelta = 1500 · 0,6 = 900 m; profundidad = 900 / 2 = 450 m.",
        pistas: ["Multiplica 1500 m/s por 0,6 s.", "Ese resultado (900 m) incluye bajada y subida.", "Divide por 2 para obtener 450 m."],
      },
      {
        enunciado: "Cuando una ambulancia con sirena se acerca rápidamente hacia ti, percibes el sonido:",
        alternativas: ["Más agudo (mayor frecuencia aparente)", "Más grave (menor frecuencia aparente)", "Viajando por el vacío"],
        correcta: "a",
        explicacion: "Al acercarse la fuente, los frentes de onda se comprimen y aumenta la frecuencia percibida (efecto Doppler).",
        pistas: ["Recuerda el efecto Doppler al aproximarse la fuente.", "Las crestas llegan más seguidas a tu oído.", "Mayor frecuencia equivale a un tono más agudo."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿En cuál de estos medios viaja con mayor rapidez una onda sonora?",
        alternativas: ["En una barra de acero (sólido)", "En el aire (gas)", "En el vacío del espacio"],
        correcta: "a",
        explicacion: "El sonido se propaga más rápido en sólidos debido a la cercanía y rigidez de sus enlaces, y no viaja en el vacío.",
      },
      {
        enunciado: "Una onda sonora de 340 Hz viaja en el aire a 340 m/s. Su longitud de onda es:",
        alternativas: ["1 m", "340 m", "0,5 m"],
        correcta: "a",
        explicacion: "lambda = v / f = 340 / 340 = 1 metro.",
      },
      {
        enunciado: "¿Qué tipo de ondas emplea un ecógrafo médico para formar imágenes del interior del cuerpo?",
        alternativas: ["Ultrasonidos (> 20 000 Hz)", "Infrasonidos (< 20 Hz)", "Rayos gamma"],
        correcta: "a",
        explicacion: "El ecógrafo utiliza pulsos de ultrasonido reflejados en los distintos tejidos.",
      },
    ],
  },
  {
    oaId: "cie-1m-oa11",
    codigo: "OA 11",
    titulo: "La luz: modelos, espejos, lentes y colores",
    modulo: "Eje Física · Óptica y luz",
    objetivo: "Explicar modelos y fenómenos luminosos (reflexión, refracción, reflexión total interna, colores y Doppler óptico) y sus aplicaciones.",
    vocabulario: [
      { termino: "Refracción", definicion: "Cambio de rapidez y dirección de la luz al pasar de un medio transparente a otro.", ejemplo: "Lápiz que parece quebrado dentro de un vaso con agua." },
      { termino: "Reflexión total interna", definicion: "Reflexión completa de un haz dentro de un medio más denso al superar el ángulo crítico.", ejemplo: "Principio de transmisión de datos en la fibra óptica." },
    ],
    microTramo: {
      titulo: "Óptica geométrica y ondulatoria",
      consigna: "La luz es una onda electromagnética que viaja por el vacío (~300 000 km/s) y exhibe propiedades duales de onda y fotón.",
      contenido: "Los espejos operan por reflexión, las lentes por refracción, los colores luz siguen síntesis aditiva (RGB) y el corrimiento al rojo mide alejamiento de galaxias.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Color bajo luz monocromática",
      pasos: [
        "Una superficie roja pura refleja solo luz roja y absorbe verde y azul.",
        "Si la iluminas únicamente con luz azul, absorbe toda esa luz.",
        "Por no reflejar luz hacia tus ojos, la ves de color negro.",
      ],
      errorFrecuente: "Confundir espejos convexos (reducen y amplían campo visual) con cóncavos o mezclar colores luz RGB con pigmentos.",
    },
    tarjetas: [
      { frente: "¿Qué fenómeno físico permite que la fibra óptica guíe luz sin que escape?", reverso: "La reflexión total interna." },
      { frente: "¿Qué indica el corrimiento al rojo en el espectro de una galaxia lejana?", reverso: "Que la galaxia se está alejando de nosotros (efecto Doppler luminoso)." },
    ],
    diagnostico: {
      enunciado: "¿Por qué se utilizan espejos convexos en retrovisores laterales y salidas de estacionamientos?",
      alternativas: [
        "Porque producen imágenes virtuales, derechas y reducidas que amplían el campo visual.",
        "Porque concentran los rayos solares en un foco para encender fuego.",
        "Porque solo funcionan mediante refracción.",
      ],
      correcta: "a",
      explicacion: "Los espejos convexos divergen los rayos reflejados permitiendo abarcar un área mayor.",
    },
    practica: [
      {
        enunciado: "¿Qué tipo de lente se emplea para corregir la miopía (dificultad para enfocar objetos lejanos)?",
        alternativas: ["Lente divergente (bicóncava)", "Espejo plano", "Prisma opaco"],
        correcta: "a",
        explicacion: "La lente divergente separa ligeramente los rayos para que el enfoque caiga sobre la retina y no delante de ella.",
        pistas: ["En la miopía la imagen se forma antes de la retina.", "Se necesita abrir ligeramente los rayos.", "Se corrige con lente divergente."],
      },
      {
        enunciado: "Cuando la luz blanca atraviesa un prisma de vidrio y se separa en los colores del arcoíris, ocurre:",
        alternativas: ["Dispersión por refracción diferencial", "Reflexión total interna", "Contaminación acústica"],
        correcta: "a",
        explicacion: "Cada longitud de onda (color) viaja a distinta rapidez en el vidrio y se refracta en un ángulo diferente.",
        pistas: ["La luz cambia de medio al entrar y salir del prisma.", "El violeta se desvía más que el rojo.", "Corresponde a dispersión por refracción."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En síntesis aditiva de la luz, ¿qué color resulta al superponer haces iguales de luz roja, verde y azul?",
        alternativas: ["Blanco", "Negro", "Café oscuro"],
        correcta: "a",
        explicacion: "La suma de los tres colores primarios luz (RGB) produce luz blanca.",
      },
      {
        enunciado: "¿Qué fenómenos demostraron el carácter ondulatorio de la luz?",
        alternativas: ["Difracción e interferencia", "Solo la formación de sombras", "La caída libre"],
        correcta: "a",
        explicacion: "Las franjas de interferencia y la difracción en rendijas solo se explican mediante el modelo ondulatorio.",
      },
      {
        enunciado: "La formación de sombras nítidas detrás de un objeto opaco evidencia principalmente que la luz:",
        alternativas: ["Se propaga en línea recta en un medio homogéneo", "Necesita aire para viajar", "Viaja más lento que el sonido"],
        correcta: "a",
        explicacion: "La propagación rectilínea bloqueada por un cuerpo opaco genera la región de umbra.",
      },
    ],
  },
  {
    oaId: "cie-1m-oa14",
    codigo: "OA 14",
    titulo: "Sistema Tierra-Luna-Sol y planetas del sistema solar",
    modulo: "Eje Física · Astronomía",
    objetivo: "Explicar fases lunares, eclipses y estaciones climáticas mediante modelos del sistema Tierra-Luna-Sol y comparar los planetas.",
    vocabulario: [
      { termino: "Inclinación axial (23,5°)", definicion: "Ángulo de inclinación del eje terrestre respecto de la perpendicular a su órbita.", ejemplo: "Causa directa de las cuatro estaciones del año." },
      { termino: "Período orbital", definicion: "Tiempo que tarda un planeta en completar una vuelta alrededor del Sol.", ejemplo: "365,25 días para la Tierra; ~165 años para Neptuno." },
    ],
    microTramo: {
      titulo: "Alineaciones y estaciones",
      consigna: "Las estaciones se deben a la inclinación del eje terrestre (23,5°), NO a la distancia al Sol.",
      contenido: "Eclipse solar = Sol-Luna-Tierra (Luna nueva); eclipse lunar = Sol-Tierra-Luna (Luna llena). Los planetas interiores son rocosos y pequeños; los exteriores son gigantes gaseosos o helados.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Solsticio de diciembre en Chile",
      pasos: [
        "Alrededor del 21 de diciembre el hemisferio sur se inclina hacia el Sol.",
        "Los rayos solares llegan más perpendiculares y el día alcanza su máxima duración.",
        "Comienza el verano en Chile mientras comienza el invierno en el hemisferio norte.",
      ],
      errorFrecuente: "Creer que las fases lunares son causadas por la sombra de la Tierra sobre la Luna.",
    },
    tarjetas: [
      { frente: "¿En qué fase lunar puede ocurrir un eclipse de Sol?", reverso: "Únicamente en Luna nueva (alineación Sol - Luna - Tierra)." },
      { frente: "¿Por qué Venus es más caliente que Mercurio pese a estar más lejos del Sol?", reverso: "Por el intenso efecto invernadero de su densa atmósfera de CO2." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es la causa física principal de las estaciones climáticas en la Tierra?",
      alternativas: [
        "La inclinación de 23,5° del eje de rotación terrestre durante su traslación alrededor del Sol.",
        "Que la Tierra se acerca muchísimo al Sol en verano y se aleja en invierno.",
        "Las fases mensuales de la Luna.",
      ],
      correcta: "a",
      explicacion: "La inclinación axial cambia el ángulo de incidencia de los rayos solares y la duración del día en cada hemisferio.",
    },
    practica: [
      {
        enunciado: "¿Qué alineación y fase lunar corresponden exactamente a un eclipse de Luna?",
        alternativas: [
          "Sol - Tierra - Luna, en fase de Luna llena.",
          "Sol - Luna - Tierra, en fase de Luna nueva.",
          "Tierra - Sol - Luna, en cuarto creciente.",
        ],
        correcta: "a",
        explicacion: "La Tierra se interpone entre el Sol y la Luna proyectando su sombra sobre la Luna llena.",
        pistas: ["En un eclipse lunar la sombra de la Tierra cae sobre la Luna.", "Por tanto la Tierra debe estar al medio.", "Sol - Tierra - Luna corresponde a Luna llena."],
      },
      {
        enunciado: "¿Cómo varía en general el período orbital (duración del año) de los planetas al alejarse del Sol?",
        alternativas: ["Aumenta progresivamente", "Disminuye a la mitad", "Es idéntico para los ocho planetas"],
        correcta: "a",
        explicacion: "Los planetas más lejanos recorren órbitas mucho mayores y a menor rapidez orbital.",
        pistas: ["Compara Mercurio (88 días) con Neptuno (165 años).", "A mayor distancia, mayor trayectoria y menor rapidez.", "El período orbital aumenta progresivamente."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuáles son los cuatro planetas interiores (rocosos) del sistema solar?",
        alternativas: [
          "Mercurio, Venus, Tierra y Marte",
          "Júpiter, Saturno, Urano y Neptuno",
          "Tierra, Marte, Júpiter y Saturno",
        ],
        correcta: "a",
        explicacion: "Los cuatro planetas más cercanos al Sol tienen superficies rocosas y radios relativamente pequeños.",
      },
      {
        enunciado: "¿Por qué NO ocurre un eclipse solar cada mes durante la Luna nueva?",
        alternativas: [
          "Porque la órbita lunar está inclinada unos 5° respecto al plano orbital terrestre.",
          "Porque la Luna deja de reflejar luz cada dos meses.",
          "Porque el Sol apaga su brillo en invierno.",
        ],
        correcta: "a",
        explicacion: "Solo hay eclipse cuando la Luna nueva o llena coincide cerca de los nodos donde ambos planos se cruzan.",
      },
      {
        enunciado: "En los equinoccios (marzo y septiembre), ¿qué ocurre con la duración del día y la noche?",
        alternativas: [
          "Duran aproximadamente lo mismo (~12 horas) en todo el planeta.",
          "Es noche continua durante una semana en Chile.",
          "El Sol se detiene sobre el polo sur.",
        ],
        correcta: "a",
        explicacion: "Los rayos solares inciden perpendicularmente sobre el ecuador, equilibrando día y noche.",
      },
    ],
  },
  {
    oaId: "cie-1m-oa16",
    codigo: "OA 16",
    titulo: "Astronomía en Chile, instrumentos y cosmovisiones",
    modulo: "Eje Física · Astronomía en Chile",
    objetivo: "Explicar las ventajas del norte de Chile para la astronomía, instrumentos ópticos y de radio, espectro luminoso, aportes chilenos y saberes originarios.",
    vocabulario: [
      { termino: "Radiotelescopio", definicion: "Antena o arreglo de antenas que capta ondas electromagnéticas de radio emitidas por astros.", ejemplo: "El conjunto ALMA en el llano de Chajnantor, Atacama." },
      { termino: "Espectroscopia", definicion: "Análisis de las líneas de luz de un astro para conocer su composición, temperatura y movimiento.", ejemplo: "Detectar hidrógeno y helio en estrellas lejanas." },
    ],
    microTramo: {
      titulo: "Cielos de Atacama y patrimonio astronómico",
      consigna: "El norte chileno destaca por aire extremadamente seco, gran altitud, más de 300 noches despejadas y baja contaminación lumínica.",
      contenido: "Los telescopios ópticos captan luz visible e infrarroja; los radiotelescopios captan ondas de radio (no sonido). Destacan científicos chilenos y cosmovisiones andina, mapuche y rapanui.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Por qué ALMA está a 5000 m",
      pasos: [
        "ALMA observa ondas submilimétricas del espacio profundo.",
        "El vapor de agua atmosférico absorbe fuertemente esas ondas.",
        "A 5000 m en el desierto de Atacama el aire es casi completamente seco, logrando máxima nitidez.",
      ],
      errorFrecuente: "Pensar que los radiotelescopios escuchan sonido espacial en lugar de captar ondas electromagnéticas de radio.",
    },
    tarjetas: [
      { frente: "¿Qué astrónoma chilena descubrió la enana café Kelu-1 y recibió el Premio Nacional de Ciencias?", reverso: "María Teresa Ruiz." },
      { frente: "¿Qué celebra el pueblo mapuche en el solsticio de invierno austral (We Tripantu)?", reverso: "El inicio de un nuevo ciclo de la naturaleza con el retorno progresivo de días más largos." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de las siguientes condiciones explica la ubicación de grandes observatorios en el norte de Chile?",
      alternativas: [
        "Baja humedad atmosférica, gran altitud y alto número de noches despejadas al año.",
        "Abundantes lluvias constantes durante todo el año.",
        "Alta contaminación lumínica de grandes metrópolis costeras.",
      ],
      correcta: "a",
      explicacion: "El aire seco, estable, alto y oscuro minimiza la absorción y turbulencia atmosférica.",
    },
    practica: [
      {
        enunciado: "¿Qué tipo de señal capta el observatorio ALMA en la Región de Antofagasta?",
        alternativas: [
          "Ondas electromagnéticas de radio y submilimétricas.",
          "Ondas sonoras producidas por choques de planetas.",
          "Muestras físicas de rocas traídas por cohetes.",
        ],
        correcta: "a",
        explicacion: "ALMA es un interferómetro de radiotelescopios que detecta radiación electromagnética de baja frecuencia.",
        pistas: ["El sonido no viaja por el vacío espacial.", "ALMA usa antenas parabólicas para radiación invisible.", "Capta ondas electromagnéticas de radio y submilimétricas."],
      },
      {
        enunciado: "En la astronomía ancestral andina (aymara y lickanantay), ¿qué son las llamadas 'constelaciones oscuras'?",
        alternativas: [
          "Siluetas formadas por nubes de polvo oscuro sobre la banda luminosa de la Vía Láctea, como la llama Yacana.",
          "Agujeros negros observados con telescopios espaciales.",
          "Eclipses diarios producidos por Marte.",
        ],
        correcta: "a",
        explicacion: "Los pueblos andinos leían tanto estrellas brillantes como figuras oscuras de la Vía Láctea para sus ciclos agrícolas y pastoriles.",
        pistas: ["Se observan a simple vista en cielos muy oscuros del altiplano.", "Contrastan contra el brillo de la Vía Láctea.", "Son nubes de polvo oscuro que dibujan figuras como Yacana."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué información permite obtener el análisis del espectro luminoso de una estrella lejana?",
        alternativas: [
          "Composición química, temperatura superficial y velocidad radial.",
          "Solo el nombre oficial asignado por el observatorio.",
          "La presión atmosférica de la ciudad desde donde se mira.",
        ],
        correcta: "a",
        explicacion: "Cada elemento deja líneas espectrales únicas y su corrimiento revela movimiento.",
      },
      {
        enunciado: "¿Por qué la contaminación lumínica perjudica la investigación astronómica?",
        alternativas: [
          "Dispersa luz artificial en la atmósfera y oculta objetos astronómicos tenues.",
          "Aumenta la gravedad sobre los espejos del telescopio.",
          "Impide que la Tierra rote normalmente.",
        ],
        correcta: "a",
        explicacion: "El brillo artificial del cielo nocturno reduce el contraste necesario para detectar astros débiles.",
      },
      {
        enunciado: "¿Qué instrumento resulta más apropiado para que un estudiante iniciado observe cráteres de la Luna desde su patio?",
        alternativas: ["Prismáticos o un telescopio óptico portátil", "Un acelerador de partículas", "Un sonar marítimo"],
        correcta: "a",
        explicacion: "Prismáticos y pequeños telescopios refractores o reflectores son ideales para iniciación astronómica.",
      },
    ],
  },
  {
    oaId: "cie-1m-oa17",
    codigo: "OA 17",
    titulo: "Reacciones químicas cotidianas y ecuaciones químicas",
    modulo: "Eje Química · Reacciones químicas",
    objetivo: "Identificar evidencias de reacciones químicas, clasificar tipos de reacciones, balancear ecuaciones y analizar factores que las aceleran.",
    vocabulario: [
      { termino: "Reactantes y productos", definicion: "Sustancias iniciales que se transforman (reactantes) y sustancias nuevas formadas (productos).", ejemplo: "En CH4 + 2 O2 -> CO2 + 2 H2O, CH4 y O2 son reactantes." },
      { termino: "Combustión incompleta", definicion: "Combustión con oxígeno insuficiente que genera monóxido de carbono (CO) tóxico y hollín.", ejemplo: "Estufa a gas en una pieza cerrada sin ventilación." },
    ],
    microTramo: {
      titulo: "Evidencias, clasificación y balanceo",
      consigna: "Al balancear una ecuación química modifica SOLO los coeficientes delante de las fórmulas, jamás los subíndices.",
      contenido: "Producción de gas, precipitados, luz y cambio térmico evidencian reacción química. Temperatura, concentración, presión y superficie de contacto aceleran los choques entre partículas.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Balancear formación de agua",
      pasos: [
        "Ecuación sin balancear: H2 + O2 -> H2O.",
        "Pon 2 delante de H2O para igualar oxígenos: H2 + O2 -> 2 H2O.",
        "Pon 2 delante de H2 para igualar hidrógenos: 2 H2 + O2 -> 2 H2O.",
      ],
      errorFrecuente: "Cambiar H2O por H2O2 para igualar oxígenos, lo que inventa otra sustancia distinta.",
    },
    tarjetas: [
      { frente: "¿Qué caracteriza a una reacción de descomposición?", reverso: "Un solo compuesto se divide en dos o más sustancias más simples (AB -> A + B)." },
      { frente: "¿Por qué refrigerar los alimentos retrasa su descomposición?", reverso: "Al bajar la temperatura disminuyen la energía y frecuencia de choques entre moléculas reactantes." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes procesos corresponde a una reacción química y NO a un cambio físico?",
      alternativas: [
        "La oxidación de una reja de hierro expuesta a la humedad.",
        "Derretir un cubo de hielo al sol.",
        "Cortar una hoja de papel en trozos.",
      ],
      correcta: "a",
      explicacion: "La oxidación forma una sustancia nueva (óxido de hierro) con propiedades distintas al metal original.",
    },
    practica: [
      {
        enunciado: "¿Cuál es la ecuación correctamente balanceada para la síntesis del amoníaco (N2 + H2 -> NH3)?",
        alternativas: [
          "N2 + 3 H2 -> 2 NH3",
          "N2 + H2 -> 2 NH3",
          "2 N2 + 3 H2 -> 2 NH3",
        ],
        correcta: "a",
        explicacion: "A ambos lados hay exactamente 2 átomos de nitrógeno y 6 átomos de hidrógeno.",
        pistas: ["Cuenta los átomos de N y H a izquierda y derecha.", "Si pones 2 NH3 a la derecha necesitas 6 átomos de H.", "Con 3 H2 obtienes N2 + 3 H2 -> 2 NH3."],
      },
      {
        enunciado: "La ecuación 2 H2O2 -> 2 H2O + O2 corresponde a una reacción de:",
        alternativas: ["Descomposición", "Síntesis", "Combustión"],
        correcta: "a",
        explicacion: "Un único reactante (peróxido de hidrógeno) origina dos productos más simples.",
        pistas: ["Observa cuántos reactantes hay a la izquierda.", "Un solo compuesto se rompe en dos productos.", "Es una reacción de descomposición."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué gas tóxico incoloro se produce en la combustión incompleta de un calefactor mal ventilado?",
        alternativas: ["Monóxido de carbono (CO)", "Oxígeno molecular (O2)", "Nitrógeno (N2)"],
        correcta: "a",
        explicacion: "La falta de oxígeno impide oxidar completamente el carbono a CO2, generando CO altamente tóxico.",
      },
      {
        enunciado: "¿Qué ocurre con la rapidez de reacción de un sólido al molerlo en polvo fino?",
        alternativas: [
          "Aumenta porque crece la superficie de contacto disponible para choques.",
          "Disminuye a cero.",
          "No cambia bajo ninguna circunstancia.",
        ],
        correcta: "a",
        explicacion: "Mayor área expuesta permite más colisiones simultáneas con el otro reactante.",
      },
      {
        enunciado: "En la fermentación del pan, ¿qué producto gaseoso hace que la masa suba y quede esponjosa?",
        alternativas: ["Dióxido de carbono (CO2)", "Cloro gaseoso (Cl2)", "Hidrógeno líquido"],
        correcta: "a",
        explicacion: "Las levaduras fermentan azúcares liberando burbujas de CO2 atrapadas en la masa.",
      },
    ],
  },
  {
    oaId: "cie-1m-oa20",
    codigo: "OA 20",
    titulo: "Estequiometría, concepto de mol y leyes ponderales",
    modulo: "Eje Química · Estequiometría",
    objetivo: "Establecer relaciones cuantitativas entre reactantes y productos mediante mol, masa molar, número de Avogadro y ley de conservación de la masa.",
    vocabulario: [
      { termino: "Mol", definicion: "Cantidad de sustancia que contiene 6,022 · 10^23 partículas elementales (constante de Avogadro).", ejemplo: "1 mol de H2O tiene masa de 18 g y 6,022 · 10^23 moléculas." },
      { termino: "Ley de conservación de la masa", definicion: "En una reacción química en sistema cerrado, la masa total de reactantes iguala la de productos.", ejemplo: "4 g de H2 + 32 g de O2 producen exactamente 36 g de H2O." },
    ],
    microTramo: {
      titulo: "De gramos a moles y proporciones",
      consigna: "Usa siempre n = m / M para pasar de gramos a moles y lee las razones molares directamente de los coeficientes balanceados.",
      contenido: "La masa molar se obtiene sumando las masas atómicas multiplicadas por cada subíndice. Aplica estequiometría a fotosíntesis, amoníaco y lluvia ácida.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Moles en 88 g de CO2",
      pasos: [
        "Masa molar de CO2 = 12 + 2(16) = 44 g/mol.",
        "Divide masa entre masa molar: n = 88 / 44 = 2 moles.",
        "En moléculas equivale a 2 · 6,022 · 10^23 = 1,2044 · 10^24 moléculas.",
      ],
      errorFrecuente: "Tratar los coeficientes de una ecuación balanceada como gramos directos en lugar de moles.",
    },
    tarjetas: [
      { frente: "¿Cuál es la masa molar aproximada del agua (H2O) con H=1 y O=16?", reverso: "2(1) + 16 = 18 g/mol." },
      { frente: "En la fotosíntesis (6 CO2 + 6 H2O -> C6H12O6 + 6 O2), ¿cuántos moles de O2 se forman por cada mol de glucosa?", reverso: "6 moles de O2." },
    ],
    diagnostico: {
      enunciado: "Si reaccionan completamente 12 g de carbono con 32 g de oxígeno para formar CO2 en un recipiente cerrado, ¿cuántos gramos de CO2 se obtienen?",
      alternativas: ["44 g", "20 g", "32 g"],
      correcta: "a",
      explicacion: "Por ley de conservación de la masa de Lavoisier: 12 g + 32 g = 44 g de CO2.",
    },
    practica: [
      {
        enunciado: "¿Cuántos moles de agua hay en 54 g de H2O (masa molar = 18 g/mol)?",
        alternativas: ["3 mol", "2 mol", "36 mol"],
        correcta: "a",
        explicacion: "n = m / M = 54 / 18 = 3 moles de agua.",
        pistas: ["Aplica la fórmula n = m / M.", "Divide 54 g entre 18 g/mol.", "Obtienes exactamente 3 mol."],
      },
      {
        enunciado: "Según la ecuación balanceada N2 + 3 H2 -> 2 NH3, ¿cuántos moles de NH3 se producen a partir de 9 moles de H2 con suficiente N2?",
        alternativas: ["6 mol", "3 mol", "18 mol"],
        correcta: "a",
        explicacion: "La razón es 3 mol H2 : 2 mol NH3. Como 9 es el triple de 3, se forman 3 · 2 = 6 moles de NH3.",
        pistas: ["Lee la razón molar: 3 mol H2 producen 2 mol NH3.", "9 moles de H2 equivalen a 3 veces esa porción.", "3 · 2 = 6 moles de NH3."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuántas moléculas contiene exactamente 1 mol de glucosa (C6H12O6)?",
        alternativas: ["6,022 · 10^23 moléculas", "180 moléculas", "24 moléculas"],
        correcta: "a",
        explicacion: "Un mol de cualquier sustancia molecular contiene el número de Avogadro de moléculas.",
      },
      {
        enunciado: "Usando C=12, H=1 y O=16 g/mol, la masa molar de la glucosa (C6H12O6) es:",
        alternativas: ["180 g/mol", "29 g/mol", "96 g/mol"],
        correcta: "a",
        explicacion: "6(12) + 12(1) + 6(16) = 72 + 12 + 96 = 180 g/mol.",
      },
      {
        enunciado: "La reacción atmosférica SO3 + H2O -> H2SO4 explica el origen químico de:",
        alternativas: ["La lluvia ácida", "La fotosíntesis vegetal", "La fermentación del pan"],
        correcta: "a",
        explicacion: "El trióxido de azufre reacciona con el agua de las nubes formando ácido sulfúrico (lluvia ácida).",
      },
    ],
  },
];
