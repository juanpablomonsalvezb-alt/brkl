import type { Leccion2m } from "./tipos";

export const LECCIONES_2M_MATEMATICA: Leccion2m[] = [
  {
    oaId: "mat-2m-oa1",
    codigo: "OA 1",
    titulo: "Números reales y operatoria con raíces",
    modulo: "Módulo 1 · Números reales",
    objetivo: "Realizar cálculos y estimaciones con números reales descomponiendo raíces y aplicando propiedades radicales.",
    vocabulario: [
      { termino: "Número irracional", definicion: "Número real con infinitas cifras decimales no periódicas que no puede expresarse como fracción de enteros.", ejemplo: "raíz(2), raíz(3) y pi." },
      { termino: "Racionalizar", definicion: "Transformar una fracción para eliminar raíces del denominador sin alterar su valor.", ejemplo: "6 / raíz(3) = 2 · raíz(3)." },
    ],
    microTramo: {
      titulo: "Descomponer y reducir",
      consigna: "Extrae siempre el mayor cuadrado perfecto de cada radicando antes de sumar o restar radicales semejantes.",
      contenido: "La raíz se distribuye en multiplicación y división, nunca en sumas ni restas.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Suma de radicales",
      pasos: [
        "En raíz(50) + raíz(18), descompón 50 = 25 · 2 y 18 = 9 · 2.",
        "Obtienes 5 · raíz(2) + 3 · raíz(2).",
        "Suma coeficientes semejantes: 8 · raíz(2).",
      ],
      errorFrecuente: "Sumar directamente radicandos escribiendo raíz(2) + raíz(3) = raíz(5).",
    },
    tarjetas: [
      { frente: "¿Entre qué dos enteros consecutivos se ubica raíz(20)?", reverso: "Entre 4 y 5, porque 16 < 20 < 25." },
      { frente: "¿Cuánto vale raíz(2) · raíz(18)?", reverso: "raíz(36) = 6 (un número racional)." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es la descomposición simplificada de raíz(72)?",
      alternativas: ["6 · raíz(2)", "8 · raíz(9)", "36 · raíz(2)"],
      correcta: "a",
      explicacion: "72 = 36 · 2, y la raíz de 36 es 6, por lo tanto 6 · raíz(2).",
    },
    practica: [
      {
        enunciado: "Reduce la expresión: raíz(50) + raíz(18) - 2 · raíz(8)",
        alternativas: ["4 · raíz(2)", "6 · raíz(2)", "raíz(60)"],
        correcta: "a",
        explicacion: "5·raíz(2) + 3·raíz(2) - 4·raíz(2) = 4·raíz(2).",
        pistas: ["Descompón raíz(50) = 5·raíz(2), raíz(18) = 3·raíz(2) y raíz(8) = 2·raíz(2).", "Multiplica 2 · (2·raíz(2)) = 4·raíz(2).", "5 + 3 - 4 = 4, dando 4·raíz(2)."],
      },
      {
        enunciado: "Al racionalizar 10 / raíz(5) se obtiene:",
        alternativas: ["2 · raíz(5)", "5 · raíz(2)", "10 · raíz(5)"],
        correcta: "a",
        explicacion: "(10 · raíz(5)) / 5 = 2 · raíz(5).",
        pistas: ["Amplifica numerador y denominador por raíz(5).", "El denominador queda 5.", "Simplifica 10 / 5 = 2, dando 2·raíz(5)."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es el valor exacto de raíz(48) / raíz(3)?",
        alternativas: ["4", "16", "4 · raíz(3)"],
        correcta: "a",
        explicacion: "raíz(48 / 3) = raíz(16) = 4.",
      },
      {
        enunciado: "¿Cuál de los siguientes números es irracional?",
        alternativas: ["raíz(11)", "raíz(49)", "0,333..."],
        correcta: "a",
        explicacion: "11 no es un cuadrado perfecto, por lo que raíz(11) es irracional.",
      },
      {
        enunciado: "La diagonal de un rectángulo de lados 3 cm y 5 cm mide exactamente:",
        alternativas: ["raíz(34) cm", "8 cm", "raíz(8) cm"],
        correcta: "a",
        explicacion: "Por Pitágoras: raíz(3^2 + 5^2) = raíz(9 + 25) = raíz(34) cm.",
      },
    ],
  },
  {
    oaId: "mat-2m-oa2",
    codigo: "OA 2",
    titulo: "Potencias de exponente racional, raíces enésimas y logaritmos",
    modulo: "Módulo 1 · Números reales",
    objetivo: "Relacionar potencias de exponente racional, raíces enésimas y logaritmos y aplicar propiedades logarítmicas.",
    vocabulario: [
      { termino: "Logaritmo", definicion: "Exponente x al que hay que elevar la base b para obtener el argumento y (log_b(y) = x <-> b^x = y).", ejemplo: "log_2(8) = 3 porque 2^3 = 8." },
      { termino: "Exponente racional", definicion: "Potencia a^(m/n) equivalente a la raíz enésima raíz_n(a^m).", ejemplo: "8^(2/3) = raíz_3(64) = 4." },
    ],
    microTramo: {
      titulo: "Convertir entre tres registros",
      consigna: "Recuerda b^x = y <-> log_b(y) = x y usa las propiedades de producto (suma), cociente (resta) y potencia (factor).",
      contenido: "La base b debe ser positiva y distinta de 1, y el argumento y estrictamente positivo.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Logaritmo con base común",
      pasos: [
        "Para calcular log_3(1/27), escribe 1/27 como potencia de 3: 3^(-3).",
        "Pregunta: ¿a qué exponente se eleva 3 para obtener 3^(-3)?",
        "Respuesta exacta: -3.",
      ],
      errorFrecuente: "Escribir log(a + b) = log(a) + log(b) en lugar de log(a · b) = log(a) + log(b).",
    },
    tarjetas: [
      { frente: "¿A qué raíz equivale la potencia x^(3/4)?", reverso: "raíz_4(x^3) (denominador = índice, numerador = exponente)." },
      { frente: "¿Cuánto vale log_5(1) y cuánto vale log_5(5)?", reverso: "log_5(1) = 0 y log_5(5) = 1." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es el valor de log_2(32)?",
      alternativas: ["5", "16", "4"],
      correcta: "a",
      explicacion: "Porque 2^5 = 32.",
    },
    practica: [
      {
        enunciado: "Calcula el valor exacto de 27^(2/3):",
        alternativas: ["9", "18", "3"],
        correcta: "a",
        explicacion: "raíz_3(27) = 3, y al elevar al cuadrado 3^2 = 9.",
        pistas: ["El denominador 3 indica raíz cúbica de 27.", "raíz_3(27) = 3.", "Eleva 3 al cuadrado para obtener 9."],
      },
      {
        enunciado: "Reduce a un solo logaritmo: log(5) + log(20)",
        alternativas: ["2", "log(25)", "100"],
        correcta: "a",
        explicacion: "log(5 · 20) = log(100) = 2 (en base 10).",
        pistas: ["La suma de logaritmos equivale al logaritmo del producto.", "5 · 20 = 100.", "log_10(100) = 2."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es el valor de log_4(8) usando cambio a base 2?",
        alternativas: ["3/2", "2", "1/2"],
        correcta: "a",
        explicacion: "log_2(8) / log_2(4) = 3 / 2.",
      },
      {
        enunciado: "En química, pH = -log([H+]). Si [H+] = 10^(-3), entonces el pH es:",
        alternativas: ["3", "-3", "10"],
        correcta: "a",
        explicacion: "pH = -log(10^(-3)) = -(-3) = 3.",
      },
      {
        enunciado: "Si log_x(49) = 2 con x > 0, el valor de x es:",
        alternativas: ["7", "24,5", "98"],
        correcta: "a",
        explicacion: "x^2 = 49 con x > 0 implica x = 7.",
      },
    ],
  },
  {
    oaId: "mat-2m-oa3",
    codigo: "OA 3",
    titulo: "Función cuadrática, parábolas y modelación",
    modulo: "Módulo 2 · Álgebra y funciones",
    objetivo: "Analizar la función cuadrática f(x) = ax^2 + bx + c, sus elementos gráficos, modelación y regiones de inecuaciones cuadráticas.",
    vocabulario: [
      { termino: "Vértice V(h, k)", definicion: "Punto máximo o mínimo de la parábola, con h = -b/(2a) y k = f(h).", ejemplo: "En f(x) = x^2 - 4x + 3, el vértice es (2, -1)." },
      { termino: "Discriminante (D)", definicion: "Expresión b^2 - 4ac que indica si la parábola corta al eje X en 2, 1 o 0 puntos.", ejemplo: "Si D < 0 no hay cortes reales con X." },
    ],
    microTramo: {
      titulo: "Leer una parábola sin dudar",
      consigna: "Signo de a = concavidad; c = corte con eje Y; h = -b/(2a) = eje de simetría y coordenada x del vértice.",
      contenido: "En problemas de máximos o mínimos calcula siempre el vértice; en inecuaciones verifica un punto de prueba.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Vértice y mínimo",
      pasos: [
        "En f(x) = x^2 - 6x + 5, a = 1 > 0 (abre arriba, tiene mínimo).",
        "h = -(-6)/(2·1) = 3.",
        "k = f(3) = 9 - 18 + 5 = -4. Vértice: (3, -4).",
      ],
      errorFrecuente: "Olvidar el signo negativo de la fórmula h = -b/(2a).",
    },
    tarjetas: [
      { frente: "¿Cuándo alcanza una parábola un valor MÁXIMO en su vértice?", reverso: "Cuando a < 0 (la parábola abre hacia abajo)." },
      { frente: "¿Qué indica que el discriminante b^2 - 4ac sea igual a 0?", reverso: "Que la parábola toca al eje X en exactamente un punto (su vértice)." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es el vértice de la función f(x) = x^2 - 4x + 3?",
      alternativas: ["(2, -1)", "(-2, 15)", "(4, 3)"],
      correcta: "a",
      explicacion: "h = -(-4)/2 = 2; k = 2^2 - 4(2) + 3 = -1.",
    },
    practica: [
      {
        enunciado: "La altura de un proyectil es h(t) = -5t^2 + 30t. ¿En qué segundo alcanza su altura máxima?",
        alternativas: ["3 s", "6 s", "45 s"],
        correcta: "a",
        explicacion: "t = -30 / (2 · (-5)) = -30 / -10 = 3 segundos.",
        pistas: ["Como a = -5 < 0, el máximo ocurre en el vértice.", "Aplica t = -b / (2a).", "-30 / (-10) = 3 segundos."],
      },
      {
        enunciado: "¿En cuántos puntos corta al eje X la parábola f(x) = x^2 + 2x + 5?",
        alternativas: ["En ningún punto (0 cortes)", "En 2 puntos", "En 1 punto"],
        correcta: "a",
        explicacion: "Discriminante D = 2^2 - 4(1)(5) = 4 - 20 = -16 < 0 -> no corta al eje X.",
        pistas: ["Calcula el discriminante b^2 - 4ac.", "2^2 - 4 · 1 · 5 = -16.", "Al ser negativo, no existen cortes reales con el eje X."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿En qué punto corta al eje Y la función f(x) = 2x^2 - 5x + 7?",
        alternativas: ["(0, 7)", "(7, 0)", "(0, -5)"],
        correcta: "a",
        explicacion: "Evaluando x = 0 se obtiene f(0) = c = 7 -> (0, 7).",
      },
      {
        enunciado: "¿El punto (1, 5) pertenece a la región definida por y > x^2 + 2?",
        alternativas: ["Sí, porque 5 > 3", "No, porque 5 < 3", "Solo si x = 0"],
        correcta: "a",
        explicacion: "Al sustituir x = 1 e y = 5: 5 > 1^2 + 2 -> 5 > 3 (verdadero).",
      },
      {
        enunciado: "¿Cuál es el vértice de la parábola escrita en forma canónica f(x) = 3(x - 4)^2 + 2?",
        alternativas: ["(4, 2)", "(-4, 2)", "(3, 2)"],
        correcta: "a",
        explicacion: "En a(x - h)^2 + k el vértice es directamente (h, k) = (4, 2).",
      },
    ],
  },
  {
    oaId: "mat-2m-oa5",
    codigo: "OA 5",
    titulo: "La función inversa: máquina, reflexión y cálculo",
    modulo: "Módulo 2 · Álgebra y funciones",
    objetivo: "Comprender y determinar funciones inversas de funciones lineales y cuadráticas restringidas, tanto gráfica como algebraicamente.",
    vocabulario: [
      { termino: "Función inversa f^(-1)", definicion: "Función que revierte el proceso de f, llevando cada salida y de regreso a su entrada x.", ejemplo: "Si f(x) = 2x, entonces f^(-1)(x) = x/2." },
      { termino: "Reflexión en y = x", definicion: "Propiedad geométrica por la cual cada punto (a, b) de f se refleja en (b, a) de f^(-1).", ejemplo: "(1, 4) pasa a (4, 1)." },
    ],
    microTramo: {
      titulo: "Invertir y reflejar",
      consigna: "Para hallar f^(-1)(x), escribe y = f(x), despeja x e intercambia x con y; nunca confundas f^(-1) con 1/f.",
      contenido: "El dominio de f^(-1) es el recorrido de f. En cuadráticas restringe primero a una sola rama (ej. x >= 0).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Despeje de inversa lineal",
      pasos: [
        "Dada f(x) = 4x - 8, escribe y = 4x - 8.",
        "Despeja x: y + 8 = 4x -> x = (y + 8)/4.",
        "Intercambia variables: f^(-1)(x) = (x + 8)/4.",
      ],
      errorFrecuente: "Creer que f^(-1)(x) significa 1 / f(x).",
    },
    tarjetas: [
      { frente: "Si el punto (3, 7) pertenece al gráfico de f, ¿qué punto pertenece seguro a f^(-1)?", reverso: "El punto simétrico (7, 3)." },
      { frente: "¿Respecto de qué recta son simétricos los gráficos de f y f^(-1)?", reverso: "Respecto de la recta diagonal y = x." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es la función inversa de f(x) = 3x + 6?",
      alternativas: ["f^(-1)(x) = (x - 6) / 3", "f^(-1)(x) = 1 / (3x + 6)", "f^(-1)(x) = 3x - 6"],
      correcta: "a",
      explicacion: "y = 3x + 6 -> y - 6 = 3x -> x = (y - 6)/3 -> f^(-1)(x) = (x - 6)/3.",
    },
    practica: [
      {
        enunciado: "Dada f(x) = x^2 + 5 con dominio restringido x >= 0, ¿cuál es su función inversa?",
        alternativas: ["f^(-1)(x) = raíz(x - 5) para x >= 5", "f^(-1)(x) = x^2 - 5", "f^(-1)(x) = raíz(x + 5)"],
        correcta: "a",
        explicacion: "y = x^2 + 5 -> x^2 = y - 5 -> x = raíz(y - 5), luego f^(-1)(x) = raíz(x - 5) con x >= 5.",
        pistas: ["Resta 5 a ambos lados: x^2 = y - 5.", "Como x >= 0, toma la raíz positiva.", "Intercambia x e y: raíz(x - 5) con x >= 5."],
      },
      {
        enunciado: "Si f(2) = 9 y f admite inversa, ¿cuánto vale f^(-1)(9)?",
        alternativas: ["2", "1/9", "9"],
        correcta: "a",
        explicacion: "La inversa deshace exactamente a f: devuelve la entrada original 2.",
        pistas: ["Recuerda la metáfora de la máquina inversa.", "Si entra 2 y sale 9, al meter 9 en la inversa vuelve 2.", "El valor es 2."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué f(x) = x^2 sin restricción de dominio NO tiene función inversa?",
        alternativas: [
          "Porque dos entradas distintas (como 3 y -3) producen la misma salida (9).",
          "Porque no corta al eje Y.",
          "Porque su gráfico es una recta.",
        ],
        correcta: "a",
        explicacion: "Para tener inversa funcional cada salida debe corresponder a una única entrada.",
      },
      {
        enunciado: "¿Cuál es la inversa de f(x) = (x - 1) / 2?",
        alternativas: ["f^(-1)(x) = 2x + 1", "f^(-1)(x) = 2x - 1", "f^(-1)(x) = (x + 1) / 2"],
        correcta: "a",
        explicacion: "y = (x - 1)/2 -> 2y = x - 1 -> x = 2y + 1 -> f^(-1)(x) = 2x + 1.",
      },
      {
        enunciado: "Si el recorrido de una función biyectiva f es [4, +infinito[, entonces el dominio de f^(-1) es:",
        alternativas: ["[4, +infinito[", "]-infinito, 4]", "Todos los reales"],
        correcta: "a",
        explicacion: "El dominio de la función inversa coincide exactamente con el recorrido de la función original.",
      },
    ],
  },
  {
    oaId: "mat-2m-oa8",
    codigo: "OA 8",
    titulo: "Razones trigonométricas: seno, coseno y tangente",
    modulo: "Módulo 3 · Trigonometría",
    objetivo: "Aplicar seno, coseno y tangente en triángulos rectángulos para determinar lados, ángulos y resolver problemas.",
    vocabulario: [
      { termino: "SOH-CAH-TOA", definicion: "Regla para recordar sen = Op/Hip, cos = Ady/Hip, tan = Op/Ady.", ejemplo: "sen(30°) = 1/2." },
      { termino: "Ángulo de elevación", definicion: "Ángulo formado entre la línea horizontal y la visual dirigida hacia arriba.", ejemplo: "Mirar la cima de un faro desde un bote." },
    ],
    microTramo: {
      titulo: "Elegir la razón exacta",
      consigna: "Identifica primero hipotenusa, opuesto y adyacente respecto del ángulo dado y luego escoge sen, cos o tan.",
      contenido: "Recuerda los valores exactos de 30°, 45° y 60° y la identidad sen^2(alfa) + cos^2(alfa) = 1.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Altura con seno",
      pasos: [
        "Rampa de 10 m (hipotenusa) con ángulo de 30° respecto del suelo.",
        "Buscas altura (opuesto) -> sen(30°) = h / 10.",
        "Como sen(30°) = 1/2, h = 10 · (1/2) = 5 metros.",
      ],
      errorFrecuente: "Medir ángulos de depresión desde la vertical en lugar de la línea horizontal.",
    },
    tarjetas: [
      { frente: "¿Cuánto vale tan(45°)?", reverso: "Exactamente 1 (ambos catetos miden igual)." },
      { frente: "¿Cuánto vale sen(30°) y cos(60°)?", reverso: "Ambos valen exactamente 1/2." },
    ],
    diagnostico: {
      enunciado: "En un triángulo rectángulo, el cateto opuesto al ángulo alfa mide 6 cm y la hipotenusa mide 10 cm. ¿Cuánto vale sen(alfa)?",
      alternativas: ["3/5", "4/5", "3/4"],
      correcta: "a",
      explicacion: "sen(alfa) = Opuesto / Hipotenusa = 6 / 10 = 3/5.",
    },
    practica: [
      {
        enunciado: "Una escalera de 6 m apoyada en una pared forma un ángulo de 60° con el piso. ¿A qué distancia horizontal de la pared está la base de la escalera?",
        alternativas: ["3 m", "6 m", "3 · raíz(3) m"],
        correcta: "a",
        explicacion: "Buscas cateto adyacente con hipotenusa 6 m -> cos(60°) = d / 6 -> 1/2 = d / 6 -> d = 3 m.",
        pistas: ["La distancia en el piso es el cateto adyacente a 60°.", "Usa cos(60°) = adyacente / hipotenusa.", "cos(60°) = 1/2, luego d = 6 · (1/2) = 3 m."],
      },
      {
        enunciado: "Desde 20 m de la base de un árbol se observa su copa con un ángulo de elevación de 45°. ¿Cuál es la altura del árbol?",
        alternativas: ["20 m", "10 m", "40 m"],
        correcta: "a",
        explicacion: "tan(45°) = h / 20 -> 1 = h / 20 -> h = 20 m.",
        pistas: ["Conoces cateto adyacente (20 m) y buscas opuesto (h).", "Usa tan(45°) = 1.", "h = 20 · 1 = 20 m."],
      },
    ],
    comprobacion: [
      {
        enunciado: "Si sen(alfa) = 5/13 en un triángulo rectángulo, ¿cuánto vale cos(alfa)?",
        alternativas: ["12/13", "8/13", "5/12"],
        correcta: "a",
        explicacion: "cos^2(alfa) = 1 - 25/169 = 144/169 -> cos(alfa) = 12/13.",
      },
      {
        enunciado: "Una cuerda tensa de 12 m sujeta un poste formando 30° con el suelo. ¿Qué altura tiene el poste?",
        alternativas: ["6 m", "12 m", "6 · raíz(3) m"],
        correcta: "a",
        explicacion: "sen(30°) = h / 12 -> 1/2 = h / 12 -> h = 6 m.",
      },
      {
        enunciado: "¿Por qué las razones trigonométricas dependen solo del ángulo y no del tamaño del triángulo rectángulo?",
        alternativas: [
          "Por semejanza de triángulos (criterio AA): sus lados mantienen proporciones constantes.",
          "Porque todos los triángulos rectángulos tienen igual perímetro.",
          "Porque los catetos siempre miden igual que la hipotenusa.",
        ],
        correcta: "a",
        explicacion: "Todos los triángulos rectángulos con un mismo ángulo agudo son semejantes entre sí.",
      },
    ],
  },
  {
    oaId: "mat-2m-oa11",
    codigo: "OA 11",
    titulo: "Permutaciones, combinatoria y cálculo de probabilidades",
    modulo: "Módulo 4 · Probabilidad y combinatoria",
    objetivo: "Utilizar permutaciones, variaciones y combinatoria sencilla para contar casos y calcular probabilidades.",
    vocabulario: [
      { termino: "Permutación (P_n = n!)", definicion: "Número de ordenamientos distintos de n elementos diferentes en fila.", ejemplo: "4 libros distintos se ordenan de 4! = 24 maneras." },
      { termino: "Combinación C(n, r)", definicion: "Número de subconjuntos de r elementos elegidos entre n cuando NO importa el orden.", ejemplo: "C(5, 2) = 10 parejas posibles." },
    ],
    microTramo: {
      titulo: "¿Importa el orden?",
      consigna: "Si intercambiar dos elegidos produce un resultado distinto (podio, clave), importa el orden; si es el mismo grupo (comité, equipo), usa combinación.",
      contenido: "Aplica la misma técnica de conteo en casos favorables y totales al usar la regla de Laplace.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Comité de 2 entre 5",
      pasos: [
        "No importa el orden de los 2 integrantes -> Combinación C(5, 2).",
        "C(5, 2) = (5 · 4) / (2 · 1) = 10 comités posibles.",
        "Si hay 3 mujeres, parejas solo de mujeres = C(3, 2) = 3 -> probabilidad 3/10.",
      ],
      errorFrecuente: "Olvidar dividir por r! cuando el orden no importa (usando variación en vez de combinación).",
    },
    tarjetas: [
      { frente: "¿Cuánto vale 5! (factorial de 5)?", reverso: "5 · 4 · 3 · 2 · 1 = 120." },
      { frente: "¿De cuántas formas se pueden elegir 2 sabores distintos entre 4 helados?", reverso: "C(4, 2) = (4 · 3) / 2 = 6 formas." },
    ],
    diagnostico: {
      enunciado: "¿De cuántas maneras distintas pueden sentarse 4 estudiantes en una fila de 4 asientos?",
      alternativas: ["24", "16", "12"],
      correcta: "a",
      explicacion: "Es una permutación de 4 elementos: 4! = 4 · 3 · 2 · 1 = 24.",
    },
    practica: [
      {
        enunciado: "En una competencia de 5 participantes, ¿de cuántas maneras distintas pueden asignarse el 1.er y 2.º lugar?",
        alternativas: ["20", "10", "25"],
        correcta: "a",
        explicacion: "Importa el orden (1.º distinto de 2.º) y sin repetición: V(5, 2) = 5 · 4 = 20.",
        pistas: ["Pregúntate si importa el orden entre primer y segundo lugar.", "Sí importa: 5 opciones para el 1.º y 4 para el 2.º.", "5 · 4 = 20 maneras."],
      },
      {
        enunciado: "En un curso de 4 niños y 2 niñas se sortea una pareja representante sin cargos diferenciados. ¿Cuál es la probabilidad de que ambos elegidos sean niños?",
        alternativas: ["2/5", "1/3", "4/6"],
        correcta: "a",
        explicacion: "Totales = C(6, 2) = 15; favorables = C(4, 2) = 6; probabilidad = 6/15 = 2/5.",
        pistas: ["Calcula parejas totales con C(6, 2) = 15.", "Calcula parejas de niños con C(4, 2) = 6.", "Divide 6 / 15 y simplifica a 2/5."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuántos comités distintos de 3 personas se pueden formar desde un grupo de 6 personas?",
        alternativas: ["20", "120", "18"],
        correcta: "a",
        explicacion: "No importa el orden: C(6, 3) = (6 · 5 · 4) / (3 · 2 · 1) = 20.",
      },
      {
        enunciado: "¿Cuántas claves de 3 dígitos (0 al 9) existen si los dígitos SÍ pueden repetirse?",
        alternativas: ["1000", "720", "30"],
        correcta: "a",
        explicacion: "Por principio multiplicativo con repetición: 10 · 10 · 10 = 1000.",
      },
      {
        enunciado: "Si se eligen al azar 2 cartas de un grupo de 4 (As, Rey, Reina, Jota) sin orden, ¿cuál es la probabilidad de que salga el par As-Rey?",
        alternativas: ["1/6", "1/12", "1/4"],
        correcta: "a",
        explicacion: "Hay C(4, 2) = 6 pares posibles y solo 1 es el par As-Rey -> 1/6.",
      },
    ],
  },
];
