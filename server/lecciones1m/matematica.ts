import type { Leccion1m } from "./tipos";

export const LECCIONES_1M_MATEMATICA: Leccion1m[] = [
  {
    oaId: "mat-1m-oa1",
    codigo: "OA 1",
    titulo: "Operatoria simbólica con números racionales",
    modulo: "Módulo 1 · Números",
    objetivo: "Calcular operaciones combinadas con números racionales convirtiendo decimales periódicos a fracción y aplicando jerarquía y propiedades.",
    vocabulario: [
      { termino: "Número racional (Q)", definicion: "Número que puede escribirse como cociente a/b de enteros con b distinto de cero.", ejemplo: "-3/4, 0,25 y 1,333... pertenecen a Q." },
      { termino: "Inverso multiplicativo", definicion: "Fracción b/a cuyo producto por a/b es igual a 1.", ejemplo: "El inverso multiplicativo de -2/5 es -5/2." },
    ],
    microTramo: {
      titulo: "Exactitud en Q",
      consigna: "Convierte siempre los decimales periódicos o semiperiódicos a fracción antes de operar y simplifica en cruz al multiplicar.",
      contenido: "Respeta el orden de paréntesis, multiplicaciones/divisiones y luego adiciones/sustracciones. Usa la propiedad distributiva para agrupar factores comunes.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Operación mixta",
      pasos: [
        "En (-2/3 + 0,5) : (1/6), pasa 0,5 a 1/2.",
        "Suma dentro del paréntesis: -4/6 + 3/6 = -1/6.",
        "Divide multiplicando por el inverso: (-1/6) · 6 = -1.",
      ],
      errorFrecuente: "Sumar numeradores con numeradores y denominadores con denominadores en lugar de igualar el denominador.",
    },
    tarjetas: [
      { frente: "¿Cómo se convierte el decimal periódico 0,777... a fracción?", reverso: "7/9 (un nueve en el denominador por cada cifra del período)." },
      { frente: "¿Qué ocurre al dividir una fracción por c/d?", reverso: "Se multiplica la primera fracción por el inverso d/c." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es la fracción irreducible equivalente al decimal semiperiódico 0,2333...?",
      alternativas: ["23/100", "7/30", "21/99"],
      correcta: "b",
      explicacion: "(23 - 2) / 90 = 21/90, que al simplificar por 3 resulta 7/30.",
    },
    practica: [
      {
        enunciado: "Calcula el valor exacto de: (3/4 - 1/2) : (-1/8)",
        alternativas: ["-2", "2", "-1/32"],
        correcta: "a",
        explicacion: "3/4 - 1/2 = 1/4; luego (1/4) · (-8/1) = -2.",
        pistas: ["Resuelve primero el paréntesis igualando denominador a 4.", "Obtienes 1/4 : (-1/8).", "Multiplica 1/4 por -8 para llegar a -2."],
      },
      {
        enunciado: "Usando la propiedad distributiva, ¿cuánto vale (5/7) · (9/4) - (5/7) · (1/4)?",
        alternativas: ["10/7", "5/14", "40/7"],
        correcta: "a",
        explicacion: "Factoriza 5/7: (5/7) · (9/4 - 1/4) = (5/7) · (8/4) = (5/7) · 2 = 10/7.",
        pistas: ["Observa que 5/7 se repite en ambos productos.", "Resta 9/4 - 1/4 = 8/4 = 2.", "Multiplica (5/7) · 2 = 10/7."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es el resultado de -1/3 + 2/5?",
        alternativas: ["1/15", "1/8", "-1/15"],
        correcta: "a",
        explicacion: "Igualando a denominador 15: -5/15 + 6/15 = 1/15.",
      },
      {
        enunciado: "Si se gastan 2/5 de un presupuesto y luego 1/3 del resto, ¿qué fracción queda disponible?",
        alternativas: ["2/5", "4/15", "1/5"],
        correcta: "a",
        explicacion: "Queda 3/5; un tercio de 3/5 es 1/5; finalmente 3/5 - 1/5 = 2/5.",
      },
      {
        enunciado: "¿Qué expresión traduce 'un cuarto menos que el triple de un número n'?",
        alternativas: ["3n - 1/4", "1/4 - 3n", "3(n - 1/4)"],
        correcta: "a",
        explicacion: "'Un cuarto menos que 3n' resta 1/4 al triple de n: 3n - 1/4.",
      },
    ],
  },
  {
    oaId: "mat-1m-oa2",
    codigo: "OA 2",
    titulo: "Potencias de base racional y exponente entero",
    modulo: "Módulo 1 · Números",
    objetivo: "Aplicar propiedades de potencias de base racional y exponente entero y modelar crecimiento y decrecimiento exponencial.",
    vocabulario: [
      { termino: "Exponente negativo", definicion: "Indica invertir la base racional y cambiar el exponente a positivo.", ejemplo: "(2/3)^(-2) = (3/2)^2 = 9/4." },
      { termino: "Factor de crecimiento", definicion: "Base r de C0 · r^t que indica cuánto se multiplica la cantidad cada período.", ejemplo: "Un aumento del 10 % corresponde a r = 1,1." },
    ],
    microTramo: {
      titulo: "Signo del exponente vs. signo de la base",
      consigna: "Un exponente negativo invierte la fracción, pero nunca vuelve negativa a una base positiva.",
      contenido: "Aplica igual base (sumar/restar exponentes), igual exponente y potencia de una potencia. Si 0 < r < 1 el modelo decrece; si r > 1 crece.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Cociente con exponente negativo",
      pasos: [
        "En (1/2)^3 : (1/2)^(-1), conserva la base 1/2.",
        "Resta exponentes cuidando signos: 3 - (-1) = 4.",
        "Calcula (1/2)^4 = 1/16.",
      ],
      errorFrecuente: "Pensar que (2/5)^(-1) equivale a -2/5 en lugar de 5/2.",
    },
    tarjetas: [
      { frente: "¿Cuánto vale cualquier número racional distinto de cero elevado a 0?", reverso: "Siempre vale 1." },
      { frente: "¿Qué factor r modela una disminución constante del 20 % por período?", reverso: "r = 1 - 0,20 = 0,80 = 4/5." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es el valor de (-2/3)^(-2)?",
      alternativas: ["-4/9", "9/4", "-9/4"],
      correcta: "b",
      explicacion: "Invertir la base da (-3/2)^2; como el exponente es par, el resultado es positivo: 9/4.",
    },
    practica: [
      {
        enunciado: "Simplifica la expresión: [(3/4)^(-2) · (3/4)^5] : (3/4)^2",
        alternativas: ["3/4", "4/3", "9/16"],
        correcta: "a",
        explicacion: "(-2 + 5) - 2 = 1, por lo que resulta (3/4)^1 = 3/4.",
        pistas: ["Primero suma -2 + 5 dentro del corchete.", "Luego resta el exponente 2 de la división.", "El exponente final es 1, dando 3/4."],
      },
      {
        enunciado: "Una sustancia de 160 g se reduce a la mitad cada 3 horas. ¿Cuántos gramos quedan después de 9 horas?",
        alternativas: ["20 g", "40 g", "80 g"],
        correcta: "a",
        explicacion: "En 9 horas transcurren 9/3 = 3 períodos: 160 · (1/2)^3 = 160/8 = 20 g.",
        pistas: ["Divide 9 horas por 3 horas para saber el número de períodos.", "Son 3 períodos con factor 1/2.", "Calcula 160 · (1/8) = 20 g."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál expresión equivale a ((2/5)^(-1))^3?",
        alternativas: ["125/8", "-8/125", "8/125"],
        correcta: "a",
        explicacion: "Multiplica exponentes: (2/5)^(-3) = (5/2)^3 = 125/8.",
      },
      {
        enunciado: "Si una población de bacterias se triplica cada hora partiendo con 50 individuos, ¿cuántas habrá en 3 horas?",
        alternativas: ["1350", "450", "150"],
        correcta: "a",
        explicacion: "50 · 3^3 = 50 · 27 = 1350 bacterias.",
      },
      {
        enunciado: "¿Cuál de los siguientes modelos representa un decrecimiento exponencial?",
        alternativas: ["C(t) = 200 · (3/4)^t", "C(t) = 200 · (5/4)^t", "C(t) = 200 · 2^t"],
        correcta: "a",
        explicacion: "La base 3/4 está entre 0 y 1, por lo que la cantidad disminuye en cada período.",
      },
    ],
  },
  {
    oaId: "mat-1m-oa3",
    codigo: "OA 3",
    titulo: "Productos notables y factorización algebraica",
    modulo: "Módulo 1 · Álgebra",
    objetivo: "Desarrollar y factorizar productos notables de manera pictórica y simbólica, incluyendo la completación de cuadrados.",
    vocabulario: [
      { termino: "Cuadrado de binomio", definicion: "Identidad (a ± b)^2 = a^2 ± 2ab + b^2.", ejemplo: "(x + 3)^2 = x^2 + 6x + 9." },
      { termino: "Suma por su diferencia", definicion: "Identidad (a + b)(a - b) = a^2 - b^2.", ejemplo: "(2x + 5)(2x - 5) = 4x^2 - 25." },
    ],
    microTramo: {
      titulo: "Expandir y factorizar",
      consigna: "Memoriza la estructura geométrica del doble producto 2ab para no perder jamás el término central.",
      contenido: "Reconoce los tres productos notables tanto al expandir como al factorizar. Para completar el cuadrado en x^2 + bx, suma y resta (b/2)^2.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Completar el cuadrado",
      pasos: [
        "En x^2 + 8x + 10, toma la mitad de 8 (es 4) y elévala al cuadrado (16).",
        "Suma y resta 16: (x^2 + 8x + 16) - 16 + 10.",
        "Reescribe como (x + 4)^2 - 6.",
      ],
      errorFrecuente: "Escribir (x + 5)^2 = x^2 + 25 olvidando el término 10x.",
    },
    tarjetas: [
      { frente: "¿Cómo se factoriza una diferencia de cuadrados A^2 - B^2?", reverso: "Como suma por su diferencia: (A + B)(A - B)." },
      { frente: "¿Qué número debes sumar y restar para completar el cuadrado de x^2 - 10x?", reverso: "(-10/2)^2 = 25." },
    ],
    diagnostico: {
      enunciado: "¿Cuál es el desarrollo correcto de (2x - 3)^2?",
      alternativas: ["4x^2 - 9", "4x^2 - 12x + 9", "2x^2 - 6x + 9"],
      correcta: "b",
      explicacion: "(2x)^2 - 2(2x)(3) + 3^2 = 4x^2 - 12x + 9.",
    },
    practica: [
      {
        enunciado: "¿Cuál es la factorización de x^2 - 5x - 14?",
        alternativas: ["(x - 7)(x + 2)", "(x + 7)(x - 2)", "(x - 7)(x - 2)"],
        correcta: "a",
        explicacion: "Buscas dos números que sumen -5 y multipliquen -14: son -7 y +2.",
        pistas: ["El producto debe ser negativo (-14), así que tienen signos opuestos.", "La suma debe ser -5, luego el de mayor valor absoluto es negativo.", "Los números son -7 y +2: (x - 7)(x + 2)."],
      },
      {
        enunciado: "Al completar el cuadrado en x^2 + 6x + 2 se obtiene:",
        alternativas: ["(x + 3)^2 - 7", "(x + 3)^2 + 11", "(x + 6)^2 - 34"],
        correcta: "a",
        explicacion: "La mitad de 6 al cuadrado es 9: (x^2 + 6x + 9) - 9 + 2 = (x + 3)^2 - 7.",
        pistas: ["Calcula (6/2)^2 = 9.", "Suma y resta 9 para no cambiar la expresión.", "-9 + 2 = -7, resultando (x + 3)^2 - 7."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es la factorización de 9a^2 - 16?",
        alternativas: ["(3a + 4)(3a - 4)", "(9a + 4)(9a - 4)", "(3a - 4)^2"],
        correcta: "a",
        explicacion: "Es una diferencia de cuadrados con raíces 3a y 4: (3a + 4)(3a - 4).",
      },
      {
        enunciado: "Al reducir (x + 4)(x - 4) - (x - 2)^2 se obtiene:",
        alternativas: ["4x - 20", "-4x - 12", "2x^2 - 4x - 12"],
        correcta: "a",
        explicacion: "(x^2 - 16) - (x^2 - 4x + 4) = x^2 - 16 - x^2 + 4x - 4 = 4x - 20.",
      },
      {
        enunciado: "Un cuadrado de lado (x + 5) tiene área igual a:",
        alternativas: ["x^2 + 10x + 25", "x^2 + 25", "2x + 10"],
        correcta: "a",
        explicacion: "El área es (x + 5)^2 = x^2 + 10x + 25.",
      },
    ],
  },
  {
    oaId: "mat-1m-oa4",
    codigo: "OA 4",
    titulo: "Sistemas de ecuaciones lineales 2x2",
    modulo: "Módulo 2 · Álgebra y funciones",
    objetivo: "Resolver sistemas lineales 2x2 mediante sustitución, igualación, reducción e interpretación gráfica en el plano cartesiano.",
    vocabulario: [
      { termino: "Sistema compatible determinado", definicion: "Sistema 2x2 con una única solución (rectas secantes).", ejemplo: "2x + y = 7 y 3x - y = 8 tiene solución única (3, 1)." },
      { termino: "Sistema incompatible", definicion: "Sistema sin solución cuyas rectas son paralelas distintas.", ejemplo: "x + y = 4 y x + y = 9." },
    ],
    microTramo: {
      titulo: "Álgebra y rectas en el plano",
      consigna: "Elige reducción cuando las incógnitas estén alineadas, sustitución cuando una ya esté despejada y verifica siempre en ambas ecuaciones.",
      contenido: "Dos rectas secantes dan 1 solución, dos paralelas distintas dan 0 soluciones (contradicción 0 = k) y dos coincidentes dan infinitas soluciones (identidad 0 = 0).",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Reducción directa",
      pasos: [
        "Sistema: x + y = 10 y x - y = 4.",
        "Suma ambas ecuaciones: 2x = 14 -> x = 7.",
        "Sustituye en la primera: 7 + y = 10 -> y = 3. Solución: (7, 3).",
      ],
      errorFrecuente: "Reemplazar la incógnita despejada en la misma ecuación de donde se despejó.",
    },
    tarjetas: [
      { frente: "¿Qué indica gráficamente obtener 0 = 7 al resolver un sistema 2x2?", reverso: "Que las rectas son paralelas y el sistema no tiene solución." },
      { frente: "¿Qué indica obtener 0 = 0 al reducir un sistema 2x2?", reverso: "Que ambas ecuaciones representan la misma recta (infinitas soluciones)." },
    ],
    diagnostico: {
      enunciado: "¿Cuál par ordenado es solución del sistema 2x + y = 7 y x - y = 2?",
      alternativas: ["(3, 1)", "(2, 3)", "(4, -1)"],
      correcta: "a",
      explicacion: "2(3) + 1 = 7 y 3 - 1 = 2; cumple ambas ecuaciones.",
    },
    practica: [
      {
        enunciado: "Resuelve por sustitución el sistema: y = 3x - 2 ; 2x + y = 13. ¿Cuál es el valor de (x, y)?",
        alternativas: ["(3, 7)", "(2, 4)", "(4, 10)"],
        correcta: "a",
        explicacion: "2x + (3x - 2) = 13 -> 5x = 15 -> x = 3; luego y = 3(3) - 2 = 7.",
        pistas: ["Reemplaza y por 3x - 2 en la segunda ecuación.", "Resuelve 5x - 2 = 13 para hallar x = 3.", "Calcula y = 3(3) - 2 = 7."],
      },
      {
        enunciado: "¿Cuántas soluciones tiene el sistema x + 2y = 5 ; 2x + 4y = 12?",
        alternativas: ["Ninguna solución", "Una solución única", "Infinitas soluciones"],
        correcta: "a",
        explicacion: "Al multiplicar la primera por 2 se obtiene 2x + 4y = 10, que contradice 2x + 4y = 12 (rectas paralelas).",
        pistas: ["Compara los coeficientes de x e y: la segunda es el doble de la primera.", "Compara el término libre: 2 · 5 = 10, pero la segunda dice 12.", "Son rectas paralelas: ninguna solución."],
      },
    ],
    comprobacion: [
      {
        enunciado: "La suma de dos números es 28 y su diferencia es 6. ¿Cuáles son los números?",
        alternativas: ["17 y 11", "18 y 10", "20 y 8"],
        correcta: "a",
        explicacion: "x + y = 28 y x - y = 6 -> 2x = 34 -> x = 17, y = 11.",
      },
      {
        enunciado: "Si dos ecuaciones lineales representan la misma recta coincidente, el sistema tiene:",
        alternativas: ["Infinitas soluciones", "Ninguna solución", "Exactamente dos soluciones"],
        correcta: "a",
        explicacion: "Cada punto de la recta satisface simultáneamente ambas ecuaciones.",
      },
      {
        enunciado: "En el sistema 3x + 2y = 12 y x = 2, el valor de y es:",
        alternativas: ["3", "2", "6"],
        correcta: "a",
        explicacion: "3(2) + 2y = 12 -> 6 + 2y = 12 -> 2y = 6 -> y = 3.",
      },
    ],
  },
  {
    oaId: "mat-1m-oa8",
    codigo: "OA 8",
    titulo: "Homotecia y transformaciones proporcionales",
    modulo: "Módulo 3 · Geometría",
    objetivo: "Comprender y aplicar el concepto de homotecia, su centro, razón k, propiedades métricas y relación con la óptica.",
    vocabulario: [
      { termino: "Razón de homotecia (k)", definicion: "Cociente dirigido OA' / OA que determina ampliación, reducción e inversión.", ejemplo: "k = -2 amplía al doble e invierte al lado opuesto del centro O." },
      { termino: "Homotecia inversa", definicion: "Transformación con k < 0 donde imagen y preimagen quedan en lados opuestos del centro O.", ejemplo: "La proyección invertida sobre la retina del ojo humano." },
    ],
    microTramo: {
      titulo: "Centro O, factor k y áreas",
      consigna: "Mira el valor absoluto |k| para saber si amplía o reduce, y el signo de k para saber si se invierte respecto del centro O.",
      contenido: "La homotecia preserva ángulos y paralelismo. Las longitudes y perímetros se multiplican por |k|, mientras que las áreas se multiplican por k^2.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Área homotética",
      pasos: [
        "Si un polígono tiene área 10 cm^2 y se aplica k = -3,",
        "las longitudes se triplican (|k| = 3),",
        "y el área se multiplica por (-3)^2 = 9, dando 90 cm^2.",
      ],
      errorFrecuente: "Multiplicar el área por |k| en vez de k^2 o pensar que k = -3 reduce la figura.",
    },
    tarjetas: [
      { frente: "¿Qué ocurre con la figura si -1 < k < 0?", reverso: "Se reduce y queda invertida en el lado opuesto del centro de homotecia O." },
      { frente: "¿Cómo se obtienen las coordenadas de A' si el centro es O(0, 0)?", reverso: "Multiplicando ambas coordenadas por k: (kx, ky)." },
    ],
    diagnostico: {
      enunciado: "Si se aplica una homotecia con centro en el origen O(0,0) y razón k = -2 al punto A(3, -1), ¿cuáles son las coordenadas de A'?",
      alternativas: ["(-6, 2)", "(6, -2)", "(-1,5, 0,5)"],
      correcta: "a",
      explicacion: "Multiplicamos cada coordenada por -2: (-2 · 3, -2 · (-1)) = (-6, 2).",
    },
    practica: [
      {
        enunciado: "Un triángulo de área 15 cm^2 se transforma mediante una homotecia de razón k = 2. ¿Cuál es el área de su imagen?",
        alternativas: ["60 cm^2", "30 cm^2", "45 cm^2"],
        correcta: "a",
        explicacion: "El área se multiplica por k^2 = 2^2 = 4: 15 · 4 = 60 cm^2.",
        pistas: ["Recuerda que las áreas varían con el cuadrado de la razón.", "Calcula k^2 = 4.", "Multiplica 15 · 4 = 60 cm^2."],
      },
      {
        enunciado: "Desde un centro O, el punto P está a 6 cm y su imagen P' está a 3 cm en el lado opuesto de O. ¿Cuál es la razón k?",
        alternativas: ["-1/2", "1/2", "-2"],
        correcta: "a",
        explicacion: "|k| = OP' / OP = 3/6 = 1/2; como está al lado opuesto de O, k = -1/2.",
        pistas: ["Divide distancia de imagen sobre preimagen: 3/6.", "Al estar en el lado opuesto de O, k es negativo.", "Resulta k = -1/2."],
      },
    ],
    comprobacion: [
      {
        enunciado: "¿Qué tipo de homotecia corresponde a la imagen proyectada sobre la retina en el ojo humano?",
        alternativas: ["Inversa y reducida (-1 < k < 0)", "Directa y ampliada (k > 1)", "Identidad (k = 1)"],
        correcta: "a",
        explicacion: "Los rayos se cruzan en el cristalino, formando una imagen invertida y más pequeña que el objeto.",
      },
      {
        enunciado: "Si un lado de un cuadrado mide 4 cm y tras una homotecia mide 12 cm al mismo lado de O, la razón k es:",
        alternativas: ["3", "1/3", "-3"],
        correcta: "a",
        explicacion: "12 / 4 = 3 y al permanecer del mismo lado de O es positiva: k = 3.",
      },
      {
        enunciado: "¿Cuál propiedad se conserva siempre bajo cualquier homotecia?",
        alternativas: [
          "La medida de los ángulos interiores y el paralelismo de lados homólogos.",
          "El área exacta de la figura original.",
          "La distancia de todos los vértices al origen.",
        ],
        correcta: "a",
        explicacion: "La homotecia genera figuras semejantes con ángulos iguales y lados correspondientes paralelos.",
      },
    ],
  },
  {
    oaId: "mat-1m-oa10",
    codigo: "OA 10",
    titulo: "Semejanza, modelos a escala y teorema de Euclides",
    modulo: "Módulo 3 · Geometría",
    objetivo: "Aplicar semejanza, escalas de modelos y el teorema de Euclides a problemas geométricos y cotidianos.",
    vocabulario: [
      { termino: "Escala 1 : n", definicion: "Relación donde 1 unidad en el plano representa n unidades iguales en la realidad.", ejemplo: "En escala 1 : 200, 1 cm equivale a 200 cm (2 m)." },
      { termino: "Proyecciones p y q", definicion: "Segmentos en que la altura sobre la hipotenusa divide a esta en un triángulo rectángulo.", ejemplo: "p + q = c y hc^2 = p · q." },
    ],
    microTramo: {
      titulo: "Proporciones y triángulo rectángulo",
      consigna: "Iguala siempre las unidades antes de calcular una escala y verifica que exista ángulo recto antes de aplicar Euclides.",
      contenido: "En un triángulo rectángulo con altura hc sobre la hipotenusa c = p + q se cumple hc^2 = p · q, a^2 = p · c y b^2 = q · c.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Teorema de la altura",
      pasos: [
        "Si las proyecciones sobre la hipotenusa miden p = 4 cm y q = 9 cm,",
        "aplica hc^2 = p · q = 4 · 9 = 36.",
        "Extrae la raíz cuadrada: hc = 6 cm.",
      ],
      errorFrecuente: "Mezclar centímetros con metros al calcular escalas o olvidar extraer la raíz cuadrada en Euclides.",
    },
    tarjetas: [
      { frente: "¿Qué expresa el teorema de Euclides referido al cateto a?", reverso: "a^2 = p · c, donde p es la proyección de a y c = p + q es la hipotenusa completa." },
      { frente: "¿A cuántos metros reales equivalen 5 cm en un plano a escala 1 : 400?", reverso: "5 · 400 = 2000 cm = 20 metros." },
    ],
    diagnostico: {
      enunciado: "En un plano a escala 1 : 500, un pasillo mide 4 cm. ¿Cuál es su longitud real en metros?",
      alternativas: ["20 m", "200 m", "2 m"],
      correcta: "a",
      explicacion: "4 cm · 500 = 2000 cm; dividiendo por 100 se obtienen 20 metros.",
    },
    practica: [
      {
        enunciado: "En un triángulo rectángulo, las proyecciones de los catetos sobre la hipotenusa miden p = 3 cm y q = 12 cm. ¿Cuánto mide la altura hc?",
        alternativas: ["6 cm", "36 cm", "15 cm"],
        correcta: "a",
        explicacion: "hc^2 = 3 · 12 = 36, luego hc = 6 cm.",
        pistas: ["Aplica el teorema de Euclides de la altura: hc^2 = p · q.", "Multiplica 3 · 12 = 36.", "Extrae la raíz cuadrada: hc = 6 cm."],
      },
      {
        enunciado: "Un puente de 120 m de largo se construye en una maqueta de 40 cm. ¿Cuál es la escala de la maqueta?",
        alternativas: ["1 : 300", "1 : 3", "1 : 30"],
        correcta: "a",
        explicacion: "120 m = 12 000 cm; la escala es 40 / 12 000 = 1 / 300 (1 : 300).",
        pistas: ["Convierte 120 m a centímetros multiplicando por 100.", "Divide 40 entre 12 000.", "Simplifica por 40 para obtener 1 : 300."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En un triángulo rectángulo, la hipotenusa mide c = 10 cm y la proyección de un cateto mide p = 3,6 cm. ¿Cuánto mide ese cateto a?",
        alternativas: ["6 cm", "36 cm", "6,4 cm"],
        correcta: "a",
        explicacion: "a^2 = p · c = 3,6 · 10 = 36, por lo tanto a = 6 cm.",
      },
      {
        enunciado: "Un poste de 3 m proyecta una sombra de 2 m al mismo instante en que un edificio proyecta 14 m. ¿Qué altura tiene el edificio?",
        alternativas: ["21 m", "18 m", "9,3 m"],
        correcta: "a",
        explicacion: "Por semejanza AA: h / 3 = 14 / 2 -> h / 3 = 7 -> h = 21 m.",
      },
      {
        enunciado: "En un mapa a escala 1 : 100 000, ¿a cuántos kilómetros reales equivale 1 cm del mapa?",
        alternativas: ["1 km", "10 km", "100 km"],
        correcta: "a",
        explicacion: "100 000 cm = 1000 m = 1 km.",
      },
    ],
  },
  {
    oaId: "mat-1m-oa14",
    codigo: "OA 14",
    titulo: "Reglas aditiva y multiplicativa de la probabilidad",
    modulo: "Módulo 4 · Probabilidad",
    objetivo: "Aplicar las reglas aditiva y multiplicativa y su combinación mediante diagramas de árbol para calcular probabilidades de eventos compuestos.",
    vocabulario: [
      { termino: "Eventos mutuamente excluyentes", definicion: "Sucesos que no pueden ocurrir simultáneamente, por lo que P(A y B) = 0.", ejemplo: "Obtener 2 y obtener 5 en un solo lanzamiento de dado." },
      { termino: "Eventos independientes", definicion: "Sucesos donde la ocurrencia de uno no altera la probabilidad del otro.", ejemplo: "Extraer una bolita con reposición." },
    ],
    microTramo: {
      titulo: "Unión, intersección y árbol",
      consigna: "Usa P(A o B) = P(A) + P(B) - P(A y B) para uniones y multiplica a lo largo de cada rama en diagramas de árbol.",
      contenido: "Revisa siempre si la extracción es con o sin reposición y suma todas las ramas favorables excluyentes para eventos compuestos.",
    },
    ejemplo: {
      titulo: "Ejemplo clave · Sin reposición",
      pasos: [
        "Urna con 3 fichas rojas y 2 azules (total 5). Sacas dos sin reposición.",
        "Primera roja: 3/5. Segunda roja: quedan 2 de 4 (2/4).",
        "Multiplica: (3/5) · (2/4) = 6/20 = 3/10.",
      ],
      errorFrecuente: "Olvidar restar la intersección en eventos no excluyentes o no descontar el total en extracciones sin reposición.",
    },
    tarjetas: [
      { frente: "En un diagrama de árbol, ¿cuándo se multiplica y cuándo se suma?", reverso: "Se multiplica a lo largo de una misma rama y se suman ramas distintas favorables." },
      { frente: "¿Cómo ayuda el evento complemento para calcular 'al menos uno'?", reverso: "P(al menos uno) = 1 - P(ninguno)." },
    ],
    diagnostico: {
      enunciado: "Al lanzar un dado común de 6 caras, ¿cuál es la probabilidad de obtener un número par o un número mayor que 4?",
      alternativas: ["2/3", "5/6", "1/2"],
      correcta: "a",
      explicacion: "Pares: {2, 4, 6} (3/6). Mayores que 4: {5, 6} (2/6). Intersección: {6} (1/6). Regla aditiva: 3/6 + 2/6 - 1/6 = 4/6 = 2/3.",
    },
    practica: [
      {
        enunciado: "Una caja contiene 4 lápices negros y 2 rojos. Se extraen dos lápices seguidos sin reposición. ¿Cuál es la probabilidad de que ambos sean negros?",
        alternativas: ["2/5", "4/9", "1/3"],
        correcta: "a",
        explicacion: "P(N1 y N2) = (4/6) · (3/5) = 12/30 = 2/5.",
        pistas: ["Al inicio hay 4 negros de 6 totales.", "Sin reposición, quedan 3 negros de 5 totales.", "Multiplica (4/6) · (3/5) = 12/30 = 2/5."],
      },
      {
        enunciado: "Se lanza una moneda equilibrada y un dado común. ¿Cuál es la probabilidad de obtener cara y un número menor que 3?",
        alternativas: ["1/6", "5/6", "1/3"],
        correcta: "a",
        explicacion: "Son independientes: P(cara) = 1/2 y P(< 3) = 2/6 = 1/3. Producto: (1/2) · (1/3) = 1/6.",
        pistas: ["Moneda y dado son eventos independientes.", "Números menores que 3 en un dado son 1 y 2 (probabilidad 2/6 = 1/3).", "Multiplica (1/2) · (1/3) = 1/6."],
      },
    ],
    comprobacion: [
      {
        enunciado: "En una bolsa con 3 fichas azules y 2 verdes se sacan dos sin reposición. ¿Cuál es la probabilidad de sacar una de cada color?",
        alternativas: ["3/5", "3/10", "2/5"],
        correcta: "a",
        explicacion: "P(A,V) + P(V,A) = (3/5)(2/4) + (2/5)(3/4) = 6/20 + 6/20 = 12/20 = 3/5.",
      },
      {
        enunciado: "Si se lanza un dado común dos veces, ¿cuál es la probabilidad de obtener al menos un 6?",
        alternativas: ["11/36", "25/36", "1/3"],
        correcta: "a",
        explicacion: "Usando el complemento: 1 - (5/6)(5/6) = 1 - 25/36 = 11/36.",
      },
      {
        enunciado: "Si P(A) = 0,4, P(B) = 0,5 y P(A y B) = 0,2, entonces P(A o B) es:",
        alternativas: ["0,7", "0,9", "0,2"],
        correcta: "a",
        explicacion: "P(A o B) = 0,4 + 0,5 - 0,2 = 0,7.",
      },
    ],
  },
];
