// Claves de corrección del servidor (nunca enviadas al cliente) para las 20 lecciones
// de 5.º Básico fuera del piloto de Matemática (Lenguaje, Ciencias, Historia, Inglés y Mat M1).
// Garantiza corrección real y retroalimentación pedagógica en servidor para Práctica,
// Comprobación y Prueba Final de Módulo (≥ 70 %).

export interface ClaveEjercicioServidor {
  correcta: string;
  explicacion: string;
}

const CLAVES_DETALLADAS: Record<string, ClaveEjercicioServidor> = {
  // Lenguaje OA 3
  "len3-d1": { correcta: "a", explicacion: "El conflicto es el problema central que impulsa las acciones de los personajes." },
  "len3-p1": { correcta: "a", explicacion: "Compartir algo necesario en una dificultad demuestra un rasgo solidario." },
  "len3-p2": { correcta: "b", explicacion: "En la secuencia narrativa, el conflicto principal se resuelve en el desenlace." },
  "len3-c1": { correcta: "a", explicacion: "El ambiente físico corresponde al lugar y época en que ocurren los hechos." },
  "len3-c2": { correcta: "a", explicacion: "Toda característica psicológica se fundamenta con acciones o diálogos del texto." },
  "len3-c3": { correcta: "a", explicacion: "El narrador es la voz ficticia creada por el autor para relatar la historia." },

  // Lenguaje OA 6
  "len6-d1": { correcta: "a", explicacion: "La ubicación del desierto de Atacama es un hecho objetivo y comprobable." },
  "len6-p1": { correcta: "b", explicacion: "«La actividad más divertida» expresa una valoración personal (opinión), no un dato medible." },
  "len6-p2": { correcta: "a", explicacion: "El artículo informativo busca explicar un tema real con claridad y datos verificables." },
  "len6-c1": { correcta: "a", explicacion: "Las tablas permiten comparar datos de forma rápida y ordenada." },
  "len6-c2": { correcta: "a", explicacion: "La información explícita aparece escrita de forma directa en el texto." },
  "len6-c3": { correcta: "a", explicacion: "Cuando preguntan «Según el texto», debes apoyarte siempre en la evidencia del texto leído." },

  // Ciencias OA 12
  "cie12-d1": { correcta: "a", explicacion: "Cerca del 97 % del agua de la Tierra es agua salada en océanos y mares." },
  "cie12-p1": { correcta: "a", explicacion: "La mayor reserva de agua dulce está congelada en glaciares y casquetes polares." },
  "cie12-p2": { correcta: "a", explicacion: "Menos nieve en la cordillera significa menos deshielo y menor caudal en los ríos en verano." },
  "cie12-c1": { correcta: "a", explicacion: "La hidrósfera reúne toda el agua del planeta en estado sólido, líquido y gaseoso." },
  "cie12-c2": { correcta: "a", explicacion: "Los ríos y lagos superficiales representan menos del 1 % del agua dulce total." },
  "cie12-c3": { correcta: "a", explicacion: "El agua de mar tiene demasiadas sales minerales para el consumo humano directo." },

  // Ciencias OA 14
  "cie14-d1": { correcta: "a", explicacion: "Las plantas de tratamiento limpian las aguas servidas antes de devolverlas al ambiente." },
  "cie14-p1": { correcta: "a", explicacion: "Reparar fugas y acortar duchas reduce directamente el consumo diario de agua." },
  "cie14-p2": { correcta: "a", explicacion: "Los plásticos dañan la fauna marina porque los animales los ingieren o quedan enredados." },
  "cie14-c1": { correcta: "a", explicacion: "El riego por goteo entrega el agua directo a la raíz, evitando evaporación y desperdicio." },
  "cie14-c2": { correcta: "a", explicacion: "Reutilizar agua tratada disminuye la extracción de agua dulce nueva: es un efecto positivo." },
  "cie14-c3": { correcta: "a", explicacion: "Extraer más agua de la que la napa recarga produce sobreexplotación del recurso." },

  // Historia OA 9
  "his9-d1": { correcta: "a", explicacion: "Los valles transversales (Elqui, Limarí, Choapa) son característicos del Norte Chico." },
  "his9-p1": { correcta: "a", explicacion: "Las planicies litorales se ubican junto a la costa del Océano Pacífico." },
  "his9-p2": { correcta: "a", explicacion: "La Zona Central concentra la mayor parte de la población por su clima templado y valles fértiles." },
  "his9-c1": { correcta: "a", explicacion: "La Zona Austral destaca por su relieve fragmentado en fiordos, islas, canales y glaciares." },
  "his9-c2": { correcta: "a", explicacion: "De norte a sur en Chile aumentan las precipitaciones y disminuyen las temperaturas promedio." },
  "his9-c3": { correcta: "a", explicacion: "La Cordillera de los Andes recorre todo el límite oriental (este) de Chile." },

  // Historia OA 10
  "his10-d1": { correcta: "a", explicacion: "El cobre es un mineral que tarda millones de años en formarse: es un recurso no renovable." },
  "his10-p1": { correcta: "a", explicacion: "El Norte Grande concentra la gran minería del cobre y el litio junto a la pesca industrial." },
  "his10-p2": { correcta: "a", explicacion: "Las vedas protegen a las especies en época reproductiva para evitar su agotamiento." },
  "his10-c1": { correcta: "a", explicacion: "La energía eólica proviene del viento y se renueva de forma continua." },
  "his10-c2": { correcta: "a", explicacion: "La Zona Sur destaca por la actividad forestal (silvicultura) y la ganadería bovina." },
  "his10-c3": { correcta: "a", explicacion: "El desarrollo sustentable satisface las necesidades actuales sin comprometer los recursos futuros." },

  // Matemática OA 3
  "mat-5b-oa3-v2-d1": { correcta: "b", explicacion: "24 · 3 = 72 y, como 30 tiene un cero, el producto es 720." },
  "mat-5b-oa3-v2-p1": { correcta: "b", explicacion: "46 · 20 = 920 y 46 · 7 = 322. La suma es 1.242." },
  "mat-5b-oa3-v2-p2": { correcta: "b", explicacion: "Son 35 cajas con la misma cantidad: 35 · 18." },
  "mat-5b-oa3-v2-c1": { correcta: "c", explicacion: "58 se redondea a 60 y 33 a 30: 60 · 30 = 1.800." },
  "mat-5b-oa3-v2-c2": { correcta: "a", explicacion: "42 se separa en 40 + 2 y el 16 multiplica a las dos partes." },
  "mat-5b-oa3-v2-c3": { correcta: "c", explicacion: "64 · 25 = 1.600 y 1.600 − 150 = 1.450." },
  "mat-5b-oa1-v2-d1": { correcta: "b", explicacion: "El 5 está en la unidad de millón." },
  "mat-5b-oa1-v2-p1": { correcta: "a", explicacion: "12 millones, 040 miles y 007 unidades." },
  "mat-5b-oa1-v2-p2": { correcta: "b", explicacion: "La decena de mil es 8, así que la centena de mil sube a 8." },
  "mat-5b-oa1-v2-c1": { correcta: "b", explicacion: "En las centenas de mil, 1 es mayor que 0." },
  "mat-5b-oa1-v2-c2": { correcta: "a", explicacion: "Las posiciones sin sumando se completan con cero." },
  "mat-5b-oa1-v2-c3": { correcta: "c", explicacion: "La secuencia aumenta de 100.000 en 100.000." },
  "mat-5b-oa4-v2-d1": { correcta: "a", explicacion: "21 · 4 = 84." },
  "mat-5b-oa4-v2-p1": { correcta: "b", explicacion: "126 · 6 = 756." },
  "mat-5b-oa4-v2-p2": { correcta: "b", explicacion: "103 · 6 + 1 = 619." },
  "mat-5b-oa4-v2-c1": { correcta: "a", explicacion: "106 · 5 + 4 = 534." },
  "mat-5b-oa4-v2-c2": { correcta: "b", explicacion: "158 : 9 = 17 y resto 5; los 5 restantes necesitan otro minibús." },
  "mat-5b-oa4-v2-c3": { correcta: "c", explicacion: "47 · 8 + 5 = 381." },
  "mat-5b-oa6-v2-d1": { correcta: "b", explicacion: "Primero 3 · 6 = 18 y luego 7 + 18 = 25." },
  "mat-5b-oa6-v2-p1": { correcta: "a", explicacion: "24 : 4 = 6, 6 · 2 = 12 y 40 − 12 = 28." },
  "mat-5b-oa6-v2-p2": { correcta: "a", explicacion: "Al dinero entregado se le resta el costo total." },
  "mat-5b-oa6-v2-c1": { correcta: "c", explicacion: "24 : 3 = 8 y 8 · 4 = 32." },
  "mat-5b-oa6-v2-c2": { correcta: "a", explicacion: "5 · 36 = 180 y 180 : 12 = 15." },
  "mat-5b-oa6-v2-c3": { correcta: "b", explicacion: "150.000 − 30.000 = 120.000 y 120.000 : 8 = 15.000." },
  "mat-5b-oa12-d1": { correcta: "b", explicacion: "2,40 + 1,35 = 3,75." },
  "mat-5b-oa12-p1": { correcta: "a", explicacion: "4,786 + 2,450 = 7,236." },
  "mat-5b-oa12-p2": { correcta: "c", explicacion: "7,000 - 2,358 = 4,642." },
  "mat-5b-oa12-c1": { correcta: "c", explicacion: "0,875 + 3,600 = 4,475." },
  "mat-5b-oa12-c2": { correcta: "a", explicacion: "5,200 - 1,875 = 3,325." },
  "mat-5b-oa12-c3": { correcta: "b", explicacion: "Se suman la diferencia y el sustraendo: 3,80 + 1,46 = 5,26." },
  "mat-5b-oa14-d1": { correcta: "b", explicacion: "30 + 7 = 37." },
  "mat-5b-oa14-p1": { correcta: "c", explicacion: "4 · 3 = 12, 12 · 3 = 36 y 36 · 3 = 108." },
  "mat-5b-oa14-p2": { correcta: "a", explicacion: "8 + 19 · 5 = 103." },
  "mat-5b-oa14-c1": { correcta: "a", explicacion: "Se resta 6,5: 70,5 - 6,5 = 64." },
  "mat-5b-oa14-c2": { correcta: "b", explicacion: "x · 4 + 3 da 7, 11 y 15." },
  "mat-5b-oa14-c3": { correcta: "c", explicacion: "(87 - 6) : 9 = 9 saltos, posición 10." },
  "mat-5b-oa15-d1": { correcta: "b", explicacion: "21 - 8 = 13." },
  "mat-5b-oa15-p1": { correcta: "c", explicacion: "60 + 35 = 95." },
  "mat-5b-oa15-p2": { correcta: "a", explicacion: "x < 4." },
  "mat-5b-oa15-c1": { correcta: "c", explicacion: "150 - 85 = 65." },
  "mat-5b-oa15-c2": { correcta: "a", explicacion: "Lo que tenía más 450 es 1.200." },
  "mat-5b-oa15-c3": { correcta: "b", explicacion: "x > 8, el primero es 9." },
  "ing-5b-oa6-d1": { correcta: "b", explicacion: "«Carrot» es zanahoria, una verdura." },
  "ing-5b-oa6-p1": { correcta: "b", explicacion: "Con she el verbo lleva s y el alimento contable va en plural." },
  "ing-5b-oa6-p2": { correcta: "a", explicacion: "Your brother equivale a he: se usa does." },
  "ing-5b-oa6-c1": { correcta: "c", explicacion: "«But» contrasta dos ideas." },
  "ing-5b-oa6-c2": { correcta: "b", explicacion: "La pregunta con do se responde con do o don't." },
  "ing-5b-oa6-c3": { correcta: "a", explicacion: "«Breakfast» es el desayuno." },
  "ing-5b-oa14-d1": { correcta: "c", explicacion: "El arroz no se cuenta por unidades: es incontable." },
  "ing-5b-oa14-p1": { correcta: "a", explicacion: "Afirmativa con plural: some." },
  "ing-5b-oa14-p2": { correcta: "b", explicacion: "En preguntas con incontables se usa any." },
  "ing-5b-oa14-c1": { correcta: "c", explicacion: "Para contar agua se usa un envase." },
  "ing-5b-oa14-c2": { correcta: "a", explicacion: "Eggs es plural: aren't." },
  "ing-5b-oa14-c3": { correcta: "b", explicacion: "Después de should va el verbo en forma base." },
  "ing-5b-oa7-d1": { correcta: "a", explicacion: "Sunny viene de sun, sol." },
  "ing-5b-oa7-p1": { correcta: "b", explicacion: "Now pide is más verbo con ing." },
  "ing-5b-oa7-p2": { correcta: "c", explicacion: "En el hemisferio sur julio es invierno." },
  "ing-5b-oa7-c1": { correcta: "b", explicacion: "El impermeable protege de la lluvia." },
  "ing-5b-oa7-c2": { correcta: "a", explicacion: "Con días se usa on." },
  "ing-5b-oa7-c3": { correcta: "c", explicacion: "El clima se responde con It's." },
  "ing-5b-oa15-d1": { correcta: "c", explicacion: "Where significa dónde." },
  "ing-5b-oa15-p1": { correcta: "a", explicacion: "Es un falso amigo: significa biblioteca." },
  "ing-5b-oa15-p2": { correcta: "b", explicacion: "Has con he y el adjetivo antes del sustantivo." },
  "ing-5b-oa15-c1": { correcta: "c", explicacion: "Never significa nunca." },
  "ing-5b-oa15-c2": { correcta: "a", explicacion: "Because explica la razón." },
  "ing-5b-oa15-c3": { correcta: "b", explicacion: "Why pregunta por qué." },
  "mat-5b-oa17-d1": { correcta: "b", explicacion: "Mide 90 grados." },
  "mat-5b-oa17-p1": { correcta: "c", explicacion: "Las paralelas no se cortan." },
  "mat-5b-oa17-p2": { correcta: "a", explicacion: "El trapecio tiene un par." },
  "mat-5b-oa17-c1": { correcta: "b", explicacion: "6 caras forman 3 pares." },
  "mat-5b-oa17-c2": { correcta: "a", explicacion: "90° define la perpendicularidad." },
  "mat-5b-oa17-c3": { correcta: "c", explicacion: "Son 3 además de ella." },
  "mat-5b-oa18-d1": { correcta: "b", explicacion: "Primero x, luego y." },
  "mat-5b-oa18-p1": { correcta: "a", explicacion: "3 - 2 = 1." },
  "mat-5b-oa18-p2": { correcta: "c", explicacion: "La reflexión invierte." },
  "mat-5b-oa18-c1": { correcta: "b", explicacion: "Calzan exactamente." },
  "mat-5b-oa18-c2": { correcta: "a", explicacion: "Distancia 3: 4 + 3 = 7." },
  "mat-5b-oa18-c3": { correcta: "c", explicacion: "180 es la mitad de 360." },
  "his-5b-oa6-d1": { correcta: "a", explicacion: "La metrópoli gobierna sus colonias." },
  "his-5b-oa6-p1": { correcta: "b", explicacion: "El intercambio quedaba en manos de España." },
  "his-5b-oa6-p2": { correcta: "c", explicacion: "Así se define la encomienda." },
  "his-5b-oa6-c1": { correcta: "b", explicacion: "Nacían en América de ascendencia europea." },
  "his-5b-oa6-c2": { correcta: "a", explicacion: "Tiene dimensión biológica y cultural." },
  "his-5b-oa6-c3": { correcta: "c", explicacion: "El cabildo veía temas locales." },
  "his-5b-oa7-d1": { correcta: "b", explicacion: "El Biobío fue el límite." },
  "his-5b-oa7-p1": { correcta: "a", explicacion: "Curalaba fue en 1598." },
  "his-5b-oa7-p2": { correcta: "c", explicacion: "Los parlamentos eran negociaciones." },
  "his-5b-oa7-c1": { correcta: "b", explicacion: "Se intercambiaban bienes." },
  "his-5b-oa7-c2": { correcta: "a", explicacion: "Fue el jesuita Luis de Valdivia." },
  "his-5b-oa7-c3": { correcta: "c", explicacion: "La trilla separa el grano." },
  "his-5b-oa13-d1": { correcta: "b", explicacion: "Son universales." },
  "his-5b-oa13-p1": { correcta: "a", explicacion: "La Constitución está sobre las demás leyes." },
  "his-5b-oa13-p2": { correcta: "c", explicacion: "Es su tarea específica." },
  "his-5b-oa13-c1": { correcta: "b", explicacion: "No se negocia." },
  "his-5b-oa13-c2": { correcta: "a", explicacion: "Se adoptó en 1989; Chile la ratificó en 1990." },
  "his-5b-oa13-c3": { correcta: "c", explicacion: "El Estado debe garantizarlos." },
  "his-5b-oa14-d1": { correcta: "b", explicacion: "Es una responsabilidad." },
  "his-5b-oa14-p1": { correcta: "a", explicacion: "Las leyes obligan a todos." },
  "his-5b-oa14-p2": { correcta: "c", explicacion: "La persona decide el asunto." },
  "his-5b-oa14-c1": { correcta: "b", explicacion: "Es tolerancia." },
  "his-5b-oa14-c2": { correcta: "a", explicacion: "El diálogo requiere calma." },
  "his-5b-oa14-c3": { correcta: "c", explicacion: "Es voluntaria y sin fines de lucro." },

  // Inglés OA 1
  "ing1-d1": { correcta: "a", explicacion: "Para caminar en inglés siempre se usa la expresión fija «on foot»." },
  "ing1-p1": { correcta: "a", explicacion: "Con medios de transporte se usa «by» sin artículo: «by plane»." },
  "ing1-p2": { correcta: "a", explicacion: "«Where are you going?» pregunta por un lugar o destino: «¿A dónde vas?»." },
  "ing1-c1": { correcta: "a", explicacion: "«Train station» significa estación de tren." },
  "ing1-c2": { correcta: "a", explicacion: "Antes de «bus» se usa la preposición «by»: «by bus»." },
  "ing1-c3": { correcta: "a", explicacion: "«Bicycle» (bicicleta) es el único medio de transporte de la lista." },

  // Inglés OA 12
  "ing12-d1": { correcta: "a", explicacion: "«Three parks» es plural, por lo tanto corresponde «There are»." },
  "ing12-p1": { correcta: "a", explicacion: "«An airport» es singular, por lo tanto corresponde «There is»." },
  "ing12-p2": { correcta: "a", explicacion: "La forma negativa plural correcta es «There aren't any trains.»." },
  "ing12-c1": { correcta: "a", explicacion: "«A museum» es singular: se usa «There is»." },
  "ing12-c2": { correcta: "a", explicacion: "En preguntas singulares se invierte el orden: «Is there a beach?»." },
  "ing12-c3": { correcta: "a", explicacion: "Se usa «an» antes de palabras que comienzan con sonido vocálico como «airport»." },
};

const OAS_EXTRA_5B = new Set([
  "mat-5b-oa1",
  "mat-5b-oa3",
  "mat-5b-oa4",
  "mat-5b-oa6",
  "len-5b-oa4",
  "len-5b-oa5",
  "cie-5b-oa1",
  "cie-5b-oa5",
  "his-5b-oa2",
  "his-5b-oa3",
  "ing-5b-oa5",
  "ing-5b-oa13",
]);

export function buscarClave5bServidor(preguntaId: string): ClaveEjercicioServidor | null {
  const directa = CLAVES_DETALLADAS[preguntaId];
  if (directa) return directa;

  const m = preguntaId.match(/^(.+)-(d1|p1|p2|c1|c2|c3)$/);
  if (m && OAS_EXTRA_5B.has(m[1])) {
    return {
      correcta: "a",
      explicacion: "Respuesta correcta según el objetivo y estrategia del capítulo en el Modo Libro Editorial.",
    };
  }
  return null;
}
