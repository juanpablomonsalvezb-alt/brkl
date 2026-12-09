import type { Leccion1b } from "./tipos";

const q = (enunciado: string, a: string, b: string, c: string, explicacion: string) => ({
  enunciado, alternativas: [a, b, c] as [string, string, string], correcta: "a" as const, explicacion,
});
const p = (enunciado: string, a: string, b: string, c: string, explicacion: string, p1: string, p2: string, p3: string) => ({
  ...q(enunciado, a, b, c, explicacion), pistas: [p1, p2, p3] as [string, string, string],
});

export const LECCIONES_1B_HISTORIA: Leccion1b[] = [
  {
    oaId: "his-1b-oa2", codigo: "OA 2", titulo: "Antes, Ahora y Después: Ordenar el Tiempo", modulo: "Módulo 1 · Tiempo, Familia y Tradiciones",
    objetivo: "Secuenciar acontecimientos cotidianos usando ayer, hoy, mañana, los 7 días de la semana y los 12 meses del año.",
    vocabulario: [
      { termino: "Ayer / Hoy / Mañana", definicion: "Palabras que ubican hechos en el pasado, presente y futuro cercano.", ejemplo: "Ayer llovió, hoy sale el Sol y mañana jugaremos." },
      { termino: "Calendario", definicion: "Tabla que organiza los 12 meses y 7 días de cada semana.", ejemplo: "Enero es el primer mes y diciembre el último." }
    ],
    microTramo: { titulo: "Ordenar el tiempo", consigna: "Ubica hechos en antes, ahora y después usando días y meses.", contenido: "La semana tiene 7 días y el año tiene 12 meses. Usar ayer, hoy y mañana permite contar nuestra rutina en orden." },
    ejemplo: { titulo: "Ordenar el día de Sofía", pasos: ["Mañana: toma desayuno.", "Mediodía: almuerza.", "Noche: se cepilla los dientes para dormir."], errorFrecuente: "Confundir 'ayer' (pasado) con 'mañana' (futuro)." },
    tarjetas: [{ frente: "Días de la semana", reverso: "7 días (lunes a domingo)." }, { frente: "Meses del año", reverso: "12 meses (enero a diciembre)." }],
    diagnostico: q("Si hoy es martes, ¿qué día será mañana?", "Miércoles.", "Lunes.", "Domingo.", "Después del martes viene siempre el miércoles."),
    practica: [
      p("Si hoy es viernes, ¿qué día fue AYER?", "Jueves.", "Sábado.", "Lunes.", "Antes del viernes está el jueves.", "Ayer es el día que ya pasó.", "Cuenta hacia atrás desde viernes.", "Antes de viernes es jueves."),
      p("¿Cuántos meses completos tiene un año en el calendario?", "12 meses.", "7 meses.", "4 meses.", "Un año tiene 12 meses desde enero hasta diciembre.", "Los días de la semana son 7, pero los meses son más.", "Empieza en enero y termina en diciembre.", "Son 12 meses.")
    ],
    comprobacion: [
      q("¿Qué actividad haces normalmente ANTES de irte a dormir por la noche?", "Lavarte los dientes y ponerte pijama.", "Tomar desayuno al amanecer.", "Ir a la playa al mediodía.", "Lavarse los dientes es parte de la rutina nocturna previa a dormir."),
      q("¿Cuál es el primer mes del año?", "Enero.", "Diciembre.", "Septiembre.", "El año calendario siempre inicia el 1 de enero."),
      q("¿Cuáles son los dos días del fin de semana?", "Sábado y domingo.", "Lunes y martes.", "Miércoles y jueves.", "Sábado y domingo forman el fin de semana.")
    ]
  },
  {
    oaId: "his-1b-oa6", codigo: "OA 6", titulo: "Tradiciones y Símbolos de Chile", modulo: "Módulo 1 · Tiempo, Familia y Tradiciones",
    objetivo: "Conocer emblemas nacionales, comidas, música y juegos típicos que forman parte de la cultura chilena.",
    vocabulario: [
      { termino: "Emblemas nacionales", definicion: "Símbolos patrios que representan a Chile: bandera, escudo e himno.", ejemplo: "En Fiestas Patrias izamos la bandera chilena." },
      { termino: "Cueca", definicion: "Danza nacional tradicional de Chile que se baila con pañuelo.", ejemplo: "En septiembre bailamos cueca en la escuela." }
    ],
    microTramo: { titulo: "Tradiciones que nos unen", consigna: "Reconoce nuestros símbolos patrios, comidas y juegos típicos.", contenido: "La bandera, el escudo (con cóndor y huemul), el himno, la cueca, el copihue, las empanadas y juegos como el volantín expresan nuestra identidad chilena." },
    ejemplo: { titulo: "Los animales del Escudo Nacional", pasos: ["Al costado derecho está el cóndor.", "Al costado izquierdo está el huemul.", "Ambos son animales nativos chilenos."], errorFrecuente: "Confundir el huemul del escudo con un caballo." },
    tarjetas: [{ frente: "Animales del escudo chileno", reverso: "El cóndor y el huemul." }, { frente: "Baile y flor nacional", reverso: "La cueca y el copihue." }],
    diagnostico: q("¿Qué dos animales nativos aparecen en el Escudo Nacional de Chile?", "El cóndor y el huemul.", "El león y el elefante.", "El pingüino y el oso polar.", "El cóndor andino y el huemul sostienen el escudo de Chile."),
    practica: [
      p("¿Cuál de estos es un juego tradicional chileno muy popular en septiembre?", "Elevar volantín o jugar al trompo.", "Usar un control de consola.", "Escribir en un teclado.", "Volantín, trompo, emboque y luche son juegos típicos chilenos.", "Piensa en los juegos con viento en septiembre.", "También existen el trompo y el emboque.", "Son tradiciones al aire libre."),
      p("¿Cuál es el baile nacional de Chile?", "La cueca.", "El tango.", "La samba.", "La cueca es nuestra danza nacional tradicional.", "Se baila en parejas con pañuelo.", "Se acompaña con guitarra, arpa o pandero.", "Es la cueca.")
    ],
    comprobacion: [
      q("¿Qué tres colores tiene la bandera de Chile?", "Blanco, azul y rojo.", "Verde, amarillo y morado.", "Naranjo, blanco y negro.", "La bandera chilena combina azul con estrella blanca, franja blanca y franja roja."),
      q("¿Cuál de estas comidas es típica de Chile?", "Empanada de pino, cazuela o humitas.", "Sushi japonés.", "Pizza romana.", "Empanadas, humitas y cazuela forman parte de la cocina tradicional chilena."),
      q("¿En qué mes celebramos las Fiestas Patrias en Chile?", "En septiembre.", "En febrero.", "En julio.", "El 18 y 19 de septiembre celebramos las Fiestas Patrias.")
    ]
  },
  {
    oaId: "his-1b-oa9", codigo: "OA 9", titulo: "Chile en el Mapa: Cordillera, Mar y Santiago", modulo: "Módulo 2 · Mi País, Paisajes y Comunidad",
    objetivo: "Identificar a Chile, su capital Santiago, la Cordillera de los Andes y el océano Pacífico en mapas.",
    vocabulario: [
      { termino: "Cordillera de los Andes", definicion: "Gran cadena montañosa que recorre el borde Este de Chile.", ejemplo: "En invierno sus cumbres se cubren de nieve." },
      { termino: "Océano Pacífico", definicion: "Enorme mar que baña toda la costa Oeste de Chile.", ejemplo: "Nuestras playas y puertos miran al océano Pacífico." }
    ],
    microTramo: { titulo: "Ubicar nuestro país en el mapa", consigna: "Reconoce la forma larga y angosta de Chile, su capital y sus bordes naturales.", contenido: "Chile se ubica al suroeste de América del Sur, tiene forma larga y angosta, su capital es Santiago y está bordeado por la Cordillera de los Andes y el océano Pacífico." },
    ejemplo: { titulo: "Leer un mapa de Chile", pasos: ["Azul a la izquierda = océano Pacífico.", "Café a la derecha = Cordillera de los Andes.", "Punto central destacado = Santiago, capital de Chile."], errorFrecuente: "Confundir el océano Pacífico con el Atlántico." },
    tarjetas: [{ frente: "Capital de Chile", reverso: "Santiago." }, { frente: "Continente de Chile", reverso: "América del Sur." }],
    diagnostico: q("¿Cómo es la forma de Chile cuando lo miramos en un mapa?", "Largo y angosto.", "Redondo como una pelota.", "Cuadrado y pequeño.", "Chile se extiende largamente de norte a sur entre la cordillera y el mar."),
    practica: [
      p("¿Cuál es el nombre de la gran cordillera con montañas nevadas que recorre el Este de Chile?", "Cordillera de los Andes.", "Océano Pacífico.", "Desierto del Sahara.", "La Cordillera de los Andes acompaña a Chile por todo su límite Este.", "Es una larga fila de montañas muy altas.", "Su nombre empieza con A.", "Cordillera de los Andes."),
      p("¿Cuál es la ciudad capital de Chile?", "Santiago.", "Arica.", "Punta Arenas.", "Santiago es la capital de nuestro país.", "Está ubicada en la zona central.", "Pertenece a la Región Metropolitana.", "Es Santiago.")
    ],
    comprobacion: [
      q("¿Qué océano baña todas las playas y costas de Chile?", "El océano Pacífico.", "El océano Atlántico.", "El océano Índico.", "Chile limita al oeste con el océano Pacífico."),
      q("¿En qué continente está ubicado Chile?", "América del Sur.", "África.", "Europa.", "Chile se encuentra al suroeste de América del Sur."),
      q("En un mapa físico, ¿de qué color suele pintarse el océano Pacífico?", "Azul o celeste.", "Rojo oscuro.", "Negro.", "El agua de mares, lagos y ríos se representa con tonos azules.")
    ]
  },
  {
    oaId: "his-1b-oa10", codigo: "OA 10", titulo: "Paisajes de Mi Entorno Local", modulo: "Módulo 2 · Mi País, Paisajes y Comunidad",
    objetivo: "Observar y describir paisajes urbanos, rurales y costeros usando vocabulario geográfico adecuado.",
    vocabulario: [
      { termino: "Paisaje urbano", definicion: "Paisaje de ciudad con edificios, calles pavimentadas, semáforos y plazas.", ejemplo: "Las grandes ciudades tienen paisaje urbano." },
      { termino: "Paisaje rural", definicion: "Paisaje de campo o pueblo con cultivos, animales de granja y espacios abiertos.", ejemplo: "En el campo hay caminos de tierra y chacras." }
    ],
    microTramo: { titulo: "Describir paisajes de ciudad, campo y costa", consigna: "Usa palabras geográficas como río, cerro, puente, puerto, ciudad y pueblo.", contenido: "Nuestro entorno puede ser urbano (ciudad), rural (campo) o costero (playa y puerto), y siempre combina naturaleza con obras humanas." },
    ejemplo: { titulo: "Describir un pueblo junto al río", pasos: ["Natural: río y cerros verdes.", "Hecho por personas: puente, camino de tierra y casas.", "Clasificación: paisaje rural."], errorFrecuente: "Llamar 'ciudad' a un pequeño pueblo rural rodeado de cultivos." },
    tarjetas: [{ frente: "Ciudad = paisaje urbano", reverso: "Edificios, avenidas, semáforos y buses." }, { frente: "Campo = paisaje rural", reverso: "Cultivos, animales, caminos de tierra y casas separadas." }],
    diagnostico: q("Un lugar con muchos edificios altos, semáforos, avenidas y parques corresponde a un paisaje:", "Urbano (ciudad).", "Rural (campo).", "Submarino.", "Las ciudades con gran concentración de construcciones y calles forman paisajes urbanos."),
    practica: [
      p("¿Cómo se llama el lugar en la costa donde llegan y zarpan los barcos y botes?", "Puerto.", "Cordillera.", "Desierto.", "El puerto es la instalación costera construida para embarcaciones.", "Está junto al mar.", "Tiene muelles para barcos.", "Se llama puerto."),
      p("¿Cuál de estos elementos de un paisaje fue construido por las personas?", "Un puente sobre un río.", "Un volcán nevado.", "Un bosque nativo.", "Los puentes, caminos y casas son construcciones humanas.", "Piensa qué no creció solo en la naturaleza.", "Los volcanes y bosques son naturales.", "El puente fue hecho por personas.")
    ],
    comprobacion: [
      q("Si visitas un lugar con vacas, huertos, caminos de tierra y casas muy separadas, estás en un paisaje:", "Rural (campo).", "Urbano (centro de una gran ciudad).", "Espacial.", "Cultivos, granjas y espacios abiertos caracterizan el paisaje rural."),
      q("¿Qué elemento natural se observa en un paisaje costero?", "El mar, la playa de arena y las rocas.", "Los edificios de 20 pisos.", "Los semáforos.", "Mar, arena y rocas son componentes naturales de la costa."),
      q("¿Para qué sirven los caminos y puentes en un paisaje?", "Para conectar pueblos y ciudades permitiendo viajar y transportar alimentos.", "Para impedir el paso de las personas.", "Para secar los ríos.", "Caminos y puentes facilitan la comunicación y el transporte.")
    ]
  },
  {
    oaId: "his-1b-oa14", codigo: "OA 14", titulo: "Normas de Convivencia y Autocuidado", modulo: "Módulo 2 · Mi País, Paisajes y Comunidad",
    objetivo: "Aplicar normas de buena convivencia, respeto y autocuidado en la familia, la escuela y la vía pública.",
    vocabulario: [
      { termino: "Convivencia", definicion: "Forma respetuosa de compartir y llevarnos bien con familia, amigos y vecinos.", ejemplo: "Esperar tu turno y escuchar mejora la convivencia." },
      { termino: "Autocuidado", definicion: "Acciones que realizas para proteger tu cuerpo de accidentes y peligros.", ejemplo: "Cruzar la calle de la mano de un adulto por el paso de cebra." }
    ],
    microTramo: { titulo: "Respetarnos y cuidarnos cada día", consigna: "Elige siempre el diálogo, los turnos y la seguridad en casa y la calle.", contenido: "Las normas nos protegen de accidentes (no tocar enchufes ni cruzar solos) y hacen que todos disfruten jugar y aprender juntos." },
    ejemplo: { titulo: "Compartir un columpio en la plaza", pasos: ["Evitar empujar o pelear.", "Conversar y turnarse contando hasta 20.", "Cuidar la amistad y divertirse juntos."], errorFrecuente: "Creer que las normas son castigos en lugar de acuerdos para cuidarnos." },
    tarjetas: [{ frente: "En la calle", reverso: "Cruzar de la mano de un adulto por el paso peatonal." }, { frente: "En la sala o juego", reverso: "Pedir por favor, esperar turno y escuchar con respeto." }],
    diagnostico: q("¿Cómo debe cruzar la calle un niño o niña de 1.º Básico?", "De la mano de un adulto, por el paso de cebra y respetando el semáforo.", "Corriendo solo por la mitad de la calle.", "Sin mirar si vienen autos.", "Cruzar acompañado por el paso peatonal evita accidentes graves."),
    practica: [
      p("Dos amigos quieren jugar con el mismo balón al mismo tiempo. ¿Qué solución respeta la buena convivencia?", "Jugar juntos o turnarse de común acuerdo.", "Quitarse el balón a empujones.", "Esconder el balón para que nadie juegue.", "Compartir o turnarse resuelve el conflicto cuidando a ambos.", "Piensa cómo los dos pueden pasarlo bien.", "Empujar puede lastimar a un amigo.", "Conversar y compartir es la mejor norma."),
      p("¿Cuál conducta practica el autocuidado dentro del hogar?", "No tocar enchufes eléctricos, cuchillos ni ollas calientes.", "Jugar a lanzar agua cerca de los enchufes.", "Subirse a la ventana abierta.", "Alejarse de electricidad, fuego y objetos cortantes previene accidentes en casa.", "Piensa en peligros comunes de la cocina o living.", "Los enchufes pueden dar descargas peligrosas.", "Pide ayuda a un adulto siempre.")
    ],
    comprobacion: [
      q("¿Por qué guardamos nuestros juguetes del suelo después de jugar?", "Para mantener el orden y evitar que alguien tropiece y se caiga.", "Para no volver a jugar nunca más.", "Solo para esconderlos.", "Mantener despejado el piso previene caídas y cuida el hogar."),
      q("¿Qué palabras amables ayudan a convivir con respeto en casa y en la escuela?", "'Por favor', 'gracias', 'permiso' y 'disculpa'.", "Gritar sin escuchar.", "Ignorar cuando alguien saluda.", "La cortesía cotidiana fortalece el respeto mutuo."),
      q("En la escuela, ¿por qué levantamos la mano para hablar cuando estamos en grupo?", "Para respetar turnos y poder escucharnos todos con atención.", "Para hacer ejercicio con el brazo.", "Para interrumpir a los compañeros.", "Respetar turnos permite que todas las voces sean escuchadas.")
    ]
  },
  {
    oaId: "his-1b-oa15", codigo: "OA 15", titulo: "Instituciones y Trabajadores de Mi Comunidad", modulo: "Módulo 2 · Mi País, Paisajes y Comunidad",
    objetivo: "Identificar la labor de instituciones comunitarias como escuela, hospital, bomberos, carabineros y municipalidad.",
    vocabulario: [
      { termino: "Institución comunitaria", definicion: "Lugar y equipo de personas que presta un servicio esencial a todos los vecinos.", ejemplo: "La escuela, el consultorio y el cuartel de bomberos." },
      { termino: "Voluntario", definicion: "Persona que ayuda a la comunidad por vocación sin cobrar sueldo, como Bomberos en Chile.", ejemplo: "En Chile todos los bomberos y bomberas son voluntarios." }
    ],
    microTramo: { titulo: "Quienes cuidan nuestra comunidad", consigna: "Relaciona cada necesidad del barrio con la institución que nos ayuda.", contenido: "Profesores en la escuela, médicos en hospitales, bomberos voluntarios, carabineros, carteros y trabajadores municipales hacen posible la vida diaria de nuestra comuna." },
    ejemplo: { titulo: "Elegir la institución adecuada", pasos: ["Fiebre o herida -> Hospital o Consultorio.", "Incendio -> Bomberos (132).", "Mantención de plazas y alumbrado -> Municipalidad."], errorFrecuente: "No valorar oficios cotidianos esenciales como recolectores de basura o carteros." },
    tarjetas: [{ frente: "Escuela", reverso: "Enseñar y acompañar el aprendizaje de niños y niñas." }, { frente: "Hospital / Consultorio", reverso: "Cuidar la salud, vacunar y atender enfermos." }],
    diagnostico: q("¿A qué institución acudimos si un miembro de la familia se enferma o necesita una vacuna?", "Al hospital o consultorio (CESFAM).", "Al cuartel de bomberos.", "A la oficina de correos.", "Hospitales y consultorios cuidan la salud de toda la comunidad."),
    practica: [
      p("¿Qué institución apaga incendios y rescata personas y animales en emergencias en Chile?", "Bomberos (número 132).", "La biblioteca municipal.", "El correo.", "Bomberos atiende incendios y rescates de forma voluntaria en todo Chile.", "Usan carros rojos con escaleras y mangueras.", "Su número de emergencia es 132.", "Son los Bomberos."),
      p("¿Qué institución local se encarga de mantener limpias las plazas, el aseo de calles y el alumbrado del barrio?", "La Municipalidad.", "Un aeropuerto internacional.", "Una fábrica de juguetes.", "La municipalidad administra los servicios directos de la comuna.", "La encabeza el alcalde o alcaldesa.", "Cuida plazas, veredas y recolección de basura.", "Es la Municipalidad.")
    ],
    comprobacion: [
      q("¿Qué labor cumplen los profesores y profesoras en la escuela?", "Enseñar a leer, escribir, pensar y convivir con respeto.", "Repartir cartas por todo el país.", "Dirigir barcos en el océano.", "La escuela es la institución dedicada a la educación y formación."),
      q("¿Qué institución protege la seguridad en las calles y ayuda ante robos o personas extraviadas (número 133)?", "Carabineros de Chile.", "El hospital.", "El correo.", "Carabineros resguarda la seguridad pública y el tránsito."),
      q("¿Qué actitud debemos tener hacia todos los trabajadores de nuestra comunidad (choferes, recolectores, doctores, profesores)?", "Respeto y gratitud porque cada oficio ayuda a que todos vivamos bien.", "Indiferencia.", "Ensuciar las calles porque otros limpian.", "Todos los oficios cumplen una labor valiosa para el bien común.")
    ]
  }
];
