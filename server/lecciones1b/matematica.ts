import type { Leccion1b } from "./tipos";

const q = (enunciado: string, a: string, b: string, c: string, explicacion: string) => ({
  enunciado, alternativas: [a, b, c] as [string, string, string], correcta: "a" as const, explicacion,
});
const p = (enunciado: string, a: string, b: string, c: string, explicacion: string, p1: string, p2: string, p3: string) => ({
  ...q(enunciado, a, b, c, explicacion), pistas: [p1, p2, p3] as [string, string, string],
});

export const LECCIONES_1B_MATEMATICA: Leccion1b[] = [
  {
    oaId: "mat-1b-oa3", codigo: "OA 3", titulo: "Leer y Representar Números del 0 al 20", modulo: "Módulo 1 · Números hasta 20",
    objetivo: "Contar, leer y representar números del 0 al 20 usando material concreto, marcos de diez y símbolos.",
    vocabulario: [
      { termino: "Marco de diez", definicion: "Cuadrícula con 10 casillas que ayuda a ver rápidamente cantidades hasta 20.", ejemplo: "Un marco lleno (10) más 6 fichas muestran 16." },
      { termino: "Cero (0)", definicion: "Número que indica ausencia de elementos.", ejemplo: "Una caja vacía tiene 0 lápices." }
    ],
    microTramo: { titulo: "Contar y representar hasta 20", consigna: "Agrupa de a 10 para leer y dibujar cualquier número hasta 20.", contenido: "Puedes mostrar cantidades hasta 20 con objetos concretos, dibujos en marcos de diez y cifras escritas." },
    ejemplo: { titulo: "Representar 16 en marcos de diez", pasos: ["Llena un marco completo con 10 fichas.", "Agrega 6 fichas en el segundo marco.", "10 y 6 forman 16 (dieciséis)."], errorFrecuente: "Contar el mismo objeto dos veces o saltarse uno al contar rápido." },
    tarjetas: [{ frente: "10 fichas + 4 fichas", reverso: "14 (catorce)." }, { frente: "Caja vacía", reverso: "0 (cero)." }],
    diagnostico: q("¿Qué número representan 10 fichas juntas y 5 fichas sueltas?", "15", "51", "5", "10 y 5 forman exactamente 15."),
    practica: [
      p("¿Cómo se escribe en cifras el número 'dieciocho'?", "18", "81", "108", "Dieciocho son 10 más 8: se escribe 18.", "Diez + ocho.", "Tiene un 1 adelante y un 8 atrás.", "Se escribe 18."),
      p("Si una canasta no tiene ninguna manzana, ¿qué número la representa?", "0", "1", "10", "El cero (0) representa que no hay elementos.", "No hay ni una sola manzana.", "Ese número se llama cero.", "Se escribe 0.")
    ],
    comprobacion: [
      q("¿Cuántas fichas hay en un marco de diez lleno más 3 fichas en otro marco?", "13 fichas.", "3 fichas.", "30 fichas.", "10 + 3 = 13 fichas."),
      q("¿Cómo se lee el número 12?", "Doce.", "Veintiuno.", "Diez y dos.", "El número 12 se lee 'doce'."),
      q("¿Cuántos marcos de diez llenos forman el número 20?", "2 marcos llenos.", "1 marco lleno.", "20 marcos llenos.", "10 + 10 = 20 (dos marcos de diez).")
    ]
  },
  {
    oaId: "mat-1b-oa4", codigo: "OA 4", titulo: "Comparar y Ordenar Números hasta 20", modulo: "Módulo 1 · Números hasta 20",
    objetivo: "Comparar y ordenar cantidades del 0 al 20 de menor a mayor y viceversa usando la cinta numérica.",
    vocabulario: [
      { termino: "Mayor que", definicion: "Cantidad que tiene más elementos que otra.", ejemplo: "17 es mayor que 13." },
      { termino: "Menor que", definicion: "Cantidad que tiene menos elementos que otra.", ejemplo: "8 es menor que 12." }
    ],
    microTramo: { titulo: "Ordenar números hasta 20", consigna: "Usa la cinta numérica: hacia la derecha los números siempre crecen.", contenido: "Comparar cantidades permite ordenar números en forma creciente o decreciente con seguridad." },
    ejemplo: { titulo: "Ordenar 15, 8 y 12", pasos: ["8 es el menor (una cifra).", "12 viene antes que 15 al contar.", "Orden creciente: 8, 12, 15."], errorFrecuente: "Ordenar al revés por no leer si piden subiendo o bajando." },
    tarjetas: [{ frente: "Orden creciente", reverso: "Del número más pequeño al más grande (ej. 5, 11, 19)." }, { frente: "Orden decreciente", reverso: "Del número más grande al más pequeño (ej. 19, 11, 5)." }],
    diagnostico: q("¿Cuál de estos números es MAYOR: 9, 14 o 11?", "14", "9", "11", "14 está más adelante al contar y tiene más elementos que 9 y 11."),
    practica: [
      p("¿Cuál grupo está ordenado de MENOR a MAYOR?", "6, 11, 18", "18, 11, 6", "11, 6, 18", "6 es menor que 11 y 11 es menor que 18.", "Pon el más chico primero.", "Luego el mediano (11).", "Termina con el más grande (18)."),
      p("¿Qué número está justo ANTES del 16 al contar de 1 en 1?", "15", "17", "14", "Al contar: 14, 15, 16; el antecesor de 16 es 15.", "Cuenta hacia atrás uno desde 16.", "16 menos 1.", "Es 15.")
    ],
    comprobacion: [
      q("¿Qué número es MENOR que 10?", "7", "12", "19", "7 tiene menos elementos que 10."),
      q("Si ordenas 19, 4 y 13 de MAYOR a MENOR, ¿cuál va primero?", "19", "4", "13", "19 es la mayor cantidad de los tres."),
      q("¿Qué número va justo DESPUÉS del 19?", "20", "18", "10", "El sucesor de 19 es 20.")
    ]
  },
  {
    oaId: "mat-1b-oa6", codigo: "OA 6", titulo: "Componer y Descomponer Números hasta 20", modulo: "Módulo 1 · Números hasta 20",
    objetivo: "Componer y descomponer aditivamente números del 0 al 20 con parejas de partes y todo.",
    vocabulario: [
      { termino: "Amigos del 10", definicion: "Parejas de números que al sumarse forman 10.", ejemplo: "7 + 3 = 10; 6 + 4 = 10; 8 + 2 = 10." },
      { termino: "Descomponer", definicion: "Separar una cantidad en dos partes más pequeñas.", ejemplo: "14 puede separarse en 10 y 4, o en 7 y 7." }
    ],
    microTramo: { titulo: "Armar y desarmar cantidades", consigna: "Encuentra distintas parejas de números que formen el mismo total.", contenido: "Dominar los amigos del 10 y descomponer números hasta 20 vuelve mucho más fácil sumar y restar mentalmente." },
    ejemplo: { titulo: "Descomponer 14 de dos formas", pasos: ["Forma 1: 10 + 4 = 14.", "Forma 2: 7 + 7 = 14.", "Ambas representan exactamente 14."], errorFrecuente: "Pensar que un número solo tiene una única descomposición posible." },
    tarjetas: [{ frente: "Amigos del 10", reverso: "9+1, 8+2, 7+3, 6+4, 5+5." }, { frente: "10 + 7", reverso: "Compone el número 17." }],
    diagnostico: q("¿Qué pareja de números forma exactamente 10?", "6 y 4.", "6 y 3.", "8 y 1.", "6 + 4 = 10."),
    practica: [
      p("Si tienes 8 bolitas, ¿cuántas te faltan para completar 10?", "2 bolitas.", "3 bolitas.", "4 bolitas.", "8 + 2 = 10.", "Cuenta desde 8 hasta 10: 9, 10.", "Son 2 pasos.", "8 y 2 son amigos del 10."),
      p("¿Qué número se forma al juntar 10 y 6?", "16", "61", "15", "10 + 6 = 16.", "Partes con una decena (10).", "Agregas 6 unidades.", "10 + 6 = 16.")
    ],
    comprobacion: [
      q("¿Cuál de estas parejas descompone correctamente el número 12?", "7 y 5.", "7 y 4.", "10 y 3.", "7 + 5 = 12."),
      q("¿Qué número falta para completar 10: 3 + __ = 10?", "7", "6", "8", "3 + 7 = 10."),
      q("Si separas 15 lápices poniendo 10 en una caja, ¿cuántos quedan fuera?", "5 lápices.", "10 lápices.", "4 lápices.", "10 + 5 = 15.")
    ]
  },
  {
    oaId: "mat-1b-oa8", codigo: "OA 8", titulo: "Unidades y Decenas hasta 20", modulo: "Módulo 1 · Números hasta 20",
    objetivo: "Agrupar de a 10 para determinar decenas y unidades en números del 0 al 20.",
    vocabulario: [
      { termino: "Decena", definicion: "Grupo exacto de 10 unidades juntas.", ejemplo: "10 palitos atados forman 1 decena." },
      { termino: "Unidades sueltas", definicion: "Elementos que sobran sin alcanzar a formar otro grupo de 10.", ejemplo: "En 17 hay 1 decena y 7 unidades." }
    ],
    microTramo: { titulo: "Agrupar de a 10", consigna: "Encierra grupos de 10 para contar decenas y unidades sin error.", contenido: "10 unidades siempre forman 1 decena. Por eso 17 es 1 decena y 7 unidades, y 20 son 2 decenas." },
    ejemplo: { titulo: "Agrupar 17 palitos", pasos: ["Forma 1 paquete de 10 palitos (1 decena).", "Cuenta los sueltos: 7 unidades.", "1 decena y 7 unidades = 17."], errorFrecuente: "Confundir el orden y decir que 15 tiene 5 decenas y 1 unidad." },
    tarjetas: [{ frente: "1 decena y 4 unidades", reverso: "14." }, { frente: "2 decenas y 0 unidades", reverso: "20." }],
    diagnostico: q("¿Cuántas unidades forman exactamente 1 decena?", "10 unidades.", "5 unidades.", "20 unidades.", "Por definición, 1 decena = 10 unidades."),
    practica: [
      p("¿Cuántas decenas y unidades tiene el número 18?", "1 decena y 8 unidades.", "8 decenas y 1 unidad.", "2 decenas y 8 unidades.", "18 = 10 + 8, es decir, 1 decena y 8 unidades.", "El 1 a la izquierda indica 1 decena.", "El 8 a la derecha indica 8 unidades.", "1D y 8U."),
      p("¿Qué número se forma con 2 decenas y 0 unidades?", "20", "12", "2", "2 grupos de 10 suman 20.", "Cada decena vale 10.", "10 + 10 = 20.", "Se escribe 20.")
    ],
    comprobacion: [
      q("Tienes 13 botones y guardas 10 en una bolsa. ¿Qué formaste?", "1 decena y 3 unidades.", "3 decenas y 1 unidad.", "13 decenas.", "10 botones = 1 decena; sobran 3 unidades."),
      q("¿Qué número tiene 1 decena y 1 unidad?", "11", "10", "21", "10 + 1 = 11."),
      q("¿Cuántas decenas hay en el número 9?", "0 decenas (solo 9 unidades).", "1 decena.", "9 decenas.", "El 9 aún no alcanza a formar un grupo de 10.")
    ]
  },
  {
    oaId: "mat-1b-oa9", codigo: "OA 9", titulo: "Sumar y Restar hasta 20", modulo: "Módulo 2 · Sumas, Restas y Patrones",
    objetivo: "Resolver adiciones y sustracciones del 0 al 20 en situaciones cotidianas usando cálculo mental y completar el 10.",
    vocabulario: [
      { termino: "Sumar (+)", definicion: "Juntar o agregar cantidades para hallar un total.", ejemplo: "9 + 6 = 15." },
      { termino: "Restar (-)", definicion: "Quitar una cantidad o averiguar cuánto falta o sobra.", ejemplo: "14 - 5 = 9." }
    ],
    microTramo: { titulo: "Estrategias para sumar y restar", consigna: "Completa el 10 al sumar y comprueba tus restas.", contenido: "Sumar une o avanza; restar quita o retrocede. Pasar por el 10 (9 + 6 = 9 + 1 + 5 = 15) facilita el cálculo mental." },
    ejemplo: { titulo: "Calcular 9 + 6 completando el 10", pasos: ["A 9 le falta 1 para llegar a 10.", "Separa 6 en 1 y 5.", "9 + 1 = 10, y 10 + 5 = 15."], errorFrecuente: "Sumar cuando el problema pide quitar o buscar cuánto queda." },
    tarjetas: [{ frente: "8 + 5", reverso: "8 + 2 + 3 = 13." }, { frente: "12 - 0", reverso: "12 (restar cero no quita nada)." }],
    diagnostico: q("En una rama había 7 pajaritos y llegaron 5 más. ¿Cuántos pajaritos hay ahora?", "12 pajaritos.", "2 pajaritos.", "11 pajaritos.", "Como llegaron más, sumamos 7 + 5 = 12."),
    practica: [
      p("Camila tenía 14 galletas y regaló 6 a sus amigos. ¿Cuántas galletas le quedan?", "8 galletas.", "20 galletas.", "9 galletas.", "Como regaló, restamos 14 - 6 = 8.", "Debes restar 14 - 6.", "Quita 4 para llegar a 10 y luego quita 2 más.", "10 - 2 = 8."),
      p("Calcula 8 + 7 usando completar el 10:", "15", "14", "16", "8 + 2 = 10, y quedan 5 del 7 -> 10 + 5 = 15.", "A 8 le faltan 2 para llegar a 10.", "Separa 7 en 2 y 5.", "10 + 5 = 15.")
    ],
    comprobacion: [
      q("¿Cuál es el resultado de 16 - 6?", "10", "12", "6", "Al quitar las 6 unidades a 16 queda exactamente 10."),
      q("Si sumas 11 + 0, ¿qué resultado obtienes?", "11", "0", "12", "Sumar 0 mantiene intacto el número."),
      q("Pedro tiene 9 láminas y necesita 15 para llenar una página. ¿Cuántas láminas le faltan?", "6 láminas.", "24 láminas.", "5 láminas.", "9 + 6 = 15 (o 15 - 9 = 6).")
    ]
  },
  {
    oaId: "mat-1b-oa11", codigo: "OA 11", titulo: "Patrones Repetitivos y Numéricos", modulo: "Módulo 2 · Sumas, Restas y Patrones",
    objetivo: "Reconocer, describir y continuar patrones de figuras, sonidos y secuencias numéricas hasta 20.",
    vocabulario: [
      { termino: "Núcleo del patrón", definicion: "Pequeño grupo de elementos que se repite una y otra vez en el mismo orden.", ejemplo: "En rojo, azul, rojo, azul el núcleo es 'rojo, azul'." },
      { termino: "Patrón numérico", definicion: "Fila de números que avanza o retrocede con una regla fija.", ejemplo: "2, 4, 6, 8, 10 suma 2 cada vez." }
    ],
    microTramo: { titulo: "Descubrir qué viene después", consigna: "Encuentra el bloque que se repite o el salto entre números.", contenido: "Identificar el núcleo en collares, ritmos o figuras y el salto constante en números hasta 20 permite predecir cualquier término siguiente." },
    ejemplo: { titulo: "Continuar figuras y números", pasos: ["En círculo, triángulo, cuadrado, círculo, triángulo... sigue cuadrado.", "En 5, 7, 9, 11... la regla es +2.", "11 + 2 = 13."], errorFrecuente: "Mirar solo el último dibujo sin identificar el núcleo completo." },
    tarjetas: [{ frente: "sol, luna, sol, luna...", reverso: "Sigue 'sol' (patrón AB)." }, { frente: "2, 4, 6, 8, __", reverso: "10 (regla +2)." }],
    diagnostico: q("¿Qué figura continúa el patrón: estrella, corazón, estrella, corazón, estrella, ___?", "Corazón.", "Estrella.", "Cuadrado.", "El núcleo es 'estrella, corazón', así que después de estrella sigue corazón."),
    practica: [
      p("¿Qué número continúa el patrón: 3, 6, 9, 12, ___?", "15", "13", "14", "La regla es sumar 3 cada vez: 12 + 3 = 15.", "Mira cuánto salta de 3 a 6: suma 3.", "Comprueba de 6 a 9 y de 9 a 12.", "Suma 3 al 12 -> 15."),
      p("En la secuencia 'rojo, rojo, verde, rojo, rojo, verde, rojo, ___', ¿qué color sigue?", "Rojo.", "Verde.", "Azul.", "El núcleo tiene dos rojos y un verde; tras el primer rojo viene el segundo rojo.", "Separa el núcleo: (rojo, rojo, verde).", "Al final solo hay un rojo.", "Falta el segundo rojo.")
    ],
    comprobacion: [
      q("¿Qué número falta en el patrón: 20, 18, 16, ___, 12?", "14", "15", "17", "Baja de 2 en 2: 16 - 2 = 14."),
      q("¿Cuál es el núcleo que se repite en: palma, zapateo, chasquido, palma, zapateo, chasquido?", "Palma, zapateo, chasquido.", "Solo palma.", "Zapateo, zapateo.", "Esos tres sonidos se repiten en bloque."),
      q("¿Qué número sigue en 5, 10, 15, ___?", "20", "16", "18", "La regla es sumar 5: 15 + 5 = 20.")
    ]
  },
  {
    oaId: "mat-1b-oa13", codigo: "OA 13", titulo: "Ubicación Espacial: Izquierda, Derecha, Arriba y Abajo", modulo: "Módulo 3 · Ubicación, Medición y Datos",
    objetivo: "Describir la posición de objetos y personas usando arriba, abajo, delante, detrás, dentro, fuera, izquierda y derecha.",
    vocabulario: [
      { termino: "Referente", definicion: "Objeto o persona que usamos como guía para indicar una posición.", ejemplo: "El gato está 'encima de la silla' (la silla es el referente)." },
      { termino: "Izquierda y derecha", definicion: "Los dos lados de nuestro cuerpo para orientarnos.", ejemplo: "El lápiz está a la derecha del cuaderno." }
    ],
    microTramo: { titulo: "Ubicar con precisión", consigna: "Di siempre qué objeto está arriba, abajo, delante, detrás, a la izquierda o a la derecha de otro.", contenido: "Usar palabras espaciales exactas nos ayuda a describir lugares, seguir indicaciones y orientarnos en la sala y el barrio." },
    ejemplo: { titulo: "Ubicar un gato en la pieza", pasos: ["Está arriba del cojín.", "Está a la derecha de la lámpara.", "Está delante de la ventana."], errorFrecuente: "Olvidar mencionar respecto de qué objeto está algo (por ejemplo, decir solo 'al lado')." },
    tarjetas: [{ frente: "Opuesto de arriba", reverso: "Abajo." }, { frente: "Opuesto de dentro", reverso: "Fuera." }],
    diagnostico: q("Si guardas tus lápices en el interior del estuche, los lápices están:", "Dentro del estuche.", "Fuera del estuche.", "Debajo del techo.", "'Dentro' indica que un objeto está en el interior de un recipiente."),
    practica: [
      p("En una fila de niños mirando hacia el pizarrón, Ana está primera y Luis justo atrás de ella. ¿Dónde está Ana respecto de Luis?", "Delante de Luis.", "Detrás de Luis.", "Debajo de Luis.", "Como Ana va primero en dirección al pizarrón, está delante de Luis.", "Imagina la fila mirando al frente.", "Ana va primero.", "Por eso está delante de Luis."),
      p("Si pones un vaso apoyado sobre la mesa y una pelota en el piso bajo la mesa, ¿dónde está la pelota respecto de la mesa?", "Abajo (debajo) de la mesa.", "Arriba de la mesa.", "Dentro del vaso.", "El piso queda debajo de la cubierta de la mesa.", "Mira la altura de cada objeto.", "El vaso está arriba.", "La pelota está abajo.")
    ],
    comprobacion: [
      q("¿Cuál par de palabras indica direcciones opuestas?", "Izquierda y derecha.", "Arriba y encima.", "Dentro y adentro.", "Izquierda y derecha señalan lados opuestos."),
      q("Si estás parado mirando una puerta y detrás de tu espalda hay una ventana, la ventana está:", "Detrás de ti.", "Delante de ti.", "Dentro de ti.", "Lo que queda a tu espalda está detrás de ti."),
      q("Un perro está sentado al exterior de su casa de madera. El perro está:", "Fuera de la casa.", "Dentro de la casa.", "Arriba del tejado.", "Estar en el exterior significa estar fuera.")
    ]
  },
  {
    oaId: "mat-1b-oa18", codigo: "OA 18", titulo: "Comparar Longitudes: Largo y Corto", modulo: "Módulo 3 · Ubicación, Medición y Datos",
    objetivo: "Identificar y comparar longitudes de objetos usando largo, corto, alto, bajo y unidades informales como clips.",
    vocabulario: [
      { termino: "Longitud", definicion: "Qué tan largo o corto es un objeto de una punta a la otra.", ejemplo: "Una bufanda tiene mayor longitud que un calcetín." },
      { termino: "Alinear al inicio", definicion: "Poner los extremos iniciales en la misma línea para comparar con justicia.", ejemplo: "Siempre empareja los lápices desde el mismo borde." }
    ],
    microTramo: { titulo: "Regla de oro para comparar largos", consigna: "Estira los objetos y alinéalos en el mismo punto de partida.", contenido: "Para saber qué objeto es más largo o más corto, empata ambos comienzos o mídelos usando el mismo objeto pequeño (como clips o cubos)." },
    ejemplo: { titulo: "Comparar tres cintas", pasos: ["Estira bien cada cinta sin dobleces.", "Alinea los tres inicios en una misma recta.", "La que llega más lejos es la más larga."], errorFrecuente: "Comparar dos lápices sin alinearlos en el mismo borde inicial." },
    tarjetas: [{ frente: "Más largo vs. Más corto", reverso: "Compara desde el mismo punto de partida." }, { frente: "Medir con clips", reverso: "Poner los clips pegaditos en línea recta sin espacios." }],
    diagnostico: q("¿Qué debes hacer primero para comparar cuál de dos lápices es más largo?", "Alinear ambos extremos iniciales en el mismo punto.", "Doblar uno de los lápices.", "Poner uno lejos del otro en mesas distintas.", "Emparejar el inicio permite ver directamente cuál llega más lejos."),
    practica: [
      p("Un cuaderno mide 8 clips de largo y un estuche mide 5 clips de largo. ¿Cuál objeto es MÁS CORTO?", "El estuche (5 clips).", "El cuaderno (8 clips).", "Miden exactamente lo mismo.", "5 clips es menor que 8 clips, por lo tanto el estuche es más corto.", "Compara 5 con 8.", "Menor número de clips significa menor longitud.", "El estuche es más corto."),
      p("Una cuerda está enrollada en espiral y otra está estirada en línea recta. ¿Qué debes hacer antes de compararlas?", "Estirar completamente ambas cuerdas y alinearlas desde un extremo.", "Mirar solo cuál parece más chiquita enrollada.", "Cortar una por la mitad.", "Enrollada parece más corta de lo que realmente es; hay que estirarla.", "Una cuerda doblada engaña a la vista.", "Estíralas en línea recta.", "Alinea los inicios y compara.")
    ],
    comprobacion: [
      q("Entre una jirafa, un gato y un ratón, ¿cuál es el MÁS ALTO?", "La jirafa.", "El gato.", "El ratón.", "La jirafa tiene la mayor altura de los tres."),
      q("Al medir el largo de un libro usando cubos encajables, ¿cómo debes colocar los cubos?", "Uno pegado al otro en línea recta desde un borde hasta el otro.", "Separados con grandes espacios entre medio.", "Apilados en desorden en el centro.", "Colocarlos juntos y en línea recta da una medición correcta."),
      q("Si una cinta verde mide 6 bloques y una cinta azul mide 6 bloques iguales, decimos que:", "Son igual de largas.", "La verde es mucho más larga.", "La azul es más corta.", "Misma cantidad de bloques iguales indica igual longitud.")
    ]
  },
  {
    oaId: "mat-1b-oa19", codigo: "OA 19", titulo: "Recolectar y Registrar Datos del Entorno", modulo: "Módulo 3 · Ubicación, Medición y Datos",
    objetivo: "Recolectar respuestas de encuestas simples y registrarlas en tablas de conteo para responder preguntas.",
    vocabulario: [
      { termino: "Encuesta", definicion: "Pregunta que hacemos a varias personas para recoger sus preferencias o datos.", ejemplo: "Preguntar al curso cuál es su fruta favorita." },
      { termino: "Tabla de conteo", definicion: "Cuadro donde anotamos una marca por cada respuesta y sumamos el total.", ejemplo: "Fútbol: ||||| (5)." }
    ],
    microTramo: { titulo: "Preguntar, anotar y contar", consigna: "Registra cada respuesta con una marca y suma para obtener totales.", contenido: "Las tablas de conteo ordenan información de nuestro entorno para descubrir rápidamente qué opción ganó, cuál tuvo menos votos y cuántos participaron." },
    ejemplo: { titulo: "Leer tabla de deportes (Fútbol 5, Baile 4, Bicicleta 3)", pasos: ["Mayor número = Fútbol (5).", "Menor número = Bicicleta (3).", "Total de personas = 5 + 4 + 3 = 12."], errorFrecuente: "Contar dos veces a la misma persona en una encuesta." },
    tarjetas: [{ frente: "Marcas de conteo |||||", reverso: "Representan 5 respuestas." }, { frente: "Total de encuestados", reverso: "Suma de todas las filas de la tabla." }],
    diagnostico: q("En una tabla de colores favoritos: Azul 6, Rojo 4, Verde 2. ¿Qué color tuvo MÁS votos?", "Azul (6 votos).", "Verde (2 votos).", "Rojo (4 votos).", "6 es el número mayor de la tabla."),
    practica: [
      p("Con la misma tabla (Azul 6, Rojo 4, Verde 2), ¿cuántas personas respondieron la encuesta en total?", "12 personas.", "10 personas.", "6 personas.", "6 + 4 + 2 = 12 participantes en total.", "Debes sumar todos los votos.", "6 + 4 = 10.", "10 + 2 = 12."),
      p("¿Cuántos votos MÁS tuvo el Azul (6) que el Verde (2)?", "4 votos más.", "8 votos más.", "2 votos más.", "6 - 2 = 4 votos de diferencia.", "Compara 6 con 2.", "Resta 6 - 2.", "La diferencia es 4.")
    ],
    comprobacion: [
      q("¿Para qué sirve hacer una tabla de conteo cuando preguntas a tus compañeros qué mascota tienen?", "Para ordenar cada respuesta sin perder la cuenta y comparar resultados.", "Para adivinar sin preguntar a nadie.", "Para borrar los datos.", "Registrar cada respuesta asegura conteos confiables."),
      q("Si anotaste 4 rayitas (||||) en Perro y 1 rayita (|) en Conejo, ¿cuántos animales registraste en total?", "5 animales.", "4 animales.", "3 animales.", "4 + 1 = 5 animales."),
      q("En una tabla de frutas: Pera 3, Manzana 7. ¿Cuál fruta tuvo MENOS votos?", "Pera (3).", "Manzana (7).", "Empataron.", "3 es menor que 7.")
    ]
  },
  {
    oaId: "mat-1b-oa20", codigo: "OA 20", titulo: "Leer y Construir Pictogramas Simples", modulo: "Módulo 3 · Ubicación, Medición y Datos",
    objetivo: "Construir, leer e interpretar pictogramas simples donde cada dibujo representa 1 elemento.",
    vocabulario: [
      { termino: "Pictograma simple", definicion: "Gráfico que muestra datos usando dibujos iguales alineados donde cada dibujo vale 1.", ejemplo: "5 dibujos de manzanas representan 5 manzanas." },
      { termino: "Título del gráfico", definicion: "Frase corta arriba del pictograma que explica de qué tratan los datos.", ejemplo: "'Frutas favoritas del curso'." }
    ],
    microTramo: { titulo: "Leer datos con dibujos", consigna: "Cuenta los dibujos de cada fila o columna y compara cuál es más larga.", contenido: "En un pictograma simple todos los símbolos miden lo mismo y van ordenados, así de un vistazo ves cuál categoría tiene más o menos." },
    ejemplo: { titulo: "Leer pictograma de frutas (Manzana 5, Uva 4, Pera 3)", pasos: ["Cuenta cada fila: Manzana 5, Uva 4, Pera 3.", "La más larga es Manzana (5).", "Manzana supera a Pera por 5 - 3 = 2."], errorFrecuente: "Dibujar unos símbolos gigantes y otros diminutos, lo que engaña a la vista." },
    tarjetas: [{ frente: "Cada dibujo = 1", reverso: "Cuenta los dibujos uno por uno para hallar la cantidad." }, { frente: "Fila más larga", reverso: "Muestra la opción con más votos." }],
    diagnostico: q("En un pictograma donde cada estrella vale 1 libro leído, Sofía tiene 6 estrellas y Mateo 4 estrellas. ¿Cuántos libros leyeron entre los dos?", "10 libros.", "2 libros.", "6 libros.", "6 + 4 = 10 libros en total."),
    practica: [
      p("En un pictograma de días soleados: lunes a viernes hay 4 soles dibujados y 1 nube dibujada. ¿Qué hubo más durante la semana?", "Días soleados (4 frente a 1).", "Días nublados.", "Hubo igual cantidad.", "4 dibujos de sol es mayor que 1 dibujo de nube.", "Compara 4 con 1.", "La fila con más dibujos indica la mayor cantidad.", "Hubo más días soleados."),
      p("¿Por qué todos los dibujos de un pictograma deben tener el MISMO tamaño?", "Para que al comparar el largo de las filas no nos confundamos visualmente.", "Porque los dibujos grandes no caben en ningún cuaderno.", "No importa si unos son gigantes y otros diminutos.", "Si un símbolo fuera más grande que otro, una fila con menos votos podría verse más larga.", "Imagina 2 manzanas gigantes frente a 4 manzanas chiquitas.", "Engañaría al ojo.", "Igual tamaño = comparación justa.")
    ],
    comprobacion: [
      q("En un pictograma de juguetes (cada dibujo = 1): Pelotas 7, Autos 5, Muñecas 3. ¿Cuántas pelotas más que muñecas hay?", "4 pelotas más.", "10 pelotas más.", "2 pelotas más.", "7 - 3 = 4 pelotas más que muñecas."),
      q("¿Qué información te entrega el título de un pictograma?", "De qué tema tratan los datos mostrados en los dibujos.", "El precio del cuaderno.", "La respuesta de una resta.", "El título explica el contexto del gráfico."),
      q("Si 5 niños eligieron helado de frutilla y cada dibujo vale 1, ¿cuántos helados debes dibujar en esa fila?", "5 helados iguales.", "1 helado gigante.", "10 helados.", "Como cada dibujo vale 1, dibujas exactamente 5 helados.")
    ]
  }
];
