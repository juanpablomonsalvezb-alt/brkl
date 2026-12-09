import type { Leccion1b } from "./tipos";

const q = (enunciado: string, a: string, b: string, c: string, explicacion: string) => ({
  enunciado, alternativas: [a, b, c] as [string, string, string], correcta: "a" as const, explicacion,
});
const p = (enunciado: string, a: string, b: string, c: string, explicacion: string, p1: string, p2: string, p3: string) => ({
  ...q(enunciado, a, b, c, explicacion), pistas: [p1, p2, p3] as [string, string, string],
});

export const LECCIONES_1B_LENGUAJE: Leccion1b[] = [
  {
    oaId: "len-1b-oa3", codigo: "OA 3", titulo: "Descubrir Sílabas, Rimas y Sonidos", modulo: "Módulo 1 · Primeros Pasos en la Lectura",
    objetivo: "Reconocer, separar y combinar sílabas, rimas y sonidos iniciales y finales en palabras cotidianas.",
    vocabulario: [
      { termino: "Sílaba", definicion: "Cada golpe de voz en que se divide una palabra.", ejemplo: "Pe-lo-ta tiene 3 sílabas." },
      { termino: "Rima", definicion: "Coincidencia de sonidos al final de dos palabras.", ejemplo: "Gato rima con pato; luna rima con cuna." }
    ],
    microTramo: { titulo: "Escuchar sílabas y rimas", consigna: "Da palmadas por cada sílaba y escucha cómo empiezan y terminan las palabras.", contenido: "Separar sílabas, descubrir rimas y unir sonidos (/s/-/a/-/p/-/o/ = sapo) prepara el oído para leer y escribir con seguridad." },
    ejemplo: { titulo: "Armar 'sapo' desde sus sonidos", pasos: ["Une /s/ + /a/ = sa.", "Une /p/ + /o/ = po.", "Junta ambas sílabas: sa-po (2 palmadas)."], errorFrecuente: "Contar cada letra en lugar de cada golpe de voz (sílaba)." },
    tarjetas: [{ frente: "ma-ri-po-sa", reverso: "4 sílabas (4 palmadas)." }, { frente: "luna / cuna", reverso: "Riman porque terminan igual (-una)." }],
    diagnostico: q("¿Cuántas sílabas (palmadas) tiene la palabra 'pelota'?", "3 sílabas (pe-lo-ta).", "1 sílaba.", "6 sílabas.", "Al aplaudir cada golpe de voz decimos pe - lo - ta: 3 sílabas."),
    practica: [
      p("¿Cuál de estas palabras rima con 'gato'?", "Pato.", "Sol.", "Mesa.", "Gato y pato terminan con los mismos sonidos (-ato).", "Escucha el final de la palabra 'gato'.", "Busca otra que termine en '-ato'.", "Gato rima con pato."),
      p("¿Qué palabra comienza con el mismo sonido inicial que 'mano'?", "Mesa.", "Pera.", "Lupa.", "Mano y mesa empiezan con el sonido /m/.", "Alarga el primer sonido: mmmano.", "Prueba con cada alternativa: mmmesa.", "Ambas empiezan con m.")
    ],
    comprobacion: [
      q("Si juntas las sílabas 'lu' y 'na', ¿qué palabra formas?", "Luna.", "Nalu.", "Lupa.", "Al unir lu + na se forma la palabra 'luna'."),
      q("¿Cuántas sílabas tiene la palabra 'sol'?", "1 sílaba.", "3 sílabas.", "2 sílabas.", "'Sol' se pronuncia en un solo golpe de voz."),
      q("¿Qué palabra termina con el mismo sonido que 'ratón'?", "Botón.", "Casa.", "Perro.", "Ratón y botón terminan igual (-ón).")
    ]
  },
  {
    oaId: "len-1b-oa4", codigo: "OA 4", titulo: "Leer Palabras y Oraciones Breves", modulo: "Módulo 1 · Primeros Pasos en la Lectura",
    objetivo: "Aplicar la correspondencia letra-sonido para leer palabras cotidianas y oraciones cortas.",
    vocabulario: [
      { termino: "Vocales", definicion: "Las cinco letras a, e, i, o, u que dan sonido a cada sílaba.", ejemplo: "En 'mesa' están las vocales e y a." },
      { termino: "Oración", definicion: "Conjunto de palabras separadas que expresa una idea completa.", ejemplo: "'La rana salta en la loma.'" }
    ],
    microTramo: { titulo: "De las sílabas a la oración", consigna: "Lee cada palabra con calma y luego repite la oración completa de corrido.", contenido: "Combinar consonantes (m, p, l, s, t, d, n, r) con vocales permite leer palabras y comprender oraciones completas." },
    ejemplo: { titulo: "Leer 'La rana salta en la loma.'", pasos: ["Lee sílaba a sílaba cada palabra.", "Repite la oración completa de corrido.", "Imagina la escena para confirmar que entendiste."], errorFrecuente: "Leer las letras sin detenerse a entender qué dice la oración." },
    tarjetas: [{ frente: "m + e / s + a", reverso: "mesa." }, { frente: "p + a / t + o", reverso: "pato." }],
    diagnostico: q("Lee la oración: 'El pato nada en el lago.' ¿Qué hace el pato?", "Nada en el lago.", "Vuela en la nieve.", "Duerme en una cama.", "La oración indica directamente que el pato nada en el lago."),
    practica: [
      p("¿Qué palabra se forma al unir las sílabas 'so' + 'pa'?", "Sopa.", "Sapo.", "Pasa.", "Al leer primero 'so' y luego 'pa' obtenemos 'sopa'.", "Lee la primera sílaba: so.", "Lee la segunda sílaba: pa.", "Júntalas: sopa."),
      p("En la oración 'Mi mamá toma té', ¿cuántas palabras hay separadas por espacios?", "4 palabras.", "2 palabras.", "8 palabras.", "Son 4 palabras: Mi (1) mamá (2) toma (3) té (4).", "Cuenta cada bloque separado por un espacio.", "Mi / mamá / toma / té.", "En total son 4 palabras.")
    ],
    comprobacion: [
      q("¿Cuál palabra empieza con la sílaba 'ma'?", "Mano.", "Pelo.", "Loma.", "Ma-no comienza con la sílaba 'ma'."),
      q("Lee: 'La gata toma leche.' ¿Quién toma leche?", "La gata.", "El sapo.", "La luna.", "El sujeto de la oración es 'la gata'."),
      q("¿Para qué sirven los espacios en blanco entre las palabras al leer?", "Para saber dónde termina una palabra y empieza la siguiente.", "Para decorar el margen.", "Porque faltan letras.", "Los espacios separan claramente cada palabra.")
    ]
  },
  {
    oaId: "len-1b-oa8", codigo: "OA 8", titulo: "Comprender Cuentos Familiares", modulo: "Módulo 2 · Comprensión y Escritura Inicial",
    objetivo: "Comprender cuentos breves identificando personajes, lugares, secuencia y enseñanzas simples.",
    vocabulario: [
      { termino: "Personaje", definicion: "Quien participa y vive la historia dentro de un cuento.", ejemplo: "El conejo Bruno y la jirafa Clara son personajes." },
      { termino: "Orden de los hechos", definicion: "Secuencia de lo que pasó al principio, después y al final.", ejemplo: "Primero voló el sombrero, luego Clara lo bajó." }
    ],
    microTramo: { titulo: "Entender quién, dónde y qué pasó", consigna: "Identifica a los personajes, el problema y cómo se resolvió al final.", contenido: "Al leer un cuento familiar observamos quiénes actúan, qué dificultad aparece y cómo la colaboración o el ingenio la resuelven." },
    ejemplo: { titulo: "Comprender 'El sombrero del conejo'", pasos: ["Identifica el problema: el viento voló el sombrero azul de Bruno.", "Identifica la solución: la jirafa Clara lo bajó con su cuello largo.", "Reconoce el gesto final: Bruno agradeció compartiendo zanahorias."], errorFrecuente: "Inventar un detalle que no ocurrió sin volver a mirar el cuento." },
    tarjetas: [{ frente: "Principio del cuento", reverso: "Presenta quiénes están y dónde ocurre." }, { frente: "Final del cuento", reverso: "Muestra cómo se resolvió el problema." }],
    diagnostico: q("En un cuento, un perro ayuda a un gatito a bajar de un árbol y luego juegan juntos. ¿Quiénes son los personajes?", "El perro y el gatito.", "El árbol y el cielo.", "La tarde y el sol.", "Los personajes son los seres que realizan las acciones de la historia."),
    practica: [
      p("En 'El sombrero del conejo', ¿por qué Clara pudo bajar el sombrero del arbusto alto?", "Porque era una jirafa con cuello largo.", "Porque usó un avión.", "Porque el sombrero bajó solo.", "Su cuello largo le permitió alcanzar lo alto del arbusto.", "Recuerda qué animal era Clara.", "Bruno no alcanzaba saltando.", "La jirafa estiró su cuello largo."),
      p("¿Qué valor muestra Bruno al compartir sus zanahorias con Clara?", "Gratitud y amistad.", "Enojo.", "Egoísmo.", "Compartir su comida fue una forma cariñosa de dar las gracias.", "Piensa cómo nos sentimos cuando alguien nos ayuda.", "Bruno sonrió y compartió lo que tenía.", "Eso demuestra gratitud.")
    ],
    comprobacion: [
      q("¿Qué ocurre en el final (desenlace) de un cuento?", "Se resuelve el problema principal de la historia.", "Recién se escribe el título.", "Todavía no aparecen personajes.", "El final cierra el conflicto planteado en el relato."),
      q("Si el cuento ocurre 'en una mañana ventosa en el prado', esa frase describe:", "El lugar y momento (ambiente) del cuento.", "El nombre de la jirafa.", "Una receta de comida.", "Indica dónde y cuándo sucede la historia."),
      q("¿Qué puedes hacer si no recuerdas un detalle de un cuento corto que leíste?", "Volver a leer la parte del cuento donde aparece ese hecho.", "Cerrar el libro sin revisar.", "Cambiar el final por otro.", "Releer el fragmento confirma la respuesta exacta.")
    ]
  },
  {
    oaId: "len-1b-oa10", codigo: "OA 10", titulo: "Leer Notas, Invitaciones e Instrucciones", modulo: "Módulo 2 · Comprensión y Escritura Inicial",
    objetivo: "Comprender textos no literarios breves cotidianos (notas, invitaciones, carteles e instrucciones).",
    vocabulario: [
      { termino: "Invitación", definicion: "Texto breve que convida a una celebración indicando día, hora y lugar.", ejemplo: "'Te invito el sábado a las 4 en mi casa.'" },
      { termino: "Nota o recado", definicion: "Mensaje cortito que avisa algo importante a una persona.", ejemplo: "'Hijo, dejé tu manzana en la mochila. Mamá.'" }
    ],
    microTramo: { titulo: "Leer textos útiles de todos los días", consigna: "Ubica rápidamente para qué sirve el texto y qué dato clave entrega.", contenido: "Invitaciones, recados, letreros e instrucciones cortas comunican información real que usamos todos los días en casa, la escuela y el barrio." },
    ejemplo: { titulo: "Leer la invitación de Mateo", pasos: ["Encuentra el día: sábado 10 de mayo.", "Encuentra la hora: 4 de la tarde.", "Encuentra el lugar: casa de Mateo."], errorFrecuente: "Olvidar leer la hora o el lugar en una invitación." },
    tarjetas: [{ frente: "Invitación", reverso: "Dice qué celebramos, día, hora y lugar." }, { frente: "Instrucciones", reverso: "Indican pasos ordenados (1, 2, 3)." }],
    diagnostico: q("Una nota en la mesa dice: 'Lucas, no olvides tu gorro de sol. Te quiero, Papá.' ¿Para qué sirve esta nota?", "Para recordar a Lucas que lleve su gorro de sol.", "Para contar un cuento de dragones.", "Para enseñar a sumar hasta 20.", "Las notas cotidianas entregan avisos o recordatorios breves."),
    practica: [
      p("En una invitación de cumpleaños, ¿qué tres datos son indispensables para poder asistir?", "Día, hora y lugar.", "Solo el color de los globos.", "El nombre de un cuento.", "Sin saber cuándo y dónde es la fiesta no se puede asistir.", "Piensa qué necesitas saber antes de ir a una casa.", "Fecha (día), horario y dirección (lugar).", "Esos tres datos nunca faltan."),
      p("¿Cuál es el orden correcto para lavarse las manos?", "1) Mojar con agua, 2) frotar con jabón, 3) enjuagar y secar.", "1) Secar con toalla, 2) mojar con agua, 3) no usar jabón.", "1) Enjuagar, 2) secar, 3) recién ponerse jabón.", "Seguir el orden correcto deja las manos limpias.", "Primero se mojan las manos.", "Luego se frota con jabón.", "Al final se enjuaga y seca.")
    ],
    comprobacion: [
      q("Un cartel en la biblioteca dice 'Silencio, por favor'. ¿Qué pide a los visitantes?", "Hablar bajito o guardar silencio para que todos puedan leer.", "Correr por los pasillos.", "Cantar en voz muy alta.", "Los carteles informan normas claras de convivencia."),
      q("¿Cuál de estos textos es una instrucción?", "'Paso 1: dobla el papel por la mitad. Paso 2: dibuja una estrella.'", "'Había una vez un zorro muy astuto.'", "'Te invito el domingo a mi casa.'", "Presenta pasos ordenados para hacer una manualidad."),
      q("En una nota que firma 'Abuela Rosa' al final, ¿quién escribió el mensaje?", "La abuela Rosa.", "El cartero.", "Un vecino desconocido.", "La firma al final indica quién escribió la nota.")
    ]
  },
  {
    oaId: "len-1b-oa13", codigo: "OA 13", titulo: "Escribir Mis Primeras Palabras y Oraciones", modulo: "Módulo 2 · Comprensión y Escritura Inicial",
    objetivo: "Escribir palabras, listas y oraciones breves cuidando separación entre palabras, mayúscula inicial y punto final.",
    vocabulario: [
      { termino: "Espacio entre palabras", definicion: "Separación en blanco que evita que las palabras queden pegadas.", ejemplo: "'El perro corre.' en vez de 'Elperrocorre'." },
      { termino: "Punto final", definicion: "Signo que cierra una oración completa.", ejemplo: "'Mi mamá sonríe.'" }
    ],
    microTramo: { titulo: "Escribir claro para que todos entiendan", consigna: "Separa cada palabra, empieza con mayúscula y cierra con punto.", contenido: "Decir la palabra lento para escuchar sus sonidos, dejar un espacio entre palabras y cerrar con punto permite escribir listas, recados y oraciones claras." },
    ejemplo: { titulo: "Separar 'elperrocorre'", pasos: ["Separa las tres palabras: el / perro / corre.", "Coloca mayúscula al inicio: El perro corre.", "Agrega punto final: El perro corre."], errorFrecuente: "Escribir todas las palabras pegadas sin dejar espacios." },
    tarjetas: [{ frente: "Inicio de oración", reverso: "Siempre con letra mayúscula." }, { frente: "Cierre de oración", reverso: "Siempre con punto final." }],
    diagnostico: q("¿Cuál oración está bien escrita con espacios, mayúscula y punto?", "El gato duerme.", "elgatoduerme", "El gato duerme", "Tiene mayúscula inicial, espacios claros entre palabras y punto final."),
    practica: [
      p("¿Cómo se separa correctamente 'lanubeesblanca'?", "La nube es blanca.", "Lanube esblanca.", "La nubees blanca.", "Son cuatro palabras separadas: La / nube / es / blanca.", "Lee en voz alta para notar dónde termina cada palabra.", "Cuenta cuatro palabras: La, nube, es, blanca.", "Agrega mayúscula inicial y punto final."),
      p("¿Cuál de estas opciones es una lista ordenada de útiles escolares?", "Lápiz, goma y cuaderno.", "Perro, nube y zapato.", "Saltar, reír y dormir.", "Lápiz, goma y cuaderno pertenecen todos al grupo de útiles escolares.", "Piensa qué llevas dentro de tu estuche o mochila.", "Descarta animales o acciones.", "Lápiz, goma y cuaderno son útiles.")
    ],
    comprobacion: [
      q("¿Qué letra va al comienzo de la oración '___ sol brilla hoy.'?", "E mayúscula ('El').", "e minúscula ('el').", "Ninguna letra.", "Toda oración comienza con letra mayúscula."),
      q("¿Qué debes colocar al final de la oración 'Hoy pinté una flor'?", "Un punto final (.).", "Un espacio vacío sin signo.", "Una letra mayúscula suelta.", "El punto indica que la oración terminó."),
      q("¿Qué ayuda a escribir bien una palabra nueva como 'tomate'?", "Decirla lento por sílabas (to-ma-te) escuchando cada sonido.", "Escribir letras al azar sin pronunciarla.", "Juntarla con la palabra siguiente sin espacio.", "Escuchar cada sílaba permite elegir las letras correctas.")
    ]
  }
];
