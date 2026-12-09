import type { Leccion1b } from "./tipos";

const q = (enunciado: string, a: string, b: string, c: string, explicacion: string) => ({
  enunciado, alternativas: [a, b, c] as [string, string, string], correcta: "a" as const, explicacion,
});
const p = (enunciado: string, a: string, b: string, c: string, explicacion: string, p1: string, p2: string, p3: string) => ({
  ...q(enunciado, a, b, c, explicacion), pistas: [p1, p2, p3] as [string, string, string],
});

export const LECCIONES_1B_CIENCIAS: Leccion1b[] = [
  {
    oaId: "cie-1b-oa1", codigo: "OA 1", titulo: "Seres Vivos y Lo No Vivo", modulo: "Módulo 1 · Seres Vivos y Naturaleza",
    objetivo: "Reconocer que los seres vivos nacen, crecen, responden a estímulos, se reproducen y necesitan agua, aire y alimento.",
    vocabulario: [
      { termino: "Ser vivo", definicion: "Organismo como planta o animal que nace, crece, responde al medio y se reproduce.", ejemplo: "Un perro, una mariposa y un árbol son seres vivos." },
      { termino: "Elemento no vivo", definicion: "Objeto o elemento natural sin vida que no nace ni crece.", ejemplo: "Una piedra, una silla o un juguete son elementos no vivos." }
    ],
    microTramo: { titulo: "¿Cómo sabemos si algo tiene vida?", consigna: "Comprueba si nace, crece, reacciona y necesita agua o alimento.", contenido: "Plantas y animales son seres vivos con necesidades vitales; piedras, agua y juguetes son elementos no vivos." },
    ejemplo: { titulo: "Poroto frente a piedra", pasos: ["La semilla de poroto con agua y luz brota y crece.", "La piedra no cambia ni crece.", "El poroto es un ser vivo; la piedra es un elemento no vivo."], errorFrecuente: "Creer que las plantas no son seres vivos porque no caminan como los animales." },
    tarjetas: [{ frente: "Necesidades de seres vivos", reverso: "Agua, aire, alimento o luz solar y refugio." }, { frente: "Estímulo y respuesta", reverso: "Un chanchito de tierra se enrolla al tocarlo." }],
    diagnostico: q("¿Cuál de los siguientes grupos tiene SOLO seres vivos?", "Árbol, caracol y gato.", "Piedra, pelota y perro.", "Silla, cuaderno y flor.", "Árboles, caracoles y gatos nacen, crecen y tienen vida."),
    practica: [
      p("¿Por qué sabemos que una planta en un macetero es un ser vivo?", "Porque nace de semilla, crece, necesita agua y luz, y responde al ambiente.", "Porque tiene macetero de plástico.", "Porque corre por la sala.", "Las plantas cumplen todas las funciones vitales de un ser vivo.", "Las plantas no caminan, pero sí crecen.", "Si no reciben agua se marchitan.", "Buscan la luz del sol para crecer."),
      p("¿Qué ejemplo muestra a un ser vivo respondiendo a un estímulo?", "Un chanchito de tierra que se hace bolita cuando lo tocan.", "Una piedra quieta en el suelo.", "Un lápiz apoyado sobre la mesa.", "Enrollarse al sentir contacto es una respuesta directa a un estímulo.", "Estímulo es algo del entorno que el ser vivo percibe.", "Solo los seres vivos reaccionan.", "El chanchito se protege al sentir un toque.")
    ],
    comprobacion: [
      q("¿Cuál de estos elementos es NO VIVO (inerte)?", "Una roca de la montaña.", "Una abeja.", "Una semilla germinando.", "Las rocas son elementos naturales sin vida."),
      q("¿Qué necesitan los animales para sobrevivir?", "Agua, aire y alimento.", "Solo pilas y electricidad.", "Únicamente juguetes.", "Todo animal requiere agua, aire y comida."),
      q("¿Qué ocurre con un ser vivo a medida que pasa el tiempo?", "Crece y cambia a lo largo de su ciclo de vida.", "Permanece exactamente igual desde que existe.", "Nunca necesita agua ni aire.", "Crecer es una característica esencial de todos los seres vivos.")
    ]
  },
  {
    oaId: "cie-1b-oa5", codigo: "OA 5", titulo: "Plantas y Animales de Chile", modulo: "Módulo 1 · Seres Vivos y Naturaleza",
    objetivo: "Comparar características observables de plantas y animales chilenos y proponer acciones de cuidado.",
    vocabulario: [
      { termino: "Cubierta corporal", definicion: "Lo que recubre la piel de un animal: pelos, plumas, escamas o piel desnuda.", ejemplo: "El cóndor tiene plumas; la llama tiene pelos (lana)." },
      { termino: "Copihue", definicion: "Flor nacional de Chile que crece en bosques húmedos del sur.", ejemplo: "Es una planta enredadera con flores rojas o blancas." }
    ],
    microTramo: { titulo: "Fauna y flora de nuestro país", consigna: "Compara cubiertas, desplazamientos y partes de plantas chilenas.", contenido: "En Chile viven animales con plumas (cóndor), pelos (llama, pudú) y escamas (peces), y plantas como el cactus del norte y el copihue del sur." },
    ejemplo: { titulo: "Comparar cóndor y pudú", pasos: ["Cóndor: plumas y alas para volar.", "Pudú: pelos y cuatro patas para caminar y correr.", "Ambos son especies chilenas que debemos cuidar."], errorFrecuente: "Pensar que todas las plantas necesitan la misma cantidad de agua (el cactus necesita muy poca)." },
    tarjetas: [{ frente: "Flor nacional de Chile", reverso: "El copihue." }, { frente: "Cactus del norte", reverso: "Tiene espinas y guarda agua en su tallo." }],
    diagnostico: q("¿Qué cubierta corporal tiene el cóndor andino?", "Plumas.", "Escamas.", "Pelos.", "El cóndor es un ave y su cuerpo está cubierto de plumas."),
    practica: [
      p("¿Cómo se desplaza principalmente un pez en el mar chileno?", "Nadando con sus aletas.", "Volando con alas.", "Caminando en cuatro patas.", "Los peces usan aletas y cola para nadar y tienen escamas.", "Piensa en el hábitat del pez: el agua.", "Sus extremidades son aletas.", "Nadan bajo el mar."),
      p("¿Qué planta chilena vive en lugares muy secos del norte y guarda agua en su tallo con espinas?", "El cactus.", "El copihue.", "El helecho del bosque lluvioso.", "El cactus está adaptado al desierto seco y almacena agua.", "Piensa en una planta con espinas.", "Vive en zonas áridas del norte.", "Es el cactus.")
    ],
    comprobacion: [
      q("¿Cuál es la flor nacional de Chile que crece en los bosques del sur?", "El copihue.", "La rosa europea.", "El tulipán.", "El copihue es la flor típica y nacional de Chile."),
      q("¿Qué parte de una planta absorbe agua y la sujeta a la tierra?", "La raíz.", "La flor.", "El fruto.", "Las raíces fijan la planta al suelo y absorben agua."),
      q("¿Cuál acción ayuda a cuidar las plantas y animales de tu barrio?", "No botar basura, regar con cuidado y respetar sus nidos.", "Arrancar las flores de la plaza.", "Asustar a las aves en sus nidos.", "Respetar su entorno protege a la flora y fauna local.")
    ]
  },
  {
    oaId: "cie-1b-oa6", codigo: "OA 6", titulo: "Los Cinco Sentidos y Cómo Cuidarlos", modulo: "Módulo 2 · Sentidos y Materiales",
    objetivo: "Relacionar los cinco sentidos con sus órganos y proponer medidas cotidianas de protección.",
    vocabulario: [
      { termino: "Sentidos", definicion: "Capacidades que nos permiten percibir el entorno: vista, audición, olfato, gusto y tacto.", ejemplo: "Con los ojos vemos colores; con la piel sentimos frío o calor." },
      { termino: "Autocuidado sensorial", definicion: "Hábitos para proteger ojos, oídos, nariz, lengua y piel.", ejemplo: "Usar bloqueador solar y bajar el volumen de la música." }
    ],
    microTramo: { titulo: "Cinco ventanas para conocer el mundo", consigna: "Une cada sentido con su órgano y una medida para cuidarlo.", contenido: "Ojos (vista), oídos (audición), nariz (olfato), lengua (gusto) y piel (tacto) nos permiten disfrutar el entorno y detectar peligros." },
    ejemplo: { titulo: "Sentidos al comer una naranja", pasos: ["Vista: color naranjo.", "Tacto y olfato: cáscara rugosa y aroma fresco.", "Gusto: sabor dulce y ácido en la lengua."], errorFrecuente: "Pensar que el tacto está solo en las manos (está en la piel de todo el cuerpo)." },
    tarjetas: [{ frente: "Órgano del tacto", reverso: "La piel de todo el cuerpo." }, { frente: "Órgano del gusto", reverso: "La lengua." }],
    diagnostico: q("¿Qué órgano del cuerpo usamos para el sentido de la audición?", "Los oídos.", "Los ojos.", "La lengua.", "Los oídos captan sonidos, voces y música."),
    practica: [
      p("Si tocas una bufanda suave y luego una piedra áspera, ¿qué sentido estás usando?", "El tacto (piel).", "El olfato (nariz).", "El gusto (lengua).", "La piel percibe texturas suaves, ásperas, frías o tibias.", "Las manos sienten la textura.", "El órgano de este sentido es la piel.", "Se llama tacto."),
      p("¿Cuál medida protege correctamente el sentido de la audición?", "Escuchar música a volumen moderado y nunca introducir objetos en los oídos.", "Subir los audífonos al volumen máximo.", "Meter lápices en las orejas.", "Los ruidos muy fuertes o introducir objetos pueden dañar el tímpano.", "Los oídos son muy delicados.", "Bajar el volumen protege la audición.", "Nunca metas objetos dentro del oído.")
    ],
    comprobacion: [
      q("¿Qué sentido te permite saber si una fruta es dulce o ácida?", "El gusto (lengua).", "La vista (ojos).", "La audición (oídos).", "La lengua distingue sabores dulce, salado, ácido y amargo."),
      q("¿Qué cuidado protege tu piel y tus ojos cuando sales en un día muy soleado?", "Usar bloqueador solar, gorro y no mirar directamente al Sol.", "Mirar fijo al Sol al mediodía.", "No tomar agua en todo el día.", "La radiación solar puede quemar la piel y dañar la vista."),
      q("¿Qué sentido usa la nariz para percibir el aroma de una flor o el olor a humo?", "El olfato.", "El tacto.", "La vista.", "El olfato percibe olores a través de la nariz.")
    ]
  },
  {
    oaId: "cie-1b-oa8", codigo: "OA 8", titulo: "Materiales y sus Propiedades", modulo: "Módulo 2 · Sentidos y Materiales",
    objetivo: "Clasificar materiales cotidianos según flexibilidad, transparencia, dureza e impermeabilidad.",
    vocabulario: [
      { termino: "Transparente", definicion: "Material que deja pasar la luz y permite ver a través.", ejemplo: "El vidrio de una ventana es transparente." },
      { termino: "Impermeable", definicion: "Material que no deja pasar el agua.", ejemplo: "Las botas de goma y el paraguas son impermeables." }
    ],
    microTramo: { titulo: "Cada objeto usa el material ideal", consigna: "Elige el material adecuado pensando en sus propiedades.", contenido: "Vidrio (transparente y frágil), goma y plástico (flexibles e impermeables), metal (duro y resistente) y tela (suave y flexible) cumplen distintas funciones." },
    ejemplo: { titulo: "Elegir material para un paraguas", pasos: ["Cartón se moja y desarma.", "Vidrio es pesado y frágil.", "Tela impermeable es liviana, flexible y detiene la lluvia."], errorFrecuente: "Confundir 'transparente' con 'frágil' (hay plásticos transparentes que no se rompen fácil)." },
    tarjetas: [{ frente: "Flexible vs. Rígido", reverso: "Flexible se dobla (goma, tela); rígido no se dobla (madera, vidrio)." }, { frente: "Impermeable", reverso: "No deja pasar el agua (botas de lluvia)." }],
    diagnostico: q("¿Por qué las ventanas de las casas se hacen de vidrio y no de madera?", "Porque el vidrio es transparente y deja pasar la luz del sol.", "Porque el vidrio es más blando que la tela.", "Porque la madera es invisible.", "La transparencia del vidrio permite iluminar las habitaciones y mirar afuera."),
    practica: [
      p("¿Cuál material es el más adecuado para fabricar botas de lluvia?", "Goma impermeable.", "Papel de diario.", "Lana tejida.", "La goma es flexible e impermeable, manteniendo los pies secos.", "Necesitas un material que no deje pasar el agua.", "El papel y la lana se mojan.", "La goma es impermeable."),
      p("¿Cuál de estos objetos está hecho de un material FLEXIBLE?", "Una polera de tela.", "Una llave de metal.", "Un plato de cerámica.", "La tela se dobla y adapta al cuerpo fácilmente.", "Flexible significa que puedes doblarlo sin que se quiebre.", "Las llaves y platos son rígidos.", "La ropa de tela es flexible.")
    ],
    comprobacion: [
      q("¿Qué propiedad describe a un vaso de vidrio que se quiebra si cae al suelo?", "Frágil.", "Flexible.", "Elástico.", "Un material frágil se rompe con facilidad ante un golpe."),
      q("¿Por qué las llaves y martillos se fabrican de metal?", "Porque el metal es duro y resistente.", "Porque el metal es transparente.", "Porque el metal se dobla como el algodón.", "La dureza y resistencia del metal soportan golpes y fuerza."),
      q("¿Cuál de estos materiales es OPACO (no deja pasar la luz)?", "La madera.", "El vidrio limpio.", "El agua pura.", "La madera bloquea la luz y no permite ver a través.")
    ]
  },
  {
    oaId: "cie-1b-oa9", codigo: "OA 9", titulo: "Cómo Cambian los Materiales con Fuerza, Calor, Luz y Agua", modulo: "Módulo 3 · Cambios en Materiales y Ciclo Diario",
    objetivo: "Observar y predecir cambios en materiales al aplicar fuerza, calor, luz solar y agua.",
    vocabulario: [
      { termino: "Deformar con fuerza", definicion: "Cambiar la forma de un objeto al apretarlo, doblarlo o estirarlo.", ejemplo: "La plasticina cambia de forma al amasarla." },
      { termino: "Derretir por calor", definicion: "Pasar de sólido a líquido o blando por efecto del calor.", ejemplo: "El chocolate y el hielo se derriten al sol." }
    ],
    microTramo: { titulo: "Fuerza, calor, luz y agua transforman", consigna: "Predice cómo cambia cada material según lo que le aplicamos.", contenido: "Aplicar fuerza moldea plasticina o estira elásticos; el calor derrite hielo o mantequilla; el agua ablanda papel y la luz solar intensa destiñe colores." },
    ejemplo: { titulo: "Doblar un elástico y una ramita seca", pasos: ["El elástico se estira y vuelve a su forma.", "La ramita seca es rígida y se quiebra.", "Cada material reacciona distinto ante la misma fuerza."], errorFrecuente: "Pensar que todos los materiales recuperan su forma al soltarlos." },
    tarjetas: [{ frente: "Calor sobre mantequilla o hielo", reverso: "Se derriten y pasan a líquido." }, { frente: "Sol intenso sobre papel de color", reverso: "Destiñe y aclara el color." }],
    diagnostico: q("¿Qué le ocurre a un trozo de mantequilla si se deja en un plato bajo el sol caliente?", "Se derrite y se vuelve blanda o líquida por el calor.", "Se convierte en piedra dura.", "Se vuelve de madera.", "El calor del sol derrite la mantequilla."),
    practica: [
      p("¿Qué cambio observas si dejas una cartulina roja pegada varios días en una ventana donde da mucho sol?", "El color rojo se destiñe y se vuelve más pálido.", "La cartulina se convierte en vidrio.", "La cartulina se congela.", "La luz solar intensa altera los pigmentos y destiñe papeles y telas.", "Piensa en ropa colgada muchos días al sol fuerte.", "La luz solar aclara los colores.", "Se destiñe."),
      p("¿Qué ocurre al mojar una hoja de papel con abundante agua?", "Se humedece, se ablanda y se rompe fácilmente.", "Se vuelve más dura que el metal.", "No le pasa absolutamente nada.", "El papel es permeable: absorbe agua y pierde resistencia.", "El agua atraviesa las fibras del papel.", "Al mojarse se arruga y debilita.", "Por eso protegemos cuadernos de la lluvia.")
    ],
    comprobacion: [
      q("¿Qué objeto vuelve a su forma original después de estirarlo con fuerza y soltarlo?", "Un elástico de goma.", "Una barra de plasticina.", "Una galleta quebrada.", "El elástico tiene elasticidad y recupera su forma."),
      q("¿Qué factor provoca que un helado se derrita en la mano en verano?", "El calor del ambiente.", "El viento frío del congelador.", "La oscuridad.", "El aumento de calor funde el helado."),
      q("¿Por qué una esponja aumenta de peso al meterla en un balde con agua?", "Porque absorbe y retiene agua en su interior.", "Porque se transforma en piedra.", "Porque repele toda el agua.", "La esponja es porosa y permeable, por lo que absorbe agua.")
    ]
  },
  {
    oaId: "cie-1b-oa11", codigo: "OA 11", titulo: "El Día, la Noche y el Ciclo Diario", modulo: "Módulo 3 · Cambios en Materiales y Ciclo Diario",
    objetivo: "Describir diferencias entre el día y la noche observando el cielo, la temperatura y animales diurnos y nocturnos.",
    vocabulario: [
      { termino: "Animal diurno", definicion: "Animal que está activo durante el día y descansa de noche.", ejemplo: "Las abejas, mariposas y gallinas son diurnas." },
      { termino: "Animal nocturno", definicion: "Animal que busca alimento y se desplaza de noche.", ejemplo: "El búho, la lechuza y el murciélago son nocturnos." }
    ],
    microTramo: { titulo: "El ciclo del día y la noche", consigna: "Compara cielo, temperatura y seres vivos de día y de noche.", contenido: "El día y la noche se alternan cada 24 horas: de día el Sol ilumina y entibia el ambiente; de noche oscurece, vemos estrellas y la Luna, y salen animales nocturnos." },
    ejemplo: { titulo: "Observar el Sol en Chile", pasos: ["Amanece por la Cordillera de los Andes (Este).", "Al mediodía el Sol está alto en el cielo.", "Al atardecer se oculta en el océano Pacífico (Oeste)."], errorFrecuente: "Pensar que la Luna solo puede verse de noche (a veces también se ve pálida durante el día)." },
    tarjetas: [{ frente: "Animales diurnos", reverso: "Activos de día: abejas, mariposas, perros, picaflores." }, { frente: "Animales nocturnos", reverso: "Activos de noche: búhos, lechuzas, murciélagos." }],
    diagnostico: q("¿Cuál de estos animales es NOCTURNO (activo principalmente durante la noche)?", "El búho.", "La abeja.", "La mariposa.", "El búho caza y se desplaza de noche gracias a su gran vista y oído."),
    practica: [
      p("En Chile, ¿por dónde vemos aparecer el Sol cada mañana al amanecer?", "Por detrás de la Cordillera de los Andes (Este).", "Por debajo del mar al Oeste.", "Nunca sale por el mismo lado.", "El Sol siempre aparece por el Este (cordillera) y se oculta por el Oeste (mar).", "Recuerda hacia dónde miras cuando amanece en Chile.", "La Cordillera de los Andes está al Este.", "Al atardecer baja hacia el océano Pacífico."),
      p("¿Por qué suele hacer más calor a mediodía que a medianoche?", "Porque de día recibimos la luz y el calor directo del Sol.", "Porque las estrellas calientan el suelo de noche.", "Porque el Sol desaparece del universo en la noche.", "El Sol entrega energía luminosa y térmica durante el día.", "Cuando el Sol se oculta el aire se enfría.", "Al mediodía el Sol está más alto.", "Por eso las tardes son más tibias que las noches.")
    ],
    comprobacion: [
      q("¿Qué astro ilumina la Tierra durante el día?", "El Sol.", "La Luna.", "Un cometa.", "El Sol es nuestra estrella y entrega luz y calor durante el día."),
      q("¿Qué característica tiene un animal DIURNO como el picaflor?", "Busca alimento y vuela durante las horas de luz del día.", "Solo despierta cuando está completamente oscuro.", "No necesita descansar nunca.", "Los animales diurnos realizan sus actividades con la luz del día."),
      q("¿Cuánto dura aproximadamente un ciclo completo de un día más una noche?", "24 horas.", "2 horas.", "100 días.", "La Tierra tarda 24 horas en dar una vuelta completa sobre sí misma.")
    ]
  }
];
