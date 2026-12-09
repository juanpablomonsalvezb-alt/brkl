import type { Leccion3m } from "./tipos";

export const LECCIONES_3M_MATEMATICA: Leccion3m[] = [
  {
    oaId: "mat-3m-oa2",
    codigo: "OA 2",
    titulo: "Dispersión y Probabilidad Condicional",
    modulo: "Módulo 1 · Estadística y Probabilidad",
    objetivo: "Tomar decisiones en situaciones de incerteza usando medidas de dispersión y probabilidad condicional.",
    vocabulario: [
      { termino: "Desviación estándar", definicion: "Raíz cuadrada de la varianza; mide cuánto se dispersan los datos respecto a la media.", ejemplo: "Una máquina con desviación estándar de 1,4 mL es más pareja que una de 7,6 mL." },
      { termino: "Coeficiente de variación", definicion: "Cociente entre desviación estándar y promedio expresado en porcentaje.", ejemplo: "Sirve para comparar dispersión entre dos conjuntos con medias distintas." },
      { termino: "Probabilidad condicional", definicion: "Probabilidad de un evento A sabiendo que ocurrió B: P(A|B) = P(A y B) / P(B).", ejemplo: "En una tabla de doble entrada, se restringe el total solo a la fila o columna de B." }
    ],
    microTramo: {
      titulo: "Comparar variabilidad y restringir el universo",
      consigna: "Evalúa siempre promedio más dispersión, y ajusta el denominador cuando hay una condición.",
      contenido: "Dos grupos con igual promedio pueden comportarse de forma opuesta según su desviación estándar. En probabilidad condicional, el evento dado define el nuevo espacio muestral."
    },
    ejemplo: {
      titulo: "Calcular P(Robótica | Bicicleta) en tabla de contingencia",
      pasos: [
        "Ubica la fila de la condición conocida (Bicicleta: total 40).",
        "Identifica los casos favorables dentro de esa fila (Robótica y Bicicleta: 24).",
        "Divide 24 / 40 = 0,60 (60%)."
      ],
      errorFrecuente: "Dividir por el total general de la encuesta (100) en lugar del total del evento condicionante (40)."
    },
    tarjetas: [
      { frente: "Menor desviación estándar", reverso: "Datos más homogéneos y cercanos al promedio." },
      { frente: "P(A | B)", reverso: "P(A y B) dividido por P(B), con P(B) > 0." },
      { frente: "Eventos independientes", reverso: "Cuando P(A | B) = P(A), saber B no cambia la probabilidad de A." }
    ],
    diagnostico: {
      enunciado: "Dos cursos tienen promedio 5,8 en Matemática. El curso A tiene desviación estándar 0,3 y el curso B tiene 1,4. ¿Qué conclusión es correcta?",
      alternativas: ["Las notas del curso A son más homogéneas y cercanas al promedio.", "El curso B tiene necesariamente la nota máxima más baja.", "Ambos cursos tienen exactamente las mismas notas."],
      correcta: "a",
      explicacion: "Una desviación estándar menor indica menor dispersión respecto al promedio."
    },
    practica: [
      {
        enunciado: "En un curso de 50 estudiantes, 20 practican deporte y 8 de ellos además tocan un instrumento. Si eliges al azar a alguien que practica deporte, ¿cuál es la probabilidad de que toque un instrumento?",
        alternativas: ["8/20 = 40%", "8/50 = 16%", "20/50 = 40%"],
        correcta: "a",
        explicacion: "La condición restringe el universo a los 20 deportistas; 8 de ellos cumplen el segundo evento: 8/20 = 40%.",
        pistas: ["Identifica cuál es el evento que ya sabemos que ocurrió (practica deporte).", "Ese total (20) va en el denominador.", "Divide 8 entre 20 y expresa como porcentaje."]
      },
      {
        enunciado: "Si los datos de una muestra son 10, 10, 10 y 10, ¿cuánto vale su desviación estándar?",
        alternativas: ["0", "10", "40"],
        correcta: "a",
        explicacion: "No existe ninguna distancia entre los datos y el promedio (10), por lo que la varianza y la desviación estándar son 0.",
        pistas: ["Calcula primero el promedio: es 10.", "Resta el promedio a cada dato: todas las diferencias dan 0.", "La raíz cuadrada de 0 es 0."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué medida permite comparar la dispersión relativa de dos conjuntos que tienen medias y unidades diferentes?",
        alternativas: ["El coeficiente de variación (sigma / promedio).", "Únicamente el valor mínimo de cada conjunto.", "La suma total de los datos."],
        correcta: "a",
        explicacion: "El coeficiente de variación es adimensional y expresa la dispersión como porcentaje de la media."
      },
      {
        enunciado: "Si P(A) = 0,5, P(B) = 0,4 y P(A y B) = 0,2, ¿cuánto vale P(A | B)?",
        alternativas: ["0,5", "0,2", "0,8"],
        correcta: "a",
        explicacion: "P(A | B) = P(A y B) / P(B) = 0,2 / 0,4 = 0,5 (además confirma que A y B son independientes)."
      },
      {
        enunciado: "Si la varianza de un conjunto de tiempos en segundos es 16 s^2, ¿cuál es su desviación estándar?",
        alternativas: ["4 s", "8 s", "256 s"],
        correcta: "a",
        explicacion: "La desviación estándar es la raíz cuadrada de la varianza: raiz(16) = 4 s."
      }
    ]
  },
  {
    oaId: "mat-3m-oa3",
    codigo: "OA 3",
    titulo: "Modelos Exponenciales y Logarítmicos",
    modulo: "Módulo 1 · Funciones y Modelamiento",
    objetivo: "Aplicar modelos exponenciales y logarítmicos para describir fenómenos de crecimiento y decrecimiento.",
    vocabulario: [
      { termino: "Factor de crecimiento", definicion: "Base b > 1 en f(x) = a · b^x que multiplica el valor en cada período.", ejemplo: "Un alza del 20% por hora corresponde a b = 1,20." },
      { termino: "Decrecimiento exponencial", definicion: "Modelo con 0 < b < 1 donde la cantidad disminuye en porcentaje constante.", ejemplo: "Una pérdida del 15% por ciclo usa b = 0,85." },
      { termino: "Logaritmo", definicion: "Exponente al que se eleva la base b para obtener un número positivo y.", ejemplo: "log_2(8) = 3 porque 2^3 = 8." }
    ],
    microTramo: {
      titulo: "Exponencial y logaritmo como inversas",
      consigna: "Identifica valor inicial y base antes de proyectar o despejar el tiempo.",
      contenido: "El modelo f(t) = a · b^t proyecta valores multiplicativos; cuando la incógnita está en el exponente t, se aplican logaritmos usando log(M^t) = t · log(M)."
    },
    ejemplo: {
      titulo: "Despejar t en una duplicación",
      pasos: [
        "Plantea 200 = 100 · (1,1)^t y divide por 100 para obtener 2 = (1,1)^t.",
        "Aplica logaritmo en ambos lados: log(2) = t · log(1,1).",
        "Divide t = log(2) / log(1,1) ≈ 7,27 años."
      ],
      errorFrecuente: "Confundir un aumento del 20% con base b = 0,20 en lugar de b = 1,20."
    },
    tarjetas: [
      { frente: "Aumento del r%", reverso: "Factor b = 1 + r/100 (crecimiento)." },
      { frente: "Disminución del r%", reverso: "Factor b = 1 - r/100 (decrecimiento)." },
      { frente: "log_b(M^k)", reverso: "k · log_b(M), clave para despejar exponentes." }
    ],
    diagnostico: {
      enunciado: "Un medicamento disminuye su concentración en la sangre en un 25% cada hora. ¿Qué base b corresponde al modelo exponencial?",
      alternativas: ["b = 0,75", "b = 1,25", "b = 0,25"],
      correcta: "a",
      explicacion: "Si disminuye 25%, en cada hora permanece el 75% de la cantidad anterior: b = 1 - 0,25 = 0,75."
    },
    practica: [
      {
        enunciado: "Un cultivo parte con 300 bacterias y se duplica cada hora: P(t) = 300 · 2^t. ¿Cuántas bacterias habrá tras 4 horas?",
        alternativas: ["4.800", "2.400", "1.200"],
        correcta: "a",
        explicacion: "2^4 = 16, y 300 · 16 = 4.800 bacterias.",
        pistas: ["Sustituye t = 4 en el exponente.", "Calcula primero la potencia 2^4 = 16.", "Multiplica el resultado por el valor inicial 300."]
      },
      {
        enunciado: "¿Cuál es el valor de log_3(81)?",
        alternativas: ["4", "27", "3"],
        correcta: "a",
        explicacion: "3^4 = 81, por lo tanto log_3(81) = 4.",
        pistas: ["Pregúntate a qué exponente elevar 3 para llegar a 81.", "Prueba potencias de 3: 3^2 = 9, 3^3 = 27, 3^4 = 81.", "El exponente buscado es 4."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es el dominio matemático de la función f(x) = log_10(x)?",
        alternativas: ["Todos los números reales positivos (x > 0).", "Todos los números reales, incluidos negativos y cero.", "Solo los números enteros positivos."],
        correcta: "a",
        explicacion: "En los reales, el logaritmo solo está definido para argumentos estrictamente mayores que cero."
      },
      {
        enunciado: "En el modelo P(t) = 1.200 · (0,9)^t, ¿qué representa el número 1.200?",
        alternativas: ["La cantidad inicial cuando t = 0.", "El porcentaje de pérdida anual.", "El límite superior después de 10 años."],
        correcta: "a",
        explicacion: "Al evaluar t = 0, (0,9)^0 = 1, por lo que P(0) = 1.200."
      },
      {
        enunciado: "Al despejar t en 5^t = 20, ¿qué expresión es correcta?",
        alternativas: ["t = log(20) / log(5)", "t = 20 / 5", "t = log(20 - 5)"],
        correcta: "a",
        explicacion: "Aplicando logaritmo: t · log(5) = log(20), de donde t = log(20) / log(5)."
      }
    ]
  },
  {
    oaId: "mat-3m-oa4",
    codigo: "OA 4",
    titulo: "Relaciones Métricas en la Circunferencia",
    modulo: "Módulo 2 · Geometría Euclidiana",
    objetivo: "Resolver problemas de geometría euclidiana aplicando teoremas de ángulos, cuerdas, secantes y tangentes en la circunferencia.",
    vocabulario: [
      { termino: "Ángulo inscrito", definicion: "Ángulo con vértice sobre la circunferencia y lados cuerdas; mide la mitad del arco subtendido.", ejemplo: "Si el arco AB mide 80°, el ángulo inscrito ACB mide 40°." },
      { termino: "Teorema de las cuerdas", definicion: "Si dos cuerdas se cortan en P interior, PA · PB = PC · PD.", ejemplo: "Con tramos 4 y 9 en una cuerda y 6 en la otra, el cuarto tramo es 6." },
      { termino: "Tangente", definicion: "Recta que toca la circunferencia en un único punto y es perpendicular al radio en ese punto.", ejemplo: "El radio OT forma 90° con la recta tangente en T." }
    ],
    microTramo: {
      titulo: "Ángulos y productos de segmentos",
      consigna: "Identifica primero dónde está el vértice o el punto de intersección respecto a la circunferencia.",
      contenido: "Un ángulo inscrito mide la mitad del ángulo del centro sobre el mismo arco; en segmentos, las cuerdas interiores y las secantes o tangentes exteriores conservan productos exactos."
    },
    ejemplo: {
      titulo: "Aplicar el teorema de las cuerdas",
      pasos: [
        "Identifica el punto interior P donde se cruzan las dos cuerdas.",
        "Plantea PA · PB = PC · PD con los datos conocidos: 4 · 9 = 6 · x.",
        "Despeja x = 36 / 6 = 6."
      ],
      errorFrecuente: "En secantes exteriores, multiplicar el tramo exterior por el tramo interior en vez de por la secante completa."
    },
    tarjetas: [
      { frente: "Ángulo inscrito en un diámetro", reverso: "Siempre mide 90° (Teorema de Tales)." },
      { frente: "Teorema de las cuerdas", reverso: "PA · PB = PC · PD para dos cuerdas que se cruzan dentro." },
      { frente: "Tangente y secante exterior", reverso: "PT^2 = PA · PB (exterior por secante total)." }
    ],
    diagnostico: {
      enunciado: "Si un ángulo del centro AOB mide 130°, ¿cuánto mide un ángulo inscrito ACB que subtiende el mismo arco AB?",
      alternativas: ["65°", "130°", "260°"],
      correcta: "a",
      explicacion: "El ángulo inscrito mide siempre la mitad del ángulo del centro que subtiende el mismo arco: 130° / 2 = 65°."
    },
    practica: [
      {
        enunciado: "Dos cuerdas se cruzan en el punto P dentro de una circunferencia. En una cuerda los segmentos miden 3 cm y 8 cm; en la otra un segmento mide 4 cm. ¿Cuánto mide el otro segmento?",
        alternativas: ["6 cm", "7 cm", "12 cm"],
        correcta: "a",
        explicacion: "Por teorema de las cuerdas: 3 · 8 = 4 · x -> 24 = 4x -> x = 6 cm.",
        pistas: ["Aplica PA · PB = PC · PD.", "Multiplica los dos tramos conocidos de la primera cuerda: 3 · 8 = 24.", "Divide 24 por 4."]
      },
      {
        enunciado: "Desde un punto exterior P se traza una tangente PT de longitud 6 cm y una secante PAB cuyo tramo exterior PA mide 4 cm. ¿Cuánto mide la secante completa PB?",
        alternativas: ["9 cm", "5 cm", "10 cm"],
        correcta: "a",
        explicacion: "Por teorema tangente-secante: PT^2 = PA · PB -> 36 = 4 · PB -> PB = 9 cm.",
        pistas: ["Usa la relación PT^2 = PA · PB.", "Eleva al cuadrado la tangente: 6^2 = 36.", "Divide 36 por el segmento exterior 4."]
      }
    ],
    comprobacion: [
      {
        enunciado: "Un triángulo ABC está inscrito en una circunferencia y su lado AB es un diámetro. ¿Cuánto mide el ángulo en C?",
        alternativas: ["90°", "45°", "60°"],
        correcta: "a",
        explicacion: "El diámetro subtiende un arco de 180°, y el ángulo inscrito mide su mitad: 90°."
      },
      {
        enunciado: "¿Qué ángulo forma un radio con una recta tangente en el punto de tangencia?",
        alternativas: ["90°", "45°", "180°"],
        correcta: "a",
        explicacion: "Todo radio trazado hacia el punto de tangencia es perpendicular a la tangente."
      },
      {
        enunciado: "Dos secantes trazadas desde un punto exterior P intersectan arcos de 100° y 40°. ¿Cuánto mide el ángulo exterior en P?",
        alternativas: ["30°", "70°", "60°"],
        correcta: "a",
        explicacion: "El ángulo exterior equivale a la semidiferencia de los arcos: (100° - 40°) / 2 = 30°."
      }
    ]
  }
];
