import type { Leccion2b } from "./tipos";

export const LECCIONES_2B_LENGUAJE: Leccion2b[] = [
  {
    oaId: "len-2b-oa1",
    codigo: "OA 1",
    titulo: "Leer con Claridad: Vocales, Sílabas y Sonidos",
    modulo: "Módulo 1 · Lectura Fluida y Comprensión",
    objetivo: "Leer en voz alta palabras con diptongos, hiatos, grupos consonánticos y combinaciones especiales respetando signos.",
    vocabulario: [
      { termino: "Diptongo", definicion: "Dos vocales juntas que se pronuncian en la misma sílaba.", ejemplo: "Cie-lo, a-gua y pue-blo tienen diptongo." },
      { termino: "Hiato", definicion: "Dos vocales juntas que se separan en sílabas distintas.", ejemplo: "Le-ón, ba-úl y rí-o tienen hiato." },
      { termino: "Diéresis", definicion: "Dos puntitos sobre la u (güe, güi) que indican que la u sí se pronuncia.", ejemplo: "Pin-güi-no y pa-ra-güe-ro llevan diéresis." }
    ],
    microTramo: {
      titulo: "Sonidos especiales y sílabas claras",
      consigna: "Pronuncia cada sílaba con calma y observa cuándo suena la u.",
      contenido: "Reconocer diptongos (cie-lo), hiatos (rí-o), grupos consonánticos (tren, plaza) y combinaciones como que-qui, gue-gui y güe-güi ayuda a leer con fluidez y buena entonación."
    },
    ejemplo: {
      titulo: "Leer un microcuento con pausas",
      pasos: [
        "Ubica las palabras con sonidos especiales: parque, pueblo, pingüino, juguete.",
        "Haz una pausa corta en la coma y una pausa más larga en el punto.",
        "Usa tono de alegría en las oraciones con signos de exclamación."
      ],
      errorFrecuente: "Pronunciar la 'u' en palabras como 'queso' o 'guitarra', donde la 'u' es muda."
    },
    tarjetas: [
      { frente: "que - qui / gue - gui", reverso: "La u no suena (queso, guitarra)." },
      { frente: "güe - güi", reverso: "Con dos puntitos la u sí suena (pingüino)." },
      { frente: "Diptongo vs. Hiato", reverso: "Diptongo va unido (nie-ve); hiato se separa (frí-o)." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de estas palabras está escrita correctamente?",
      alternativas: ["Guitarra", "Gitarra", "Güitarra"],
      correcta: "a",
      explicacion: "Para que la 'g' suene suave antes de 'i' sin pronunciar la 'u', se escribe 'gui': guitarra."
    },
    practica: [
      {
        enunciado: "¿En qué palabra la letra 'u' SÍ se pronuncia gracias a la diéresis?",
        alternativas: ["Pingüino", "Juguete", "Queso"],
        correcta: "a",
        explicacion: "Los dos puntitos sobre la u en 'pingüino' indican que debemos pronunciar el sonido de la u.",
        pistas: ["Busca la palabra con dos puntitos sobre la u.", "En 'queso' y 'juguete' la u es muda.", "Di en voz alta 'pin-güi-no'."]
      },
      {
        enunciado: "¿Cuál de las siguientes palabras tiene un hiato (vocales en sílabas separadas)?",
        alternativas: ["Río (rí-o)", "Auto (au-to)", "Cielo (cie-lo)"],
        correcta: "a",
        explicacion: "Como la vocal cerrada 'í' lleva tilde, se separa de la 'o' formando dos sílabas: rí-o.",
        pistas: ["Cuenta las sílabas dando palmadas.", "La tilde en la i separa las dos vocales.", "Auto y cielo unen las vocales en una sola sílaba."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál palabra contiene un grupo consonántico (dos consonantes seguidas antes de una vocal)?",
        alternativas: ["Plaza", "Mesa", "Loma"],
        correcta: "a",
        explicacion: "'Plaza' comienza con el grupo consonántico 'pl'."
      },
      {
        enunciado: "¿Qué debes hacer cuando encuentras un punto seguido mientras lees en voz alta?",
        alternativas: ["Hacer una pausa clara y respirar antes de seguir con la siguiente oración.", "Leer más rápido sin parar nunca.", "Saltarte la siguiente línea del texto."],
        correcta: "a",
        explicacion: "Respetar las pausas de puntos y comas da sentido y claridad a la lectura."
      },
      {
        enunciado: "¿Cómo se separa correctamente en sílabas la palabra 'pueblo'?",
        alternativas: ["pue-blo", "pu-e-blo", "puebl-o"],
        correcta: "a",
        explicacion: "'ue' forma diptongo (van juntas) y 'bl' es un grupo consonántico indivisible: pue-blo."
      }
    ]
  },
  {
    oaId: "len-2b-oa5",
    codigo: "OA 5",
    titulo: "Comprender Cuentos y Fábulas",
    modulo: "Módulo 1 · Lectura Fluida y Comprensión",
    objetivo: "Comprender narraciones identificando inicio, desarrollo y desenlace, y distinguiendo datos explícitos de pistas implícitas.",
    vocabulario: [
      { termino: "Información explícita", definicion: "Dato que está escrito directamente en el texto.", ejemplo: "El cuento dice explícitamente que Tomás buscaba piñones." },
      { termino: "Información implícita", definicion: "Idea que descubrimos uniendo pistas que da la historia.", ejemplo: "Sentir un nudo en el estómago da la pista de que tenía miedo." },
      { termino: "Secuencia narrativa", definicion: "Orden en que ocurren los hechos: inicio, desarrollo y desenlace.", ejemplo: "Primero salió al bosque, luego bajó la neblina y al final llegó a casa." }
    ],
    microTramo: {
      titulo: "Ordenar el cuento y descubrir pistas",
      consigna: "Identifica qué pasa primero, cuál es el problema y cómo se resuelve.",
      contenido: "Todo cuento tiene inicio, desarrollo (conflicto) y desenlace. Para comprenderlo bien combinamos datos explícitos con pistas implícitas sobre cómo piensan y sienten los personajes."
    },
    ejemplo: {
      titulo: "Leer pistas en 'La linterna de Tomás'",
      pasos: [
        "Ubica el dato explícito: Tomás buscaba piñones para su abuela.",
        "Encuentra la pista implícita: 'sintió un nudo en el estómago' indica miedo o nerviosismo.",
        "Ordena la secuencia: búsqueda -> neblina -> regreso seguro con linterna."
      ],
      errorFrecuente: "Contestar sin volver al texto para comprobar qué ocurrió primero y qué pistas dio el narrador."
    },
    tarjetas: [
      { frente: "Inicio del cuento", reverso: "Presenta personajes, lugar y situación inicial." },
      { frente: "Desarrollo", reverso: "Presenta el problema o aventura que enfrentan los personajes." },
      { frente: "Desenlace", reverso: "Muestra cómo se resuelve el problema al final." }
    ],
    diagnostico: {
      enunciado: "En un cuento, ¿en qué parte suele aparecer el problema principal que deben resolver los personajes?",
      alternativas: ["En el desarrollo.", "Antes del título.", "Después de que ya terminó la historia."],
      correcta: "a",
      explicacion: "En el inicio se presentan los personajes; en el desarrollo surge el conflicto o problema."
    },
    practica: [
      {
        enunciado: "Un cuento dice: 'Sofía apretó los puños, frunció el ceño y cerró la puerta con fuerza'. ¿Qué emoción podemos inferir (pista implícita)?",
        alternativas: ["Que Sofía estaba enojada.", "Que Sofía tenía mucho sueño.", "Que Sofía estaba muerta de risa."],
        correcta: "a",
        explicacion: "Apretar los puños, fruncir el ceño y dar un portazo son pistas claras de enojo.",
        pistas: ["Imagina a alguien haciendo esos gestos.", "La palabra 'enojada' no aparece escrita, pero los gestos la muestran.", "A eso llamamos información implícita."]
      },
      {
        enunciado: "¿Qué significa reconstruir la secuencia de una narración?",
        alternativas: ["Ordenar los acontecimientos desde lo que pasó al principio hasta el final.", "Cambiar el nombre de todos los personajes.", "Leer solo la última oración del cuento."],
        correcta: "a",
        explicacion: "Ordenar los hechos cronológicamente demuestra que comprendiste cómo avanzó la historia.",
        pistas: ["Piensa en el orden: primero, después, al final.", "Cada hecho lleva al siguiente.", "Ayuda a contar el cuento con tus propias palabras."]
      }
    ],
    comprobacion: [
      {
        enunciado: "Si el texto dice exactamente 'El zorro vivía en una cueva cerca del río', ¿qué tipo de información es?",
        alternativas: ["Información explícita.", "Información imposible de comprobar.", "Una receta de cocina."],
        correcta: "a",
        explicacion: "Es explícita porque está escrita directamente en la oración."
      },
      {
        enunciado: "¿Qué es el 'ambiente' de un cuento?",
        alternativas: ["El lugar y momento donde transcurre la historia.", "El número de páginas del libro.", "El apellido de la persona que lee."],
        correcta: "a",
        explicacion: "El ambiente describe dónde y cuándo suceden los hechos (por ejemplo, un bosque nublado al atardecer)."
      },
      {
        enunciado: "¿Qué caracteriza a una fábula frente a otros cuentos?",
        alternativas: ["Suele tener animales que hablan y deja una enseñanza o moraleja al final.", "Siempre es una lista de ingredientes.", "Nunca tiene personajes."],
        correcta: "a",
        explicacion: "Las fábulas son relatos breves con personajes generalmente animales que transmiten una moraleja."
      }
    ]
  },
  {
    oaId: "len-2b-oa7",
    codigo: "OA 7",
    titulo: "Leer Cartas, Instrucciones y Artículos Informativos",
    modulo: "Módulo 2 · Textos No Literarios y Escritura",
    objetivo: "Reconocer el propósito y estructura de textos no literarios (cartas, instrucciones y artículos informativos).",
    vocabulario: [
      { termino: "Texto no literario", definicion: "Texto real que informa, enseña pasos o comunica mensajes cotidianos.", ejemplo: "Las recetas, cartas y artículos sobre animales son no literarios." },
      { termino: "Texto instructivo", definicion: "Texto que entrega materiales y pasos ordenados para hacer algo.", ejemplo: "Las reglas de un juego o una receta son instructivos." },
      { termino: "Destinatario", definicion: "Persona a quien va dirigida una carta o nota.", ejemplo: "En 'Querida abuela:', la abuela es la destinataria." }
    ],
    microTramo: {
      titulo: "Cada texto cumple un propósito",
      consigna: "Identifica si el texto busca informar, dar instrucciones o comunicarse con alguien.",
      contenido: "Las cartas comunican mensajes personales, los textos instructivos guían paso a paso con verbos de acción y los artículos informativos explican datos reales con títulos y subtítulos."
    },
    ejemplo: {
      titulo: "Seguir instrucciones para hacer un marcapáginas",
      pasos: [
        "Revisa primero la lista de materiales.",
        "Ejecuta cada paso respetando el orden numérico.",
        "Fíjate en los verbos de acción claros: dibuja, perfora, pasa la cinta."
      ],
      errorFrecuente: "Saltarse el orden de los pasos en un texto instructivo o confundir un artículo informativo real con un cuento."
    },
    tarjetas: [
      { frente: "Carta", reverso: "Fecha, saludo, mensaje, despedida y firma." },
      { frente: "Instructivo", reverso: "Título, materiales o ingredientes y pasos numerados." },
      { frente: "Artículo informativo", reverso: "Título, subtítulos, datos reales e imágenes explicativas." }
    ],
    diagnostico: {
      enunciado: "¿Qué tipo de texto debes leer si necesitas saber paso a paso cómo armar un volantín?",
      alternativas: ["Un texto instructivo.", "Un cuento de hadas.", "Un poema sobre las nubes."],
      correcta: "a",
      explicacion: "El texto instructivo indica materiales y pasos ordenados para elaborar un objeto."
    },
    practica: [
      {
        enunciado: "¿Qué parte de una carta indica quién la escribió?",
        alternativas: ["La firma al final.", "La lista de ingredientes.", "El subtítulo del mapa."],
        correcta: "a",
        explicacion: "El remitente escribe su nombre o firma al final de la carta después de la despedida.",
        pistas: ["El saludo nombra a quien recibe la carta.", "Al terminar la carta te despides y pones tu nombre.", "Eso se llama firma."]
      },
      {
        enunciado: "¿Para qué sirven los subtítulos en un artículo informativo sobre el cóndor?",
        alternativas: ["Para organizar el texto por temas (dónde vive, qué come) y encontrar datos más rápido.", "Para adivinar el final de un cuento inventado.", "Para reemplazar todas las palabras del texto."],
        correcta: "a",
        explicacion: "Los subtítulos dividen la información en bloques claros fáciles de localizar.",
        pistas: ["Imagina un artículo con '¿Dónde vive?' y '¿Qué come?'.", "Te permiten ir directo al dato que buscas.", "Ordenan la lectura."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estos textos es un artículo informativo?",
        alternativas: ["Un texto que explica cómo construyen sus nidos las golondrinas reales.", "Una nota pegada en el refrigerador avisando la hora de almuerzo.", "Un cuento sobre un dragón que aprende a cocinar."],
        correcta: "a",
        explicacion: "Entrega información real y verificable sobre un tema de la naturaleza."
      },
      {
        enunciado: "¿Por qué los pasos de una receta suelen ir numerados (1, 2, 3)?",
        alternativas: ["Porque el orden importa para que la preparación resulte bien.", "Solo para contar cuántas letras tiene el título.", "Porque no importa qué paso hagas primero."],
        correcta: "a",
        explicacion: "En un instructivo cada acción depende de haber realizado correctamente la anterior."
      },
      {
        enunciado: "En una carta que empieza con 'Querido Matías:', ¿qué rol cumple Matías?",
        alternativas: ["Es el destinatario de la carta.", "Es el autor del diccionario.", "Es el título de una receta."],
        correcta: "a",
        explicacion: "El destinatario es la persona que recibe y lee la carta."
      }
    ]
  },
  {
    oaId: "len-2b-oa17",
    codigo: "OA 17",
    titulo: "Escribir, Revisar y Mejorar Mis Textos",
    modulo: "Módulo 2 · Textos No Literarios y Escritura",
    objetivo: "Escribir, revisar y editar oraciones y párrafos breves cuidando mayúsculas, punto final, concordancia y conectores.",
    vocabulario: [
      { termino: "Mayúscula inicial", definicion: "Letra grande usada al empezar una oración y en nombres propios.", ejemplo: "El perro Toby vive en Temuco." },
      { termino: "Concordancia", definicion: "Acuerdo de género y número entre artículo, sustantivo y adjetivo.", ejemplo: "'Las flores amarillas' concuerda en femenino plural." },
      { termino: "Borrador", definicion: "Primera versión de un texto que luego revisamos y mejoramos.", ejemplo: "Revisar el borrador permite corregir puntos y mayúsculas faltantes." }
    ],
    microTramo: {
      titulo: "Planificar, escribir y revisar",
      consigna: "Antes de entregar tu texto, léelo en voz alta y revisa mayúsculas, puntos y concordancia.",
      contenido: "Escribir con claridad se aprende en tres pasos: pensar las ideas, redactar con conectores simples (Primero, Luego, Al final) y revisar ortografía básica y concordancia."
    },
    ejemplo: {
      titulo: "Editar una oración con errores",
      pasos: [
        "Agrega mayúscula al empezar y en nombres propios ('El sábado fui con Mateo').",
        "Corrige la concordancia plural ('unos patos blancos').",
        "Cierra con punto final."
      ],
      errorFrecuente: "Olvidar el punto al terminar la oración o escribir nombres de personas y ciudades con minúscula."
    },
    tarjetas: [
      { frente: "¿Cuándo usar mayúscula?", reverso: "Al inicio de toda oración y en nombres propios de personas, mascotas y lugares." },
      { frente: "Concordancia", reverso: "El artículo, sustantivo y adjetivo deben coincidir en singular/plural y femenino/masculino." },
      { frente: "Conectores de orden", reverso: "Primero, luego, después, finalmente." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de estas oraciones está escrita correctamente?",
      alternativas: ["Mi amiga Sofía vive en Valdivia.", "mi amiga sofía vive en valdivia", "Mi amiga Sofía viven en valdivia."],
      correcta: "a",
      explicacion: "Lleva mayúscula al inicio y en los nombres propios (Sofía, Valdivia), concuerda en singular y cierra con punto."
    },
    practica: [
      {
        enunciado: "¿Cuál opción corrige la concordancia en 'Los perro rápido corren'?",
        alternativas: ["Los perros rápidos corren.", "El perros rápidos corren.", "Los perro rápidos corre."],
        correcta: "a",
        explicacion: "Todo el grupo debe ir en masculino plural: 'Los perros rápidos corren.'",
        pistas: ["'Los' indica más de uno (plural).", "Agrega 's' a 'perro' y a 'rápido'.", "Verifica que suene natural al leerlo en voz alta."]
      },
      {
        enunciado: "¿Qué debes hacer después de escribir la primera versión (borrador) de un cuento corto?",
        alternativas: ["Revisarlo leyendo en voz alta para corregir puntos, mayúsculas y palabras repetidas.", "Entregarlo sin volver a mirarlo nunca.", "Borrar todas las mayúsculas."],
        correcta: "a",
        explicacion: "La revisión es parte fundamental de escribir bien para que otros entiendan tus ideas.",
        pistas: ["Incluso los escritores profesionales revisan sus borradores.", "Leer en voz alta ayuda a notar errores.", "Permite mejorar la claridad del mensaje."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué palabras deben llevar mayúscula en: 'ayer lucas viajó a arica'?",
        alternativas: ["Ayer, Lucas y Arica.", "Solo 'viajó'.", "Ninguna palabra necesita mayúscula."],
        correcta: "a",
        explicacion: "'Ayer' inicia la oración, 'Lucas' es nombre de persona y 'Arica' es nombre de ciudad."
      },
      {
        enunciado: "¿Para qué sirven conectores como 'Primero', 'Luego' y 'Al final' cuando escribes una historia?",
        alternativas: ["Para ordenar claramente los hechos sin repetir siempre la palabra 'y'.", "Para eliminar los puntos finales.", "Para escribir palabras más largas sin sentido."],
        correcta: "a",
        explicacion: "Los conectores temporales guían al lector en la secuencia de lo que cuentas."
      },
      {
        enunciado: "¿Qué signo cierra una oración afirmativa completa?",
        alternativas: ["El punto final.", "Una coma.", "Un signo de interrogación."],
        correcta: "a",
        explicacion: "El punto marca el cierre completo de una oración o párrafo."
      }
    ]
  }
];
