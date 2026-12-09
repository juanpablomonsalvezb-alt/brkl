import type { Leccion4m } from "./tipos";

export const LECCIONES_4M_MATEMATICA: Leccion4m[] = [
  {
    oaId: "mat-4m-oa1",
    codigo: "OA 1",
    titulo: "Decisiones Financieras e Interés Compuesto",
    modulo: "Módulo 1 · Matemática Financiera y Probabilidad",
    objetivo: "Fundamentar decisiones financieras comparando interés simple, compuesto, CAE y costo total del crédito.",
    vocabulario: [
      { termino: "Interés compuesto", definicion: "Capitalización donde los intereses generados se suman al capital para el período siguiente.", ejemplo: "M = C · (1 + r)^n crece exponencialmente en el tiempo." },
      { termino: "CAE", definicion: "Carga Anual Equivalente: porcentaje anual que incluye tasa, seguros y gastos para comparar créditos.", ejemplo: "A igual monto y plazo, el crédito con menor CAE es más conveniente." },
      { termino: "Costo Total del Crédito (CTC)", definicion: "Suma total de dinero que terminarás pagando al completar todas las cuotas.", ejemplo: "Un crédito en 48 cuotas suele tener mayor CTC que uno en 12 cuotas." }
    ],
    microTramo: {
      titulo: "Ahorro, capitalización y comparación de créditos",
      consigna: "Compara siempre CAE y Costo Total del Crédito antes de elegir un financiamiento.",
      contenido: "Mientras el interés simple suma siempre lo mismo (M = C(1 + r·n)), el interés compuesto capitaliza intereses sobre intereses (M = C(1 + r)^n), multiplicando el efecto del tiempo."
    },
    ejemplo: {
      titulo: "Comparar $200.000 al 10% anual por 3 años",
      pasos: [
        "Interés simple: 200.000 · (1 + 0,10 · 3) = $260.000.",
        "Interés compuesto: 200.000 · (1,10)^3 = 200.000 · 1,331 = $266.200.",
        "Concluye que el compuesto supera al simple en $6.200 en 3 años y amplía la brecha con más tiempo."
      ],
      errorFrecuente: "Mezclar tasa anual con plazo en meses sin convertir ambos a la misma unidad temporal."
    },
    tarjetas: [
      { frente: "Interés simple", reverso: "M = C · (1 + r · n) (crecimiento lineal)." },
      { frente: "Interés compuesto", reverso: "M = C · (1 + r)^n (crecimiento exponencial)." },
      { frente: "Cómo comparar dos créditos", reverso: "A igual monto y plazo, elige el de menor CAE y menor CTC." }
    ],
    diagnostico: {
      enunciado: "Dos bancos ofrecen el mismo crédito de $1.000.000 a 24 cuotas. El Banco A tiene CAE 18% y el Banco B tiene CAE 23%. ¿Cuál conviene financieramente?",
      alternativas: ["El Banco A, porque una menor CAE a igual monto y plazo implica menor costo total.", "El Banco B, porque la CAE más alta indica mayores descuentos.", "Ambos cuestan exactamente lo mismo."],
      correcta: "a",
      explicacion: "La CAE sintetiza el costo real anual del crédito; menor CAE implica pagar menos en total."
    },
    practica: [
      {
        enunciado: "Se depositan $100.000 al 10% anual con interés compuesto durante 2 años. ¿Cuál es el monto final?",
        alternativas: ["$121.000", "$120.000", "$110.000"],
        correcta: "a",
        explicacion: "M = 100.000 · (1,10)^2 = 100.000 · 1,21 = $121.000.",
        pistas: ["Aplica M = C · (1 + r)^n.", "Con r = 0,10 y n = 2, calcula (1,10)^2 = 1,21.", "Multiplica 100.000 por 1,21."]
      },
      {
        enunciado: "¿Qué ocurre generalmente con el Costo Total del Crédito (CTC) si pides el mismo monto en 48 cuotas en lugar de 12 cuotas?",
        alternativas: ["La cuota mensual baja, pero el Costo Total del Crédito aumenta significativamente.", "El Costo Total del Crédito disminuye a la mitad.", "No cambia ni la cuota ni el total pagado."],
        correcta: "a",
        explicacion: "Pagar durante más meses acumula más intereses y seguros, elevando el monto total desembolsado.",
        pistas: ["Más tiempo de deuda significa más períodos pagando intereses.", "Una cuota pequeña no siempre significa un crédito barato.", "Compara siempre el CTC total."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es la diferencia esencial entre interés simple e interés compuesto?",
        alternativas: ["En el compuesto los intereses se capitalizan y generan nuevos intereses en períodos siguientes.", "En el simple se cobra el doble de impuestos.", "En el compuesto nunca depende del tiempo."],
        correcta: "a",
        explicacion: "La capitalización sucesiva de intereses es lo que produce el crecimiento exponencial del interés compuesto."
      },
      {
        enunciado: "Si un ahorro de $500.000 rinde 5% de interés simple anual durante 4 años, ¿cuánto interés total genera?",
        alternativas: ["$100.000", "$25.000", "$200.000"],
        correcta: "a",
        explicacion: "Interés simple I = C · r · n = 500.000 · 0,05 · 4 = $100.000."
      },
      {
        enunciado: "¿Qué indicador incluye tanto la tasa de interés como los seguros y comisiones asociadas a un crédito en Chile?",
        alternativas: ["La Carga Anual Equivalente (CAE).", "Únicamente el sueldo mínimo.", "El índice de precios de exportación."],
        correcta: "a",
        explicacion: "La CAE fue creada precisamente para comparar el costo integral anual entre distintas ofertas."
      }
    ]
  },
  {
    oaId: "mat-4m-oa2",
    codigo: "OA 2",
    titulo: "Distribuciones de Probabilidad y Decisiones",
    modulo: "Módulo 1 · Matemática Financiera y Probabilidad",
    objetivo: "Fundamentar decisiones bajo incerteza usando esperanza matemática, distribución binomial y distribución normal.",
    vocabulario: [
      { termino: "Esperanza matemática E(X)", definicion: "Valor promedio teórico esperado al repetir muchas veces un experimento aleatorio.", ejemplo: "E(X) = suma de cada valor posible por su probabilidad." },
      { termino: "Distribución binomial", definicion: "Modelo para contar éxitos en n ensayos independientes con probabilidad fija p.", ejemplo: "Número de respuestas correctas al azar en un test de n preguntas." },
      { termino: "Distribución normal", definicion: "Distribución continua en forma de campana simétrica definida por media mu y desviación sigma.", ejemplo: "Aproximadamente 68% de los datos cae dentro de una desviación estándar de la media." }
    ],
    microTramo: {
      titulo: "Esperanza, binomial y regla empírica normal",
      consigna: "Identifica si la variable es discreta (binomial) o continua simétrica (normal).",
      contenido: "El valor esperado evalúa decisiones de riesgo, la binomial modela éxitos en ensayos independientes y la normal concentra ~68%, ~95% y ~99,7% de los datos a 1, 2 y 3 desviaciones estándar."
    },
    ejemplo: {
      titulo: "Calcular valor esperado de una rifa",
      pasos: [
        "Multiplica cada premio por su probabilidad: 6.000 · 0,10 + 0 · 0,90.",
        "Obtén E(X) = $600 por boleto.",
        "Resta el costo del boleto ($1.000) para hallar la ganancia neta esperada (-$400)."
      ],
      errorFrecuente: "Pensar que la esperanza matemática debe coincidir con uno de los resultados posibles en un solo intento."
    },
    tarjetas: [
      { frente: "Regla empírica normal", reverso: "~68% en ±1 sigma, ~95% en ±2 sigma, ~99,7% en ±3 sigma." },
      { frente: "Condiciones de Binomial B(n, p)", reverso: "n ensayos independientes, dos resultados posibles y probabilidad p constante." },
      { frente: "Puntaje Z estandarizado", reverso: "Z = (X - mu) / sigma mide cuántas desviaciones está X de la media." }
    ],
    diagnostico: {
      enunciado: "En una distribución normal con media 50 y desviación estándar 5, ¿aproximadamente qué porcentaje de los datos se encuentra entre 45 y 55?",
      alternativas: ["68%", "95%", "25%"],
      correcta: "a",
      explicacion: "El intervalo [45, 55] corresponde exactamente a [mu - sigma, mu + sigma], que concentra alrededor del 68%."
    },
    practica: [
      {
        enunciado: "Un juego ofrece ganar $2.000 con probabilidad 0,25 y $0 con probabilidad 0,75. ¿Cuál es el valor esperado E(X)?",
        alternativas: ["$500", "$1.000", "$250"],
        correcta: "a",
        explicacion: "E(X) = 2.000 · 0,25 + 0 · 0,75 = $500.",
        pistas: ["Multiplica cada monto por su probabilidad.", "2.000 · 0,25 equivale a un cuarto de 2.000.", "Suma ambos productos."]
      },
      {
        enunciado: "¿Cuál de estas situaciones se modela correctamente con una distribución binomial B(n, p)?",
        alternativas: ["Contar cuántas caras salen al lanzar 10 veces una moneda equilibrada.", "Medir la estatura exacta en centímetros de 100 personas.", "Registrar la temperatura continua del aire cada segundo."],
        correcta: "a",
        explicacion: "Tiene n = 10 ensayos independientes, dos resultados (cara/sello) y probabilidad constante p = 0,5.",
        pistas: ["La binomial cuenta éxitos en ensayos discretos e independientes.", "Estatura y temperatura son variables continuas.", "Cada lanzamiento de moneda mantiene p = 0,5."]
      }
    ],
    comprobacion: [
      {
        enunciado: "En una curva normal con media 100 y desviación estándar 10, ¿qué puntaje Z corresponde a un dato X = 120?",
        alternativas: ["Z = 2", "Z = 20", "Z = -2"],
        correcta: "a",
        explicacion: "Z = (120 - 100) / 10 = 20 / 10 = 2 desviaciones estándar sobre la media."
      },
      {
        enunciado: "¿Qué porcentaje aproximado de datos de una distribución normal cae por encima de la media mu?",
        alternativas: ["50%", "68%", "95%"],
        correcta: "a",
        explicacion: "Por simetría de la campana normal, exactamente la mitad (50%) se ubica sobre la media."
      },
      {
        enunciado: "En una distribución binomial B(n, p), ¿cuál es su media (esperanza de éxitos)?",
        alternativas: ["n · p", "n / p", "n + p"],
        correcta: "a",
        explicacion: "La esperanza de una binomial B(n, p) es mu = n · p (por ejemplo, en 100 lanzamientos con p = 0,5 se esperan 50 caras)."
      }
    ]
  },
  {
    oaId: "mat-4m-oa3",
    codigo: "OA 3",
    titulo: "Modelos de Crecimiento, Decrecimiento y Periodicidad",
    modulo: "Módulo 2 · Modelamiento con Funciones",
    objetivo: "Construir e interpretar modelos funcionales de crecimiento, decrecimiento y periodicidad usando funciones potencia, exponenciales y sinusoidales.",
    vocabulario: [
      { termino: "Amplitud (A)", definicion: "Mitad de la distancia entre el valor máximo y el mínimo de una función periódica.", ejemplo: "Si la marea oscila entre 1 m y 5 m, la amplitud es (5 - 1)/2 = 2 m." },
      { termino: "Período (T)", definicion: "Duración o longitud necesaria para que una función periódica complete un ciclo.", ejemplo: "En f(t) = A·sen(B·t) + D, el período es T = 2·pi / B." },
      { termino: "Línea media (D)", definicion: "Valor central alrededor del cual oscila una función sinusoidal.", ejemplo: "D = (máximo + mínimo) / 2." }
    ],
    microTramo: {
      titulo: "Leer e interpretar modelos periódicos",
      consigna: "Extrae máximo, mínimo, amplitud, línea media y período a partir de la expresión o del fenómeno.",
      contenido: "En modelos sinusoidales f(t) = A·sen(B·t) + D, el máximo es D + A, el mínimo es D - A y el período es T = 2·pi / B, permitiendo modelar mareas, estaciones y ondas."
    },
    ejemplo: {
      titulo: "Modelar una marea entre 1 m y 5 m cada 12 horas",
      pasos: [
        "Calcula línea media D = (5 + 1)/2 = 3 m y amplitud A = (5 - 1)/2 = 2 m.",
        "Calcula B = 2·pi / 12 = pi / 6.",
        "Arma el modelo h(t) = 2·sen((pi/6)·t) + 3."
      ],
      errorFrecuente: "Confundir la amplitud A con la distancia total entre máximo y mínimo (que es 2A)."
    },
    tarjetas: [
      { frente: "Amplitud A", reverso: "(Máximo - Mínimo) / 2." },
      { frente: "Línea media D", reverso: "(Máximo + Mínimo) / 2." },
      { frente: "Período T", reverso: "T = 2·pi / B (para B > 0)." }
    ],
    diagnostico: {
      enunciado: "En el modelo de temperatura T(t) = 6·sen((pi/12)·t) + 18, ¿cuál es la temperatura máxima que alcanza?",
      alternativas: ["24 °C", "18 °C", "12 °C"],
      correcta: "a",
      explicacion: "El máximo de una función sinusoidal es D + A = 18 + 6 = 24 °C."
    },
    practica: [
      {
        enunciado: "Una rueda de la fortuna tiene altura mínima de 2 m y altura máxima de 22 m. ¿Cuánto valen su amplitud A y su línea media D?",
        alternativas: ["A = 10 m y D = 12 m", "A = 20 m y D = 12 m", "A = 12 m y D = 10 m"],
        correcta: "a",
        explicacion: "D = (22 + 2)/2 = 12 m y A = (22 - 2)/2 = 10 m.",
        pistas: ["Suma máximo y mínimo y divide por 2 para hallar D.", "Resta máximo menos mínimo y divide por 2 para hallar A.", "Verifica: D + A = 22 y D - A = 2."]
      },
      {
        enunciado: "¿Cuál es el período T de la función f(t) = 4·sen((pi/6)·t) + 10?",
        alternativas: ["12", "6", "4"],
        correcta: "a",
        explicacion: "T = 2·pi / B = 2·pi / (pi/6) = 12.",
        pistas: ["Identifica B = pi/6 que multiplica a t.", "Aplica la fórmula T = 2·pi / B.", "Simplifica pi en numerador y denominador."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué fenómeno se modela mejor con una función periódica sinusoidal?",
        alternativas: ["La variación de las horas de luz solar a lo largo de los 12 meses del año.", "El precio total al comprar x cuadernos idénticos.", "El área de un cuadrado en función de su lado."],
        correcta: "a",
        explicacion: "Las horas de luz repiten un ciclo regular anual entre solsticios, propio de una función periódica."
      },
      {
        enunciado: "En f(t) = 3·cos(2·pi·t) + 7, ¿cuál es el valor mínimo que toma la función?",
        alternativas: ["4", "7", "10"],
        correcta: "a",
        explicacion: "El mínimo ocurre cuando cos = -1: D - A = 7 - 3 = 4."
      },
      {
        enunciado: "En una función potencia f(x) = a·x^2 con a > 0, si se duplica el valor de x, ¿qué ocurre con f(x)?",
        alternativas: ["Se cuadruplica (multiplica por 4).", "Se duplica (multiplica por 2).", "Permanece constante."],
        correcta: "a",
        explicacion: "a·(2x)^2 = 4·a·x^2, propio del crecimiento cuadrático."
      }
    ]
  }
];
