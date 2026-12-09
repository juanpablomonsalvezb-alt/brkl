import type { Leccion4m } from "./tipos";

export const LECCIONES_4M_CIENCIAS: Leccion4m[] = [
  {
    oaId: "cie-4m-oa2",
    codigo: "OA 2",
    titulo: "Proyectos Locales de Protección Ambiental",
    modulo: "Módulo 1 · Ambiente y Sostenibilidad",
    objetivo: "Diseñar proyectos locales basados en evidencia científica para proteger ecosistemas y recursos comunitarios.",
    vocabulario: [
      { termino: "Sostenibilidad", definicion: "Equilibrio entre bienestar actual y preservación de recursos para generaciones futuras.", ejemplo: "El riego eficiente permite cuidar el agua en zonas semiáridas." },
      { termino: "Economía circular", definicion: "Modelo productivo que minimiza residuos mediante reutilización, reparación y reciclaje.", ejemplo: "Compostar residuos orgánicos devuelve nutrientes al suelo escolar." },
      { termino: "Servicio ecosistémico", definicion: "Beneficio que los ecosistemas aportan a la sociedad, como purificación de agua o polinización.", ejemplo: "Los humedales urbanos amortiguan inundaciones y albergan aves nativas." }
    ],
    microTramo: {
      titulo: "Del diagnóstico local a la acción medible",
      consigna: "Sostén cada proyecto ambiental en mediciones iniciales, acciones viables e indicadores de resultado.",
      contenido: "Proteger un ecosistema local exige diagnosticar el problema con datos, diseñar soluciones adaptadas al territorio (como flora nativa o economía circular) y evaluar cambios objetivos."
    },
    ejemplo: {
      titulo: "Proyecto de eficiencia hídrica en un liceo",
      pasos: [
        "Mide el consumo de agua de 6 meses y catastra filtraciones.",
        "Repara fugas, instala aireadores y reemplaza césped por flora nativa.",
        "Compara las cuentas trimestrales posteriores para verificar el ahorro real."
      ],
      errorFrecuente: "Lanzar una campaña ambiental sin diagnóstico inicial ni indicadores que permitan comprobar si funcionó."
    },
    tarjetas: [
      { frente: "Cuatro etapas de proyecto", reverso: "Diagnóstico -> Diseño -> Ejecución comunitaria -> Evaluación con indicadores." },
      { frente: "Flora nativa", reverso: "Requiere menos agua y sostiene polinizadores y fauna local." },
      { frente: "Indicador ambiental", reverso: "Dato cuantificable (m³ de agua, kg de residuos) para medir impacto." }
    ],
    diagnostico: {
      enunciado: "¿Cuál es el primer paso indispensable antes de diseñar un proyecto local de protección ambiental?",
      alternativas: ["Realizar un diagnóstico basado en datos y mediciones concretas del entorno.", "Comprar materiales costosos sin definir el problema.", "Copiar un proyecto de otro clima sin adaptarlo."],
      correcta: "a",
      explicacion: "El diagnóstico con evidencia permite enfocar recursos en el problema real y establecer una línea base."
    },
    practica: [
      {
        enunciado: "¿Qué ejemplo refleja mejor el principio de economía circular en una escuela?",
        alternativas: ["Separar residuos orgánicos para producir compost usado en la huerta escolar.", "Usar vasos desechables nuevos en cada recreo.", "Acumular equipos electrónicos dañados sin reparación ni reciclaje."],
        correcta: "a",
        explicacion: "El compostaje cierra el ciclo de la materia orgánica convirtiendo un residuo en recurso útil.",
        pistas: ["La economía circular evita que los materiales terminen en vertederos.", "Transforma residuos en nuevos insumos.", "Cierra el ciclo de nutrientes."]
      },
      {
        enunciado: "¿Por qué los humedales urbanos prestan servicios ecosistémicos valiosos a las ciudades?",
        alternativas: ["Regulan crecidas de agua, filtran contaminantes y conservan biodiversidad local.", "Impiden que crezca vegetación nativa.", "Aumentan artificialmente las islas de calor urbano."],
        correcta: "a",
        explicacion: "Los humedales actúan como esponjas naturales, filtros biológicos y refugios de fauna.",
        pistas: ["Piensa en su capacidad de absorber agua durante lluvias intensas.", "Albergan aves, anfibios y flora acuática.", "Son ecosistemas clave de protección urbana."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Para qué sirven los indicadores cuantificables al finalizar un proyecto ambiental?",
        alternativas: ["Para verificar con evidencia si se cumplieron las metas propuestas y mejorar el diseño.", "Para decorar el informe sin relación con los resultados.", "Para evitar la participación de la comunidad."],
        correcta: "a",
        explicacion: "Comparar indicadores antes y después demuestra objetivamente el impacto logrado."
      },
      {
        enunciado: "En una comuna con escasez hídrica, ¿qué decisión paisajística es más sostenible?",
        alternativas: ["Usar flora nativa adaptada al clima local con riego por goteo al atardecer.", "Mantener grandes praderas de césped exótico regadas al mediodía.", "Pavimentar todas las plazas eliminando árboles."],
        correcta: "a",
        explicacion: "Las especies nativas y el riego eficiente minimizan la evaporación y el consumo de agua."
      },
      {
        enunciado: "¿Qué dimensión hace que un proyecto local sea realmente 'sostenible' en el tiempo?",
        alternativas: ["Integrar viabilidad ecológica, compromiso comunitario y mantenimiento realista.", "Depender exclusivamente de un evento aislado de un solo día.", "Ignorar el costo y el mantenimiento posterior."],
        correcta: "a",
        explicacion: "La sostenibilidad requiere continuidad ecológica, social y operativa."
      }
    ]
  },
  {
    oaId: "cie-4m-oa3",
    codigo: "OA 3",
    titulo: "Modelar los Efectos del Cambio Climático",
    modulo: "Módulo 2 · Cambio Climático Global y Local",
    objetivo: "Modelar causas, retroalimentaciones y efectos del cambio climático distinguiendo acciones de mitigación y adaptación.",
    vocabulario: [
      { termino: "Mitigación", definicion: "Acciones destinadas a reducir emisiones de gases de efecto invernadero o capturar carbono.", ejemplo: "Reemplazar centrales a carbón por energías solar y eólica." },
      { termino: "Adaptación", definicion: "Ajustes de infraestructura y comunidades para enfrentar los impactos climáticos actuales y futuros.", ejemplo: "Construir defensas costeras y sistemas de alerta frente a sequías." },
      { termino: "Acidificación oceánica", definicion: "Reducción del pH marino al absorber excesivo CO2 atmosférico formando ácido carbónico.", ejemplo: "Dificulta la formación de conchas y esqueletos calcáreos en moluscos y corales." }
    ],
    microTramo: {
      titulo: "Física climática, retroalimentación y respuestas",
      consigna: "Distingue el efecto invernadero natural del reforzamiento antropogénico, y separa mitigación de adaptación.",
      contenido: "El aumento humano de CO2 y metano altera el balance energético global, acelera el retroceso glaciar (retroalimentación de albedo) y acidifica los océanos, exigiendo mitigación y adaptación simultáneas."
    },
    ejemplo: {
      titulo: "Separar mitigación y adaptación",
      pasos: [
        "Transición a energía solar y transporte eléctrico reduce emisiones -> Mitigación.",
        "Proteger cultivos contra olas de calor y mejorar infraestructura costera -> Adaptación.",
        "Ambas estrategias son complementarias e indispensables."
      ],
      errorFrecuente: "Confundir el efecto invernadero natural (necesario para la vida) con el calentamiento global acelerado por emisiones humanas."
    },
    tarjetas: [
      { frente: "Mitigación vs. Adaptación", reverso: "Mitigación reduce la causa (emisiones); adaptación prepara frente a los impactos." },
      { frente: "Retroalimentación del albedo", reverso: "Menos hielo refleja menos luz solar -> se absorbe más calor -> se derrite más hielo." },
      { frente: "Acidificación marina", reverso: "Más CO2 disuelto baja el pH del océano y daña organismos calcáreos." }
    ],
    diagnostico: {
      enunciado: "¿Cuál de las siguientes medidas corresponde específicamente a MITIGACIÓN del cambio climático?",
      alternativas: ["Descarbonizar la matriz eléctrica reemplazando carbón por energía solar y eólica.", "Construir muros costeros más altos frente a marejadas.", "Instalar toldos en patios escolares contra olas de calor."],
      correcta: "a",
      explicacion: "Descarbonizar reduce directamente las emisiones de CO2 que impulsan el calentamiento global."
    },
    practica: [
      {
        enunciado: "¿Por qué el derretimiento acelerado de glaciares y hielo marino genera una retroalimentación positiva que amplifica el calentamiento?",
        alternativas: ["Porque disminuye el albedo: las superficies oscuras expuestas absorben más radiación solar que el hielo.", "Porque el hielo oscuro enfría automáticamente la atmósfera.", "Porque el agua líquida detiene por completo la radiación solar."],
        correcta: "a",
        explicacion: "El hielo blanco refleja gran parte de la luz solar; al fundirse, el océano o roca oscura absorbe más calor acelerando el deshielo.",
        pistas: ["Piensa en la diferencia entre vestir polera blanca o negra al sol.", "Albedo es la capacidad reflectante de una superficie.", "Menos reflexión implica mayor absorción de calor."]
      },
      {
        enunciado: "¿Qué impacto directo produce el exceso de CO2 absorbido por los océanos sobre moluscos, erizos y arrecifes de coral?",
        alternativas: ["Acidifica el agua (baja el pH) dificultando la formación de sus conchas y esqueletos de carbonato de calcio.", "Aumenta la salinidad congelando los océanos tropicales.", "Convierte inmediatamente el agua marina en agua dulce."],
        correcta: "a",
        explicacion: "El CO2 reacciona con el agua formando ácido carbónico, reduciendo la disponibilidad de iones carbonato.",
        pistas: ["CO2 + H2O forma ácido carbónico.", "Bajar el pH hace el medio más ácido.", "Afecta a organismos con estructuras calcáreas."]
      }
    ],
    comprobacion: [
      {
        enunciado: "¿Qué diferencia existe entre tiempo meteorológico y clima?",
        alternativas: ["El tiempo describe condiciones atmosféricas de días; el clima describe patrones estadísticos de décadas.", "Son exactamente sinónimos en climatología.", "El clima solo se refiere a la temperatura de un día frío."],
        correcta: "a",
        explicacion: "Un día frío aislado es tiempo meteorológico y no contradice una tendencia climática de calentamiento en décadas."
      },
      {
        enunciado: "¿Por qué es vital el efecto invernadero natural para la Tierra?",
        alternativas: ["Porque mantiene una temperatura superficial promedio apta para agua líquida y vida (~15 °C).", "Porque bloquea toda la luz visible del Sol.", "Porque elimina el oxígeno de la atmósfera."],
        correcta: "a",
        explicacion: "Sin efecto invernadero natural el planeta tendría una temperatura media cercana a -18 °C."
      },
      {
        enunciado: "¿Cuál de estas acciones ejemplifica ADAPTACIÓN climática en la agricultura chilena?",
        alternativas: ["Incorporar variedades de cultivos tolerantes a sequía y tecnificar el riego.", "Aumentar el uso de carbón en centrales eléctricas.", "Talar bosque nativo en zonas de pendiente."],
        correcta: "a",
        explicacion: "Ajustar prácticas agrícolas a menor disponibilidad hídrica reduce la vulnerabilidad frente a sequías."
      }
    ]
  }
];
