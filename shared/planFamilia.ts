// «Arma el 2027 de tu hijo»: datos que comparten la portada y el correo con el plan.
// Horas: las publicadas en el sitio por etapa. Asignaturas: client/src/data/curriculo.
import { z } from "zod";

export const CURSOS = ["1° Básico","2° Básico","3° Básico","4° Básico","5° Básico","6° Básico","7° Básico","8° Básico","1° Medio","2° Medio","3° Medio","4° Medio"] as const;
export type Curso = (typeof CURSOS)[number];
export const nombreCurso = (c: string) => c.replace("°", ".º").replace("B", "b").replace("M", "m");

const BASICAS = ["Lenguaje", "Matemática", "Ciencias", "Historia"];
const ETAPAS = [
  { hasta: 4, horas: [1.5, 2], ramos: BASICAS },
  { hasta: 8, horas: [2, 2.5], ramos: [...BASICAS, "Inglés"] },
  { hasta: 10, horas: [2.5, 3], ramos: [...BASICAS, "Inglés"] },
  { hasta: 12, horas: [3, 3], ramos: ["Lengua", "Matemática", "Ciencias", "Ed. Ciudadana", "Filosofía", "Inglés"] },
] as const;

export function etapaDe(curso: Curso) {
  const n = CURSOS.indexOf(curso) + 1;
  const e = ETAPAS.find((x) => n <= x.hasta)!;
  return { ...e, chico: n <= 4, media: n > 10 };
}
const num = (n: number) => String(n).replace(".", ",");
export const horasTexto = ([a, b]: readonly [number, number] | readonly number[], x = 1) => (a === b ? num(a * x) : `${num(a * x)} a ${num(b * x)}`);

export const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"] as const;
/** Dos asignaturas por día, rotando: todas aparecen en la semana. Es un ejemplo, no un horario fijo. */
export const semanaDe = (curso: Curso) => {
  const { ramos } = etapaDe(curso);
  return DIAS.map((dia, i) => ({ dia, ramos: [ramos[(i * 2) % ramos.length], ramos[(i * 2 + 1) % ramos.length]] }));
};

export const PREOCUPACIONES = {
  atraso: { texto: "Se atrasa y nadie lo nota", respuesta: "No pasa a la unidad siguiente hasta dominar esta, con 70 % o más. Si no le resulta, repasa y lo intenta otra vez." },
  ayuda: { texto: "No entiende y nadie lo ayuda", respuesta: "Repite la explicación las veces que quiera. Si sigue con dudas, le escribe a su tutor." },
  ir: { texto: "Ya no quiere ir al colegio", respuesta: "Estudia desde casa y sin clases en vivo. Si un día no está bien, la clase lo espera." },
  tiempo: { texto: "Entrena, viaja o compite", respuesta: "La semana se ordena alrededor de su actividad. No pierde clases, porque ninguna es en vivo." },
  trabajo: { texto: "Trabajamos y no podemos enseñarle", respuesta: "Ustedes no tienen que enseñar: la lección explica y el tutor corrige. En Portal Familia ven cómo avanza." },
} as const;
export type Preocupacion = keyof typeof PREOCUPACIONES;

/** Solo letras y espacios: el texto viaja en un correo y en un enlace para compartir, no puede llevar mensajes ni direcciones. */
export const APODO = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ '-]{0,19}$/;

export const planSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  curso: z.enum(CURSOS),
  hora: z.number().int().min(7).max(19),
  preocupacion: z.enum(Object.keys(PREOCUPACIONES) as [Preocupacion, ...Preocupacion[]]),
  apodo: z.string().trim().regex(APODO).optional(),
  acepta: z.literal(true),
});
export type Plan = z.infer<typeof planSchema>;
