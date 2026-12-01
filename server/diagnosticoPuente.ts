// Motor del Diagnóstico Puente entre cursos (Punto 5).
// Cubre prerrequisitos esenciales de años anteriores alineados al currículo MINEDUC para detectar
// lagunas clave (ej. fracciones/enteros antes de álgebra, comprensión literal antes de inferencia)
// y recomendar cápsulas puente específicas.
import {
  evaluarRespuestaInteractiva,
  type RespuestaInteractiva,
  type SpecCorreccionEjercicio,
} from "../shared/ejerciciosInteractivos";
import type {
  CapsulaNivelacion,
  DiagnosticoPuenteDTO,
  PreguntaPuentePublica,
  ResultadoDiagnosticoPuenteDTO,
} from "../shared/diagnosticoPuente";

interface ItemPuentePrivado extends PreguntaPuentePublica {
  spec: SpecCorreccionEjercicio;
  capsula: CapsulaNivelacion;
}

const BANCO_PUENTE_MATEMATICA_BASICA_MEDIA: readonly ItemPuentePrivado[] = [
  {
    id: "puente-mat-fracciones",
    cursoOrigen: "5.º Básico",
    tema: "Fracciones equivalentes y comparación",
    ejercicio: {
      id: "puente-mat-fracciones",
      tipo: "alternativas",
      enunciado: "¿Cuál de estas fracciones es equivalente a 3/4?",
      alternativas: [
        { id: "A", texto: "6/8" },
        { id: "B", texto: "4/5" },
        { id: "C", texto: "6/12" },
        { id: "D", texto: "9/16" },
      ],
    },
    spec: { tipo: "alternativas", correctOptionId: "A" },
    capsula: {
      id: "cap-fracciones",
      cursoOrigen: "5.º Básico",
      tema: "Fracciones equivalentes",
      resumen: "Dos fracciones son equivalentes cuando multiplicas o divides numerador y denominador por el mismo número distinto de cero.",
      ejemploClave: "3/4 = (3×2)/(4×2) = 6/8. Nunca sumes el mismo número arriba y abajo.",
      oaRelacionadoHref: "/vortice/aula/oa7",
    },
  },
  {
    id: "puente-mat-decimales",
    cursoOrigen: "5.º–6.º Básico",
    tema: "Conversión entre fracción y decimal",
    ejercicio: {
      id: "puente-mat-decimales",
      tipo: "numerica",
      enunciado: "Escribe como número decimal la fracción 3/5.",
      placeholder: "Ej: 0,6",
    },
    spec: { tipo: "numerica", correctOptionId: "0.6", tolerancia: 1e-4 },
    capsula: {
      id: "cap-decimales",
      cursoOrigen: "5.º–6.º Básico",
      tema: "Fracciones y decimales",
      resumen: "Para pasar una fracción a decimal, divide el numerador por el denominador o amplifica hasta denominador 10, 100 o 1000.",
      ejemploClave: "3/5 = 6/10 = 0,6.",
      oaRelacionadoHref: "/vortice/aula/oa10",
    },
  },
  {
    id: "puente-mat-enteros",
    cursoOrigen: "7.º Básico",
    tema: "Operatoria con números enteros (signos)",
    ejercicio: {
      id: "puente-mat-enteros",
      tipo: "numerica",
      enunciado: "Calcula el resultado de (-8) + 5 - (-3).",
      placeholder: "Ej: 0",
    },
    spec: { tipo: "numerica", correctOptionId: "0", tolerancia: 1e-6 },
    capsula: {
      id: "cap-enteros",
      cursoOrigen: "7.º Básico",
      tema: "Números enteros y regla de signos",
      resumen: "Restar un número negativo equivale a sumar su opuesto positivo: a - (-b) = a + b.",
      ejemploClave: "(-8) + 5 - (-3) = -3 + 3 = 0.",
      oaRelacionadoHref: "/vortice/curriculo",
    },
  },
  {
    id: "puente-mat-porcentajes",
    cursoOrigen: "7.º–8.º Básico",
    tema: "Porcentajes en contexto cotidiano",
    ejercicio: {
      id: "puente-mat-porcentajes",
      tipo: "numerica",
      enunciado: "Un libro cuesta $20.000 y tiene 15 % de descuento. ¿Cuánto cuesta finalmente?",
      unidad: "pesos",
      placeholder: "Ej: 17000",
    },
    spec: { tipo: "numerica", correctOptionId: "17000", tolerancia: 1e-3 },
    capsula: {
      id: "cap-porcentajes",
      cursoOrigen: "7.º–8.º Básico",
      tema: "Cálculo de porcentajes y descuentos",
      resumen: "Un descuento de p % significa pagar (100 - p) % del precio original.",
      ejemploClave: "15 % de 20.000 = 3.000; precio final = 20.000 - 3.000 = 17.000.",
      oaRelacionadoHref: "/vortice/curriculo",
    },
  },
  {
    id: "puente-mat-ecuacion",
    cursoOrigen: "8.º Básico",
    tema: "Ecuaciones lineales de primer grado",
    ejercicio: {
      id: "puente-mat-ecuacion",
      tipo: "numerica",
      enunciado: "Encuentra el valor de x en la ecuación 3x - 4 = 11.",
      placeholder: "Ej: 5",
    },
    spec: { tipo: "numerica", correctOptionId: "5", tolerancia: 1e-6 },
    capsula: {
      id: "cap-ecuaciones",
      cursoOrigen: "8.º Básico",
      tema: "Despeje de ecuaciones lineales",
      resumen: "Aplica operaciones inversas a ambos lados de la igualdad: primero suma o resta términos libres y al final divide por el coeficiente de x.",
      ejemploClave: "3x - 4 = 11 → 3x = 15 → x = 5.",
      oaRelacionadoHref: "/vortice/curriculo",
    },
  },
];

