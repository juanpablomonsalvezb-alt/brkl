import type { Leccion3m } from "./tipos";

export const LECCIONES_3M_CIUDADANA: Leccion3m[] = [
  {
    oaId: "edc-3m-oa1",
    codigo: "OA 1",
    titulo: "Democracia, Estado de Derecho y Ciudadanía",
    modulo: "Módulo 1 · Democracia, Justicia y Estado",
    objetivo: "Identificar los fundamentos, atributos y desafíos actuales de la democracia y la ciudadanía.",
    vocabulario: [
      { termino: "Estado de derecho", definicion: "Sometimiento estricto de gobernantes y ciudadanos a la Constitución y las leyes.", ejemplo: "Ninguna autoridad puede dictar medidas fuera de sus atribuciones legales." },
      { termino: "Separación de poderes", definicion: "Distribución de funciones entre Ejecutivo, Legislativo y Judicial con frenos y contrapesos.", ejemplo: "Impide la concentración abusiva de autoridad en un solo órgano." },
      { termino: "Pluralismo", definicion: "Convivencia pacífica y reconocimiento legítimo de distintas visiones políticas y sociales.", ejemplo: "Garantiza libertad de asociación, prensa y competencia electoral." }
    ],
    microTramo: {
      titulo: "Atributos esenciales de la democracia",
      consigna: "Distingue los límites al poder, los derechos de minorías y el rol de la ciudadanía activa.",
      contenido: "La democracia combina soberanía popular, Estado de derecho, separación de poderes y pluralismo. Su vitalidad depende tanto de instituciones probas como de ciudadanos informados y participativos."
    },
    ejemplo: {
      titulo: "Aplicar contrapesos ante un exceso administrativo",
      pasos: [
        "Verifica si el acto excede las facultades que otorga la ley (principio de legalidad).",
        "Activan control órganos independientes como Contraloría o tribunales.",
        "La prensa libre y la ciudadanía exigen transparencia y rendición de cuentas."
      ],
      errorFrecuente: "Reducir la democracia únicamente a votar cada cuatro años olvidando el control del poder y los derechos de las minorías."
    },
    tarjetas: [
      { frente: "Soberanía popular", reverso: "El poder político emana de la ciudadanía mediante elecciones libres." },
      { frente: "Estado de derecho", reverso: "Todas las personas y autoridades están sujetas a la ley." },
      { frente: "Probidad", reverso: "Conducta honesta, transparente y orientada al interés general en la función pública." }
    ],
    diagnostico: {
      enunciado: "¿Cuál principio impide que una autoridad electa gobierne por sobre la Constitución y las leyes?",
      alternativas: ["El Estado de derecho.", "La concentración absoluta de poderes.", "La ausencia de pluralismo."],
      correcta: "a",
      explicacion: "En un Estado de derecho, toda autoridad está estrictamente subordinada al marco legal vigente."
    },
    practica: [
      {
        enunciado: "¿Por qué la separación de poderes es indispensable para el funcionamiento democrático?",
        alternativas: ["Porque establece frenos y contrapesos que evitan abusos de autoridad.", "Porque impide aprobar leyes en el Congreso.", "Porque elimina la independencia de los jueces."],
        correcta: "a",
        explicacion: "Dividir las funciones ejecutiva, legislativa y judicial permite control mutuo y resguardo de libertades.",
        pistas: ["Piensa en qué ocurriría si una sola persona creara leyes, gobernara y juzgara.", "Los contrapesos protegen a la ciudadanía.", "Es una herencia clave del pensamiento político moderno."]
      },
      {
        enunciado: "¿Qué implica el pluralismo dentro de una democracia constitucional?",
        alternativas: ["Respetar la diversidad de ideas, partidos y minorías bajo reglas pacíficas comunes.", "Prohibir cualquier opinión distinta a la de la mayoría de turno.", "Reemplazar las elecciones por sorteos."],
        correcta: "a",
        explicacion: "El pluralismo reconoce que una sociedad libre alberga proyectos distintos que compiten pacíficamente.",
        pistas: ["Plural = múltiple o diverso.", "Incluye libertad de expresión y de asociación.", "Protege los derechos de las minorías."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué principio exige a un funcionario público anteponer el interés general por sobre el beneficio privado?",
        alternativas: ["Probidad.", "Clientelismo.", "Arbitrariedad."],
        correcta: "a",
        explicacion: "La probidad administrativa obliga a actuar con honestidad, transparencia y primacía del bien común."
      },
      {
        enunciado: "¿Qué dimensión de la ciudadanía abarca el derecho a votar y postular a cargos públicos?",
        alternativas: ["Dimensión política.", "Dimensión estrictamente privada.", "Dimensión mercantil."],
        correcta: "a",
        explicacion: "Los derechos políticos permiten participar en la toma de decisiones y elección de representantes."
      },
      {
        enunciado: "¿Por qué la desinformación masiva representa un riesgo para la democracia?",
        alternativas: ["Porque distorsiona el debate público e impide decisiones ciudadanas informadas.", "Porque aumenta la transparencia institucional.", "Porque fortalece automáticamente el pluralismo."],
        correcta: "a",
        explicacion: "La deliberación democrática requiere información veraz y contrastable."
      }
    ]
  },
  {
    oaId: "edc-3m-oa2",
    codigo: "OA 2",
    titulo: "Acceso a la Justicia y Sistema Judicial Chileno",
    modulo: "Módulo 1 · Democracia, Justicia y Estado",
    objetivo: "Investigar los mecanismos de acceso a la justicia, el rol de las instituciones judiciales y las acciones constitucionales.",
    vocabulario: [
      { termino: "Ministerio Público", definicion: "Organismo autónomo que dirige investigaciones penales y ejerce la acusación.", ejemplo: "Los fiscales investigan delitos con objetividad y protegen a víctimas y testigos." },
      { termino: "Defensoría Penal Pública", definicion: "Institución que garantiza defensa legal gratuita a imputados que carecen de abogado.", ejemplo: "Resguarda el derecho a defensa y la igualdad ante la ley." },
      { termino: "Recurso de amparo", definicion: "Acción constitucional urgente frente a arrestos o privaciones ilegales de libertad personal.", ejemplo: "Se presenta ante la Corte de Apelaciones para resguardar la libertad individual." }
    ],
    microTramo: {
      titulo: "Instituciones judiciales y tutela de derechos",
      consigna: "Distingue las funciones de Fiscalía, Defensoría y Tribunales, y diferencia amparo de protección.",
      contenido: "El sistema judicial chileno separa investigación (Ministerio Público), defensa (Defensoría Penal Pública) y fallo imparcial (Tribunales), complementado por acciones rápidas como el recurso de protección y el de amparo."
    },
    ejemplo: {
      titulo: "Elegir la acción constitucional correcta",
      pasos: [
        "Identifica el derecho amenazado (medio ambiente libre de contaminación por vertido ilegal).",
        "Selecciona el recurso de protección ante la Corte de Apelaciones.",
        "Complementa con denuncia administrativa ante el organismo fiscalizador."
      ],
      errorFrecuente: "Confundir el rol del fiscal (que investiga y acusa) con el del juez (que resuelve imparcialmente)."
    },
    tarjetas: [
      { frente: "Recurso de amparo", reverso: "Protege específicamente la libertad personal y seguridad individual." },
      { frente: "Recurso de protección", reverso: "Resguarda garantías como vida, igualdad, propiedad y medio ambiente." },
      { frente: "Presunción de inocencia", reverso: "Toda persona es inocente mientras una sentencia firme no pruebe lo contrario." }
    ],
    diagnostico: {
      enunciado: "¿Qué institución en Chile tiene la función exclusiva de dirigir la investigación penal y acusar a los presuntos responsables de delitos?",
      alternativas: ["Ministerio Público (Fiscalía).", "Defensoría Penal Pública.", "Servicio de Impuestos Internos."],
      correcta: "a",
      explicacion: "El Ministerio Público dirige la investigación penal y ejerce la acción penal pública ante tribunales."
    },
    practica: [
      {
        enunciado: "Una persona es detenida sin orden judicial ni flagrancia. ¿Qué acción constitucional procede interponer con urgencia?",
        alternativas: ["Recurso de amparo.", "Solicitud de patente municipal.", "Demanda laboral ordinaria."],
        correcta: "a",
        explicacion: "El recurso de amparo (habeas corpus) protege directamente la libertad personal frente a detenciones ilegales o arbitrarias.",
        pistas: ["El derecho afectado es la libertad personal.", "También se conoce históricamente como habeas corpus.", "Se interpone ante la Corte de Apelaciones."]
      },
      {
        enunciado: "¿Qué institución asegura defensa jurídica gratuita a personas imputadas de un delito que no pueden contratar abogado particular?",
        alternativas: ["Defensoría Penal Pública.", "Contraloría General de la República.", "Banco Central."],
        correcta: "a",
        explicacion: "La Defensoría Penal Pública materializa el derecho constitucional a defensa y el debido proceso.",
        pistas: ["Su nombre indica exactamente su función en materia penal.", "Garantiza igualdad de armas frente a la acusación.", "Es un pilar del debido proceso."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué garantiza el principio de presunción de inocencia en un juicio penal?",
        alternativas: ["Que nadie puede ser tratado ni condenado como culpable antes de una sentencia judicial firme.", "Que las investigaciones penales no requieren pruebas.", "Que el juez puede acusar y defender a la vez."],
        correcta: "a",
        explicacion: "La carga de probar el delito más allá de toda duda razonable recae en la parte acusadora."
      },
      {
        enunciado: "¿Ante qué situación corresponde presentar un recurso de protección?",
        alternativas: ["Cuando un acto arbitrario o ilegal amenaza garantías como la salud, igualdad o medio ambiente libre de contaminación.", "Para inscribir una nueva empresa comercial.", "Para tramitar un pasaporte."],
        correcta: "a",
        explicacion: "El recurso de protección busca restablecer rápidamente el imperio del derecho ante vulneraciones de garantías constitucionales."
      },
      {
        enunciado: "¿Qué organismo presta asesoría jurídica gratuita en Chile en causas civiles y de familia para personas vulnerables?",
        alternativas: ["Corporación de Asistencia Judicial (CAJ).", "Tribunal Calificador de Elecciones.", "Superintendencia de Bancos."],
        correcta: "a",
        explicacion: "La Corporación de Asistencia Judicial facilita el acceso equitativo a la justicia en materias civiles y de familia."
      }
    ]
  },
  {
    oaId: "edc-3m-oa4",
    codigo: "OA 4",
    titulo: "Estado, Mercado y Políticas Públicas",
    modulo: "Módulo 1 · Democracia, Justicia y Estado",
    objetivo: "Evaluar las relaciones entre Estado y mercado analizando impuestos, regulación, bienes públicos y fallas de mercado.",
    vocabulario: [
      { termino: "Externalidad negativa", definicion: "Costo o daño que una actividad económica impone a terceros sin compensarlos.", ejemplo: "La contaminación del aire por una fábrica sin filtros afecta la salud vecinal." },
      { termino: "Impuesto progresivo", definicion: "Tributo cuya tasa porcentual aumenta conforme crecen los ingresos del contribuyente.", ejemplo: "El impuesto global complementario a la renta aplica tramos crecientes." },
      { termino: "Colusión", definicion: "Acuerdo ilícito entre empresas competidoras para fijar precios o repartirse mercados.", ejemplo: "Perjudica a los consumidores y es perseguida por la Fiscalía Nacional Económica." }
    ],
    microTramo: {
      titulo: "Economía mixta, impuestos y regulación",
      consigna: "Evalúa cuándo interviene el Estado para proveer bienes públicos y corregir fallas del mercado.",
      contenido: "En una economía mixta, el Estado recauda tributos directos e indirectos para financiar infraestructura y derechos sociales, regula monopolios o colusión y corrige externalidades negativas."
    },
    ejemplo: {
      titulo: "Corregir una externalidad negativa ambiental",
      pasos: [
        "Reconoce que los vecinos pagan con su salud un costo no reflejado en el precio del producto.",
        "Aplica normas de emisión máxima, fiscalización o impuestos verdes.",
        "Incentiva tecnologías limpias protegiendo el bienestar colectivo."
      ],
      errorFrecuente: "Pensar que todos los impuestos pesan igual en el presupuesto familiar sin distinguir entre impuestos progresivos e indirectos al consumo."
    },
    tarjetas: [
      { frente: "Impuesto directo vs. indirecto", reverso: "Directo grava renta o patrimonio; indirecto (IVA) grava el consumo." },
      { frente: "Falla de mercado", reverso: "Situación como monopolio, colusión o externalidad donde el mercado no asigna eficientemente." },
      { frente: "Banco Central autónomo", reverso: "Vela por la estabilidad de la moneda y el control de la inflación." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de los siguientes ejemplos corresponde a una externalidad negativa?",
      alternativas: ["Los residuos tóxicos de una planta industrial que contaminan el río usado por agricultores.", "Una oferta de descuento en una librería escolar.", "El ahorro voluntario de una familia en un banco."],
      correcta: "a",
      explicacion: "Impone un perjuicio ambiental y económico a terceros que no participaron de la transacción."
    },
    practica: [
      {
        enunciado: "¿Por qué el IVA (Impuesto al Valor Agregado) se clasifica como un impuesto indirecto?",
        alternativas: ["Porque grava el consumo de bienes y servicios en lugar de gravar directamente el ingreso personal.", "Porque solo lo pagan las grandes industrias exportadoras.", "Porque su tasa aumenta automáticamente según el sueldo del comprador."],
        correcta: "a",
        explicacion: "El IVA aplica una tasa fija sobre las ventas de bienes y servicios sin diferenciar el nivel de renta de quien compra.",
        pistas: ["Se paga cada vez que compras en el comercio.", "No depende de tu tramo de ingresos.", "En Chile su tasa general es 19%."]
      },
      {
        enunciado: "¿Por qué la colusión entre empresas que venden bienes esenciales daña el bienestar ciudadano?",
        alternativas: ["Porque elimina la competencia real y mantiene precios artificialmente altos.", "Porque reduce los precios por debajo del costo de producción.", "Porque aumenta las opciones disponibles para los consumidores."],
        correcta: "a",
        explicacion: "Al pactar precios en vez de competir, las empresas extraen rentas indebidas a las familias.",
        pistas: ["Coludirse significa acordar precios en secreto.", "Sin competencia, los precios suben.", "Es sancionada por la institucionalidad de libre competencia."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Cuál es una función económica propia del Estado en una economía mixta?",
        alternativas: ["Proveer bienes públicos esenciales y regular mercados frente a monopolios o externalidades.", "Fijar arbitrariamente la profesión de cada ciudadano.", "Eliminar toda iniciativa emprendedora privada."],
        correcta: "a",
        explicacion: "El Estado complementa y regula el mercado para resguardar derechos, competencia y estabilidad."
      },
      {
        enunciado: "¿Qué característica define a un impuesto progresivo?",
        alternativas: ["Quien percibe mayores ingresos aporta una proporción porcentual más alta.", "Todos pagan exactamente el mismo monto fijo en pesos sin importar su sueldo.", "Solo se cobra a productos importados."],
        correcta: "a",
        explicacion: "La progresividad busca equidad tributaria según la capacidad contributiva."
      },
      {
        enunciado: "¿Qué organismo en Chile investiga acuerdos de colusión y prácticas contra la libre competencia?",
        alternativas: ["Fiscalía Nacional Económica (FNE).", "Servicio Electoral (SERVEL).", "Registro Civil."],
        correcta: "a",
        explicacion: "La FNE investiga atentados a la libre competencia y presenta requerimientos ante el Tribunal de Defensa de la Libre Competencia."
      }
    ]
  },
  {
    oaId: "edc-3m-oa5",
    codigo: "OA 5",
    titulo: "Derechos Humanos: Reconocimiento y Exigibilidad",
    modulo: "Módulo 2 · Derechos Humanos, Participación y Territorio",
    objetivo: "Promover el reconocimiento, defensa y exigibilidad de los derechos humanos considerando deberes estatales y organismos de protección.",
    vocabulario: [
      { termino: "Universalidad", definicion: "Principio según el cual los derechos humanos pertenecen a toda persona sin discriminación.", ejemplo: "Rigen igual para personas de cualquier nacionalidad, género o condición." },
      { termino: "Inalienabilidad", definicion: "Cualidad de derechos que no pueden venderse, renunciarse ni suprimirse arbitrariamente.", ejemplo: "Nadie puede firmar un contrato renunciando a su libertad personal." },
      { termino: "Imprescriptibilidad", definicion: "Los crímenes graves contra los derechos humanos no caducan con el paso del tiempo.", ejemplo: "Permite investigarlos y sancionarlos aunque hayan transcurrido décadas." }
    ],
    microTramo: {
      titulo: "Principios y obligaciones del Estado frente a DD.HH.",
      consigna: "Distingue las tres obligaciones estatales: respetar, proteger y garantizar.",
      contenido: "Los derechos humanos son universales, inalienables, indivisibles e imprescriptibles en sus vulneraciones graves. Se resguardan en el ámbito nacional (tribunales, INDH) e internacional (Sistema Interamericano)."
    },
    ejemplo: {
      titulo: "Escalar la protección de derechos vulnerados",
      pasos: [
        "Activa primero los tribunales nacionales y organismos autónomos como el INDH.",
        "Si se agotan los recursos internos sin reparación, acude al Sistema Interamericano.",
        "Las sentencias internacionales obligan al Estado a reparar y prevenir repeticiones."
      ],
      errorFrecuente: "Creer que los derechos humanos son privilegios otorgados por un gobierno y que pueden quitarse por mayoría circunstancial."
    },
    tarjetas: [
      { frente: "Tres deberes del Estado", reverso: "Respetar (no vulnerar), proteger (frente a terceros) y garantizar (asegurar ejercicio)." },
      { frente: "Indivisibilidad", reverso: "Derechos civiles, políticos, económicos y sociales tienen igual jerarquía." },
      { frente: "Sistema Interamericano", reverso: "Comisión y Corte Interamericana de Derechos Humanos." }
    ],
    diagnostico: {
      enunciado: "¿Qué significa que los derechos humanos sean 'inalienables'?",
      alternativas: ["Que nadie puede ser despojado arbitrariamente de ellos ni renunciar a su dignidad.", "Que solo aplican en el país donde nació cada persona.", "Que caducan al cumplir la mayoría de edad."],
      correcta: "a",
      explicacion: "Son inherentes a la dignidad humana y no pueden enajenarse ni anularse."
    },
    practica: [
      {
        enunciado: "Construir escuelas públicas accesibles para garantizar que niños de zonas rurales estudien cumple principalmente con la obligación estatal de:",
        alternativas: ["Garantizar (asegurar condiciones reales para ejercer el derecho).", "Prescribir derechos.", "Limitar la universalidad."],
        correcta: "a",
        explicacion: "Garantizar implica adoptar medidas positivas y recursos para que el derecho sea efectivo en la práctica.",
        pistas: ["Respetar = no interferir; Proteger = impedir abusos de terceros.", "Garantizar exige acción activa del Estado para hacer viable el derecho.", "Involucra políticas públicas concretas."]
      },
      {
        enunciado: "¿Cuándo puede recurrirse al Sistema Interamericano de Derechos Humanos (CIDH y Corte IDH)?",
        alternativas: ["Una vez agotadas las instancias judiciales internas sin obtener justicia ni reparación.", "Antes de presentar cualquier denuncia en el país.", "Únicamente para resolver disputas comerciales privadas entre empresas."],
        correcta: "a",
        explicacion: "El sistema internacional actúa de manera subsidiaria cuando la justicia interna no reparó la vulneración.",
        pistas: ["Los tribunales nacionales son siempre la primera instancia.", "El sistema internacional complementa cuando el Estado falla en reparar.", "Aplica a Estados que ratificaron la Convención Americana."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué implica que los crímenes de lesa humanidad sean imprescriptibles?",
        alternativas: ["Que no caducan con el paso del tiempo y pueden ser perseguidos y juzgados siempre.", "Que solo pueden investigarse durante los primeros cinco años.", "Que quedan a discreción del gobierno de turno."],
        correcta: "a",
        explicacion: "La imprescriptibilidad impide la impunidad en violaciones graves a los derechos humanos."
      },
      {
        enunciado: "¿Qué principio afirma que los derechos civiles (como la libertad de expresión) y los sociales (como la salud) tienen el mismo valor y se refuerzan entre sí?",
        alternativas: ["Indivisibilidad e interdependencia.", "Exclusividad económica.", "Temporalidad."],
        correcta: "a",
        explicacion: "No existe una jerarquía que permita sacrificar un grupo de derechos para cumplir otro."
      },
      {
        enunciado: "¿Qué organismo autónomo en Chile tiene por mandato promover y proteger los derechos humanos de niños, niñas y adolescentes?",
        alternativas: ["Defensoría de la Niñez.", "Banco Estado.", "Tesorería General."],
        correcta: "a",
        explicacion: "La Defensoría de la Niñez vela específicamente por los derechos de menores de 18 años."
      }
    ]
  },
  {
    oaId: "edc-3m-oa6",
    codigo: "OA 6",
    titulo: "Participación Ciudadana y Bien Común",
    modulo: "Módulo 2 · Derechos Humanos, Participación y Territorio",
    objetivo: "Reflexionar sobre formas institucionales y comunitarias de participación orientadas al bien común.",
    vocabulario: [
      { termino: "Bien común", definicion: "Condiciones sociales y materiales que permiten el desarrollo digno de toda la comunidad.", ejemplo: "Espacios públicos seguros y limpios benefician a todos los habitantes." },
      { termino: "Presupuesto participativo", definicion: "Mecanismo donde vecinos proponen y votan en qué proyectos locales invertir fondos públicos.", ejemplo: "Comunidades eligen priorizar luminarias, plazas o equipamiento deportivo." },
      { termino: "Deliberación", definicion: "Intercambio público y respetuoso de argumentos para construir acuerdos colectivos.", ejemplo: "Una asamblea vecinal evalúa distintas soluciones antes de votar." }
    ],
    microTramo: {
      titulo: "Participar más allá del voto",
      consigna: "Combina organización comunitaria, evidencia concreta y canales institucionales locales.",
      contenido: "La participación electoral, las juntas de vecinos, los centros de estudiantes, el voluntariado y las audiencias públicas fortalecen el tejido social y acercan las decisiones a las personas."
    },
    ejemplo: {
      titulo: "Gestionar cruces seguros frente a un liceo",
      pasos: [
        "Documenta el problema con datos de horarios críticos y apoyo de familias.",
        "Identifica la autoridad competente (municipio y Concejo Municipal).",
        "Presenta la propuesta formal en audiencia pública junto a la junta de vecinos."
      ],
      errorFrecuente: "Pensar que la participación ciudadana solo es válida cuando se cumple la mayoría de edad para votar."
    },
    tarjetas: [
      { frente: "Participación institucional", reverso: "Elecciones, plebiscitos, COSOC, juntas de vecinos y audiencias públicas." },
      { frente: "Participación comunitaria", reverso: "Voluntariados, clubes deportivos, centros de estudiantes y colectivos culturales." },
      { frente: "Tejido social", reverso: "Red de confianza y cooperación cotidiana entre miembros de una comunidad." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de las siguientes iniciativas corresponde a participación ciudadana institucional a nivel local?",
      alternativas: ["Votar proyectos barriales en un presupuesto participativo municipal.", "Ignorar los problemas del entorno esperando soluciones automáticas.", "Resolver un conflicto vecinal imponiendo la fuerza."],
      correcta: "a",
      explicacion: "El presupuesto participativo es un mecanismo formal municipal que canaliza decisiones vecinales."
    },
    practica: [
      {
        enunciado: "¿Por qué la deliberación respetuosa mejora la calidad de las decisiones colectivas?",
        alternativas: ["Porque incorpora perspectivas diversas, detecta fallas y legitima los acuerdos alcanzados.", "Porque garantiza que una sola persona imponga su opinión sin escuchar.", "Porque evita tener que presentar argumentos."],
        correcta: "a",
        explicacion: "Deliberar permite corregir puntos ciegos y construir soluciones más justas y sostenibles.",
        pistas: ["Deliberar implica escuchar y argumentar.", "Aumenta la legitimidad de lo decidido.", "Ayuda a equilibrar intereses distintos."]
      },
      {
        enunciado: "¿Cómo pueden participar activamente en el bien común los jóvenes menores de 18 años?",
        alternativas: ["Mediante centros de estudiantes, voluntariados, consultas juveniles y organizaciones culturales o ambientales.", "No tienen ninguna forma válida de incidir en su comunidad.", "Únicamente pagando impuestos a la renta."],
        correcta: "a",
        explicacion: "La ciudadanía activa se ejerce desde la escuela y el barrio en múltiples espacios organizativos.",
        pistas: ["La ciudadanía es más amplia que el sufragio electoral.", "Existen espacios escolares, barriales y digitales.", "La participación juvenil fortalece la democracia."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué significa construir 'tejido social' en un barrio o escuela?",
        alternativas: ["Fortalecer redes de confianza, apoyo mutuo y organización comunitaria.", "Aislar a cada familia para que no interactúe con sus vecinos.", "Reemplazar todas las normas por decisiones individuales."],
        correcta: "a",
        explicacion: "Un tejido social sólido facilita la cooperación y la respuesta solidaria ante problemas comunes."
      },
      {
        enunciado: "¿Cuál es el propósito principal de una Junta de Vecinos?",
        alternativas: ["Representar a la comunidad barrial, promover su desarrollo y gestionar mejoras ante el municipio.", "Dictar sentencias penales en conflictos graves.", "Administrar el Banco Central."],
        correcta: "a",
        explicacion: "Las juntas de vecinos son organizaciones territoriales clave de participación local."
      },
      {
        enunciado: "¿Qué diferencia al 'bien común' de un interés meramente particular?",
        alternativas: ["Busca condiciones dignas compartidas por toda la comunidad, no solo el provecho de un grupo reducido.", "Se define únicamente por el mayor lucro inmediato.", "Excluye a quienes tienen menos recursos."],
        correcta: "a",
        explicacion: "El bien común integra equidad, dignidad y sostenibilidad para todos los miembros de la sociedad."
      }
    ]
  },
  {
    oaId: "edc-3m-oa7",
    codigo: "OA 7",
    titulo: "Territorio, Administración y Espacio Geográfico",
    modulo: "Módulo 2 · Derechos Humanos, Participación y Territorio",
    objetivo: "Distinguir relaciones políticas, económicas y socioculturales que configuran el territorio y la administración de Chile.",
    vocabulario: [
      { termino: "Descentralización", definicion: "Transferencia de atribuciones y recursos desde el nivel central hacia gobiernos regionales y locales.", ejemplo: "La elección democrática de Gobernadores Regionales impulsa la descentralización." },
      { termino: "Ordenamiento territorial", definicion: "Planificación pública del uso del suelo para equilibrar vivienda, producción y medio ambiente.", ejemplo: "Los planos reguladores comunales definen zonas residenciales, industriales y protegidas." },
      { termino: "Conflicto socioambiental", definicion: "Disputa entre actores territoriales por el acceso, uso o impacto sobre recursos naturales.", ejemplo: "Tensiones por el uso del agua en cuencas con sequía." }
    ],
    microTramo: {
      titulo: "Estado unitario, regiones y conflictos territoriales",
      consigna: "Compara escalas nacional, regional y comunal y analiza actores en tensiones territoriales.",
      contenido: "Chile se organiza en 16 regiones y 346 comunas. Avanzar en descentralización y ordenamiento territorial ayuda a reducir brechas regionales y abordar conflictos socioambientales con justicia."
    },
    ejemplo: {
      titulo: "Analizar tensiones por el agua en una cuenca",
      pasos: [
        "Identifica a los actores: comunidades rurales, agricultura familiar, empresas y Estado.",
        "Reconoce las dimensiones en disputa: económica, social (consumo humano) y ecológica.",
        "Propone gobernanza participativa priorizando consumo humano y caudal ecológico."
      ],
      errorFrecuente: "Confundir las atribuciones del Gobernador Regional (inversión y planificación regional) con las del Alcalde (gestión directa comunal)."
    },
    tarjetas: [
      { frente: "Nivel regional", reverso: "Gobernador/a Regional y CORE: planificación e inversión de la región." },
      { frente: "Nivel comunal", reverso: "Alcalde/sa y Concejo Municipal: servicios locales, tránsito y áreas verdes." },
      { frente: "Territorio", reverso: "Espacio geográfico construido por relaciones políticas, económicas y culturales." }
    ],
    diagnostico: {
      enunciado: "¿Qué autoridad elegida democráticamente encabeza el Gobierno Regional en cada una de las 16 regiones de Chile?",
      alternativas: ["Gobernador o Gobernadora Regional.", "Alcalde o Alcaldesa.", "Presidente de la Corte Suprema."],
      correcta: "a",
      explicacion: "El Gobernador Regional lidera la administración superior y desarrollo de la región junto al CORE."
    },
    practica: [
      {
        enunciado: "¿Qué problema busca corregir la descentralización en Chile?",
        alternativas: ["La excesiva concentración de decisiones, servicios y recursos en la capital frente a las regiones.", "La existencia de municipios locales.", "El uso de mapas topográficos."],
        correcta: "a",
        explicacion: "Descentralizar entrega capacidad de decisión y financiamiento a los territorios para responder mejor a sus realidades.",
        pistas: ["Piensa en las diferencias de acceso entre la Región Metropolitana y regiones extremas.", "Busca acercar las decisiones a quienes viven en el territorio.", "Transfiere competencias y presupuesto."]
      },
      {
        enunciado: "¿Para qué sirve un Plan Regulador Comunal dentro del ordenamiento territorial?",
        alternativas: ["Para definir dónde pueden emplazarse viviendas, industrias, áreas verdes y zonas de riesgo.", "Para fijar las tasas de interés de los créditos bancarios.", "Para elegir a los senadores de la República."],
        correcta: "a",
        explicacion: "El plan regulador organiza el crecimiento urbano protegiendo a la población y al entorno.",
        pistas: ["Regula el uso del suelo dentro de la comuna.", "Evita conflictos como industrias contaminantes junto a escuelas.", "Considera zonas de riesgo natural."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Por qué se afirma que el territorio es una construcción social y no solo un relieve físico?",
        alternativas: ["Porque es transformado y significado por decisiones políticas, actividades económicas y culturas.", "Porque los ríos y montañas no existen en la realidad.", "Porque todos los territorios tienen el mismo clima."],
        correcta: "a",
        explicacion: "El espacio geográfico refleja cómo las sociedades lo habitan, administran y valoran."
      },
      {
        enunciado: "¿Cuál de estas tareas corresponde directamente a la municipalidad (Alcalde y Concejo Municipal)?",
        alternativas: ["Aseo y ornato, mantención de plazas y regulación del tránsito local.", "Conducir las relaciones diplomáticas con otros países.", "Emitir billetes y monedas nacionales."],
        correcta: "a",
        explicacion: "Las municipalidades administran servicios directos de la comuna para satisfacer necesidades locales."
      },
      {
        enunciado: "En un conflicto socioambiental por escasez hídrica en una cuenca, ¿qué criterio resulta prioritario según el enfoque de derechos?",
        alternativas: ["Asegurar el acceso al agua para consumo humano y saneamiento junto a la sostenibilidad de la cuenca.", "Suspender el agua potable rural para maximizar exportaciones.", "Ignorar la participación de las comunidades locales."],
        correcta: "a",
        explicacion: "El agua potable es un derecho humano esencial y la sustentabilidad protege el futuro productivo y ecológico."
      }
    ]
  }
];
