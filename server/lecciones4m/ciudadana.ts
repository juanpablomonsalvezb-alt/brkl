import type { Leccion4m } from "./tipos";

export const LECCIONES_4M_CIUDADANA: Leccion4m[] = [
  {
    oaId: "edc-4m-oa1",
    codigo: "OA 1",
    titulo: "Institucionalidad Democrática y Controles Públicos",
    modulo: "Módulo 1 · Institucionalidad, Desarrollo y Trabajo",
    objetivo: "Evaluar el funcionamiento de la institucionalidad democrática chilena, organismos autónomos y mecanismos de transparencia.",
    vocabulario: [
      { termino: "Autonomía constitucional", definicion: "Independencia técnica y funcional de un órgano estatal frente al gobierno de turno.", ejemplo: "Contraloría, SERVEL y Banco Central gozan de autonomía constitucional." },
      { termino: "Transparencia activa", definicion: "Obligación estatal de publicar permanentemente contratos, sueldos y actos en portales oficiales.", ejemplo: "Cualquier vecino puede consultar presupuestos en el portal municipal." },
      { termino: "Rendición de cuentas", definicion: "Deber de las autoridades de justificar sus decisiones y uso de recursos públicos.", ejemplo: "La cuenta pública anual y las auditorías fortalecen la rendición de cuentas." }
    ],
    microTramo: {
      titulo: "Órganos autónomos y transparencia",
      consigna: "Identifica qué controla cada organismo autónomo y cómo ejercer la Ley de Transparencia.",
      contenido: "Contraloría, SERVEL, Banco Central y Consejo para la Transparencia actúan como contrapesos técnicos independientes que resguardan legalidad, elecciones limpias y acceso ciudadano a información pública."
    },
    ejemplo: {
      titulo: "Solicitar antecedentes públicos a un municipio",
      pasos: [
        "Consulta primero el portal de Transparencia Activa.",
        "Si el documento no figura, ingresa una solicitud formal por Transparencia Pasiva.",
        "Ante negativa injustificada, recurre al Consejo para la Transparencia."
      ],
      errorFrecuente: "Pensar que la fiscalización de fondos públicos corresponde únicamente al gobierno que los ejecuta."
    },
    tarjetas: [
      { frente: "Contraloría General", reverso: "Controla legalidad de actos administrativos y buen uso de fondos públicos." },
      { frente: "SERVEL y TRICEL", reverso: "Administran padrones, supervisan campañas y califican elecciones." },
      { frente: "Consejo para la Transparencia", reverso: "Garantiza el derecho ciudadano a acceder a información estatal." }
    ],
    diagnostico: {
      enunciado: "¿Qué organismo autónomo fiscaliza la legalidad de los actos administrativos y el uso de recursos públicos en Chile?",
      alternativas: ["Contraloría General de la República.", "Servicio Nacional del Consumidor.", "Asociación de Municipalidades."],
      correcta: "a",
      explicacion: "La Contraloría audita gastos públicos y ejerce el control de legalidad (toma de razón)."
    },
    practica: [
      {
        enunciado: "¿Qué diferencia existe entre Transparencia Activa y Transparencia Pasiva?",
        alternativas: ["La activa exige publicar información de oficio; la pasiva obliga a responder solicitudes ciudadanas específicas.", "La activa solo aplica a empresas privadas.", "La pasiva impide entregar documentos públicos."],
        correcta: "a",
        explicacion: "Ambas son pilares complementarios de la Ley de Transparencia en Chile.",
        pistas: ["Activa = el órgano publica sin esperar que le pregunten.", "Pasiva = el ciudadano ingresa una solicitud concreta.", "Si se niega sin causal legal, interviene el Consejo para la Transparencia."]
      },
      {
        enunciado: "¿Por qué es importante que el Banco Central sea autónomo respecto del gobierno de turno?",
        alternativas: ["Para controlar la inflación y la estabilidad financiera con criterio técnico de largo plazo.", "Para impedir que existan leyes tributarias.", "Para administrar directamente los liceos públicos."],
        correcta: "a",
        explicacion: "La autonomía evita presiones electorales de corto plazo sobre la política monetaria y la inflación.",
        pistas: ["Piensa en el riesgo de emitir dinero sin respaldo antes de elecciones.", "La estabilidad de precios protege especialmente a familias de menores ingresos.", "Su mandato es técnico y constitucional."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué organismo califica las elecciones y proclama a los candidatos electos en Chile?",
        alternativas: ["Tribunal Calificador de Elecciones (TRICEL).", "Ministerio de Hacienda.", "Dirección del Trabajo."],
        correcta: "a",
        explicacion: "El TRICEL es el órgano jurisdiccional autónomo encargado de calificar los procesos electorales."
      },
      {
        enunciado: "Si un organismo público rechaza sin justificación legal entregar un contrato financiado con impuestos, ¿ante quién puedes reclamar?",
        alternativas: ["Consejo para la Transparencia.", "Banco Central.", "Servicio Agrícola y Ganadero."],
        correcta: "a",
        explicacion: "El Consejo para la Transparencia resuelve reclamos por denegación de acceso a información pública."
      },
      {
        enunciado: "¿Cuál conducta constituye corrupción en la función pública?",
        alternativas: ["Usar un cargo público para adjudicar contratos a cambio de sobornos o beneficios personales.", "Publicar licitaciones abiertas con bases transparentes.", "Rendir cuentas periódicas ante la comunidad."],
        correcta: "a",
        explicacion: "La corrupción desvía el poder público desde el interés general hacia el provecho indebido."
      }
    ]
  },
  {
    oaId: "edc-4m-oa3",
    codigo: "OA 3",
    titulo: "Modelos de Desarrollo y Sustentabilidad",
    modulo: "Módulo 1 · Institucionalidad, Desarrollo y Trabajo",
    objetivo: "Analizar modelos de desarrollo y políticas económicas comparando indicadores como PIB, IDH, coeficiente de Gini y huella ecológica.",
    vocabulario: [
      { termino: "IDH", definicion: "Índice de Desarrollo Humano que combina esperanza de vida, escolaridad e ingreso.", ejemplo: "Complementa al PIB mostrando avances en salud y educación." },
      { termino: "Coeficiente de Gini", definicion: "Indicador entre 0 y 1 que mide la desigualdad en la distribución de ingresos.", ejemplo: "Valores más cercanos a 0 indican distribución más equitativa." },
      { termino: "Valor agregado", definicion: "Transformación tecnológica o de diseño que eleva el valor económico de un producto.", ejemplo: "Exportar tecnología energética aporta más valor agregado que solo materias primas." }
    ],
    microTramo: {
      titulo: "Más allá del PIB: desarrollo humano y sustentable",
      consigna: "Combina indicadores económicos, sociales y ecológicos para evaluar el progreso de un país.",
      contenido: "El PIB mide producción agregada, pero no distribución ni daño ambiental. Evaluar el desarrollo exige cruzar PIB per cápita, IDH, coeficiente de Gini y sostenibilidad ecológica."
    },
    ejemplo: {
      titulo: "Evaluar una matriz productiva dependiente de materias primas",
      pasos: [
        "Detecta riesgos: vulnerabilidad a precios externos y estrés hídrico.",
        "Propone diversificación con innovación, energías limpias y capacitación local.",
        "Integra criterios de equidad social y protección ambiental."
      ],
      errorFrecuente: "Asumir que un crecimiento alto del PIB garantiza automáticamente bienestar equitativo y cuidado del medio ambiente."
    },
    tarjetas: [
      { frente: "PIB per cápita", reverso: "Producción promedio por habitante; no refleja desigualdad interna." },
      { frente: "IDH (ONU)", reverso: "Integra salud (esperanza de vida), educación e ingreso." },
      { frente: "Desarrollo sustentable", reverso: "Equilibra viabilidad económica, inclusión social y límites ecológicos." }
    ],
    diagnostico: {
      enunciado: "¿Por qué el PIB per cápita por sí solo resulta insuficiente para evaluar el bienestar de una sociedad?",
      alternativas: ["Porque es un promedio que oculta desigualdades de ingreso, acceso a servicios y deterioro ambiental.", "Porque mide únicamente el número de árboles en un país.", "Porque nunca cambia de un año a otro."],
      correcta: "a",
      explicacion: "Un país puede tener PIB elevado con alta concentración de ingresos y grave contaminación."
    },
    practica: [
      {
        enunciado: "¿Qué dimensiones integra el Índice de Desarrollo Humano (IDH)?",
        alternativas: ["Esperanza de vida, años de escolaridad e ingreso nacional bruto per cápita.", "Solo exportaciones mineras y precio del dólar.", "Cantidad de automóviles y kilómetros de autopistas."],
        correcta: "a",
        explicacion: "El IDH amplía la mirada del desarrollo hacia salud, educación y condiciones materiales de vida.",
        pistas: ["Fue impulsado por el PNUD de la ONU.", "Incluye tres pilares: salud, educación e ingresos.", "Busca medir capacidades humanas, no solo dinero."]
      },
      {
        enunciado: "Si el coeficiente de Gini de un país baja de 0,50 a 0,38 en una década, ¿qué indica ese cambio?",
        alternativas: ["Que disminuyó la desigualdad en la distribución de los ingresos.", "Que aumentó la concentración de riqueza en el 1% superior.", "Que desapareció la producción agrícola."],
        correcta: "a",
        explicacion: "En el índice de Gini, 0 representa igualdad perfecta y 1 desigualdad extrema; bajar indica mayor equidad.",
        pistas: ["Gini va de 0 (máxima igualdad) a 1 (máxima desigualdad).", "Un número menor significa brechas más estrechas.", "Mide distribución, no nivel total de producción."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué significa agregar 'valor agregado' a una economía basada en recursos naturales?",
        alternativas: ["Incorporar ciencia, tecnología, manufactura o diseño para producir bienes y servicios más sofisticados.", "Vender los recursos sin ningún procesamiento ni innovación.", "Reducir la inversión en educación técnica y universitaria."],
        correcta: "a",
        explicacion: "El valor agregado genera empleos calificados y reduce la vulnerabilidad ante ciclos de precios externos."
      },
      {
        enunciado: "¿Qué mide la 'huella ecológica'?",
        alternativas: ["La superficie biológicamente productiva necesaria para sostener el consumo y absorber residuos de una población.", "La longitud de las fronteras terrestres de un Estado.", "El número de patentes industriales registradas en un año."],
        correcta: "a",
        explicacion: "Permite contrastar nuestro ritmo de consumo con la capacidad de regeneración de los ecosistemas."
      },
      {
        enunciado: "¿Qué tres pilares articula el concepto de desarrollo sustentable?",
        alternativas: ["Viabilidad económica, equidad social y preservación ambiental.", "Consumo ilimitado, desregulación y agotamiento rápido de recursos.", "Aislamiento cultural, inflación y desempleo."],
        correcta: "a",
        explicacion: "El desarrollo sustentable integra economía, sociedad y medio ambiente con visión intergeneracional."
      }
    ]
  },
  {
    oaId: "edc-4m-oa4",
    codigo: "OA 4",
    titulo: "Derechos Laborales y Mundo del Trabajo en Chile",
    modulo: "Módulo 1 · Institucionalidad, Desarrollo y Trabajo",
    objetivo: "Comprender los derechos laborales individuales y colectivos en Chile, el contrato de trabajo y la fiscalización laboral.",
    vocabulario: [
      { termino: "Subordinación y dependencia", definicion: "Relación laboral donde el trabajador cumple horario, funciones e instrucciones de un empleador.", ejemplo: "Cuando existe subordinación y dependencia corresponde contrato de trabajo formal." },
      { termino: "Dirección del Trabajo", definicion: "Organismo público encargado de fiscalizar leyes laborales, mediar y orientar a trabajadores.", ejemplo: "Ante no pago de cotizaciones o sueldos se denuncia en la Inspección del Trabajo." },
      { termino: "Negociación colectiva", definicion: "Proceso mediante el cual sindicatos acuerdan condiciones laborales y remuneraciones con el empleador.", ejemplo: "Equilibra la capacidad negociadora entre trabajadores y empresas." }
    ],
    microTramo: {
      titulo: "Contrato, seguridad social y derechos colectivos",
      consigna: "Reconoce tus garantías laborales básicas y distingue empleo formal de informalidad encubierta.",
      contenido: "El Código del Trabajo chileno garantiza contrato escrito, ingreso mínimo, límites de jornada, vacaciones, cotizaciones de salud y pensión, seguro de accidentes y libertad sindical."
    },
    ejemplo: {
      titulo: "Detectar relación laboral encubierta",
      pasos: [
        "Verifica si hay horario fijo, jefatura directa y obligación de asistencia.",
        "Aplica el principio de primacía de la realidad: corresponde contrato, no boleta de honorarios.",
        "Acude a la Dirección del Trabajo para orientación o fiscalización."
      ],
      errorFrecuente: "Firmar acuerdos verbales sin contrato ni cotizaciones creyendo que no afecta la protección ante accidentes o despidos."
    },
    tarjetas: [
      { frente: "Derechos irrenunciables", reverso: "Mientras dure el contrato, el trabajador no puede renunciar a derechos mínimos legales." },
      { frente: "Seguro de accidentes laborales", reverso: "Es obligatorio y lo financia íntegramente el empleador (incluye trayecto)." },
      { frente: "Dirección del Trabajo", reverso: "Fiscaliza el cumplimiento del Código del Trabajo y protege a trabajadores." }
    ],
    diagnostico: {
      enunciado: "Una persona cumple horario fijo bajo jefatura directa todos los días en una tienda, pero no tiene contrato ni cotizaciones. ¿Qué organismo fiscaliza esta situación en Chile?",
      alternativas: ["Dirección del Trabajo (Inspección del Trabajo).", "Tribunal Calificador de Elecciones.", "Servicio de Registro Civil."],
      correcta: "a",
      explicacion: "La Dirección del Trabajo fiscaliza contratos, remuneraciones, jornada y cotizaciones laborales."
    },
    practica: [
      {
        enunciado: "¿Por qué los derechos establecidos en el Código del Trabajo chileno son irrenunciables mientras subsista el contrato?",
        alternativas: ["Para proteger al trabajador frente a la asimetría de poder negociador y evitar abusos.", "Para impedir que los trabajadores puedan ascender de cargo.", "Porque los contratos escritos están prohibidos."],
        correcta: "a",
        explicacion: "La irrenunciabilidad impide que un empleador presione a alguien a aceptar condiciones bajo el mínimo legal.",
        pistas: ["Piensa en la diferencia de poder entre una gran empresa y una persona que busca su primer empleo.", "Fija un piso mínimo de dignidad laboral.", "Ninguna cláusula puede rebajar derechos mínimos legales."]
      },
      {
        enunciado: "¿Quién financia el seguro obligatorio contra accidentes del trabajo y enfermedades profesionales en Chile?",
        alternativas: ["El empleador, sin descontarlo del sueldo del trabajador.", "Únicamente el trabajador con un descuento voluntario.", "Solo se aplica si el trabajador paga un seguro privado extra."],
        correcta: "a",
        explicacion: "La Ley 16.744 establece que esta cotización es de cargo exclusivo del empleador y cubre también accidentes de trayecto.",
        pistas: ["Es una garantía obligatoria del empleo formal.", "Cubre accidentes en el lugar de trabajo y en el trayecto directo.", "Lo paga la entidad empleadora."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué incluye la seguridad social financiada mediante cotizaciones en un contrato dependiente?",
        alternativas: ["Salud, previsión de vejez (pensión), seguro de cesantía y cobertura de accidentes laborales.", "Únicamente un descuento en tiendas comerciales.", "Solo el pago de pasajes aéreos."],
        correcta: "a",
        explicacion: "Las cotizaciones protegen al trabajador frente a contingencias de salud, desempleo, accidentes y vejez."
      },
      {
        enunciado: "¿Cuál es la función principal de un sindicato en una empresa?",
        alternativas: ["Representar colectivamente a los trabajadores, velar por sus derechos y negociar mejoras laborales.", "Administrar los impuestos municipales.", "Sustituir a los tribunales de justicia."],
        correcta: "a",
        explicacion: "La libertad sindical es un derecho fundamental que fortalece el diálogo y la equidad en el trabajo."
      },
      {
        enunciado: "¿Qué principio laboral establece que priman los hechos reales (horario, jefatura y dependencia) por sobre el nombre que aparezca en un papel?",
        alternativas: ["Principio de primacía de la realidad.", "Principio de informalidad absoluta.", "Principio de reserva secreta."],
        correcta: "a",
        explicacion: "Impide encubrir relaciones laborales subordinadas bajo figuras informales sin protección."
      }
    ]
  },
  {
    oaId: "edc-4m-oa5",
    codigo: "OA 5",
    titulo: "Libertad, Igualdad y Solidaridad en Democracia",
    modulo: "Módulo 2 · Valores Democráticos y Medios",
    objetivo: "Relacionar fundamentadamente libertad, igualdad y solidaridad en la convivencia y las políticas democráticas.",
    vocabulario: [
      { termino: "Libertad positiva", definicion: "Capacidad real y condiciones materiales para llevar adelante un proyecto de vida autónomo.", ejemplo: "El acceso a educación amplía la libertad real de elegir vocación." },
      { termino: "Equidad", definicion: "Criterio de justicia que otorga apoyos diferenciados según necesidades para igualar oportunidades.", ejemplo: "Becas focalizadas compensan barreras socioeconómicas de origen." },
      { termino: "Cohesión social", definicion: "Grado de confianza mutua, pertenencia y solidaridad dentro de una comunidad política.", ejemplo: "Sociedades cohesionadas resuelven crisis con mayor cooperación." }
    ],
    microTramo: {
      titulo: "Articular libertad, igualdad y solidaridad",
      consigna: "Analiza cómo estos tres principios se complementan y corrigen excesos mutuos.",
      contenido: "Sin igualdad ni solidaridad, la libertad puede profundizar exclusión; sin libertad, la igualdad corre riesgo de imposición. Las democracias buscan equilibrar los tres valores en políticas públicas."
    },
    ejemplo: {
      titulo: "Analizar un programa de becas con los tres principios",
      pasos: [
        "Igualdad: derriba barreras económicas de acceso a estudios superiores.",
        "Libertad: amplía la autonomía vocacional del estudiante.",
        "Solidaridad: se sostiene en el aporte tributario colectivo por el bien común."
      ],
      errorFrecuente: "Presentar libertad e igualdad como polos incompatibles sin ver cómo se potencian en una democracia."
    },
    tarjetas: [
      { frente: "Igualdad ante la ley vs. oportunidades", reverso: "Ante la ley = sin privilegios jurídicos; de oportunidades = piso real de acceso." },
      { frente: "Solidaridad democrática", reverso: "Corresponsabilidad social institucionalizada, más allá de la caridad puntual." },
      { frente: "Equidad", reverso: "Dar apoyos diferenciados para que todos puedan ejercer sus derechos." }
    ],
    diagnostico: {
      enunciado: "¿Por qué libertad, igualdad y solidaridad se consideran principios complementarios en una democracia?",
      alternativas: ["Porque juntos aseguran autonomía personal, trato equitativo y apoyo colectivo frente a vulnerabilidades.", "Porque solo puede elegirse uno y descartar los otros dos.", "Porque ninguno tiene relación con los derechos ciudadanos."],
      correcta: "a",
      explicacion: "Cada principio equilibra y hace realizables a los otros dos en la vida social."
    },
    practica: [
      {
        enunciado: "¿Qué diferencia existe entre 'igualdad ante la ley' e 'igualdad de oportunidades'?",
        alternativas: ["La primera asegura normas sin privilegios; la segunda busca condiciones reales para que todos puedan desarrollar sus talentos.", "Son exactamente lo mismo y no tienen ningún matiz.", "La igualdad de oportunidades prohíbe el esfuerzo personal."],
        correcta: "a",
        explicacion: "Tratar formalmente igual a personas con puntos de partida muy desiguales requiere políticas de equidad.",
        pistas: ["Piensa en dos estudiantes con igual derecho legal a rendir una prueba pero acceso muy distinto a recursos.", "La equidad busca nivelar el punto de partida.", "Ambas dimensiones se complementan."]
      },
      {
        enunciado: "¿Cómo fortalece la solidaridad la cohesión social de un país?",
        alternativas: ["Promoviendo corresponsabilidad y redes de apoyo mutuo frente a enfermedades, desastres o exclusión.", "Fomentando el aislamiento individual extremo.", "Eliminando las libertades de expresión."],
        correcta: "a",
        explicacion: "La solidaridad construye confianza cívica y protege la dignidad de quienes atraviesan situaciones vulnerables.",
        pistas: ["Piensa en sistemas de salud solidarios o apoyo comunitario ante emergencias.", "Refuerza el sentido de pertenencia común.", "Hace viable una sociedad más justa y estable."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué concepto describe la entrega de apoyos diferenciados según las necesidades específicas de cada grupo para lograr justicia real?",
        alternativas: ["Equidad.", "Arbitrariedad.", "Indiferencia."],
        correcta: "a",
        explicacion: "La equidad reconoce diferencias concretas de partida para hacer efectivo el acceso a derechos."
      },
      {
        enunciado: "¿Qué riesgo aparece si se defiende una libertad individual absoluta desconectada de toda solidaridad e igualdad?",
        alternativas: ["Profundizar exclusiones y desprotección de quienes tienen menos recursos o poder.", "Aumentar automáticamente la igualdad de acceso a salud.", "Eliminar todo conflicto económico."],
        correcta: "a",
        explicacion: "Sin pisos comunes de equidad y solidaridad, la libertad formal se vuelve inaccesible para muchos."
      },
      {
        enunciado: "¿Cuál de estas políticas refleja simultáneamente libertad, igualdad y solidaridad?",
        alternativas: ["Un sistema público de bibliotecas gratuitas y abiertas donde cada persona elige libremente qué leer y aprender.", "Restringir el acceso a libros solo a quienes puedan comprarlos.", "Imponer una única lectura obligatoria prohibiendo las demás."],
        correcta: "a",
        explicacion: "Es financiado solidariamente, asegura acceso igualitario y potencia la libertad cultural e intelectual."
      }
    ]
  },
  {
    oaId: "edc-4m-oa6",
    codigo: "OA 6",
    titulo: "Medios de Comunicación, Redes y Opinión Pública",
    modulo: "Módulo 2 · Valores Democráticos y Medios",
    objetivo: "Evaluar oportunidades y riesgos de los medios masivos y redes sociales para el pluralismo, la privacidad y la democracia.",
    vocabulario: [
      { termino: "Pluralismo informativo", definicion: "Existencia de medios diversos e independientes que representan múltiples voces en la esfera pública.", ejemplo: "El pluralismo evita monopolios informativos y fortalece el debate democrático." },
      { termino: "Alfabetización mediática", definicion: "Habilidad crítica para verificar fuentes, detectar sesgos y producir contenidos responsables.", ejemplo: "Permite distinguir reportajes verificados de noticias falsas o deepfakes." },
      { termino: "Deepfake", definicion: "Contenido audiovisual sintético manipulado con inteligencia artificial para suplantar personas o hechos.", ejemplo: "Exige verificar videos virales en fuentes oficiales antes de creerlos." }
    ],
    microTramo: {
      titulo: "Libertad de prensa, desinformación y privacidad",
      consigna: "Defiende el pluralismo y la prensa libre mientras frenas desinformación, acoso y abuso de datos.",
      contenido: "Los medios y redes abren espacios inéditos de participación y fiscalización, pero también exponen a desinformación, deepfakes, concentración mediática y vulneración de datos personales."
    },
    ejemplo: {
      titulo: "Trazar el límite entre libertad de expresión y daño",
      pasos: [
        "Resguarda firmemente la crítica pública, la opinión diversa y el periodismo investigativo.",
        "Reconoce límites legítimos: calumnias, vulneración de privacidad e incitación a la violencia.",
        "Actúa con responsabilidad: verifica antes de compartir y denuncia el acoso digital."
      ],
      errorFrecuente: "Creer que la libertad de expresión autoriza difundir acusaciones falsas o datos privados de terceros sin responsabilidad."
    },
    tarjetas: [
      { frente: "Pluralismo mediático", reverso: "Diversidad de medios independientes que impide una sola versión única." },
      { frente: "Límites de expresión", reverso: "No ampara calumnia, discurso de odio ni incitación a la violencia." },
      { frente: "Huella digital", reverso: "Rastro permanente de datos y publicaciones que dejamos en internet." }
    ],
    diagnostico: {
      enunciado: "¿Por qué la libertad de prensa y el pluralismo informativo son esenciales para una democracia?",
      alternativas: ["Porque permiten investigar al poder, contrastar versiones y formar opinión pública informada.", "Porque obligan a todos los diarios a publicar el mismo titular.", "Porque eliminan la necesidad de verificar hechos."],
      correcta: "a",
      explicacion: "Una prensa libre y diversa fiscaliza a las autoridades y alimenta el debate ciudadano."
    },
    practica: [
      {
        enunciado: "¿Qué amenaza específica representan los 'deepfakes' en períodos electorales?",
        alternativas: ["Suplantar con realismo la voz o rostro de personas para fabricar declaraciones falsas y manipular votantes.", "Aumentar la velocidad de internet en zonas rurales.", "Mejorar la transparencia de las actas de votación."],
        correcta: "a",
        explicacion: "Los videos o audios sintéticos engañosos pueden desinformar masivamente si no se verifica la fuente.",
        pistas: ["Deepfake combina inteligencia artificial con falsificación audiovisual.", "Pueden simular entrevistas o discursos que jamás ocurrieron.", "Requieren alfabetización mediática y verificación en fuentes primarias."]
      },
      {
        enunciado: "¿Qué conducta demuestra ciudadanía digital responsable respecto a los datos personales propios y ajenos?",
        alternativas: ["Revisar permisos de privacidad, usar contraseñas seguras y no publicar información privada de terceros sin consentimiento.", "Compartir fotos de documentos de identidad en redes abiertas.", "Reenviar rumores alarmistas sin comprobar su origen."],
        correcta: "a",
        explicacion: "Resguardar la privacidad propia y respetar la de otros previene fraudes, suplantación y acoso.",
        pistas: ["Los datos personales son un derecho protegido.", "Publicar datos ajenos sin permiso vulnera su seguridad.", "La prevención digital empieza por buenos hábitos diarios."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué problema democrático produce la concentración excesiva de medios de comunicación en muy pocos grupos?",
        alternativas: ["Reduce el pluralismo informativo y invisibiliza agendas o perspectivas diversas.", "Multiplica automáticamente la independencia editorial.", "Asegura mayor cobertura de comunidades locales."],
        correcta: "a",
        explicacion: "Cuando pocas manos controlan casi todos los medios, el debate público se empobrece."
      },
      {
        enunciado: "¿Cuál de las siguientes conductas NO está amparada por la libertad de expresión en una sociedad democrática?",
        alternativas: ["Difundir datos privados falsos para incitar agresiones físicas contra una persona.", "Publicar una columna crítica sobre una política pública.", "Realizar una caricatura satírica sobre una autoridad."],
        correcta: "a",
        explicacion: "La libertad de expresión protege la crítica y sátira política, pero no la calumnia ni la incitación a la violencia."
      },
      {
        enunciado: "¿Qué habilidad resume mejor la 'alfabetización mediática'?",
        alternativas: ["Analizar críticamente fuentes, detectar sesgos o manipulaciones y participar éticamente en entornos digitales.", "Memorizar marcas de teléfonos celulares.", "Compartir publicaciones rápidamente sin leer más allá del titular."],
        correcta: "a",
        explicacion: "La alfabetización mediática empodera a los ciudadanos para navegar con criterio un ecosistema informativo complejo."
      }
    ]
  }
];