const BANCO_PUENTE_LENGUAJE: readonly ItemPuentePrivado[] = [
  {
    id: "puente-len-idea-principal",
    cursoOrigen: "5.º–7.º Básico",
    tema: "Idea principal vs. detalle secundario",
    ejercicio: {
      id: "puente-len-idea-principal",
      tipo: "alternativas",
      enunciado: "Lee: 'Las abejas polinizan cerca del 75 % de los cultivos alimentarios. Además producen miel y cera. Sin ellas, la agricultura mundial sufriría una crisis grave.' ¿Cuál es la idea principal?",
      alternativas: [
        { id: "A", texto: "Las abejas producen miel y cera de buena calidad." },
        { id: "B", texto: "Las abejas son esenciales para la producción de alimentos mediante la polinización." },
        { id: "C", texto: "Existen muchos tipos de cultivos en el mundo." },
        { id: "D", texto: "La agricultura no necesita insectos para crecer." },
      ],
    },
    spec: { tipo: "alternativas", correctOptionId: "B" },
    capsula: {
      id: "cap-idea-principal",
      cursoOrigen: "5.º–7.º Básico",
      tema: "Identificar la idea principal",
      resumen: "La idea principal resume el mensaje central del párrafo; si la quitas, los demás datos pierden su sentido global.",
      ejemploClave: "Pregúntate: ¿de qué habla todo el párrafo y qué afirma principalmente sobre ello?",
      oaRelacionadoHref: "/vortice/curriculo",
    },
  },
  {
    id: "puente-len-conectores",
    cursoOrigen: "7.º–8.º Básico",
    tema: "Conectores causales y adversativos",
    ejercicio: {
      id: "puente-len-conectores",
      tipo: "respuesta_corta",
      enunciado: "Completa con el conector adversativo más común de una palabra (ej. sinónimo de 'sin embargo'): 'Estudió toda la tarde, ___ todavía tenía dudas en el último ejercicio.'",
      placeholder: "Escribe una palabra",
    },
    spec: { tipo: "respuesta_corta", correctOptionId: "pero", respuestasAceptadas: ["pero", "mas", "aunque"] },
    capsula: {
      id: "cap-conectores",
      cursoOrigen: "7.º–8.º Básico",
      tema: "Conectores lógicos en lectura y escritura",
      resumen: "Los conectores adversativos ('pero', 'sin embargo', 'aunque') introducen una oposición o restricción respecto a la idea anterior.",
      ejemploClave: "Causa: 'porque' | Consecuencia: 'por lo tanto' | Oposición: 'pero'.",
      oaRelacionadoHref: "/vortice/curriculo",
    },
  },
  {
    id: "puente-len-hecho-opinion",
    cursoOrigen: "6.º–8.º Básico",
    tema: "Distinguir hecho de opinión",
    ejercicio: {
      id: "puente-len-hecho-opinion",
      tipo: "alternativas",
      enunciado: "¿Cuál de los siguientes enunciados corresponde a un HECHO verificable y no a una opinión?",
      alternativas: [
        { id: "A", texto: "El invierno es la estación más aburrida del año." },
        { id: "B", texto: "Chile posee más de 4.000 kilómetros de costa en el océano Pacífico." },
        { id: "C", texto: "Esa novela debería ganar todos los premios literarios." },
        { id: "D", texto: "Leer en papel siempre se siente mejor que en pantalla." },
      ],
    },
    spec: { tipo: "alternativas", correctOptionId: "B" },
    capsula: {
      id: "cap-hecho-opinion",
      cursoOrigen: "6.º–8.º Básico",
      tema: "Hecho vs. opinión en textos informativos y argumentativos",
      resumen: "Un hecho puede comprobarse objetivamente con datos o evidencia; una opinión expresa valoración personal o juicio subjetivo.",
      ejemploClave: "Busca adjetivos valorativos ('mejor', 'aburrida', 'debería'): suelen señalar opinión.",
      oaRelacionadoHref: "/vortice/curriculo",
    },
  },
];

