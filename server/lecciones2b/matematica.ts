import type { Leccion2b } from "./tipos";

const q = (enunciado: string, a: string, b: string, c: string, explicacion: string) => ({
  enunciado, alternativas: [a, b, c] as [string, string, string], correcta: "a" as const, explicacion,
});
const p = (enunciado: string, a: string, b: string, c: string, explicacion: string, p1: string, p2: string, p3: string) => ({
  ...q(enunciado, a, b, c, explicacion), pistas: [p1, p2, p3] as [string, string, string],
});

export const LECCIONES_2B_MATEMATICA: Leccion2b[] = [
  {
    oaId: "mat-2b-oa2", codigo: "OA 2", titulo: "Leer y Representar Números del 0 al 100", modulo: "Módulo 1 · Números hasta 100",
    objetivo: "Leer, escribir y representar cantidades del 0 al 100 en forma concreta, pictórica y simbólica.",
    vocabulario: [
      { termino: "Decena", definicion: "Grupo de 10 unidades juntas.", ejemplo: "3 barras de diez forman 30." },
      { termino: "Representación pictórica", definicion: "Dibujo de barras y puntos que muestra una cantidad.", ejemplo: "4 barras y 7 puntos muestran 47." }
    ],
    microTramo: { titulo: "Tres formas de mostrar un número", consigna: "Une bloques, dibujos y cifras para cualquier número hasta 100.", contenido: "Un número puede mostrarse con material concreto (bloques), dibujos (pictórico) y cifras o palabras (simbólico)." },
    ejemplo: { titulo: "Representar 47", pasos: ["Dibuja 4 barras de diez (40).", "Agrega 7 cubitos sueltos (7).", "Escribe con palabras: cuarenta y siete."], errorFrecuente: "Invertir las cifras y leer 47 como 74." },
    tarjetas: [{ frente: "4 barras de 10 + 7 cubitos", reverso: "47 (cuarenta y siete)." }, { frente: "10 unidades sueltas", reverso: "Se canjean por 1 decena." }],
    diagnostico: q("¿Qué número representan 5 barras de diez y 3 cubitos sueltos?", "53", "35", "503", "5 decenas valen 50 y 3 unidades suman 53."),
    practica: [
      p("¿Cómo se escribe en cifras 'setenta y ocho'?", "78", "87", "68", "Setenta son 7 decenas y ocho son 8 unidades: 78.", "Setenta viene de 7 decenas.", "Ocho son 8 unidades.", "Junta 70 + 8 = 78."),
      p("Si tienes 6 monedas de $10 y 4 monedas de $1, ¿cuánto dinero tienes?", "$64", "$46", "$10", "6 monedas de $10 suman $60, más $4 son $64.", "Cuenta de 10 en 10 seis veces.", "Suma las 4 monedas de $1.", "60 + 4 = 64.")
    ],
    comprobacion: [
      q("¿Qué número equivale a 8 decenas y 0 unidades?", "80", "8", "18", "8 grupos de 10 forman exactamente 80."),
      q("¿Cómo se escribe correctamente el número 24 en palabras?", "Veinticuatro", "Veinte y cuatro", "Cuarenta y dos", "Los números del 16 al 29 se escriben en una sola palabra: veinticuatro."),
      q("¿Cuántas barras de 10 necesitas para representar el número 90?", "9 barras", "90 barras", "10 barras", "9 decenas valen 90 unidades.")
    ]
  },
  {
    oaId: "mat-2b-oa3", codigo: "OA 3", titulo: "Comparar y Ordenar Números hasta 100", modulo: "Módulo 1 · Números hasta 100",
    objetivo: "Comparar y ordenar números del 0 al 100 usando los símbolos >, < e =.",
    vocabulario: [
      { termino: "Mayor que (>)", definicion: "Símbolo cuya abertura apunta hacia la cantidad más grande.", ejemplo: "74 > 47." },
      { termino: "Menor que (<)", definicion: "Símbolo cuya punta señala la cantidad más pequeña.", ejemplo: "29 < 35." }
    ],
    microTramo: { titulo: "Comparar decenas primero", consigna: "Mira siempre las decenas antes de mirar las unidades.", contenido: "Para ordenar números de dos cifras compara primero sus decenas; solo si son iguales desempata con las unidades." },
    ejemplo: { titulo: "Ordenar 63, 49 y 61", pasos: ["49 tiene 4 decenas, es el menor.", "Entre 61 y 63 ambos tienen 6 decenas, pero 1 < 3.", "Orden final: 49 < 61 < 63."], errorFrecuente: "Pensar que 59 es mayor que 61 porque 9 es mayor que 1." },
    tarjetas: [{ frente: "59 vs. 61", reverso: "59 < 61 porque 5 decenas es menor que 6 decenas." }, { frente: "Recta numérica", reverso: "Los números aumentan hacia la derecha." }],
    diagnostico: q("¿Qué signo completa correctamente 68 __ 86?", "< (menor que)", "> (mayor que)", "= (igual)", "68 tiene 6 decenas y 86 tiene 8 decenas, por lo tanto 68 < 86."),
    practica: [
      p("¿Cuál grupo está ordenado de MENOR a MAYOR?", "38, 45, 51", "51, 45, 38", "45, 38, 51", "38 < 45 < 51 avanza correctamente de menor a mayor.", "Busca el número con menos decenas al comienzo.", "3 decenas es menor que 4 y 5 decenas.", "Verifica que cada número crezca."),
      p("¿Cuál número es MAYOR que 72 y MENOR que 80?", "76", "69", "83", "76 está entre 72 y 80.", "Debe tener 7 decenas.", "Su unidad debe ser mayor que 2.", "72 < 76 < 80.")
    ],
    comprobacion: [
      q("¿Qué comparación es verdadera?", "61 > 59", "42 > 50", "88 < 79", "61 tiene 6 decenas y 59 tiene 5 decenas, así que 61 > 59."),
      q("Si ordenas 90, 25 y 52 de MAYOR a MENOR, ¿qué número va primero?", "90", "25", "52", "90 tiene 9 decenas, es el mayor de los tres."),
      q("¿Qué número se ubica justo entre 49 y 51 en la recta numérica?", "50", "48", "52", "Al contar de 1 en 1: 49, 50, 51.")
    ]
  },
  {
    oaId: "mat-2b-oa5", codigo: "OA 5", titulo: "Componer y Descomponer Números hasta 100", modulo: "Módulo 1 · Números hasta 100",
    objetivo: "Componer y descomponer aditivamente números del 0 al 100 de forma canónica y flexible.",
    vocabulario: [
      { termino: "Descomponer", definicion: "Separar un número en dos o más sumandos que juntos dan el mismo total.", ejemplo: "56 = 50 + 6 o 40 + 16." },
      { termino: "Componer", definicion: "Juntar partes sumándolas para formar un número.", ejemplo: "70 + 4 compone 74." }
    ],
    microTramo: { titulo: "Armar y desarmar números", consigna: "Encuentra distintas sumas que formen la misma cantidad.", contenido: "Descomponer un número en decenas y unidades o repartir sus decenas en otras sumas hace más ágil el cálculo mental." },
    ejemplo: { titulo: "Descomponer 72 de dos formas", pasos: ["Forma canónica: 70 + 2 = 72.", "Forma flexible: 60 + 12 = 72.", "Ambas suman exactamente 72."], errorFrecuente: "Descomponer 72 como 7 + 2 (olvidando que el 7 vale 70)." },
    tarjetas: [{ frente: "Descomposición canónica de 65", reverso: "60 + 5." }, { frente: "Descomposición flexible de 65", reverso: "50 + 15 o 40 + 25." }],
    diagnostico: q("¿Qué número se compone con 80 + 7?", "87", "78", "15", "80 más 7 forman 87."),
    practica: [
      p("¿Cuál de estas sumas es una descomposición correcta de 54?", "40 + 14", "5 + 4", "50 + 40", "40 + 14 = 54.", "Suma cada opción para comprobar.", "5 + 4 solo da 9.", "40 + 10 = 50 y + 4 = 54."),
      p("Si descompones 63 como 50 + __, ¿qué número falta?", "13", "3", "23", "50 + 13 = 63.", "A 60 le quitamos 10 para dejar 50.", "Esos 10 se suman a las 3 unidades.", "10 + 3 = 13.")
    ],
    comprobacion: [
      q("¿Cuál es la descomposición en decenas y unidades de 96?", "90 + 6", "9 + 6", "60 + 9", "9 decenas valen 90 y 6 unidades valen 6: 90 + 6."),
      q("¿Qué número resulta al componer 30 + 25?", "55", "325", "50", "30 + 20 = 50 y + 5 = 55."),
      q("¿Cuál descomposición NO suma 48?", "30 + 8", "40 + 8", "20 + 28", "30 + 8 = 38, distinto de 48.")
    ]
  },
  {
    oaId: "mat-2b-oa7", codigo: "OA 7", titulo: "Valor Posicional: Unidades y Decenas", modulo: "Módulo 1 · Números hasta 100",
    objetivo: "Identificar decenas y unidades en números hasta 100 reconociendo el valor de cada dígito según su posición.",
    vocabulario: [
      { termino: "Valor posicional", definicion: "Valor que toma un dígito según la columna que ocupa (D o U).", ejemplo: "En 53 el 5 vale 50; en 35 el 5 vale 5." },
      { termino: "Unidad (U)", definicion: "Posición de la derecha que cuenta de 1 en 1.", ejemplo: "En 68 hay 8 unidades." }
    ],
    microTramo: { titulo: "El lugar cambia el valor", consigna: "Ubica cada cifra en Decenas (D) o Unidades (U) para saber cuánto vale.", contenido: "En un número de dos cifras, el dígito de la izquierda indica grupos de 10 (decenas) y el de la derecha elementos sueltos (unidades)." },
    ejemplo: { titulo: "Valor del 5 en 53 y 35", pasos: ["En 53, el 5 está en Decenas -> vale 50.", "En 35, el 5 está en Unidades -> vale 5.", "El 5 en 53 vale diez veces más."], errorFrecuente: "Responder que el 8 en 84 vale '8' en lugar de 80." },
    tarjetas: [{ frente: "En 74, ¿cuánto vale el 7?", reverso: "70 unidades (7 decenas)." }, { frente: "10 decenas juntas", reverso: "Forman 100 unidades (1 centena)." }],
    diagnostico: q("En el número 64, ¿cuánto vale el dígito 6?", "60", "6", "64", "El 6 ocupa la posición de las decenas, por lo que vale 60 unidades."),
    practica: [
      p("¿Qué número tiene 7 decenas y 2 unidades?", "72", "27", "9", "7 decenas (70) más 2 unidades forman 72.", "Pon las decenas a la izquierda.", "Pon las unidades a la derecha.", "70 + 2 = 72."),
      p("¿En cuál número el dígito 4 vale 40?", "48", "84", "14", "En 48 el 4 está en las decenas, así que vale 40.", "Busca el número donde el 4 esté a la izquierda.", "En 84 y 14 el 4 está en las unidades (vale 4).", "En 48 vale 40.")
    ],
    comprobacion: [
      q("¿Cuántas decenas completas hay en el número 95?", "9 decenas", "5 decenas", "95 decenas", "El dígito de las decenas en 95 es 9 (vale 90)."),
      q("Si cambias las cifras de 29 para formar 92, ¿qué ocurrió con el valor del 9?", "Aumentó de 9 a 90.", "Disminuyó de 90 a 9.", "No cambió nada.", "Al pasar de unidades a decenas, el 9 pasó de valer 9 a valer 90."),
      q("¿A cuántas unidades equivalen 10 decenas?", "100 unidades", "10 unidades", "20 unidades", "10 grupos de 10 forman exactamente 100.")
    ]
  },
  {
    oaId: "mat-2b-oa9", codigo: "OA 9", titulo: "Adición y Sustracción hasta 100", modulo: "Módulo 2 · Operaciones y Patrones",
    objetivo: "Resolver adiciones y sustracciones hasta 100 con y sin canje aplicadas a problemas cotidianos.",
    vocabulario: [
      { termino: "Canje en suma", definicion: "Cambiar 10 unidades por 1 decena nueva cuando las unidades suman 10 o más.", ejemplo: "En 28 + 15, 8 + 5 = 13 -> escribo 3 y llevo 1 decena." },
      { termino: "Operaciones inversas", definicion: "La resta comprueba la suma y la suma comprueba la resta.", ejemplo: "Si 37 + 26 = 63, entonces 63 - 26 = 37." }
    ],
    microTramo: { titulo: "Sumar y restar con seguridad", consigna: "Alinea unidades con unidades y decenas con decenas; usa canje cuando corresponda.", contenido: "Para sumar o restar hasta 100 puedes descomponer en decenas y unidades o usar el algoritmo vertical cuidando los canjes." },
    ejemplo: { titulo: "Sumar 37 + 26 con canje", pasos: ["Suma unidades: 7 + 6 = 13 (anoto 3 y llevo 1D).", "Suma decenas: 3 + 2 + 1 = 6D.", "Total: 63."], errorFrecuente: "Olvidar sumar la decena que se llevó en el canje." },
    tarjetas: [{ frente: "34 + 25", reverso: "59 (sin canje)." }, { frente: "37 + 26", reverso: "63 (con canje)." }],
    diagnostico: q("¿Cuál es el resultado de 42 + 35?", "77", "76", "87", "40 + 30 = 70 y 2 + 5 = 7 -> 77."),
    practica: [
      p("Camila tiene 28 láminas y su amiga le regala 16. ¿Cuántas láminas tiene ahora?", "44", "34", "42", "28 + 16 = 44 (8 + 6 = 14, anoto 4 y llevo 1 decena).", "Debes sumar 28 + 16.", "Suma 8 + 6 = 14 (son 1D y 4U).", "Suma decenas: 2 + 1 + 1 = 4 -> 44."),
      p("En una caja había 65 lápices y se prestaron 23. ¿Cuántos lápices quedan en la caja?", "42", "88", "48", "65 - 23 = 42.", "Como se prestaron, debes restar.", "Resta unidades: 5 - 3 = 2.", "Resta decenas: 6 - 2 = 4 -> 42.")
    ],
    comprobacion: [
      q("Calcula 52 - 18 usando canje:", "34", "44", "36", "Desagrupando 1 decena: 12 - 8 = 4 y 4 - 1 = 3 -> 34."),
      q("Si 46 + 29 = 75, ¿qué resta comprueba este resultado?", "75 - 29 = 46", "75 + 29 = 46", "46 - 29 = 75", "La resta inversa de 46 + 29 = 75 es 75 - 29 = 46."),
      q("Un bus lleva 38 pasajeros y suben 24 más. ¿Cuántos pasajeros viajan ahora?", "62", "52", "61", "38 + 24 = 62.")
    ]
  },
  {
    oaId: "mat-2b-oa11", codigo: "OA 11", titulo: "Introducción a la Multiplicación como Suma Reiterada", modulo: "Módulo 2 · Operaciones y Patrones",
    objetivo: "Comprender la multiplicación como suma reiterada de grupos iguales usando arreglos y tablas del 2, 5 y 10.",
    vocabulario: [
      { termino: "Suma iterada", definicion: "Sumar varias veces el mismo número.", ejemplo: "5 + 5 + 5 = 3 x 5 = 15." },
      { termino: "Producto", definicion: "Resultado de una multiplicación.", ejemplo: "En 4 x 5 = 20, el producto es 20." }
    ],
    microTramo: { titulo: "Grupos iguales y arreglos", consigna: "Convierte sumas de grupos iguales en multiplicaciones claras.", contenido: "Multiplicar abrevia sumas repetidas cuando todos los grupos tienen la misma cantidad; además 3 x 5 vale lo mismo que 5 x 3." },
    ejemplo: { titulo: "3 filas con 5 sillas", pasos: ["Suma iterada: 5 + 5 + 5 = 15.", "Multiplicación: 3 x 5 = 15.", "Hay 15 sillas en total."], errorFrecuente: "Sumar los factores en lugar de multiplicar (confundir 4 x 5 con 4 + 5)." },
    tarjetas: [{ frente: "4 veces 5", reverso: "4 x 5 = 20." }, { frente: "6 veces 10", reverso: "6 x 10 = 60." }],
    diagnostico: q("¿Qué multiplicación representa la suma 2 + 2 + 2 + 2?", "4 x 2 = 8", "2 + 4 = 6", "3 x 2 = 6", "El 2 se repite 4 veces: 4 x 2 = 8."),
    practica: [
      p("Hay 5 cajas con 5 galletas cada una. ¿Cuántas galletas hay en total?", "25", "10", "20", "5 x 5 = 25 galletas.", "Son 5 grupos iguales de 5.", "Cuenta de 5 en 5 cinco veces.", "5, 10, 15, 20, 25."),
      p("Si 7 x 2 = 14, ¿cuánto vale 2 x 7?", "14", "9", "21", "Por propiedad conmutativa, cambiar el orden de los factores mantiene el producto: 14.", "El orden de los factores no cambia el producto.", "7 veces 2 es igual a 2 veces 7.", "7 + 7 = 14.")
    ],
    comprobacion: [
      q("¿Cuántas ruedas tienen en total 6 bicicletas (2 ruedas cada una)?", "12 ruedas", "8 ruedas", "10 ruedas", "6 x 2 = 12 ruedas."),
      q("¿Cuál es el resultado de 8 x 10?", "80", "18", "800", "8 veces 10 equivale a 8 decenas = 80."),
      q("¿En cuál situación SÍ puedes usar una sola multiplicación para hallar el total?", "4 floreros con 3 flores cada uno.", "Un florero con 3 flores y otro con 7 flores.", "Un lápiz rojo y dos cuadernos.", "Solo se multiplica cuando todos los grupos tienen igual cantidad.")
    ]
  },
  {
    oaId: "mat-2b-oa12", codigo: "OA 12", titulo: "Patrones Numéricos y Secuencias", modulo: "Módulo 2 · Operaciones y Patrones",
    objetivo: "Identificar la regla de formación y completar patrones numéricos crecientes y decrecientes hasta 100.",
    vocabulario: [
      { termino: "Patrón numérico", definicion: "Secuencia ordenada de números que sigue una regla constante.", ejemplo: "10, 15, 20, 25 sigue la regla +5." },
      { termino: "Regla de formación", definicion: "Operación fija (+ o -) que se aplica en cada salto.", ejemplo: "En 30, 27, 24, 21 la regla es restar 3." }
    ],
    microTramo: { titulo: "Descubrir la regla secreta", consigna: "Comprueba el salto entre dos parejas seguidas para hallar la regla.", contenido: "Si la secuencia crece la regla suma; si decrece la regla resta. Verificar el número posterior al espacio vacío asegura que no haya errores." },
    ejemplo: { titulo: "Completar 14, 17, 20, __, 26", pasos: ["De 14 a 17 suma 3; de 17 a 20 suma 3.", "Aplica +3: 20 + 3 = 23.", "Verifica: 23 + 3 = 26."], errorFrecuente: "Adivinar mirando solo el primer número sin comprobar la regla en los siguientes." },
    tarjetas: [{ frente: "Patrón creciente", reverso: "Los números aumentan sumando una cantidad fija." }, { frente: "Patrón decreciente", reverso: "Los números bajan restando una cantidad fija." }],
    diagnostico: q("¿Qué número continúa el patrón: 10, 15, 20, 25, __?", "30", "26", "35", "La regla es sumar 5: 25 + 5 = 30."),
    practica: [
      p("¿Cuál es la regla del patrón 50, 45, 40, 35, 30?", "Restar 5 en cada paso.", "Sumar 5 en cada paso.", "Restar 10 en cada paso.", "Cada número baja 5 respecto al anterior.", "Observa si los números suben o bajan.", "Calcula 50 - 45 = 5.", "La regla es -5."),
      p("Completa el número faltante: 12, 16, 20, __, 28.", "24", "22", "26", "La regla es sumar 4: 20 + 4 = 24 y 24 + 4 = 28.", "Calcula el salto de 12 a 16: suma 4.", "Suma 4 al 20.", "Comprueba sumando 4 más para llegar a 28.")
    ],
    comprobacion: [
      q("En la tabla del 100, si bajas una fila desde el 24 al 34 y luego al 44, ¿cuál es la regla?", "Sumar 10.", "Sumar 1.", "Restar 10.", "Cada fila hacia abajo en la tabla del 100 suma 10."),
      q("¿Qué número falta en el patrón decreciente 40, 38, 36, __, 32?", "34", "35", "30", "Baja de 2 en 2: 36 - 2 = 34."),
      q("¿Cuál secuencia sigue la regla 'sumar 3'?", "6, 9, 12, 15", "6, 8, 10, 12", "15, 12, 9, 6", "6+3=9, 9+3=12, 12+3=15.")
    ]
  },
  {
    oaId: "mat-2b-oa13", codigo: "OA 13", titulo: "Igualdad y Desigualdad con Balanzas", modulo: "Módulo 2 · Operaciones y Patrones",
    objetivo: "Explicar y registrar igualdades y desigualdades hasta 20 usando balanzas y los símbolos =, > y <.",
    vocabulario: [
      { termino: "Igualdad (=)", definicion: "Equilibrio donde ambos lados tienen exactamente el mismo valor.", ejemplo: "8 + 4 = 10 + 2." },
      { termino: "Desigualdad (> o <)", definicion: "Desequilibrio donde un lado vale más que el otro.", ejemplo: "9 + 5 > 10 + 1." }
    ],
    microTramo: { titulo: "Equilibrar ambos platillos", consigna: "Calcula primero el valor de cada lado antes de comparar.", contenido: "En una balanza horizontal los dos platillos suman lo mismo (=). Si se inclina, el platillo más bajo pesa más." },
    ejemplo: { titulo: "Hallar el valor oculto en 14 = 9 + bolsa", pasos: ["Ambos platillos deben sumar 14.", "Resta 14 - 9 = 5.", "Comprueba: 9 + 5 = 14."], errorFrecuente: "Creer que el platillo que sube hacia arriba es el más pesado (al revés: el más pesado baja)." },
    tarjetas: [{ frente: "Balanza horizontal", reverso: "Igualdad (=): ambos lados valen lo mismo." }, { frente: "Platillo hacia abajo", reverso: "Indica el lado de MAYOR peso o valor." }],
    diagnostico: q("¿Qué signo corresponde entre 7 + 6 __ 10 + 3?", "= (igual)", "> (mayor que)", "< (menor que)", "7 + 6 = 13 y 10 + 3 = 13, por lo tanto son iguales."),
    practica: [
      p("Una balanza equilibrada tiene 15 cubos a la izquierda y 8 cubos más una caja a la derecha. ¿Cuántos cubos hay en la caja?", "7 cubos", "23 cubos", "6 cubos", "8 + 7 = 15, así que la caja contiene 7 cubos.", "La balanza equilibrada indica igualdad: 15 = 8 + caja.", "Calcula cuánto falta desde 8 hasta 15.", "15 - 8 = 7."),
      p("Si el lado izquierdo tiene 9 + 4 y el derecho tiene 8 + 2, ¿hacia qué lado se inclina la balanza?", "Hacia la izquierda porque 13 > 10.", "Hacia la derecha porque 10 > 13.", "Queda equilibrada.", "9 + 4 = 13 y 8 + 2 = 10; el lado más pesado (13) baja.", "Suma cada lado primero.", "Compara 13 con 10.", "El platillo con mayor peso baja.")
    ],
    comprobacion: [
      q("¿Qué número hace verdadera la igualdad 12 + __ = 18?", "6", "5", "30", "12 + 6 = 18."),
      q("¿Cuál expresión representa una desigualdad verdadera?", "8 + 5 > 7 + 4", "6 + 6 > 15", "9 + 2 < 5 + 3", "8 + 5 = 13 y 7 + 4 = 11; efectivamente 13 > 11."),
      q("Si a una balanza equilibrada le agregas 3 cubos en el platillo izquierdo, ¿qué debes hacer para mantenerla equilibrada?", "Agregar 3 cubos también en el platillo derecho.", "Quitar 3 cubos del platillo derecho.", "No hacer nada.", "Agregar la misma cantidad en ambos lados conserva la igualdad.")
    ]
  },
  {
    oaId: "mat-2b-oa15", codigo: "OA 15", titulo: "Figuras Planas: Círculos, Triángulos, Cuadrados y Rectángulos", modulo: "Módulo 3 · Geometría y Medición",
    objetivo: "Describir, comparar y clasificar figuras 2D identificando número de lados rectos, curvos y vértices.",
    vocabulario: [
      { termino: "Vértice", definicion: "Esquina o punto donde se unen dos lados rectos de una figura.", ejemplo: "Un triángulo tiene 3 vértices." },
      { termino: "Figura 2D", definicion: "Figura plana con largo y ancho pero sin volumen.", ejemplo: "Triángulos, cuadrados, rectángulos y círculos." }
    ],
    microTramo: { titulo: "Contar lados y vértices", consigna: "Identifica cada figura 2D por sus lados y vértices aunque esté girada.", contenido: "El triángulo tiene 3 lados y 3 vértices; cuadrado y rectángulo tienen 4 lados y 4 vértices; el círculo tiene borde curvo y 0 vértices." },
    ejemplo: { titulo: "Comparar cuadrado y rectángulo", pasos: ["Ambos tienen 4 lados rectos y 4 vértices.", "El cuadrado tiene los 4 lados de igual medida.", "El rectángulo común tiene dos lados más largos y dos más cortos."], errorFrecuente: "Pensar que un cuadrado girado en punta deja de ser cuadrado." },
    tarjetas: [{ frente: "Triángulo", reverso: "3 lados rectos y 3 vértices." }, { frente: "Círculo", reverso: "Borde curvo cerrado, 0 vértices." }],
    diagnostico: q("¿Qué figura 2D tiene 4 lados rectos de igual longitud y 4 vértices?", "El cuadrado.", "El triángulo.", "El círculo.", "El cuadrado posee 4 lados iguales y 4 vértices."),
    practica: [
      p("¿Cuántos lados y vértices tiene un triángulo?", "3 lados y 3 vértices.", "4 lados y 4 vértices.", "0 vértices.", "Tri- significa tres: 3 lados y 3 vértices.", "Piensa en el prefijo 'tri' como triciclo.", "Cuenta sus esquinas.", "Tiene 3 lados y 3 vértices."),
      p("¿Qué figura 2D NO tiene lados rectos ni vértices?", "El círculo.", "El rectángulo.", "El cuadrado.", "El círculo está formado por una línea curva cerrada sin esquinas.", "Observa la forma de una moneda o reloj redondo.", "¿Tiene puntas o esquinas? No.", "Es el círculo.")
    ],
    comprobacion: [
      q("¿En qué se parecen un cuadrado y un rectángulo?", "Ambos tienen 4 lados rectos y 4 vértices.", "Ambos tienen 3 lados.", "Ninguno tiene vértices.", "Ambos pertenecen a la familia de los cuadriláteros de 4 lados y 4 vértices."),
      q("Si giras un triángulo dibujado en cartulina para que apunte hacia abajo, ¿qué figura sigue siendo?", "Sigue siendo un triángulo.", "Se convierte en círculo.", "Se convierte en cuadrado.", "Cambiar la orientación no altera el número de lados ni vértices."),
      q("Una ventana rectangular mide 2 m de largo y 1 m de ancho. ¿Cuántos vértices tiene?", "4 vértices.", "2 vértices.", "6 vértices.", "Todo rectángulo tiene 4 vértices.")
    ]
  },
  {
    oaId: "mat-2b-oa16", codigo: "OA 16", titulo: "Cuerpos 3D: Esferas, Conos, Cubos y Paralelepípedos", modulo: "Módulo 3 · Geometría y Medición",
    objetivo: "Describir y comparar figuras 3D según sus caras, aristas, vértices y capacidad de rodar o deslizarse.",
    vocabulario: [
      { termino: "Cara", definicion: "Superficie plana o curva que limita un cuerpo 3D.", ejemplo: "Un cubo tiene 6 caras cuadradas planas." },
      { termino: "Arista", definicion: "Borde o línea donde se unen dos caras de un cuerpo geométrico.", ejemplo: "El cubo tiene 12 aristas." }
    ],
    microTramo: { titulo: "Cuerpos que ruedan y cuerpos que se deslizan", consigna: "Observa caras planas y superficies curvas en objetos cotidianos.", contenido: "Cubos y paralelepípedos solo tienen caras planas (se deslizan); esferas, conos y cilindros tienen superficies curvas que les permiten rodar." },
    ejemplo: { titulo: "Estampar una cara del cubo", pasos: ["El cubo tiene 6 caras cuadradas.", "Al pintar y apoyar una cara en papel queda una figura 2D.", "La huella de un cubo es un cuadrado."], errorFrecuente: "Llamar 'cuadrado' a un dado (el dado es un cubo 3D; cada cara es un cuadrado 2D)." },
    tarjetas: [{ frente: "Cubo", reverso: "6 caras cuadradas, 12 aristas, 8 vértices; no rueda." }, { frente: "Esfera", reverso: "Superficie totalmente curva, 0 vértices; rueda en todo sentido." }],
    diagnostico: q("¿Qué cuerpo 3D tiene exactamente 6 caras cuadradas iguales, como un dado?", "El cubo.", "La esfera.", "El cono.", "El cubo posee 6 caras cuadradas planas."),
    practica: [
      p("¿Cuál de estos cuerpos 3D puede rodar fácilmente en cualquier dirección como una pelota?", "La esfera.", "El cubo.", "El paralelepípedo.", "La esfera tiene una superficie completamente curva sin vértices ni caras planas.", "Piensa en un balón de fútbol o una naranja.", "No tiene esquinas ni caras planas.", "Es la esfera."),
      p("Si apoyas la base plana de un cono sobre plasticina, ¿qué figura 2D queda marcada?", "Un círculo.", "Un triángulo.", "Un cuadrado.", "La única cara plana del cono tiene forma circular.", "Mira la base de un gorro de cumpleaños.", "Tiene borde redondo.", "Deja la huella de un círculo.")
    ],
    comprobacion: [
      q("Una caja de zapatos tiene 6 caras rectangulares planas. ¿Qué cuerpo geométrico representa?", "Un paralelepípedo (prisma rectangular).", "Una esfera.", "Un cono.", "Las cajas rectangulares son paralelepípedos."),
      q("¿Por qué un cubo solo se desliza y no rueda por una mesa?", "Porque todas sus caras son planas y tiene aristas rectas.", "Porque no tiene caras.", "Porque es una figura 2D sin volumen.", "Para rodar un cuerpo necesita al menos una superficie curva."),
      q("¿Cuántos vértices (esquinas) tiene un cubo?", "8 vértices.", "4 vértices.", "0 vértices.", "El cubo tiene 4 vértices arriba y 4 abajo: 8 en total.")
    ]
  },
  {
    oaId: "mat-2b-oa19", codigo: "OA 19", titulo: "Medir Longitudes en Centímetros y Metros", modulo: "Módulo 3 · Geometría y Medición",
    objetivo: "Determinar longitudes usando medidas no estandarizadas y unidades estandarizadas (cm y m) con regla.",
    vocabulario: [
      { termino: "Centímetro (cm)", definicion: "Unidad estandarizada para medir objetos pequeños como lápices o cuadernos.", ejemplo: "Un lápiz nuevo mide cerca de 15 cm." },
      { termino: "Metro (m)", definicion: "Unidad estandarizada igual a 100 cm usada para distancias o cosas grandes.", ejemplo: "Una puerta mide alrededor de 2 metros de alto." }
    ],
    microTramo: { titulo: "Medir siempre desde el cero", consigna: "Elige cm o m según el tamaño y apoya el objeto en la marca del 0.", contenido: "1 metro equivale a 100 centímetros. Usar unidades estandarizadas permite que dos personas obtengan exactamente la misma medida." },
    ejemplo: { titulo: "Medir un lápiz con regla", pasos: ["Alinea el extremo izquierdo del lápiz en el 0.", "Lee la marca donde termina la punta: 14.", "Escribe 14 cm."], errorFrecuente: "Empezar a medir desde el 1 en vez del 0, sumando 1 cm de más." },
    tarjetas: [{ frente: "1 metro", reverso: "Equivale a 100 centímetros (1 m = 100 cm)." }, { frente: "Lápiz / goma -> ¿cm o m?", reverso: "Centímetros (cm)." }],
    diagnostico: q("¿Qué unidad de medida conviene usar para medir el largo de una cancha de fútbol?", "Metros (m).", "Centímetros (cm).", "Clips de papel.", "Para longitudes grandes como una cancha se emplean metros."),
    practica: [
      p("¿A cuántos centímetros equivalen 2 metros?", "200 cm", "20 cm", "102 cm", "Como 1 m = 100 cm, entonces 2 m = 200 cm.", "Recuerda que 1 metro tiene 100 centímetros.", "Suma 100 + 100.", "2 m = 200 cm."),
      p("Un borrador se coloca en una regla desde la marca del 2 cm hasta la marca del 7 cm. ¿Cuánto mide el borrador?", "5 cm", "7 cm", "9 cm", "Como no partió en 0, restamos 7 - 2 = 5 cm.", "Fíjate que no empezó en 0 sino en 2.", "Cuenta los espacios desde 2 hasta 7.", "7 - 2 = 5 cm.")
    ],
    comprobacion: [
      q("¿En qué número de la regla debes ubicar el inicio de un objeto para leer su medida directamente?", "En el 0.", "En el 1.", "En el 10.", "Alinear en el 0 permite leer la longitud exacta en el otro extremo."),
      q("¿Qué unidad es más adecuada para medir el ancho de tu cuaderno?", "Centímetros (cm).", "Kilómetros.", "Metros enteros.", "Un cuaderno mide alrededor de 20 cm."),
      q("¿Por qué es mejor medir con regla en cm que usando palmas de la mano?", "Porque el centímetro mide siempre igual para todas las personas.", "Porque las reglas no tienen números.", "Porque todas las manos miden exactamente lo mismo.", "Las unidades estandarizadas aseguran mediciones exactas y comparables.")
    ]
  },
  {
    oaId: "mat-2b-oa20", codigo: "OA 20", titulo: "Recolectar y Registrar Datos en Tablas", modulo: "Módulo 4 · Datos y Gráficos",
    objetivo: "Recolectar y registrar datos de encuestas y juegos aleatorios en tablas de conteo y frecuencia.",
    vocabulario: [
      { termino: "Tabla de conteo", definicion: "Tabla con rayitas agrupadas de 5 en 5 para registrar cada dato.", ejemplo: "Facilita contar resultados de dados o encuestas." },
      { termino: "Frecuencia", definicion: "Número total de veces que ocurre un resultado o categoría.", ejemplo: "Si salieron 8 caras, la frecuencia de cara es 8." }
    ],
    microTramo: { titulo: "Ordenar datos para responder preguntas", consigna: "Cuenta de 5 en 5 y comprueba la suma total de respuestas.", contenido: "Registrar datos de monedas, dados o encuestas en tablas permite saber rápidamente qué opción ganó, cuál salió menos y cuántos participaron en total." },
    ejemplo: { titulo: "Leer encuesta de mascotas (Perro 9, Gato 6, Tortuga 3)", pasos: ["Suma total: 9 + 6 + 3 = 18 participantes.", "Diferencia perro vs. tortuga: 9 - 3 = 6.", "Responde con datos claros."], errorFrecuente: "Olvidar sumar alguna categoría al calcular el total de encuestados." },
    tarjetas: [{ frente: "Marcas de conteo", reverso: "Se agrupan de 5 en 5 para contar rápido." }, { frente: "Frecuencia", reverso: "Cantidad total de veces que aparece un dato." }],
    diagnostico: q("En una tabla de frutas favoritas: Manzana 7, Plátano 10, Naranja 5. ¿Cuántos niños respondieron en total?", "22 niños.", "17 niños.", "10 niños.", "7 + 10 + 5 = 22 respuestas en total."),
    practica: [
      p("Con los mismos datos (Manzana 7, Plátano 10, Naranja 5), ¿cuántos votos MÁS tuvo el plátano que la naranja?", "5 votos más.", "15 votos más.", "2 votos más.", "Restamos 10 - 5 = 5 votos de diferencia.", "Ubica Plátano (10) y Naranja (5).", "Para saber 'cuántos más' debemos restar.", "10 - 5 = 5."),
      p("¿Para qué se cruza la quinta rayita en las marcas de conteo?", "Para formar grupos de 5 y contar mucho más rápido sin perderse.", "Para borrar el resultado anterior.", "Porque solo se puede contar hasta 5.", "Agrupar de 5 en 5 permite sumar 5, 10, 15 rápidamente.", "Piensa en contar 5, 10, 15 en vez de 1 por 1.", "Evita errores de conteo.", "Hace la tabla muy ordenada.")
    ],
    comprobacion: [
      q("Al lanzar una moneda 20 veces salieron 11 caras. ¿Cuántos sellos salieron?", "9 sellos.", "11 sellos.", "20 sellos.", "20 - 11 = 9 sellos."),
      q("¿Qué es la 'frecuencia' de un dato en una tabla?", "El número total de veces que apareció ese dato.", "El título del cuaderno.", "El color de la tabla.", "La frecuencia resume el conteo en un número."),
      q("Si lanzas un dado normal una vez, ¿puedes asegurar con certeza antes de tirarlo que saldrá 6?", "No, porque es un juego al azar y cualquiera de las 6 caras puede salir.", "Sí, siempre sale 6.", "No, porque el 6 nunca puede salir.", "Los juegos con monedas y dados producen resultados aleatorios.")
    ]
  },
  {
    oaId: "mat-2b-oa22", codigo: "OA 22", titulo: "Pictogramas con Escala y Gráficos de Barras", modulo: "Módulo 4 · Datos y Gráficos",
    objetivo: "Construir, leer e interpretar pictogramas con escala y gráficos de barras simples.",
    vocabulario: [
      { termino: "Pictograma", definicion: "Gráfico que usa dibujos o símbolos repetidos según una clave o escala.", ejemplo: "Si cada estrella = 2 libros, 4 estrellas representan 8 libros." },
      { termino: "Gráfico de barras", definicion: "Gráfico donde la altura o largo de cada barra muestra la cantidad de cada categoría.", ejemplo: "La barra más alta indica la opción con mayor frecuencia." }
    ],
    microTramo: { titulo: "Leer siempre la clave o escala", consigna: "Multiplica la cantidad de dibujos por el valor indicado en la clave.", contenido: "En un pictograma con escala cada dibujo puede valer 2, 5 o 10 unidades; en un gráfico de barras basta leer la altura de cada barra en el eje numérico." },
    ejemplo: { titulo: "Pictograma donde 1 manzana = 2 vendidas", pasos: ["Lunes tiene 4 dibujos -> 4 x 2 = 8 manzanas.", "Martes tiene 6 dibujos -> 6 x 2 = 12 manzanas.", "Total entre ambos días: 20 manzanas."], errorFrecuente: "Contar los dibujos de 1 en 1 olvidando revisar la escala del pictograma." },
    tarjetas: [{ frente: "Clave del pictograma", reverso: "Indica cuánto vale cada símbolo dibujado." }, { frente: "Barra más alta", reverso: "Muestra la categoría con mayor cantidad." }],
    diagnostico: q("En un pictograma cada estrella vale 2 puntos. Si Ana tiene 5 estrellas, ¿cuántos puntos obtuvo?", "10 puntos.", "5 puntos.", "7 puntos.", "5 estrellas x 2 puntos cada una = 10 puntos."),
    practica: [
      p("En un pictograma cada libro dibujado representa 5 libros leídos. Si un curso dibujó 3 libros, ¿cuántos libros leyeron?", "15 libros.", "3 libros.", "8 libros.", "3 x 5 = 15 libros.", "Mira la clave: cada dibujo vale 5.", "Cuenta de 5 en 5 tres veces.", "5, 10, 15."),
      p("En un gráfico de barras sobre deportes: Fútbol llega a 12, Natación a 8 y Tenis a 4. ¿Cuál deporte tiene la mitad de votos que Natación?", "Tenis (4 votos).", "Fútbol (12 votos).", "Ninguno.", "La mitad de 8 es 4, que corresponde a Tenis.", "Busca primero el valor de Natación (8).", "Calcula la mitad de 8.", "4 corresponde a Tenis.")
    ],
    comprobacion: [
      q("¿Qué debes revisar PRIMERO antes de leer un pictograma?", "El título y la clave o escala (cuánto vale cada dibujo).", "El color del borde de la página.", "Solo el último dibujo de abajo.", "Sin leer la escala podrías interpretar mal todas las cantidades."),
      q("Si cada símbolo de pelota vale 2 goles y un equipo anotó 14 goles, ¿cuántas pelotas debes dibujar?", "7 pelotas.", "14 pelotas.", "28 pelotas.", "7 x 2 = 14 goles."),
      q("En un gráfico de barras, ¿cómo sabes rápidamente qué opción fue la menos elegida?", "Buscando la barra más baja o más corta.", "Buscando la barra más alta.", "Sumando todas las barras.", "Menor altura equivale a menor frecuencia.")
    ]
  }
];
