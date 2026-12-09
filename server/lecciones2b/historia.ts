import type { Leccion2b } from "./tipos";

export const LECCIONES_2B_HISTORIA: Leccion2b[] = [
  {
    oaId: "his-2b-oa1",
    codigo: "OA 1",
    titulo: "Pueblos Originarios de Chile: Nómades y Sedentarios",
    modulo: "Módulo 1 · Pueblos Originarios y Diversidad",
    objetivo: "Describir modos de vida nómades y sedentarios de pueblos originarios de Chile según su entorno natural.",
    vocabulario: [
      { termino: "Sedentario", definicion: "Pueblo que habita un lugar estable practicando agricultura y crianza de animales.", ejemplo: "Aimaras, diaguitas y mapuches eran pueblos sedentarios." },
      { termino: "Nómade", definicion: "Pueblo que se traslada periódicamente buscando caza, pesca y recolección.", ejemplo: "Changos, selk'nam y yaganes tenían modo de vida nómade." },
      { termino: "Terrazas de cultivo", definicion: "Escalones agrícolas en laderas de cerros para aprovechar el agua en altura.", ejemplo: "Los pueblos andinos cultivaban papas y quinua en terrazas." }
    ],
    microTramo: {
      titulo: "Dos modos de habitar el paisaje",
      consigna: "Relaciona si cada pueblo cultivaba en un lugar fijo o se desplazaba para cazar y pescar.",
      contenido: "Los pueblos originarios se adaptaron con ingenio al desierto, valles, bosques y canales: los sedentarios formaron aldeas agrícolas y los nómades usaron viviendas ligeras y embarcaciones."
    },
    ejemplo: {
      titulo: "Comparar aimaras y changos",
      pasos: [
        "Los aimaras vivían en el altiplano como sedentarios cultivando en terrazas y criando llamas.",
        "Los changos recorrían la costa norte como nómades pescando en balsas de cuero.",
        "Ambos aprovecharon sabiamente los recursos de su entorno natural."
      ],
      errorFrecuente: "Pensar que todos los pueblos originarios de Chile tenían la misma vivienda y las mismas costumbres."
    },
    tarjetas: [
      { frente: "Pueblos sedentarios", reverso: "Aimara, atacameño, diaguita, mapuche y rapa nui." },
      { frente: "Pueblos nómades", reverso: "Chango, selk'nam, kawésqar y yagán." },
      { frente: "Ruka", reverso: "Vivienda tradicional del pueblo mapuche." }
    ],
    diagnostico: {
      enunciado: "¿Cuál es la principal diferencia entre un pueblo sedentario y un pueblo nómade?",
      alternativas: ["El sedentario vive en un lugar fijo cultivando; el nómade se traslada buscando alimento.", "El nómade siempre vive en edificios altos.", "El sedentario nunca come vegetales."],
      correcta: "a",
      explicacion: "La agricultura y ganadería permitieron a los pueblos sedentarios establecer aldeas permanentes."
    },
    practica: [
      {
        enunciado: "¿Qué pueblo nómade de la costa norte de Chile pescaba usando balsas hechas de cuero de lobo marino inflado?",
        alternativas: ["Los changos.", "Los diaguitas.", "Los rapa nui."],
        correcta: "a",
        explicacion: "Los changos fueron hábiles pescadores nómades de la costa del norte chileno.",
        pistas: ["Vivían junto al océano Pacífico en el norte.", "Eran nómades pescadores y recolectores marinos.", "Sus balsas de cuero de lobo marino eran muy ingeniosas."]
      },
      {
        enunciado: "¿Para qué construían terrazas de cultivo los pueblos sedentarios del norte andino como aimaras y atacameños?",
        alternativas: ["Para sembrar en laderas de cerros aprovechando mejor la escasa agua.", "Para construir puertos junto al océano.", "Para navegar por los canales del sur."],
        correcta: "a",
        explicacion: "Los escalones retenían suelo fértil y agua de riego en las montañas secas.",
        pistas: ["El terreno montañoso es inclinado y seco.", "Los escalones evitan que el agua escurra rápido.", "Ahí cultivaban papas, maíz y quinua."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estos pueblos originarios habitaba los bosques y valles de la zona centro-sur viviendo en rukas?",
        alternativas: ["El pueblo mapuche.", "El pueblo chango.", "El pueblo atacameño."],
        correcta: "a",
        explicacion: "La ruka es la vivienda tradicional del pueblo mapuche."
      },
      {
        enunciado: "¿Qué pueblos canoeros nómades navegaban los fríos canales del extremo sur de Chile?",
        alternativas: ["Kawésqar y yaganes.", "Diaguitas y aimaras.", "Atacameños y changos."],
        correcta: "a",
        explicacion: "Kawésqar y yaganes se desplazaban en canoas pescando y recolectando mariscos en el extremo austral."
      },
      {
        enunciado: "¿Por qué las viviendas de los pueblos nómades eran ligeras y fáciles de desarmar?",
        alternativas: ["Porque necesitaban trasladarse con frecuencia siguiendo el alimento.", "Porque no conocían la madera ni las pieles.", "Porque nunca llovía en sus territorios."],
        correcta: "a",
        explicacion: "Los toldos de cuero o ramas se armaban y desarmaban rápidamente al cambiar de campamento."
      }
    ]
  },
  {
    oaId: "his-2b-oa2",
    codigo: "OA 2",
    titulo: "Pueblos Indígenas Presentes Hoy en Chile",
    modulo: "Módulo 1 · Pueblos Originarios y Diversidad",
    objetivo: "Reconocer la presencia actual, lenguas y expresiones culturales vivas de pueblos indígenas en Chile.",
    vocabulario: [
      { termino: "We Tripantu", definicion: "Celebración mapuche del nuevo ciclo de la naturaleza en el solsticio de invierno (junio).", ejemplo: "Familias y comunidades celebran el We Tripantu agradeciendo la renovación." },
      { termino: "Interculturalidad", definicion: "Convivencia respetuosa y aprendizaje mutuo entre culturas distintas.", ejemplo: "Valorar lenguas originarias fortalece la interculturalidad en Chile." },
      { termino: "Mapudungún", definicion: "Lengua propia del pueblo mapuche ('habla de la tierra').", ejemplo: "'Mari mari' es un saludo respetuoso en mapudungún." }
    ],
    microTramo: {
      titulo: "Culturas vivas en todo Chile",
      consigna: "Reconoce que los pueblos indígenas son parte activa del presente de nuestro país.",
      contenido: "Hoy pueblos como mapuche, aimara y rapa nui viven tanto en comunidades rurales como en ciudades, preservando sus lenguas, música, tejidos y celebraciones."
    },
    ejemplo: {
      titulo: "Celebraciones del nuevo ciclo solar en junio",
      pasos: [
        "El pueblo mapuche celebra el We Tripantu.",
        "El pueblo aimara celebra el Machaq Mara en el norte.",
        "Conocerlas y respetarlas promueve una convivencia inclusiva."
      ],
      errorFrecuente: "Hablar de los pueblos indígenas solo en pasado como si hubieran desaparecido."
    },
    tarjetas: [
      { frente: "Mapuche", reverso: "Lengua mapudungún; We Tripantu, kultrún, telares y platería." },
      { frente: "Aimara", reverso: "Lengua aimara; Machaq Mara, zampoñas y tejidos andinos." },
      { frente: "Rapa Nui", reverso: "Lengua rapa nui; fiesta Tapati, tallado y danzas en Isla de Pascua." }
    ],
    diagnostico: {
      enunciado: "¿Qué afirma correctamente sobre los pueblos indígenas de Chile?",
      alternativas: ["Son culturas vivas presentes hoy en ciudades y comunidades de todo el país.", "Solo existieron hace quinientos años y ya no viven en Chile.", "Todos hablan exactamente la misma lengua."],
      correcta: "a",
      explicacion: "Los pueblos originarios mantienen vivas sus identidades, lenguas y tradiciones en el Chile actual."
    },
    practica: [
      {
        enunciado: "¿Qué celebra el pueblo mapuche durante el We Tripantu en el mes de junio?",
        alternativas: ["El inicio de un nuevo ciclo de la naturaleza y el regreso gradual del Sol.", "El comienzo del verano en enero.", "El final de las estaciones del año."],
        correcta: "a",
        explicacion: "Coincide con el solsticio de invierno en el hemisferio sur, cuando los días empiezan a alargarse.",
        pistas: ["Ocurre alrededor del 21 al 24 de junio.", "Significa nueva salida del Sol.", "Es el año nuevo mapuche."]
      },
      {
        enunciado: "¿Dónde se celebra tradicionalmente la fiesta Tapati con música, deportes y tallado en madera?",
        alternativas: ["En Rapa Nui (Isla de Pascua).", "En el desierto de Atacama.", "En la cordillera de Magallanes."],
        correcta: "a",
        explicacion: "La Tapati es la gran celebración cultural anual del pueblo Rapa Nui.",
        pistas: ["Pertenece al pueblo polinésico chileno.", "Se realiza en una isla del océano Pacífico.", "Su lengua es el rapa nui."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estas lenguas corresponde a una lengua indígena viva en Chile?",
        alternativas: ["Mapudungún.", "Latín antiguo.", "Francés."],
        correcta: "a",
        explicacion: "El mapudungún, junto con el aimara, quechua y rapa nui, es una lengua originaria viva en Chile."
      },
      {
        enunciado: "¿Qué actitud refleja el valor de la interculturalidad en tu escuela?",
        alternativas: ["Respetar, escuchar y aprender de las distintas culturas que conviven en Chile.", "Burlarse de apellidos o palabras de origen indígena.", "Prohibir hablar sobre tradiciones regionales."],
        correcta: "a",
        explicacion: "La interculturalidad promueve el diálogo respetuoso en igualdad de dignidad."
      },
      {
        enunciado: "¿Qué instrumento de percusión es tradicional en ceremonias y música del pueblo mapuche?",
        alternativas: ["El kultrún.", "El piano de cola.", "La trompeta eléctrica."],
        correcta: "a",
        explicacion: "El kultrún es un tambor ceremonial fundamental en la cultura mapuche."
      }
    ]
  },
  {
    oaId: "his-2b-oa3",
    codigo: "OA 3",
    titulo: "Aportes de los Pueblos Originarios a Nuestra Vida",
    modulo: "Módulo 1 · Pueblos Originarios y Diversidad",
    objetivo: "Reconocer palabras, alimentos, plantas medicinales y artesanías heredados de los pueblos originarios en Chile.",
    vocabulario: [
      { termino: "Herbolaria", definicion: "Saber tradicional sobre el uso de plantas medicinales para aliviar malestares.", ejemplo: "El boldo y el matico se usan hace siglos en infusiones." },
      { termino: "Mestizaje cultural", definicion: "Encuentro e intercambio de palabras, comidas y costumbres entre culturas.", ejemplo: "Nuestra cocina une ingredientes indígenas como papa y choclo con aportes europeos." },
      { termino: "Choclo / Palta / Guagua", definicion: "Palabras cotidianas en Chile provenientes de lenguas originarias.", ejemplo: "Las usamos todos los días casi sin notar su raíz indígena." }
    ],
    microTramo: {
      titulo: "Raíces indígenas en la mesa y el habla",
      consigna: "Identifica palabras, comidas y plantas medicinales de origen indígena en tu vida diaria.",
      contenido: "Gran parte de nuestra identidad chilena viene de pueblos originarios: alimentos (papa, choclo, zapallo, porotos, quínoa), palabras (guagua, pololo, cancha), plantas medicinales (boldo, matico) y artesanías."
    },
    ejemplo: {
      titulo: "Descubrir raíces en un plato de charquicán",
      pasos: [
        "Identifica ingredientes nativos de América: papa, zapallo, choclo y porotos.",
        "Reconoce que 'charquicán' proviene del vocablo andino 'charqui'.",
        "Valora la vigencia de estos aportes en la alimentación diaria."
      ],
      errorFrecuente: "Creer que los aportes indígenas se limitan solo a piezas antiguas de museo."
    },
    tarjetas: [
      { frente: "Palabras heredadas", reverso: "Guagua, choclo, palta, pololo, cancha, pichintún." },
      { frente: "Alimentos originarios", reverso: "Papa, maíz (choclo), zapallo, porotos, quínoa, piñones." },
      { frente: "Plantas medicinales", reverso: "Boldo, matico, bailahuén y canelo." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de estos grupos contiene solo alimentos heredados de los pueblos originarios americanos?",
      alternativas: ["Papa, choclo, zapallo y quínoa.", "Arroz, trigo y aceite de oliva.", "Solo chocolates industriales."],
      correcta: "a",
      explicacion: "Papas, maíz (choclo), zapallo y quínoa fueron cultivados durante milenios por pueblos americanos."
    },
    practica: [
      {
        enunciado: "¿Cuál de estas palabras usadas todos los días en Chile proviene de lenguas originarias?",
        alternativas: ["Guagua (bebé).", "Computador.", "Semáforo."],
        correcta: "a",
        explicacion: "'Guagua' proviene del quechua ('wawa') y es parte del habla diaria chilena.",
        pistas: ["Es una palabra cariñosa muy usada en Chile y países andinos.", "Nombra a un bebé pequeño.", "Tiene origen quechua."]
      },
      {
        enunciado: "¿Qué planta medicinal tradicional chilena suele prepararse en infusión para aliviar malestares estomacales?",
        alternativas: ["El boldo.", "El cemento.", "El plástico."],
        correcta: "a",
        explicacion: "El boldo es un árbol nativo cuyas hojas se emplean tradicionalmente para la digestión.",
        pistas: ["Crece de forma nativa en la zona central de Chile.", "Sus hojas aromáticas se preparan como agüita de hierbas.", "También existen el matico y el bailahuén."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué técnica artesanal heredada de pueblos originarios sigue viva hoy en tejidos con lana teñida?",
        alternativas: ["El tejido a telar.", "La impresión en 3D con plástico.", "El ensamblaje de motores."],
        correcta: "a",
        explicacion: "El telar mapuche y el telar andino conservan diseños y símbolos ancestrales."
      },
      {
        enunciado: "La palabra 'cancha' (lugar de juego) y 'palta' (fruto) son ejemplos de aportes indígenas en:",
        alternativas: ["Nuestro lenguaje cotidiano.", "La astronomía satelital.", "El tránsito ferroviario."],
        correcta: "a",
        explicacion: "Son vocablos provenientes de lenguas indígenas incorporados al español de Chile."
      },
      {
        enunciado: "¿Qué fruto de la araucaria ha sido alimento tradicional del pueblo pehuenche en la cordillera del sur?",
        alternativas: ["El piñón.", "La manzana.", "El plátano."],
        correcta: "a",
        explicacion: "El piñón ('ngülliw') es el fruto del pehuén (araucaria), base alimentaria tradicional pehuenche."
      }
    ]
  },
  {
    oaId: "his-2b-oa4",
    codigo: "OA 4",
    titulo: "Aportes de Inmigrantes a la Sociedad Chilena",
    modulo: "Módulo 1 · Pueblos Originarios y Diversidad",
    objetivo: "Reconocer aportes culturales, gastronómicos y sociales de inmigrantes en Chile y valorar el respeto y la inclusión.",
    vocabulario: [
      { termino: "Inmigrante", definicion: "Persona que llega a vivir a un país distinto al de su nacimiento.", ejemplo: "Muchas familias inmigrantes aportan trabajo, cultura y tradiciones a Chile." },
      { termino: "Diversidad cultural", definicion: "Convivencia de costumbres, comidas, acentos y artes de distintos orígenes.", ejemplo: "En Chile disfrutamos kuchen, pastas, comida árabe, ceviche y arepas." },
      { termino: "Inclusión", definicion: "Acoger y tratar con igual respeto a todas las personas sin discriminación.", ejemplo: "Invitar a jugar a un compañero recién llegado practica la inclusión." }
    ],
    microTramo: {
      titulo: "Un país enriquecido por muchas culturas",
      consigna: "Identifica huellas de comunidades inmigrantes del pasado y del presente en Chile.",
      contenido: "Inmigrantes alemanes, italianos, croatas, árabes, asiáticos y latinoamericanos han dejado aportes duraderos en gastronomía, arquitectura, comercio, bomberos, música y vida de barrio."
    },
    ejemplo: {
      titulo: "Dar una buena acogida en la escuela",
      pasos: [
        "Saluda con amabilidad a compañeros llegados de otros países.",
        "Comparte tus juegos y aprende nuevas palabras y costumbres con respeto.",
        "Rechaza cualquier burla por acento o lugar de origen."
      ],
      errorFrecuente: "Pensar que la inmigración en Chile comenzó recién hace pocos años (ocurre desde el siglo XIX hasta hoy)."
    },
    tarjetas: [
      { frente: "Aporte alemán en el sur", reverso: "Kuchen, arquitectura en madera y compañías de bomberos en Valdivia y Puerto Varas." },
      { frente: "Aporte italiano y árabe", reverso: "Pastas, heladerías, comercio textil y gastronomía tradicional." },
      { frente: "Aporte latinoamericano actual", reverso: "Gastronomía peruana, arepas, música, profesionales y emprendimientos." }
    ],
    diagnostico: {
      enunciado: "¿Qué significa la palabra 'inmigrante'?",
      alternativas: ["Una persona que llega a vivir a un país distinto del que nació.", "Una persona que nunca viaja fuera de su barrio.", "Un animal que hiberna en invierno."],
      correcta: "a",
      explicacion: "Inmigrar significa ingresar y establecerse en otro país buscando nuevas oportunidades o bienestar."
    },
    practica: [
      {
        enunciado: "En ciudades del sur como Valdivia y Puerto Varas destacan casas de madera y pastelería como el kuchen. ¿Qué comunidad inmigrante dejó esa huella?",
        alternativas: ["La comunidad alemana.", "La comunidad egipcia.", "La comunidad australiana."],
        correcta: "a",
        explicacion: "Colonos alemanes llegados en el siglo XIX influyeron fuertemente en la arquitectura y repostería del sur chileno.",
        pistas: ["Llegaron al sur de Chile en el siglo XIX.", "Trajeron recetas como el kuchen y el strudel.", "También fundaron compañías de bomberos y escuelas."]
      },
      {
        enunciado: "Si llega un compañero nuevo desde otro país de América Latina a tu curso, ¿qué actitud demuestra respeto e inclusión?",
        alternativas: ["Invitarlo a jugar, mostrarle el colegio y aprender con respeto sobre su cultura.", "Ignorarlo porque usa palabras diferentes.", "Reírse de su acento cuando lee en voz alta."],
        correcta: "a",
        explicacion: "Acoger con empatía construye una comunidad escolar justa y respetuosa.",
        pistas: ["Piensa cómo te gustaría que te recibieran en un lugar nuevo.", "Todos tenemos igual dignidad.", "La diversidad nos enseña cosas nuevas."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál de estos platos o alimentos refleja aportes de inmigrantes presentes en Chile?",
        alternativas: ["Pastas italianas, ceviche peruano, kuchen alemán o arepas.", "Únicamente agua con hielo.", "Ningún alimento en Chile viene de otros países."],
        correcta: "a",
        explicacion: "La gastronomía cotidiana chilena integra aportes de múltiples comunidades migrantes."
      },
      {
        enunciado: "¿Qué regiones del extremo norte y extremo sur de Chile recibieron importantes aportes de inmigrantes croatas?",
        alternativas: ["Antofagasta y Magallanes (Punta Arenas).", "Solo las islas tropicales del Caribe.", "Ninguna ciudad chilena."],
        correcta: "a",
        explicacion: "La inmigración croata dejó una profunda huella arquitectónica, comercial y cultural en Antofagasta y Punta Arenas."
      },
      {
        enunciado: "¿Por qué la diversidad cultural es valiosa para la sociedad chilena?",
        alternativas: ["Porque suma conocimientos, expresiones artísticas, comidas y solidaridad entre personas.", "Porque obliga a olvidar las tradiciones locales.", "Porque impide que las personas trabajen juntas."],
        correcta: "a",
        explicacion: "El encuentro respetuoso de culturas enriquece la vida comunitaria y el aprendizaje mutuo."
      }
    ]
  },
  {
    oaId: "his-2b-oa7",
    codigo: "OA 7",
    titulo: "Ubicar Chile, Santiago y Mi Región en el Mapa",
    modulo: "Módulo 2 · Geografía de Chile y Convivencia",
    objetivo: "Ubicar Chile, su capital y la propia región en globos terráqueos y mapas usando puntos cardinales.",
    vocabulario: [
      { termino: "Rosa de los vientos", definicion: "Símbolo del mapa que indica los cuatro puntos cardinales: Norte, Sur, Este y Oeste.", ejemplo: "Mirar la rosa de los vientos ayuda a saber hacia dónde queda cada ciudad." },
      { termino: "Globo terráqueo", definicion: "Esfera que representa a la Tierra respetando su forma redonda real.", ejemplo: "En el globo terráqueo Chile se ubica al suroeste de América del Sur." },
      { termino: "Planisferio", definicion: "Mapa plano que muestra todos los continentes y océanos al mismo tiempo.", ejemplo: "Permite ver Chile, Europa y Asia de una sola mirada." }
    ],
    microTramo: {
      titulo: "Orientarnos en Chile con puntos cardinales",
      consigna: "Usa la Cordillera de los Andes (Este) y el océano Pacífico (Oeste) como guías naturales.",
      contenido: "Chile está en América del Sur, su capital es Santiago y limita al Norte con Perú, al Este con Bolivia y Argentina (Cordillera de los Andes), al Oeste con el océano Pacífico y al Sur con el Polo Sur."
    },
    ejemplo: {
      titulo: "Describir ubicaciones desde Santiago",
      pasos: [
        "Ubica Santiago en la zona central del mapa.",
        "Hacia arriba (Norte) se encuentran ciudades como La Serena, Antofagasta y Arica.",
        "Hacia abajo (Sur) se encuentran Concepción, Valdivia, Puerto Montt y Punta Arenas."
      ],
      errorFrecuente: "Confundir Este (cordillera, por donde sale el Sol) con Oeste (océano Pacífico, por donde se oculta el Sol)."
    },
    tarjetas: [
      { frente: "Este de Chile", reverso: "Cordillera de los Andes, Bolivia y Argentina (sale el Sol)." },
      { frente: "Oeste de Chile", reverso: "Océano Pacífico (se esconde el Sol)." },
      { frente: "Capital y continente", reverso: "Santiago; ubicado al suroeste de América del Sur." }
    ],
    diagnostico: {
      enunciado: "¿Qué gran océano baña toda la costa oeste de Chile?",
      alternativas: ["El océano Pacífico.", "El océano Índico.", "El océano Ártico."],
      correcta: "a",
      explicacion: "Al oeste de Chile se extiende el océano Pacífico, por donde vemos ponerse el Sol."
    },
    practica: [
      {
        enunciado: "Si en Chile miras hacia la Cordillera de los Andes, ¿hacia qué punto cardinal estás mirando?",
        alternativas: ["Hacia el Este.", "Hacia el Oeste.", "Hacia el Norte."],
        correcta: "a",
        explicacion: "La Cordillera de los Andes recorre todo el borde Este de Chile, por donde aparece el Sol en la mañana.",
        pistas: ["Recuerda por dónde sale el Sol cada mañana en Chile.", "El Sol aparece detrás de la cordillera.", "Ese punto cardinal es el Este."]
      },
      {
        enunciado: "¿Qué países limitan con Chile por el Este y el Norte?",
        alternativas: ["Perú al Norte; Bolivia y Argentina al Este.", "Brasil al Oeste y México al Sur.", "España al Norte y Canadá al Este."],
        correcta: "a",
        explicacion: "Chile comparte frontera terrestre con Perú (norte), Bolivia (noreste) y Argentina (este).",
        pistas: ["Son nuestros tres países vecinos sudamericanos.", "Perú está arriba de Arica.", "Argentina corre a lo largo de la cordillera al Este."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es la capital de Chile?",
        alternativas: ["Santiago.", "Valparaíso.", "Punta Arenas."],
        correcta: "a",
        explicacion: "Santiago, en la Región Metropolitana, es la capital nacional de Chile."
      },
      {
        enunciado: "¿En cuántas regiones político-administrativas se divide actualmente Chile?",
        alternativas: ["16 regiones.", "3 regiones.", "50 regiones."],
        correcta: "a",
        explicacion: "Chile cuenta con 16 regiones de norte a sur."
      },
      {
        enunciado: "¿Qué ventaja tiene un globo terráqueo frente a un mapa plano?",
        alternativas: ["Representa la forma esférica real de la Tierra sin deformar tamaños ni distancias.", "Se puede doblar dentro de un bolsillo.", "No muestra ningún océano."],
        correcta: "a",
        explicacion: "Al ser esférico, el globo terráqueo conserva fielmente la forma del planeta."
      }
    ]
  },
  {
    oaId: "his-2b-oa8",
    codigo: "OA 8",
    titulo: "Paisajes de Chile: Norte, Centro y Sur",
    modulo: "Módulo 2 · Geografía de Chile y Convivencia",
    objetivo: "Clasificar y caracterizar paisajes de las zonas de Chile distinguiendo elementos naturales y culturales.",
    vocabulario: [
      { termino: "Elemento natural", definicion: "Componente del paisaje creado por la naturaleza (cerros, ríos, árboles, volcanes).", ejemplo: "El lago Llanquihue y el volcán Osorno son elementos naturales." },
      { termino: "Elemento cultural", definicion: "Construcción hecha por las personas dentro del paisaje (casas, puentes, caminos).", ejemplo: "Un muelle, una plaza o un camino pavimentado son elementos culturales." },
      { termino: "Zona natural", definicion: "Gran área del país con clima, relieve y vegetación parecidos.", ejemplo: "Zona Norte seca, Zona Central templada y Zona Sur lluviosa." }
    ],
    microTramo: {
      titulo: "Un país de mil paisajes",
      consigna: "Reconoce cómo cambian clima y vegetación de norte a sur y distingue lo natural de lo cultural.",
      contenido: "Chile cambia radicalmente de norte a sur: desierto seco en el Norte, clima templado y valles en el Centro, lluvias, lagos y bosques en el Sur, y frío, islas y glaciares en la Zona Austral."
    },
    ejemplo: {
      titulo: "Leer una fotografía de paisaje sureño",
      pasos: [
        "Señala lo natural: lago, volcán nevado y bosques verdes.",
        "Señala lo cultural: casas de madera con techos inclinados, muelle y botes.",
        "Ubica el paisaje en la Zona Sur por su clima lluvioso y lagos."
      ],
      errorFrecuente: "Clasificar un parque con caminos, bancas y faroles como 100% natural olvidando los elementos culturales."
    },
    tarjetas: [
      { frente: "Zona Norte", reverso: "Muy seca, desierto de Atacama, altiplano, cactus y llamas." },
      { frente: "Zona Central", reverso: "Clima templado, cuatro estaciones marcadas, valles agrícolas y grandes ciudades." },
      { frente: "Zona Sur y Austral", reverso: "Lluviosa y fría, lagos, volcanes, bosques nativos y glaciares." }
    ],
    diagnostico: {
      enunciado: "¿En qué zona natural de Chile encontramos el desierto de Atacama, cielos despejados y muy pocas lluvias?",
      alternativas: ["En la Zona Norte.", "En la Zona Sur.", "En la Zona Austral."],
      correcta: "a",
      explicacion: "La Zona Norte alberga el desierto de Atacama, caracterizado por su extrema aridez."
    },
    practica: [
      {
        enunciado: "Observas un paisaje con un río, un puente de concreto, árboles nativos y una escuela. ¿Cuáles son los elementos CULTURALES?",
        alternativas: ["El puente de concreto y la escuela.", "El río y los árboles nativos.", "Únicamente el río."],
        correcta: "a",
        explicacion: "Los elementos culturales son construidos por los seres humanos (puente y escuela).",
        pistas: ["Pregúntate qué fue fabricado por personas.", "El río y los árboles nativos son naturales.", "Puentes, calles y edificios son culturales."]
      },
      {
        enunciado: "¿Por qué en la Zona Sur de Chile es común ver casas con techos muy inclinados?",
        alternativas: ["Para que el agua de las abundantes lluvias y la nieve escurran rápido sin acumularse.", "Porque en el sur nunca llueve.", "Solo porque no existen maderas planas."],
        correcta: "a",
        explicacion: "La arquitectura humana se adapta siempre al clima del lugar.",
        pistas: ["Piensa en qué clima predomina en Valdivia, Osorno o Chiloé.", "Un techo plano juntaría mucha agua de lluvia.", "La inclinación deja caer agua y nieve fácilmente."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué zona de Chile concentra la mayor parte de la población gracias a su clima templado y valles fértiles?",
        alternativas: ["La Zona Central.", "La Zona Austral.", "El altiplano desértico."],
        correcta: "a",
        explicacion: "La Zona Central presenta temperaturas moderadas y suelos fértiles donde se ubican grandes ciudades como Santiago, Valparaíso y Concepción."
      },
      {
        enunciado: "¿Cuál de estos elementos corresponde a un paisaje de la Zona Austral?",
        alternativas: ["Fiordos, islas, glaciares y vientos muy fríos.", "Cactus gigantes en un desierto sin lluvia.", "Selva tropical cálida todo el año."],
        correcta: "a",
        explicacion: "La Zona Austral destaca por bajas temperaturas, archipiélagos, pampa patagónica y grandes glaciares."
      },
      {
        enunciado: "¿Qué árbol nativo emblemático crece en los bosques de la Zona Sur de Chile?",
        alternativas: ["La araucaria (pehuén).", "La palmera cocotera tropical.", "El baobab africano."],
        correcta: "a",
        explicacion: "La araucaria es un árbol milenario nativo del sur de Chile."
      }
    ]
  },
  {
    oaId: "his-2b-oa14",
    codigo: "OA 14",
    titulo: "Normas para Cuidarnos y Convivir Bien",
    modulo: "Módulo 2 · Geografía de Chile y Convivencia",
    objetivo: "Conocer, aplicar y explicar la importancia de normas de autocuidado, seguridad vial y buena convivencia.",
    vocabulario: [
      { termino: "Autocuidado", definicion: "Conductas responsables que practicamos para cuidar nuestra salud y seguridad.", ejemplo: "Usar casco al andar en bicicleta y cruzar por el paso de cebra." },
      { termino: "Seguridad vial", definicion: "Respeto a semáforos, señales de tránsito y pasos peatonales para evitar accidentes.", ejemplo: "Mirar a ambos lados antes de cruzar aunque el semáforo esté en verde." },
      { termino: "Norma de convivencia", definicion: "Acuerdo que nos ayuda a tratarnos con respeto en casa, la escuela y el barrio.", ejemplo: "Escuchar turnos al hablar y cuidar los espacios comunes." }
    ],
    microTramo: {
      titulo: "Las normas nos protegen a todos",
      consigna: "Identifica qué peligro evita cada norma en la calle, la escuela y el hogar.",
      contenido: "Respetar el paso peatonal, el semáforo, el cinturón de seguridad, el casco en bicicleta y los turnos de convivencia previene accidentes y hace más agradable la vida en común."
    },
    ejemplo: {
      titulo: "Cruzar una calle de manera segura",
      pasos: [
        "Espera sobre la vereda hasta que el semáforo peatonal esté en verde.",
        "Mira a izquierda y derecha verificando que los autos se detuvieron.",
        "Cruza caminando por el paso de cebra sin distraerte con pantallas."
      ],
      errorFrecuente: "Cruzar corriendo por mitad de la cuadra o bajar a la calle mirando el teléfono."
    },
    tarjetas: [
      { frente: "Paso de cebra", reverso: "Zona pintada en la calle por donde deben cruzar los peatones." },
      { frente: "En auto y bicicleta", reverso: "Cinturón/alzador en el asiento trasero y casco abrochado en bicicleta." },
      { frente: "En casa", reverso: "No tocar enchufes, estufas calientes ni envases de limpieza." }
    ],
    diagnostico: {
      enunciado: "¿Por qué debemos respetar el semáforo peatonal y cruzar por el paso de cebra?",
      alternativas: ["Para evitar atropellos y cuidar nuestra vida y la de los demás.", "Solo para caminar más lento.", "Porque a los autos no les gustan las veredas."],
      correcta: "a",
      explicacion: "Las normas de tránsito ordenan a peatones y conductores para prevenir accidentes graves."
    },
    practica: [
      {
        enunciado: "¿Cuál es la forma más segura para que un niño de 7 u 8 años viaje en automóvil?",
        alternativas: ["En el asiento trasero usando alzador y cinturón de seguridad abrochado.", "De pie entre los dos asientos delanteros.", "En el asiento delantero sin cinturón."],
        correcta: "a",
        explicacion: "El asiento trasero con sistema de retención infantil y cinturón reduce drásticamente el riesgo en frenadas o choques.",
        pistas: ["El asiento delantero es peligroso para niños por el airbag.", "El alzador ajusta el cinturón a tu altura.", "Siempre debe ir bien abrochado."]
      },
      {
        enunciado: "¿Qué norma de autocuidado evita accidentes en la cocina o el hogar?",
        alternativas: ["Mantenerse alejado de ollas hirviendo, cuchillos y enchufes eléctricos.", "Jugar a correr alrededor de la estufa encendida.", "Probar líquidos de limpieza para saber qué son."],
        correcta: "a",
        explicacion: "Evitar calor extremo, electricidad y químicos previene quemaduras e intoxicaciones.",
        pistas: ["Piensa en los riesgos invisibles como electricidad o vapor caliente.", "Pide ayuda a un adulto en la cocina.", "Autocuidado es prevenir antes de lastimarse."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué elemento de protección personal es indispensable cada vez que andas en bicicleta o patines?",
        alternativas: ["Casco bien abrochado.", "Una bufanda muy larga suelta.", "Audífonos con música muy fuerte."],
        correcta: "a",
        explicacion: "El casco protege la cabeza frente a golpes y caídas inesperadas."
      },
      {
        enunciado: "¿Para qué sirven las normas de convivencia en una sala de clases o en casa?",
        alternativas: ["Para respetar turnos, cuidarnos mutuamente y resolver problemas conversando.", "Para impedir que los niños se hagan amigos.", "Para que nadie pueda opinar nunca."],
        correcta: "a",
        explicacion: "Las normas crean un ambiente seguro, justo y respetuoso para todos."
      },
      {
        enunciado: "Antes de cruzar una calle con semáforo en verde, ¿qué precaución extra conviene tomar siempre?",
        alternativas: ["Mirar a ambos lados para comprobar que los vehículos realmente se detuvieron.", "Cerrar los ojos y correr rápido.", "Mirar únicamente hacia el cielo."],
        correcta: "a",
        explicacion: "Verificar visualmente que los autos frenaron añade una capa vital de seguridad."
      }
    ]
  },
  {
    oaId: "his-2b-oa15",
    codigo: "OA 15",
    titulo: "Servicios de Mi Comunidad: Transporte, Comunicación y Ayuda",
    modulo: "Módulo 2 · Geografía de Chile y Convivencia",
    objetivo: "Identificar la labor de servicios públicos comunitarios, medios de transporte y medios de comunicación en Chile.",
    vocabulario: [
      { termino: "Servicio comunitario", definicion: "Institución que atiende necesidades esenciales de las personas como salud, seguridad o educación.", ejemplo: "Consultorios, bomberos, escuelas y bibliotecas son servicios comunitarios." },
      { termino: "ABC de emergencias", definicion: "Tres números gratuitos clave en Chile: 131 Ambulancia, 132 Bomberos, 133 Carabineros.", ejemplo: "Memorizar el 131, 132 y 133 permite pedir ayuda rápido en una urgencia." },
      { termino: "Medios de comunicación", definicion: "Canales como radio, televisión, diarios e internet que informan y conectan a las personas.", ejemplo: "La radio local informa alertas del tiempo incluso en zonas apartadas." }
    ],
    microTramo: {
      titulo: "Instituciones que cuidan y conectan Chile",
      consigna: "Reconoce a qué servicio acudir en cada necesidad y cómo nos unen transporte y comunicaciones.",
      contenido: "Salud, Bomberos, Carabineros, escuelas, transportes (terrestre, marítimo y aéreo) y medios de comunicación hacen posible que nuestras comunidades funcionen y estén conectadas."
    },
    ejemplo: {
      titulo: "Conectar regiones mediante transporte y comunicación",
      pasos: [
        "Camiones llevan frutas desde los valles del centro hasta puertos o aeropuertos.",
        "Barcos o aviones trasladan los productos hasta regiones extremas o islas.",
        "Los medios de comunicación coordinan avisos y horarios con las familias."
      ],
      errorFrecuente: "Llamar en broma a números de emergencia como 131, 132 o 133 (bloquea ayuda real a alguien que la necesita)."
    },
    tarjetas: [
      { frente: "131 / 132 / 133", reverso: "131 Ambulancia (SAMU), 132 Bomberos, 133 Carabineros." },
      { frente: "Tres vías de transporte", reverso: "Terrestre (bus, tren), marítimo (barco) y aéreo (avión)." },
      { frente: "Medios de comunicación", reverso: "Radio, diarios, teléfono, televisión e internet." }
    ],
    diagnostico: {
      enunciado: "En Chile, ¿qué número corresponde llamar en caso de un incendio para pedir ayuda a Bomberos?",
      alternativas: ["132", "131", "133"],
      correcta: "a",
      explicacion: "En el ABC de emergencias: A (Ambulancia 131), B (Bomberos 132), C (Carabineros 133)."
    },
    practica: [
      {
        enunciado: "¿Por qué el transporte marítimo (barcos y transbordadores) y aéreo es tan importante en el sur de Chile?",
        alternativas: ["Porque conecta islas y localidades apartadas donde no llegan carreteras directas.", "Porque en el sur no existen personas ni pueblos.", "Porque los buses vuelan sobre el mar."],
        correcta: "a",
        explicacion: "En zonas con islas y fiordos como Chiloé, Aysén y Magallanes, barcos y aviones son vitales para personas y abastecimiento.",
        pistas: ["Piensa en el mapa del sur de Chile lleno de islas y canales.", "Los camiones no pueden cruzar solos el mar sin transbordador.", "Barcos y aviones mantienen conectadas a las familias."]
      },
      {
        enunciado: "¿Qué labor cumple un CESFAM (Centro de Salud Familiar) en una comuna?",
        alternativas: ["Atiende controles médicos, entrega vacunas y cuida la salud preventiva de los vecinos.", "Apaga incendios forestales.", "Vende entradas de cine."],
        correcta: "a",
        explicacion: "Los CESFAM son centros de atención primaria dedicados a cuidar la salud de toda la comunidad.",
        pistas: ["CESFAM significa Centro de Salud Familiar.", "Allí trabajan médicos, enfermeras y dentistas.", "Realizan controles preventivos y vacunación."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿A qué número de emergencia en Chile se llama para solicitar una ambulancia (SAMU) ante un accidente grave?",
        alternativas: ["131", "132", "134"],
        correcta: "a",
        explicacion: "131 conecta directamente con el Servicio de Atención Médica de Urgencia (SAMU)."
      },
      {
        enunciado: "¿Cuál de los siguientes es un medio de comunicación que sirve para informar alertas a toda una comunidad rápidamente?",
        alternativas: ["La radio y los sitios informativos digitales.", "Una bicicleta de montaña.", "Una carretilla de jardín."],
        correcta: "a",
        explicacion: "La radio funciona incluso con pilas en cortes de luz y comunica alertas clave a la población."
      },
      {
        enunciado: "¿Por qué nunca se deben hacer llamadas de broma a los números de emergencia?",
        alternativas: ["Porque ocupan líneas y recursos que podrían salvar la vida de alguien en peligro real.", "Porque las llamadas de emergencia cobran mucho dinero.", "Porque los bomberos no usan teléfono."],
        correcta: "a",
        explicacion: "Cada minuto cuenta en una emergencia real; usar responsablemente estos números es un deber ciudadano."
      }
    ]
  }
];