function seleccionarBancoPuente(levelId: string, asignaturaSlug: string): readonly ItemPuentePrivado[] {
  const slug = asignaturaSlug.trim().toLowerCase();
  if (slug.includes("lengu")) return BANCO_PUENTE_LENGUAJE;
  // Para cursos 1b-5b prioriza los primeros 2 ítems base; 6b-4m cubre los 5 prerrequisitos troncales.
  if (["1b", "2b", "3b", "4b", "5b"].includes(levelId.toLowerCase())) {
    return BANCO_PUENTE_MATEMATICA_BASICA_MEDIA.slice(0, 2);
  }
  return BANCO_PUENTE_MATEMATICA_BASICA_MEDIA;
}

export function cargarDiagnosticoPuente(levelId: string, asignaturaSlug = "matematica"): DiagnosticoPuenteDTO {
  const items = seleccionarBancoPuente(levelId, asignaturaSlug);
  const asigNombre = asignaturaSlug.toLowerCase().includes("lengu") ? "Lenguaje y Comprensión" : "Matemática";
  return {
    cursoActual: levelId.toUpperCase(),
    asignatura: asigNombre,
    descripcion: "Diagnóstico breve sin nota ni castigo: detecta bases de años anteriores que conviene reforzar antes de avanzar.",
    preguntas: items.map(({ id, cursoOrigen, tema, ejercicio }) => ({ id, cursoOrigen, tema, ejercicio })),
  };
}

export function evaluarDiagnosticoPuente(
  levelId: string,
  asignaturaSlug: string,
  respuestas: Record<string, RespuestaInteractiva>,
): ResultadoDiagnosticoPuenteDTO {
  const items = seleccionarBancoPuente(levelId, asignaturaSlug);
  let correctas = 0;
  const capsulasRecomendadas: CapsulaNivelacion[] = [];

  for (const item of items) {
    const resp = respuestas[item.id];
    const ok = resp !== undefined ? evaluarRespuestaInteractiva(item.spec, resp) : false;
    if (ok) correctas++;
    else capsulasRecomendadas.push(item.capsula);
  }

  return {
    cursoActual: levelId.toUpperCase(),
    correctas,
    total: items.length,
    listoSinLagunas: capsulasRecomendadas.length === 0,
    capsulasRecomendadas,
  };
}
