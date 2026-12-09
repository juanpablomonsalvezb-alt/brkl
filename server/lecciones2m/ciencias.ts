import type { Leccion2m } from "./tipos";

export const LECCIONES_2M_CIENCIAS: Leccion2m[] = [
  {
    oaId: "cie-2m-oa3",
    codigo: "OA 3",
    titulo: "Sexualidad humana integral, reproducción y autocuidado",
    modulo: "Eje Biología · Sexualidad y salud",
    objetivo: "Explicar las dimensiones biológica, afectiva, psicológica y sociocultural de la sexualidad y la prevención responsable de ITS y embarazo adolescente.",
    vocabulario: [
      { termino: "Método de barrera", definicion: "Preservativo masculino o femenino que impide contacto de fluidos protegiendo contra embarazo e ITS.", ejemplo: "Único método que reduce eficazmente la transmisión de ITS." },
      { termino: "Dimensiones de la sexualidad", definicion: "Planos biológico, afectivo, psicológico y sociocultural que integran la sexualidad humana.", ejemplo: "Consentimiento, autoestima y equidad de género." },
    ],
    microTramo: {
      titulo: "Prevención con base científica",
      consigna: "Recuerda que las pastillas anticonceptivas o el DIU previenen embarazos, pero SOLO el preservativo protege contra ITS.",
      contenido: "La sexualidad se vive durante toda la vida en dimensiones biológicas, afectivas, psicológicas y socioculturales, con responsabilidad compartida.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Agentes de ITS",
      pasos: [
        "Bacterianas: sífilis, gonorrea y clamidia (tratables con antibióticos).",
        "Virales: VIH, VPH y herpes genital (prevenibles con preservativo y vacuna contra VPH).",
        "Muchas ITS son asintomáticas al inicio, por lo que el testeo oportuno es clave.",
      ],
      errorFrecuente: "Creer que las pastillas anticonceptivas protegen contra infecciones de transmisión sexual.",
    },
    tarjetas: [
      { frente: "¿Qué método anticonceptivo protege también contra infecciones de transmisión sexual?", reverso: "El preservativo (método de barrera)." },
      { frente: "¿Por qué el método del calendario tiene baja eficacia en adolescentes?", reverso: "Porque los ciclos menstruales suelen ser irregulares y no protege contra ITS." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes métodos ofrece protección frente a infecciones de transmisión sexual (ITS)?",
      alternativas: ["Preservativo (método de barrera)", "Pastillas anticonceptivas", "DIU de cobre"],
      correcta: "a",
      explicacion: "Solo los métodos de barrera impiden el contacto directo de fluidos que transmiten ITS.",
    },
    practica: [
      {
        enunciado: "Asegurar relaciones basadas en diálogo libre, empatía y consentimiento corresponde principalmente a la dimensión:",
        alternativas: ["Afectiva y psicológica", "Exclusivamente hormonal", "Únicamente anatómica"],
        correcta: "a",
        explicacion: "La sexualidad integra vínculos afectivos, respeto emocional y toma de decisiones autónoma.",
        pistas: ["No trata solo de órganos o hormonas.", "Involucra emociones, respeto y consentimiento.", "Corresponde a las dimensiones afectiva y psicológica."],
      },
      {
        enunciado: "¿Qué par de ITS son causadas por virus?",
        alternativas: ["VIH y virus papiloma humano (VPH)", "Sífilis y gonorrea", "Clamidia y sífilis"],
        correcta: "a",
        explicacion: "VIH y VPH son agentes virales; sífilis, gonorrea y clamidia son bacterianas.",
        pistas: ["Recuerda que sífilis y gonorrea son bacterias.", "Busca los dos agentes virales.", "VIH y VPH."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué una persona que se ve completamente sana puede igualmente transmitir una ITS?",
        alternativas: [
          "Porque muchas ITS cursan durante meses o años sin síntomas visibles.",
          "Porque las ITS no son causadas por microorganismos.",
          "Porque las ITS solo se transmiten por el aire.",
        ],
        correcta: "a",
        explicacion: "La ausencia de síntomas no descarta infección; solo la prevención con barrera y el testeo protegen.",
      },
      {
        enunciado: "¿Sobre quién recae la responsabilidad del autocuidado y prevención en la salud sexual?",
        alternativas: [
          "De manera compartida sobre ambas personas involucradas.",
          "Exclusivamente sobre la mujer.",
          "Exclusivamente sobre el sistema escolar.",
        ],
        correcta: "a",
        explicacion: "Implica corresponsabilidad frente a sí mismo y frente a la pareja.",
      },
      {
        enunciado: "¿Cuál es una vacuna preventiva ampliamente utilizada contra una ITS viral asociada a cáncer cervicouterino?",
        alternativas: ["La vacuna contra el VPH", "La vacuna contra la polio", "El método del calendario"],
        correcta: "a",
        explicacion: "La vacunación contra el virus papiloma humano (VPH) previene las cepas de mayor riesgo.",
      },
    ],
  },
  {
    oaId: "cie-2m-oa6",
    codigo: "OA 6",
    titulo: "Material genético, mitosis, meiosis y control celular",
    modulo: "Eje Biología · Genética y división celular",
    objetivo: "Explicar ADN, cromosomas, ciclo celular, diferencias entre mitosis y meiosis y anomalías como tumores, cáncer y trisomías.",
    vocabulario: [
      { termino: "Mitosis", definicion: "División de células somáticas que origina 2 células diploides (2n) genéticamente idénticas.", ejemplo: "Crecimiento y cicatrización de heridas." },
      { termino: "Meiosis", definicion: "Doble división germinal que origina 4 gametos haploides (n) con variabilidad genética.", ejemplo: "Formación de óvulos, espermatozoides o polen." },
    ],
    microTramo: {
      titulo: "Continuidad, diversidad y control",
      consigna: "Recuerda que el ADN se duplica en fase S de la interfase; la mitosis conserva 2n idéntico y la meiosis reduce a n generando variabilidad.",
      contenido: "Si fallan los puntos de control proliferativo se forman tumores o cáncer; si falla la separación cromosómica en meiosis ocurren trisomías.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Conteo de cromosomas (2n = 46)",
      pasos: [
        "Mitosis en piel: 1 célula (46) -> 2 células hijas (46 cada una).",
        "Meiosis en gónadas: 1 célula (46) -> 4 gametos (23 cada uno).",
        "Fecundación: 23 + 23 = 46 cromosomas restaurados en el cigoto.",
      ],
      errorFrecuente: "Creer que el ADN se duplica durante la profase de la mitosis en lugar de la fase S de la interfase.",
    },
    tarjetas: [
      { frente: "¿Qué dos procesos de la meiosis producen variabilidad genética?", reverso: "El entrecruzamiento (crossing-over) y la permutación cromosómica." },
      { frente: "¿Qué distingue un cáncer maligno de un tumor benigno?", reverso: "Las células cancerosas invaden tejidos vecinos y pueden diseminarse a distancia (metástasis)." },
    ],
    diagnostico: {
      enunciado: "Si una célula de hoja de una planta tiene 2n = 20 cromosomas, ¿cuántos cromosomas tendrá cada célula hija al finalizar una mitosis?",
      alternativas: ["20 cromosomas", "10 cromosomas", "40 cromosomas"],
      correcta: "a",
      explicacion: "La mitosis mantiene intacta la dotación cromosómica diploide (2n = 20).",
    },
    practica: [
      {
        enunciado: "¿En qué fase del ciclo celular ocurre la duplicación exacta del ADN antes de iniciar la división?",
        alternativas: ["Fase S de la interfase", "Anafase mitótica", "Telofase"],
        correcta: "a",
        explicacion: "La síntesis o replicación del ADN se realiza durante la fase S de la interfase.",
        pistas: ["Ocurre antes de que comience la fase M.", "La letra 'S' viene de síntesis de ADN.", "Fase S de la interfase."],
      },
      {
        enunciado: "¿Qué anomalía durante la meiosis origina una trisomía como la del par 21?",
        alternativas: [
          "La no disyunción (falla en la separación de cromosomas homólogos o cromátidas).",
          "La cicatrización normal de una herida.",
          "La duplicación correcta en fase S.",
        ],
        correcta: "a",
        explicacion: "Si un par no se separa adecuadamente, un gameto recibe un cromosoma adicional.",
        pistas: ["Se produce un gameto con un cromosoma extra.", "Un par cromosómico no logra separarse.", "Es la no disyunción cromosómica."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuántas células hijas y con qué dotación cromosómica produce la meiosis?",
        alternativas: ["4 células haploides (n) distintas entre sí", "2 células diploides (2n) idénticas", "4 células diploides (2n) idénticas"],
        correcta: "a",
        explicacion: "Tras dos divisiones sucesivas la meiosis origina 4 células haploides con variabilidad genética.",
      },
      {
        enunciado: "¿En qué etapa de la mitosis se alinean los cromosomas en el plano ecuatorial de la célula?",
        alternativas: ["Metafase", "Profase", "Telofase"],
        correcta: "a",
        explicacion: "En metafase los cromosomas se disponen ordenadamente en el centro (ecuador) celular.",
      },
      {
        enunciado: "¿Por qué la pérdida de puntos de control del ciclo celular puede desencadenar cáncer?",
        alternativas: [
          "Permite que células con ADN dañado se dividan sin freno y puedan invadir otros tejidos.",
          "Detiene por completo toda división celular en el organismo.",
          "Transforma las células somáticas en gametos.",
        ],
        correcta: "a",
        explicacion: "El descontrol proliferativo y la evasión de apoptosis originan tumores malignos.",
      },
    ],
  },
  {
    oaId: "cie-2m-oa8",
    codigo: "OA 8",
    titulo: "Ingeniería genética, biotecnología y bioética",
    modulo: "Eje Biología · Biotecnología",
    objetivo: "Explicar aplicaciones de la manipulación genética (fármacos, vacunas, enzimas, biocombustibles, transgénicos) y evaluar sus implicancias éticas y sociales.",
    vocabulario: [
      { termino: "Organismo transgénico", definicion: "Organismo al que se le ha introducido un gen proveniente de otra especie mediante ingeniería genética.", ejemplo: "Bacterias que producen insulina humana recombinante." },
      { termino: "Terapia génica", definicion: "Introducción o edición de material genético en células de un paciente para tratar una enfermedad hereditaria.", ejemplo: "Corrección de genes defectuosos en trastornos sanguíneos." },
    ],
    microTramo: {
      titulo: "ADN recombinante y bioética",
      consigna: "Recuerda que la ingeniería genética funciona entre especies distintas porque el código genético es universal.",
      contenido: "Evalúa siempre cada aplicación biotecnológica (insulina, vacunas, enzimas, transgénicos) considerando beneficios sanitarios/ambientales y dilemas éticos.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Insulina humana en bacterias",
      pasos: [
        "Se inserta el gen humano de la insulina en un plásmido bacteriano.",
        "La bacteria lee ese gen gracias a la universalidad del código genético.",
        "Se obtiene insulina humana pura en grandes cantidades y con menos alergias.",
      ],
      errorFrecuente: "Pensar que toda biotecnología implica modificar genes o que ingerir un alimento transgénico altera el ADN humano.",
    },
    tarjetas: [
      { frente: "¿Por qué una bacteria puede fabricar una proteína humana como la insulina?", reverso: "Porque todos los seres vivos comparten el mismo código genético universal." },
      { frente: "¿Qué beneficio ambiental ofrecen las enzimas biotecnológicas en detergentes?", reverso: "Lavan eficazmente en agua fría con menos químicos agresivos, ahorrando energía." },
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes es un ejemplo de ingeniería genética moderna?",
      alternativas: [
        "Insertar el gen humano de la insulina en bacterias para producir el fármaco.",
        "Fermentar leche con bacterias naturales para hacer yogur.",
        "Regar un huerto con agua lluvia.",
      ],
      correcta: "a",
      explicacion: "Implica transferir deliberadamente un gen entre especies distintas (ADN recombinante).",
    },
    practica: [
      {
        enunciado: "¿Qué ventaja principal ofrecen las vacunas recombinantes o de ARN mensajero frente a vacunas antiguas con patógenos completos?",
        alternativas: [
          "Entrenan al sistema inmune con alta seguridad sin necesidad de introducir el patógeno vivo completo.",
          "Modifican permanentemente todos los cromosomas humanos.",
          "Solo funcionan en plantas transgénicas.",
        ],
        correcta: "a",
        explicacion: "Exponen al sistema inmune a una proteína específica del patógeno reduciendo riesgos.",
        pistas: ["Piensa en seguridad sanitaria y respuesta inmune dirigida.", "No requieren inyectar el microorganismo vivo entero.", "Entrenan al sistema inmune con alta seguridad."],
      },
      {
        enunciado: "¿Qué preocupación social o ambiental suele plantearse en el debate bioético sobre cultivos transgénicos?",
        alternativas: [
          "Eventual pérdida de biodiversidad de variedades locales y dependencia económica de semillas patentadas.",
          "Que los cultivos transgénicos no realizan fotosíntesis.",
          "Que impiden producir biocombustibles.",
        ],
        correcta: "a",
        explicacion: "El debate bioético pondera beneficios productivos frente a impactos ecológicos y de propiedad intelectual.",
        pistas: ["Considera efectos sobre agricultores pequeños y variedades nativas.", "Incluye patentes y biodiversidad.", "Pérdida de biodiversidad local y dependencia de semillas patentadas."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Los microorganismos que fermentan biomasa vegetal para obtener bioetanol se vinculan con la producción de:",
        alternativas: ["Biocombustibles", "Terapia génica humana", "Lluvia ácida"],
        correcta: "a",
        explicacion: "La biotecnología industrial produce combustibles renovables a partir de biomasa.",
      },
      {
        enunciado: "¿Cuál es la finalidad de la terapia génica en medicina?",
        alternativas: [
          "Corregir o compensar genes defectuosos en células de un paciente para tratar enfermedades hereditarias.",
          "Reemplazar el agua potable en las ciudades.",
          "Fabricar detergentes para ropa.",
        ],
        correcta: "a",
        explicacion: "Apunta a intervenir directamente la causa genética de patologías graves.",
      },
      {
        enunciado: "¿Qué ocurre con el ADN de cualquier alimento (natural o transgénico) durante la digestión humana?",
        alternativas: [
          "Es degradado por enzimas digestivas en nucleótidos simples sin incorporarse al genoma humano.",
          "Reemplaza el ADN de las neuronas humanas.",
          "Permanece intacto en la sangre para siempre.",
        ],
        correcta: "a",
        explicacion: "Las nucleasas digestivas descomponen el ADN ingerido igual que cualquier otra biomolécula.",
      },
    ],
  },
  {
    oaId: "cie-2m-oa10",
    codigo: "OA 10",
    titulo: "Fuerzas, leyes de Newton y diagrama de cuerpo libre",
    modulo: "Eje Física · Dinámica y fuerzas",
    objetivo: "Aplicar el diagrama de cuerpo libre, el cálculo de fuerza neta y las tres leyes de Newton en situaciones cotidianas.",
    vocabulario: [
      { termino: "Fuerza neta (F_neta)", definicion: "Suma vectorial de todas las fuerzas que actúan sobre un mismo cuerpo.", ejemplo: "30 N a la derecha y 10 N a la izquierda dan F_neta = 20 N derecha." },
      { termino: "Inercia (1.ª Ley)", definicion: "Tendencia de un cuerpo a mantener su reposo o velocidad constante si F_neta = 0.", ejemplo: "Inclinarse hacia adelante cuando un bus frena bruscamente." },
    ],
    microTramo: {
      titulo: "DCL y las tres leyes",
      consigna: "Dibuja solo las fuerzas SOBRE el cuerpo analizado; usa F_neta = m · a y recuerda que acción y reacción actúan sobre cuerpos distintos.",
      contenido: "Masa (kg) no cambia con el planeta; peso (P = m · g, en Newton) es una fuerza gravitatoria.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Fuerza neta y aceleración",
      pasos: [
        "Caja de 5 kg recibe 30 N derecha y 10 N de roce izquierda.",
        "F_neta = 30 - 10 = 20 N hacia la derecha.",
        "a = F_neta / m = 20 / 5 = 4 m/s^2 hacia la derecha.",
      ],
      errorFrecuente: "Pensar que un objeto que se mueve a velocidad constante necesita una fuerza neta distinta de cero.",
    },
    tarjetas: [
      { frente: "¿Cuánto vale la fuerza neta sobre un auto que viaja en línea recta a velocidad constante de 80 km/h?", reverso: "Exactamente 0 N (equilibrio dinámico, 1.ª Ley de Newton)." },
      { frente: "¿Por qué peso y fuerza normal sobre un libro en una mesa NO son un par acción-reacción?", reverso: "Porque ambas actúan sobre el mismo cuerpo (el libro); acción y reacción actúan sobre cuerpos distintos." },
    ],
    diagnostico: {
      enunciado: "Sobre un bloque de 4 kg actúan horizontalmente 28 N hacia la derecha y 8 N de roce hacia la izquierda. ¿Cuál es su aceleración?",
      alternativas: ["5 m/s^2 hacia la derecha", "9 m/s^2 hacia la derecha", "20 m/s^2 hacia la derecha"],
      correcta: "a",
      explicacion: "F_neta = 28 - 8 = 20 N; luego a = 20 / 4 = 5 m/s^2.",
    },
    practica: [
      {
        enunciado: "Cuando un bus frena repentinamente y los pasajeros de pie se inclinan hacia adelante, el fenómeno se explica principalmente por:",
        alternativas: [
          "La 1.ª Ley de Newton (inercia): los cuerpos tienden a conservar su movimiento.",
          "La desaparición instantánea de la gravedad.",
          "Que el peso del pasajero se duplica.",
        ],
        correcta: "a",
        explicacion: "El bus desacelera por acción de los frenos, pero el pasajero tiende por inercia a seguir con su velocidad anterior.",
        pistas: ["Piensa en la tendencia a mantener el estado de movimiento.", "Corresponde a la ley de inercia.", "1.ª Ley de Newton."],
      },
      {
        enunciado: "Una persona tiene una masa de 50 kg en la Tierra (g = 10 m/s^2). ¿Cuál es su peso en la Tierra?",
        alternativas: ["500 N", "50 N", "5 N"],
        correcta: "a",
        explicacion: "P = m · g = 50 kg · 10 m/s^2 = 500 N.",
        pistas: ["Aplica P = m · g.", "Multiplica 50 kg por 10 m/s^2.", "Resulta 500 Newton (N)."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Si dos cuerpos reciben la misma fuerza neta de 20 N, pero el cuerpo A tiene el doble de masa que B, la aceleración de A será:",
        alternativas: ["La mitad de la aceleración de B", "El doble de la aceleración de B", "Exactamente igual a la de B"],
        correcta: "a",
        explicacion: "Por a = F_neta / m, la aceleración es inversamente proporcional a la masa.",
      },
      {
        enunciado: "Al saltar hacia arriba, tus pies empujan el suelo hacia abajo y el suelo te empuja hacia arriba con igual magnitud. Esto ilustra la:",
        alternativas: ["3.ª Ley de Newton (acción y reacción)", "Ley de conservación de la masa", "Refracción óptica"],
        correcta: "a",
        explicacion: "Toda fuerza ocurre en pares simultáneos de igual magnitud y sentido opuesto sobre dos cuerpos distintos.",
      },
      {
        enunciado: "¿Hacia dónde apunta siempre la fuerza de roce cinético sobre una caja que se desliza hacia la izquierda?",
        alternativas: ["Paralela a la superficie, hacia la derecha", "Vertical hacia arriba", "En el mismo sentido hacia la izquierda"],
        correcta: "a",
        explicacion: "El roce siempre se opone al deslizamiento relativo entre superficies.",
      },
    ],
  },
  {
    oaId: "cie-2m-oa13",
    codigo: "OA 13",
    titulo: "Evolución de los modelos del Universo y teoría del Big Bang",
    modulo: "Eje Física · Cosmología",
    objetivo: "Explicar el paso del modelo geocéntrico al heliocéntrico, los aportes de Brahe, Kepler, Galileo y Newton, y la teoría del Big Bang.",
    vocabulario: [
      { termino: "Modelo heliocéntrico", definicion: "Modelo propuesto por Copérnico que ubica al Sol en el centro del sistema planetario.", ejemplo: "Superó al modelo geocéntrico de Ptolomeo." },
      { termino: "Radiación cósmica de fondo", definicion: "Brillo uniforme de microondas remanente de las primeras etapas del Universo.", ejemplo: "Evidencia clave a favor de la teoría del Big Bang." },
    ],
    microTramo: {
      titulo: "Evidencias que cambian modelos",
      consigna: "Relaciona a cada científico con su aporte: Ptolomeo (geocentrismo), Copérnico (heliocentrismo), Kepler (elipses), Galileo (telescopio), Newton (gravedad) y Hubble (expansión).",
      contenido: "El Big Bang se respalda en la expansión observada por Hubble, la radiación cósmica de fondo y la abundancia de hidrógeno y helio.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Lunas de Júpiter (Galileo)",
      pasos: [
        "El geocentrismo afirmaba que todo cuerpo celeste gira alrededor de la Tierra.",
        "En 1610 Galileo vio cuatro lunas girando alrededor de Júpiter.",
        "Esa evidencia directa refutó que la Tierra fuera el único centro de órbita.",
      ],
      errorFrecuente: "Imaginar el Big Bang como una explosión en un espacio vacío previo en vez de la expansión del espacio-tiempo.",
    },
    tarjetas: [
      { frente: "¿Quién demostró matemáticamente que las órbitas planetarias son elipses?", reverso: "Johannes Kepler (a partir de las mediciones precisas de Tycho Brahe)." },
      { frente: "¿Qué evidencia descubrió Edwin Hubble en 1929 sobre las galaxias lejanas?", reverso: "Que se alejan más rápido cuanto más distantes están (corrimiento al rojo), probando la expansión del Universo." },
    ],
    diagnostico: {
      enunciado: "¿Qué científico aportó la Ley de Gravitación Universal para explicar físicamente por qué los planetas orbitan alrededor del Sol?",
      alternativas: ["Isaac Newton", "Claudio Ptolomeo", "Aristóteles"],
      correcta: "a",
      explicacion: "Newton formuló en 1687 la gravitación universal unificando la física terrestre y celeste.",
    },
    practica: [
      {
        enunciado: "¿Cuál de las siguientes observaciones de Galileo Galilei con telescopio debilitó al modelo geocéntrico?",
        alternativas: [
          "El descubrimiento de cuatro lunas orbitando Júpiter y las fases completas de Venus.",
          "La medición de la radiación cósmica de fondo.",
          "La invención de los epiciclos de Ptolomeo.",
        ],
        correcta: "a",
        explicacion: "Ambas observaciones contradecían directamente las predicciones del modelo geocéntrico tradicional.",
        pistas: ["Galileo usó el telescopio por primera vez hacia el cielo en 1609-1610.", "Observó satélites en Júpiter y fases de Venus.", "La primera opción describe sus hallazgos."],
      },
      {
        enunciado: "¿Qué describe cualitativamente la teoría del Big Bang?",
        alternativas: [
          "La evolución del Universo en expansión desde un estado inicial extremadamente denso y caliente.",
          "Un Universo completamente estático e inmutable desde siempre.",
          "La rotación de los planetas en torno a la Tierra.",
        ],
        correcta: "a",
        explicacion: "El Big Bang explica el origen expansivo y el enfriamiento progresivo del cosmos observable.",
        pistas: ["No es un universo estático.", "Parte de un estado muy denso y caliente que se expande.", "Evolución del Universo en expansión."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué recurso geométrico complejo debió usar Ptolomeo en el modelo geocéntrico para intentar explicar el movimiento retrógrado de los planetas?",
        alternativas: ["Epiciclos", "Órbitas elípticas", "Radiotelescopios"],
        correcta: "a",
        explicacion: "Ptolomeo sumó círculos sobre círculos (epiciclos) para salvar el geocentrismo.",
      },
      {
        enunciado: "¿Qué evidencia descubierta en 1964 se considera el 'eco térmico' del Universo primitivo?",
        alternativas: ["La radiación cósmica de fondo de microondas", "Los cráteres de la Luna", "Las manchas solares"],
        correcta: "a",
        explicacion: "Detectada por Penzias y Wilson, confirmó una predicción fundamental del Big Bang.",
      },
      {
        enunciado: "¿Qué revela el reemplazo histórico del geocentrismo por el heliocentrismo y el Big Bang?",
        alternativas: [
          "Que los modelos científicos evolucionan y se perfeccionan ante nuevas evidencias empíricas.",
          "Que la astronomía nunca utiliza observaciones.",
          "Que los modelos antiguos nunca tuvieron relación con lo observado.",
        ],
        correcta: "a",
        explicacion: "El conocimiento científico es dinámico y se ajusta continuamente a la evidencia.",
      },
    ],
  },
  {
    oaId: "cie-2m-oa15",
    codigo: "OA 15",
    titulo: "Soluciones químicas, solubilidad, concentración y diluciones",
    modulo: "Eje Química · Disoluciones químicas",
    objetivo: "Explicar componentes, solubilidad y conductividad de las soluciones y calcular concentraciones porcentuales, molaridad y diluciones.",
    vocabulario: [
      { termino: "Soluto y solvente", definicion: "Soluto es la sustancia que se disuelve (menor proporción); solvente es el medio que disuelve (mayor proporción).", ejemplo: "En agua salada, la sal es soluto y el agua es solvente." },
      { termino: "Molaridad (M)", definicion: "Moles de soluto disueltos por cada litro de solución (M = n / V_litros).", ejemplo: "0,5 mol en 0,5 L corresponde a 1 M." },
    ],
    microTramo: {
      titulo: "Concentración y diluciones",
      consigna: "En % m/m divide por la masa TOTAL de solución (soluto + solvente); en molaridad convierte siempre el volumen a litros; en diluciones aplica C1·V1 = C2·V2.",
      contenido: "Los electrolitos conducen electricidad en agua al formar iones; al subir la temperatura suele subir la solubilidad de sólidos pero bajar la de gases.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Porcentaje masa/masa",
      pasos: [
        "Disuelves 10 g de sal en 90 g de agua.",
        "Masa total de solución = 10 + 90 = 100 g.",
        "% m/m = (10 / 100) · 100 = 10 % m/m.",
      ],
      errorFrecuente: "Dividir la masa del soluto solo por la masa del solvente olvidando sumar ambos para obtener la solución total.",
    },
    tarjetas: [
      { frente: "¿Cómo afecta aumentar la temperatura a la solubilidad de un gas (como CO2) en agua?", reverso: "Disminuye su solubilidad: el gas escapa con mayor facilidad del líquido caliente." },
      { frente: "¿Qué fórmula relaciona concentración y volumen al diluir una solución agregando agua?", reverso: "C1 · V1 = C2 · V2." },
    ],
    diagnostico: {
      enunciado: "Se disuelven 25 g de azúcar en 75 g de agua. ¿Cuál es la concentración en % m/m?",
      alternativas: ["25 % m/m", "33,3 % m/m", "75 % m/m"],
      correcta: "a",
      explicacion: "Masa total de solución = 25 + 75 = 100 g; (25 / 100) · 100 = 25 % m/m.",
    },
    practica: [
      {
        enunciado: "¿Cuál es la molaridad (M) de una solución que contiene 1 mol de NaCl disuelto en 500 mL de solución?",
        alternativas: ["2 M", "0,5 M", "500 M"],
        correcta: "a",
        explicacion: "500 mL = 0,5 L; luego M = 1 mol / 0,5 L = 2 M.",
        pistas: ["Convierte 500 mL a litros dividiendo por 1000.", "Obtienes 0,5 L.", "Divide 1 mol entre 0,5 L = 2 M."],
      },
      {
        enunciado: "Si diluyes 100 mL de una solución 3 M agregando agua hasta completar 300 mL, ¿cuál es la nueva concentración?",
        alternativas: ["1 M", "9 M", "3 M"],
        correcta: "a",
        explicacion: "C1·V1 = C2·V2 -> 3 · 100 = C2 · 300 -> C2 = 300 / 300 = 1 M.",
        pistas: ["Aplica C1 · V1 = C2 · V2.", "3 · 100 = C2 · 300.", "Al triplicar el volumen, la concentración baja a un tercio: 1 M."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué una solución acuosa de cloruro de sodio (NaCl) conduce electricidad mientras el agua pura con azúcar no?",
        alternativas: [
          "Porque el NaCl se disocia en iones libres (electrolito) capaces de transportar corriente eléctrica.",
          "Porque el azúcar es un metal sólido.",
          "Porque el agua con sal no es una mezcla homogénea.",
        ],
        correcta: "a",
        explicacion: "La conductividad en disolución depende de la presencia de iones móviles.",
      },
      {
        enunciado: "El aire atmosférico (~78 % N2, ~21 % O2) y el bronce (cobre con estaño) son respectivamente ejemplos de soluciones:",
        alternativas: ["Gaseosa y sólida", "Líquida y gaseosa", "Ambas líquidas"],
        correcta: "a",
        explicacion: "Existen soluciones homogéneas en los tres estados físicos: sólido, líquido y gaseoso.",
      },
      {
        enunciado: "Una solución que contiene exactamente la cantidad máxima de soluto que el solvente puede disolver a esa temperatura se llama:",
        alternativas: ["Saturada", "Insaturada", "Electrolito débil"],
        correcta: "a",
        explicacion: "En el punto de saturación cualquier soluto adicional precipita sin disolverse.",
      },
    ],
  },
];
