import type { Leccion8b } from "./tipos";

export const LECCIONES_8B_MATEMATICA: Leccion8b[] = [
  {
    oaId: "mat-8b-oa1",
    codigo: "OA 1",
    titulo: "Multiplicación y división de enteros",
    modulo: "Módulo 1 · Números",
    objetivo: "Multiplicar y dividir números enteros aplicando la regla de los signos en contextos reales.",
    vocabulario: [
      { termino: "Regla de los signos", definicion: "Signos iguales dan resultado positivo; signos distintos dan negativo.", ejemplo: "(-4) × (-3) = 12" },
      { termino: "Valor absoluto", definicion: "Distancia de un entero al cero, siempre mayor o igual a cero.", ejemplo: "|-9| = 9" },
    ],
    microTramo: {
      titulo: "Signo del producto y cociente",
      consigna: "Cuenta cuántos factores negativos hay antes de escribir el resultado.",
      contenido: "Si la cantidad de factores negativos es par el producto es positivo; si es impar, es negativo.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Operación combinada en Z",
      pasos: ["(-36) ÷ 4 - (-5) × 3", "-9 - (-15) = -9 + 15", "Resultado: 6"],
      errorFrecuente: "Aplicar la regla de signos de la multiplicación a una suma como (-4) + (-6).",
    },
    tarjetas: [
      { frente: "¿Qué signo tiene (-2) × (-3) × (-4)?", reverso: "Negativo (-24), porque hay 3 factores negativos (impar)." },
      { frente: "¿Cuánto vale 0 ÷ (-8)?", reverso: "0 (pero (-8) ÷ 0 no existe)." },
    ],
    diagnostico: {
      enunciado: "Un termómetro en la cordillera baja 3 °C cada hora durante 5 horas. ¿Cuál es la variación total?",
      alternativas: ["-8 °C", "-15 °C", "+15 °C"],
      correcta: "b",
      explicacion: "5 × (-3) = -15 °C (signos distintos entregan producto negativo).",
    },
    practica: [
      {
        enunciado: "Calcula (-2) × 4 × (-3) × (-5):",
        alternativas: ["-120", "120", "-60"],
        correcta: "a",
        explicacion: "Hay 3 factores negativos (impar -> negativo) y 2 × 4 × 3 × 5 = 120.",
        pistas: ["Multiplica primero las magnitudes.", "Cuenta cuántos signos negativos hay.", "Cantidad impar de negativos da signo menos."],
      },
      {
        enunciado: "Calcula (-108) ÷ (-9):",
        alternativas: ["-12", "-9", "12"],
        correcta: "c",
        explicacion: "108 ÷ 9 = 12 y signos iguales entregan cociente positivo.",
        pistas: ["Divide 108 entre 9.", "Observa que ambos números son negativos.", "Negativo dividido por negativo es positivo."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Evalúa (-20) ÷ (-5) × (-2):",
        alternativas: ["-8", "8", "-2"],
        correcta: "a",
        explicacion: "De izquierda a derecha: (-20) ÷ (-5) = 4, y 4 × (-2) = -8.",
      },
      {
        enunciado: "Seis cursos reparten por igual un saldo negativo de -$48 000. ¿Cuánto corresponde a cada curso?",
        alternativas: ["+$8 000", "-$8 000", "-$6 000"],
        correcta: "b",
        explicacion: "(-48 000) ÷ 6 = -8 000.",
      },
      {
        enunciado: "Evalúa (-36) ÷ 4 - (-5) × 3 + 7:",
        alternativas: ["-17", "-1", "13"],
        correcta: "c",
        explicacion: "-9 - (-15) + 7 = -9 + 15 + 7 = 13.",
      },
    ],
  },
  {
    oaId: "mat-8b-oa2",
    codigo: "OA 2",
    titulo: "Multiplicación y división de racionales",
    modulo: "Módulo 1 · Números",
    objetivo: "Operar multiplicaciones y divisiones con fracciones y decimales positivos y negativos.",
    vocabulario: [
      { termino: "Inverso multiplicativo", definicion: "Racional que al multiplicarse por el original entrega +1.", ejemplo: "El inverso de -3/4 es -4/3." },
      { termino: "Decimal periódico", definicion: "Decimal con cifra(s) que se repiten infinitamente; debe pasarse a fracción.", ejemplo: "0,333... = 1/3" },
    ],
    microTramo: {
      titulo: "Unificar formatos en Q",
      consigna: "Pasa decimales periódicos y números mixtos a fracción antes de operar.",
      contenido: "Dividir por un racional equivale a multiplicar por su recíproco conservando el signo.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · División de fracciones con signo",
      pasos: ["(-9/10) ÷ (3/5) = (-9/10) × (5/3)", "Simplifica 9 con 3 y 5 con 10", "Resultado: -3/2 = -1,5"],
      errorFrecuente: "Redondear 0,333... a 0,3 antes de multiplicar en vez de usar 1/3.",
    },
    tarjetas: [
      { frente: "¿Cuál es el inverso multiplicativo de -2/5?", reverso: "-5/2 (conserva el signo negativo)." },
      { frente: "¿Qué fracción representa -2 1/4?", reverso: "-9/4." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es el resultado exacto de (-6/25) × (-15/8)?",
      alternativas: ["-9/20", "9/20", "3/10"],
      correcta: "b",
      explicacion: "Signos iguales dan positivo; simplificando queda (3 × 3)/(5 × 4) = 9/20.",
    },
    practica: [
      {
        enunciado: "Calcula (-4,5) ÷ (-0,15):",
        alternativas: ["30", "-30", "3"],
        correcta: "a",
        explicacion: "Amplificando por 100 queda (-450) ÷ (-15) = +30.",
        pistas: ["Multiplica dividendo y divisor por 100.", "Divide 450 entre 15.", "Negativo entre negativo da positivo."],
      },
      {
        enunciado: "Un estanque pierde 3/4 de litro por minuto. ¿En cuántos minutos pierde 10,5 litros?",
        alternativas: ["7 minutos", "8 minutos", "14 minutos"],
        correcta: "c",
        explicacion: "(21/2) ÷ (3/4) = (21/2) × (4/3) = 7 × 2 = 14 minutos.",
        pistas: ["Escribe 10,5 como fracción: 21/2.", "Divide 21/2 entre 3/4 invirtiendo la segunda fracción.", "Simplifica 21 con 3 y 4 con 2."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Calcula (-2,4) × 0,35:",
        alternativas: ["-0,84", "0,84", "-8,4"],
        correcta: "a",
        explicacion: "24 × 35 = 840; con 3 decimales y signos distintos da -0,84.",
      },
      {
        enunciado: "¿Cuál es la fracción impropia equivalente a -1 3/5?",
        alternativas: ["-2/5", "-8/5", "8/5"],
        correcta: "b",
        explicacion: "Se calcula -(1 × 5 + 3)/5 = -8/5.",
      },
      {
        enunciado: "Calcula (-1,2) × (5/6) ÷ (-1/4):",
        alternativas: ["-4", "1", "4"],
        correcta: "c",
        explicacion: "(-6/5) × (5/6) = -1; luego (-1) ÷ (-1/4) = +4.",
      },
    ],
  },
  {
    oaId: "mat-8b-oa3",
    codigo: "OA 3",
    titulo: "Multiplicación y división de potencias",
    modulo: "Módulo 1 · Números",
    objetivo: "Aplicar propiedades de multiplicación, división y potencia de una potencia con base y exponente natural.",
    vocabulario: [
      { termino: "Igual base", definicion: "En producto se suman exponentes; en división se restan.", ejemplo: "4² × 4³ = 4⁵" },
      { termino: "Potencia de potencia", definicion: "Se conserva la base y se multiplican los exponentes.", ejemplo: "(2³)² = 2⁶" },
    ],
    microTramo: {
      titulo: "Identificar qué se repite",
      consigna: "Comprueba si coincide la base o el exponente antes de aplicar una propiedad.",
      contenido: "Si coincide la base operas exponentes; si coincide el exponente operas bases.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Simplificar antes de elevar",
      pasos: ["24³ ÷ 8³ tiene igual exponente 3", "Agrupa bases: (24 ÷ 8)³", "Resultado: 3³ = 27"],
      errorFrecuente: "Sumar exponentes en una suma de potencias (2³ + 2² no es 2⁵, es 8 + 4 = 12).",
    },
    tarjetas: [
      { frente: "¿Cuánto vale 9⁰?", reverso: "1 (toda base natural distinta de cero elevada a 0 vale 1)." },
      { frente: "¿Cómo se reduce (3²)³?", reverso: "3⁶ (se multiplican los exponentes 2 × 3)." },
    ],
    diagnostico: {
      enunciado: "¿A qué potencia única equivale 5² × 5³?",
      alternativas: ["25⁵", "5⁵", "5⁶"],
      correcta: "b",
      explicacion: "Al multiplicar potencias de igual base se conserva la base y se suman los exponentes: 5²⁺³ = 5⁵.",
    },
    practica: [
      {
        enunciado: "Calcula 2³ × 5³ usando la propiedad de igual exponente:",
        alternativas: ["1 000", "30", "100"],
        correcta: "a",
        explicacion: "(2 × 5)³ = 10³ = 1 000.",
        pistas: ["Ambas potencias tienen exponente 3.", "Multiplica las bases 2 y 5.", "Calcula 10 elevado a 3."],
      },
      {
        enunciado: "Calcula 24³ ÷ 8³:",
        alternativas: ["9", "16", "27"],
        correcta: "c",
        explicacion: "(24 ÷ 8)³ = 3³ = 27.",
        pistas: ["Observa que comparten el exponente 3.", "Divide primero 24 entre 8.", "Eleva el resultado a 3."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es el valor de 2³ + 2²?",
        alternativas: ["12", "32", "64"],
        correcta: "a",
        explicacion: "En suma se calcula cada potencia aparte: 8 + 4 = 12.",
      },
      {
        enunciado: "¿Qué potencia representa (4²)³?",
        alternativas: ["4⁵", "4⁶", "12²"],
        correcta: "b",
        explicacion: "En potencia de potencia se multiplican exponentes: 2 × 3 = 6.",
      },
      {
        enunciado: "Al dividir 7⁵ ÷ 7⁵ se obtiene:",
        alternativas: ["0", "7", "1"],
        correcta: "c",
        explicacion: "7⁵⁻⁵ = 7⁰ = 1.",
      },
    ],
  },
  {
    oaId: "mat-8b-oa4",
    codigo: "OA 4",
    titulo: "Raíces cuadradas de números naturales",
    modulo: "Módulo 1 · Números",
    objetivo: "Calcular raíces cuadradas exactas, estimar raíces no exactas y resolver problemas de áreas y perímetros.",
    vocabulario: [
      { termino: "Cuadrado perfecto", definicion: "Número natural igual al cuadrado de otro natural.", ejemplo: "144 = 12²" },
      { termino: "Acotar una raíz", definicion: "Ubicar √N entre dos naturales consecutivos usando cuadrados vecinos.", ejemplo: "7 < √52 < 8" },
    ],
    microTramo: {
      titulo: "Del área al lado",
      consigna: "Recuerda que la raíz cuadrada deshace elevar al cuadrado, no divide por 2.",
      contenido: "Para transformar un rectángulo en cuadrado de igual área, calcula b × h y extrae √(b × h).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Rectángulo a cuadrado equivalente",
      pasos: ["Rectángulo de 18 m × 8 m -> área = 144 m²", "Lado del cuadrado equivalente: √144 = 12 m", "Perímetro del cuadrado: 4 × 12 = 48 m"],
      errorFrecuente: "Separar √(9 + 16) en √9 + √16 (da 7, cuando lo correcto es √25 = 5).",
    },
    tarjetas: [
      { frente: "¿Entre qué dos enteros consecutivos está √75?", reverso: "Entre 8 (8² = 64) y 9 (9² = 81)." },
      { frente: "¿Cuánto vale √225?", reverso: "15 (porque 15 × 15 = 225)." },
    ],
    diagnostico: {
      enunciado: "Una cancha cuadrada tiene 225 m² de área. ¿Cuál es su perímetro?",
      alternativas: ["15 m", "60 m", "450 m"],
      correcta: "b",
      explicacion: "El lado mide √225 = 15 m, por lo que su perímetro es 4 × 15 = 60 m.",
    },
    practica: [
      {
        enunciado: "¿Cuál es la mejor estimación con un decimal para √52?",
        alternativas: ["7,2", "7,8", "6,9"],
        correcta: "a",
        explicacion: "7,2² = 51,84 (muy cercano a 52), mientras 7,3² = 53,29.",
        pistas: ["52 está entre 49 y 64.", "Está mucho más cerca de 49 que de 64.", "Prueba 7,2 × 7,2."],
      },
      {
        enunciado: "Un rectángulo mide 27 cm por 3 cm. ¿Cuánto mide el lado de un cuadrado de igual área?",
        alternativas: ["15 cm", "30 cm", "9 cm"],
        correcta: "c",
        explicacion: "Área = 27 × 3 = 81 cm²; lado del cuadrado = √81 = 9 cm.",
        pistas: ["Calcula primero el área del rectángulo.", "27 × 3 = 81.", "Extrae la raíz cuadrada de 81."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Calcula √(36 + 64):",
        alternativas: ["10", "14", "50"],
        correcta: "a",
        explicacion: "Primero se suma dentro de la raíz: √100 = 10.",
      },
      {
        enunciado: "Calcula √900:",
        alternativas: ["450", "30", "90"],
        correcta: "b",
        explicacion: "30 × 30 = 900 (o √9 × √100 = 3 × 10 = 30).",
      },
      {
        enunciado: "Un patio cuadrado usa 196 baldosas cuadradas de 0,5 m de lado. ¿Cuánto mide el lado del patio?",
        alternativas: ["14 m", "98 m", "7 m"],
        correcta: "c",
        explicacion: "√196 = 14 baldosas por lado; 14 × 0,5 m = 7 m.",
      },
    ],
  },
  {
    oaId: "mat-8b-oa8",
    codigo: "OA 8",
    titulo: "Ecuaciones lineales en Q",
    modulo: "Módulo 2 · Álgebra y funciones",
    objetivo: "Modelar y resolver ecuaciones lineales con paréntesis, coeficientes racionales e incógnita en ambos lados.",
    vocabulario: [
      { termino: "Ecuación lineal", definicion: "Igualdad con una incógnita elevada a exponente 1.", ejemplo: "5x - 9 = 2x + 12" },
      { termino: "Verificación", definicion: "Sustituir la solución hallada en la ecuación original para comprobar igualdad.", ejemplo: "3(-5) - 7 = -22" },
    ],
    microTramo: {
      titulo: "Despeje sin errores",
      consigna: "Aplica operaciones inversas a ambos lados y verifica siempre.",
      contenido: "Con fracciones multiplica todos los términos por el m.c.m. para trabajar con enteros.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Paréntesis con signo negativo",
      pasos: ["-2(x - 6) = 10 -> -2x + 12 = 10", "-2x = -2", "x = 1"],
      errorFrecuente: "Olvidar multiplicar el segundo término dentro del paréntesis al distribuir.",
    },
    tarjetas: [
      { frente: "¿Qué se hace primero en x/2 + 1/3 = 5/6?", reverso: "Multiplicar todos los términos por 6 (m.c.m.) para obtener 3x + 2 = 5." },
      { frente: "¿Cómo despejas -3x = 12?", reverso: "Dividiendo ambos lados por -3: x = -4." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es la solución de 3x - 7 = -22?",
      alternativas: ["x = -9", "x = -5", "x = 5"],
      correcta: "b",
      explicacion: "3x = -22 + 7 = -15, luego x = -15 ÷ 3 = -5.",
    },
    practica: [
      {
        enunciado: "Resuelve 5x - 9 = 2x + 12:",
        alternativas: ["x = 7", "x = 1", "x = 3"],
        correcta: "a",
        explicacion: "3x = 21, por lo tanto x = 7.",
        pistas: ["Resta 2x a ambos lados.", "Suma 9 a ambos lados.", "Divide 21 entre 3."],
      },
      {
        enunciado: "Resuelve x/4 + 5 = 2:",
        alternativas: ["x = 28", "x = -3", "x = -12"],
        correcta: "c",
        explicacion: "x/4 = -3, entonces x = -3 × 4 = -12.",
        pistas: ["Resta 5 a ambos lados.", "Queda x/4 = -3.", "Multiplica por 4."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Resuelve -2(x - 6) = 10:",
        alternativas: ["x = 1", "x = 11", "x = -1"],
        correcta: "a",
        explicacion: "-2x + 12 = 10 -> -2x = -2 -> x = 1.",
      },
      {
        enunciado: "Plan A cobra $6 000 + $150 por minuto y Plan B cobra $9 000 + $100 por minuto. ¿Con cuántos minutos cuestan igual?",
        alternativas: ["30 minutos", "60 minutos", "90 minutos"],
        correcta: "b",
        explicacion: "6 000 + 150x = 9 000 + 100x -> 50x = 3 000 -> x = 60.",
      },
      {
        enunciado: "Resuelve x/2 + 1/3 = 5/6:",
        alternativas: ["x = 2", "x = 1/2", "x = 1"],
        correcta: "c",
        explicacion: "Multiplicando por 6: 3x + 2 = 5 -> 3x = 3 -> x = 1.",
      },
    ],
  },
  {
    oaId: "mat-8b-oa10",
    codigo: "OA 10",
    titulo: "Función afín y cambio constante",
    modulo: "Módulo 2 · Álgebra y funciones",
    objetivo: "Comprender, graficar y modelar funciones afines f(x) = mx + c, su pendiente, traslación e interés simple.",
    vocabulario: [
      { termino: "Pendiente (m)", definicion: "Razón de cambio constante Δy / Δx que indica inclinación.", ejemplo: "m = (11 - 5)/(4 - 1) = 2" },
      { termino: "Coeficiente de posición", definicion: "Valor c donde la recta corta al eje Y en (0, c).", ejemplo: "En f(x) = 2x + 3, c = 3." },
    ],
    microTramo: {
      titulo: "Lineal vs. afín",
      consigna: "Revisa si la recta pasa por (0, 0) o tiene un valor inicial c distinto de cero.",
      contenido: "Sumar c traslada verticalmente y = mx; el interés simple crece como función afín del tiempo.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Recta por dos puntos",
      pasos: ["A(1, 5) y B(4, 11) -> m = (11 - 5)/(4 - 1) = 2", "5 = 2(1) + c -> c = 3", "f(x) = 2x + 3"],
      errorFrecuente: "Creer que en f(x) = 5 - 2x la pendiente es 5 en vez de -2.",
    },
    tarjetas: [
      { frente: "¿Dónde corta al eje Y la función f(x) = -4x + 7?", reverso: "En (0, 7)." },
      { frente: "¿Cuándo es decreciente una función afín?", reverso: "Cuando su pendiente m es negativa (m < 0)." },
    ],
    diagnostico: {
      enunciado: "En la función afín f(x) = 5 - 2x, ¿cuáles son su pendiente y su coeficiente de posición?",
      alternativas: ["m = 5 y c = -2", "m = -2 y c = 5", "m = 2 y c = 5"],
      correcta: "b",
      explicacion: "La pendiente es el coeficiente que multiplica a x (-2) y el término libre es c = 5.",
    },
    practica: [
      {
        enunciado: "¿Cuál es la pendiente de la recta que pasa por (1, 5) y (4, 11)?",
        alternativas: ["2", "3", "6"],
        correcta: "a",
        explicacion: "m = (11 - 5) ÷ (4 - 1) = 6 ÷ 3 = 2.",
        pistas: ["Resta las coordenadas y: 11 - 5.", "Resta las coordenadas x: 4 - 1.", "Divide el cambio vertical por el horizontal."],
      },
      {
        enunciado: "Un despacho cobra $2 500 fijos más $800 por kilómetro. ¿Cuánto cuesta un envío de 12 km?",
        alternativas: ["$9 600", "$10 500", "$12 100"],
        correcta: "c",
        explicacion: "C(12) = 800(12) + 2 500 = 9 600 + 2 500 = $12 100.",
        pistas: ["Multiplica 800 por 12.", "Suma el cargo fijo de 2 500.", "9 600 + 2 500 = 12 100."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué punto pertenece al gráfico de f(x) = -3x + 10?",
        alternativas: ["(2, 4)", "(2, 16)", "(5, -3)"],
        correcta: "a",
        explicacion: "f(2) = -3(2) + 10 = 4, por lo tanto (2, 4) pertenece a la recta.",
      },
      {
        enunciado: "Ahorras $100 000 al 4 % de interés simple anual. ¿Cuánto monto total tendrás en 5 años?",
        alternativas: ["$104 000", "$120 000", "$140 000"],
        correcta: "b",
        explicacion: "Ganas $4 000 por año; en 5 años son $20 000 más los $100 000 iniciales = $120 000.",
      },
      {
        enunciado: "Si un estanque parte con 200 L y baja 15 L por minuto, ¿cuándo quedan 80 L?",
        alternativas: ["En 5 minutos", "En 12 minutos", "En 8 minutos"],
        correcta: "c",
        explicacion: "-15x + 200 = 80 -> -15x = -120 -> x = 8 minutos.",
      },
    ],
  },
  {
    oaId: "mat-8b-oa12",
    codigo: "OA 12",
    titulo: "Teorema de Pitágoras",
    modulo: "Módulo 2 · Geometría",
    objetivo: "Explicar el teorema de Pitágoras y aplicarlo para hallar hipotenusas, catetos y distancias en 2D y 3D.",
    vocabulario: [
      { termino: "Hipotenusa", definicion: "Lado opuesto al ángulo recto en un triángulo rectángulo; es siempre el mayor.", ejemplo: "c = 5 en (3, 4, 5)" },
      { termino: "Catetos", definicion: "Los dos lados que forman el ángulo de 90°.", ejemplo: "a = 3 y b = 4" },
    ],
    microTramo: {
      titulo: "Sumar o restar cuadrados",
      consigna: "Identifica primero si la incógnita es la hipotenusa o un cateto.",
      contenido: "Hipotenusa: c = √(a² + b²). Cateto: a = √(c² - b²).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Hallar un cateto",
      pasos: ["Escalera c = 13 m, base b = 5 m", "a² = 13² - 5² = 169 - 25 = 144", "a = √144 = 12 m"],
      errorFrecuente: "Sumar c² + b² cuando en realidad se busca un cateto.",
    },
    tarjetas: [
      { frente: "¿Un triángulo de lados 9, 12 y 15 es rectángulo?", reverso: "Sí, porque 9² + 12² = 81 + 144 = 225 = 15²." },
      { frente: "¿Cuánto mide la distancia entre A(1, 2) y B(5, 5)?", reverso: "5 unidades (catetos 4 y 3)." },
    ],
    diagnostico: {
      enunciado: "Un patio rectangular mide 20 m por 15 m. ¿Cuánto mide su diagonal?",
      alternativas: ["35 m", "25 m", "625 m"],
      correcta: "b",
      explicacion: "c = √(20² + 15²) = √(400 + 225) = √625 = 25 m.",
    },
    practica: [
      {
        enunciado: "Una escalera de 13 m apoya su base a 5 m de una pared vertical. ¿A qué altura llega?",
        alternativas: ["12 m", "8 m", "18 m"],
        correcta: "a",
        explicacion: "a = √(13² - 5²) = √(169 - 25) = √144 = 12 m.",
        pistas: ["La escalera es la hipotenusa (13).", "Como buscas un cateto, resta cuadrados.", "169 - 25 = 144; extrae la raíz."],
      },
      {
        enunciado: "¿Cuál de los siguientes tríos corresponde a un triángulo rectángulo?",
        alternativas: ["4, 5 y 6", "6, 7 y 9", "8, 15 y 17"],
        correcta: "c",
        explicacion: "8² + 15² = 64 + 225 = 289 = 17².",
        pistas: ["Eleva al cuadrado el lado mayor de cada trío.", "Suma los cuadrados de los otros dos.", "Comprueba si ambos resultados coinciden."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Calcula la distancia entre los puntos A(1, 2) y B(5, 5):",
        alternativas: ["5", "7", "25"],
        correcta: "a",
        explicacion: "Δx = 4, Δy = 3 -> d = √(16 + 9) = 5.",
      },
      {
        enunciado: "Un triángulo isósceles tiene lados iguales de 10 cm y base de 12 cm. ¿Cuánto mide su altura?",
        alternativas: ["6 cm", "8 cm", "11 cm"],
        correcta: "b",
        explicacion: "La mitad de la base es 6 cm; h = √(10² - 6²) = √64 = 8 cm.",
      },
      {
        enunciado: "Una caja mide 4 cm × 3 cm de base y 12 cm de alto. ¿Cuánto mide su diagonal interior 3D?",
        alternativas: ["19 cm", "15 cm", "13 cm"],
        correcta: "c",
        explicacion: "Diagonal base = √(4² + 3²) = 5; diagonal 3D = √(5² + 12²) = √169 = 13 cm.",
      },
    ],
  },
  {
    oaId: "mat-8b-oa13",
    codigo: "OA 13",
    titulo: "Transformaciones isométricas en el plano",
    modulo: "Módulo 3 · Geometría",
    objetivo: "Aplicar y reconocer traslaciones con vectores, reflexiones sobre ejes y rotaciones respecto al origen.",
    vocabulario: [
      { termino: "Vector de traslación", definicion: "Par (a, b) que desplaza todo punto (x, y) a (x + a, y + b).", ejemplo: "v = P' - P" },
      { termino: "Isometría", definicion: "Movimiento rígido que conserva longitudes, ángulos y área.", ejemplo: "Traslación, reflexión y rotación." },
    ],
    microTramo: {
      titulo: "Coordenadas en cada movimiento",
      consigna: "Distingue el signo de cada eje en reflexiones y el sentido antihorario en rotaciones.",
      contenido: "Eje X: (x, -y); Eje Y: (-x, y); Rotación 90° antihoraria: (-y, x); 180°: (-x, -y).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Componer traslaciones",
      pasos: ["v₁ = (3, 5) y v₂ = (-6, 2)", "Vector suma: (3 - 6, 5 + 2) = (-3, 7)", "Aplica a P(2, -1) -> P''(-1, 6)"],
      errorFrecuente: "Calcular el vector como P - P' en vez de imagen menos preimagen (P' - P).",
    },
    tarjetas: [
      { frente: "¿Cómo se refleja P(3, 5) respecto al eje X?", reverso: "P'(3, -5) (cambia el signo de y)." },
      { frente: "¿Cómo se rota P(4, 1) en 90° antihorario desde (0, 0)?", reverso: "P'(-1, 4), usando (-y, x)." },
    ],
    diagnostico: {
      enunciado: "Si A(-2, 3) se traslada con el vector v = (5, -4), ¿cuál es su imagen A'?",
      alternativas: ["(-7, 7)", "(3, -1)", "(3, 7)"],
      correcta: "b",
      explicacion: "A' = (-2 + 5, 3 - 4) = (3, -1).",
    },
    practica: [
      {
        enunciado: "Si B(1, 2) se trasladó hasta B'(-3, 7), ¿cuál fue el vector de traslación?",
        alternativas: ["(-4, 5)", "(4, -5)", "(-2, 9)"],
        correcta: "a",
        explicacion: "v = B' - B = (-3 - 1, 7 - 2) = (-4, 5).",
        pistas: ["Resta imagen menos preimagen.", "En x: -3 - 1 = -4.", "En y: 7 - 2 = 5."],
      },
      {
        enunciado: "Refleja M(2, 4) respecto al eje Y:",
        alternativas: ["(2, -4)", "(4, 2)", "(-2, 4)"],
        correcta: "c",
        explicacion: "Al reflejar sobre el eje Y cambia solo el signo de x: (-2, 4).",
        pistas: ["El eje Y es vertical.", "Al cruzarlo cambia la coordenada horizontal x.", "La coordenada y se mantiene en 4."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Rota Q(-3, 2) en 90° antihorario respecto al origen:",
        alternativas: ["(-2, -3)", "(2, 3)", "(3, -2)"],
        correcta: "a",
        explicacion: "La regla (-y, x) aplicada a (-3, 2) da (-2, -3).",
      },
      {
        enunciado: "Al aplicar v₁ = (3, 5) y luego v₂ = (-6, 2), ¿qué vector único equivale a ambos?",
        alternativas: ["(9, 7)", "(-3, 7)", "(-3, 3)"],
        correcta: "b",
        explicacion: "La suma de vectores es (3 - 6, 5 + 2) = (-3, 7).",
      },
      {
        enunciado: "Traslada P(1, 3) por v = (3, -4) y luego refléjalo respecto al eje X:",
        alternativas: ["(4, -1)", "(-4, -1)", "(4, 1)"],
        correcta: "c",
        explicacion: "Primero (4, -1); al reflejar sobre eje X cambia signo de y -> (4, 1).",
      },
    ],
  },
  {
    oaId: "mat-8b-oa15",
    codigo: "OA 15",
    titulo: "Percentiles, cuartiles y diagrama de cajón",
    modulo: "Módulo 3 · Datos y probabilidades",
    objetivo: "Calcular e interpretar cuartiles y percentiles, construir diagramas de cajón y comparar poblaciones.",
    vocabulario: [
      { termino: "Cuartiles", definicion: "Tres valores (Q₁, Q₂, Q₃) que dividen los datos ordenados en cuartos de 25 %.", ejemplo: "Q₂ equivale a la mediana." },
      { termino: "Rango intercuartílico", definicion: "Diferencia Q₃ - Q₁ que mide la dispersión del 50 % central.", ejemplo: "RIC = 25 - 15 = 10" },
    ],
    microTramo: {
      titulo: "Ordenar primero siempre",
      consigna: "Sin ordenar de menor a mayor no existe posición válida.",
      contenido: "Cada uno de los cuatro tramos del diagrama de cajón concentra el 25 % de los datos; un tramo largo indica mayor dispersión.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Cinco números del cajón",
      pasos: ["11 datos: 12, 14, 15, 16, 18, 20, 21, 23, 25, 28, 30", "Q₂ = 20, Q₁ = 15, Q₃ = 25", "Mín = 12, Máx = 30, RIC = 10"],
      errorFrecuente: "Pensar que un bigote más largo contiene más del 25 % de los datos.",
    },
    tarjetas: [
      { frente: "¿A qué percentil equivale Q₃?", reverso: "Al percentil 75 (P₇₅)." },
      { frente: "¿Qué porcentaje de los datos queda dentro de la caja (entre Q₁ y Q₃)?", reverso: "El 50 % central." },
    ],
    diagnostico: {
      enunciado: "¿Qué porcentaje de los datos ordenados queda igual o por debajo del tercer cuartil (Q₃)?",
      alternativas: ["25 %", "75 %", "50 %"],
      correcta: "b",
      explicacion: "Q₃ coincide con el percentil 75, acumulando al menos el 75 % de la muestra.",
    },
    practica: [
      {
        enunciado: "En los 11 datos ordenados 12, 14, 15, 16, 18, 20, 21, 23, 25, 28, 30, ¿cuál es el rango intercuartílico (RIC)?",
        alternativas: ["10", "18", "20"],
        correcta: "a",
        explicacion: "Q₁ = 15 y Q₃ = 25, por lo tanto RIC = 25 - 15 = 10.",
        pistas: ["Encuentra primero la mediana Q₂ = 20.", "Halla Q₁ en la mitad inferior y Q₃ en la superior.", "Resta Q₃ - Q₁."],
      },
      {
        enunciado: "Si en un diagrama de cajón el bigote derecho es mucho más largo que el izquierdo, significa que:",
        alternativas: ["Hay más del 50 % de datos arriba", "La mediana está equivocada", "El 25 % superior está más disperso"],
        correcta: "c",
        explicacion: "Cada tramo reúne un 25 %, pero mayor longitud indica mayor separación entre los datos.",
        pistas: ["Cada parte del cajón concentra el mismo porcentaje.", "El ancho mide dispersión, no cantidad extra.", "El 25 % superior está más disperso."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Con 20 puntajes ordenados, ¿qué posiciones determinan el percentil 30 (P₃₀)?",
        alternativas: ["Promedio de posiciones 6 y 7", "Solo posición 3", "Promedio de posiciones 15 y 16"],
        correcta: "a",
        explicacion: "L = (30 × 20) ÷ 100 = 6 (entero), por lo que se promedian las posiciones 6 y 7.",
      },
      {
        enunciado: "8.º A tiene mediana 5,6 y RIC = 1,2; 8.º B tiene mediana 5,6 y RIC = 2,2. ¿Qué curso es más homogéneo?",
        alternativas: ["8.º B", "8.º A", "Ambos tienen igual dispersión"],
        correcta: "b",
        explicacion: "Menor rango intercuartílico indica notas más concentradas y homogéneas.",
      },
      {
        enunciado: "¿Cuáles son los cinco números que construyen un diagrama de cajón?",
        alternativas: [
          "Promedio, moda, rango, mínimo y máximo",
          "P₁₀, P₂₀, P₅₀, P₈₀ y P₉₀",
          "Mínimo, Q₁, Q₂, Q₃ y Máximo",
        ],
        correcta: "c",
        explicacion: "El diagrama de cajón representa Mín, Q₁, mediana Q₂, Q₃ y Máx.",
      },
    ],
  },
  {
    oaId: "mat-8b-oa16",
    codigo: "OA 16",
    titulo: "Evaluación crítica de gráficos",
    modulo: "Módulo 3 · Datos y probabilidades",
    objetivo: "Elegir el gráfico adecuado según los datos y detectar manipulaciones visuales en escalas y formatos.",
    vocabulario: [
      { termino: "Eje truncado", definicion: "Eje vertical que no parte en cero y exagera diferencias pequeñas.", ejemplo: "Barras de 96 y 99 con eje desde 95." },
      { termino: "Gráfico de líneas", definicion: "Representación ideal para mostrar evolución o tendencia en el tiempo.", ejemplo: "Temperatura mensual en un año." },
    ],
    microTramo: {
      titulo: "Auditar antes de creer",
      consigna: "Revisa primero el cero del eje Y y la regularidad de las escalas.",
      contenido: "Barras para categorías, líneas para series de tiempo, circular para partes de 100 % y cajón para comparar dispersión.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Detectar eje truncado",
      pasos: ["Satisfacción sube de 96 a 99 (+3,1 %)", "Si el eje Y parte en 95, las alturas son 1 y 4", "Hace creer falsamente que se cuadruplicó"],
      errorFrecuente: "Confiar en el tamaño visual de las barras o íconos 3D sin mirar los valores del eje.",
    },
    tarjetas: [
      { frente: "¿Por qué engaña un pictograma duplicado en alto y ancho?", reverso: "Porque su área se cuadruplica (2 × 2 = 4) aunque el dato solo se duplicó." },
      { frente: "¿Cuándo NO sirve un gráfico circular?", reverso: "Cuando los porcentajes no suman 100 % o quieres mostrar una tendencia temporal." },
    ],
    diagnostico: {
      enunciado: "Para mostrar cómo cambió la temperatura máxima de Temuco mes a mes durante un año, el gráfico más adecuado es:",
      alternativas: ["Circular (torta)", "De líneas", "Pictograma 3D"],
      correcta: "b",
      explicacion: "El gráfico de líneas destaca la evolución y tendencia de una variable a lo largo del tiempo.",
    },
    practica: [
      {
        enunciado: "Un gráfico de barras compara 96 y 99 puntos iniciando el eje vertical en 95. ¿Qué manipulación comete?",
        alternativas: ["Eje truncado que exagera una diferencia pequeña", "Uso correcto de frecuencias acumuladas", "Falta de mediana"],
        correcta: "a",
        explicacion: "Al cortar el eje Y en 95, la segunda barra se ve cuatro veces más alta pese a un alza de solo 3 puntos.",
        pistas: ["Mira dónde comienza el eje vertical.", "En barras debe iniciar en cero.", "Truncar el eje exagera visualmente la brecha."],
      },
      {
        enunciado: "Si en una encuesta los alumnos podían elegir dos deportes favoritos y las respuestas suman 145 %, ¿qué gráfico conviene?",
        alternativas: ["Gráfico circular", "Gráfico de líneas", "Gráfico de barras"],
        correcta: "c",
        explicacion: "Como los porcentajes superan 100 % no pueden ir en un círculo; corresponde un gráfico de barras.",
        pistas: ["Un círculo exige categorías excluyentes que sumen 100 %.", "Aquí se comparan categorías independientes.", "Las barras representan cada categoría por separado."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Un gráfico de líneas coloca los años 2018, 2019, 2020 y 2025 a igual distancia horizontal. ¿Qué problema genera?",
        alternativas: ["Escala temporal irregular que distorsiona la pendiente", "Mejora la lectura proporcional", "Muestra mejor los cuartiles"],
        correcta: "a",
        explicacion: "Comprimir 5 años en el mismo espacio que 1 año falsifica la velocidad de cambio.",
      },
      {
        enunciado: "Si un valor es el doble que otro y el diseñador duplica el alto y el ancho de un ícono, el área del ícono crece:",
        alternativas: ["2 veces", "4 veces", "No cambia"],
        correcta: "b",
        explicacion: "Al duplicar ambas dimensiones (2 × 2), el área resulta 4 veces mayor y engaña al lector.",
      },
      {
        enunciado: "¿Qué gráfico es mejor para comparar al mismo tiempo la mediana y dispersión de tres cursos?",
        alternativas: ["Gráfico circular 3D", "Pictograma", "Diagramas de cajón paralelos"],
        correcta: "c",
        explicacion: "Los diagramas de cajón sobre la misma escala permiten comparar mediana, extremos y RIC directamente.",
      },
    ],
  },
];
