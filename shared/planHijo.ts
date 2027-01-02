// «El plan de tu hijo»: datos por curso. Asignaturas según los temarios oficiales de Validación de Estudios
// (MINEDUC): 1.º a 4.º básico sin Inglés; desde 5.º básico se suma Inglés; 3.º y 4.º medio, seis asignaturas.
const BASICA = ["Lenguaje y Comunicación", "Matemática", "Ciencias Naturales", "Historia, Geografía y Ciencias Sociales"];
const MEDIA = ["Lengua y Literatura", ...BASICA.slice(1), "Inglés"];
const TERMINAL = ["Lengua y Literatura", "Matemática", "Ciencias para la Ciudadanía", "Filosofía", "Educación Ciudadana", "Inglés"];

export const CURSOS_PLAN = [
  ...[1, 2, 3, 4].map((n) => ({ id: `${n}-basico`, nombre: `${n}.º básico`, asignaturas: BASICA })),
  ...[5, 6].map((n) => ({ id: `${n}-basico`, nombre: `${n}.º básico`, asignaturas: [...BASICA, "Inglés"] })),
  ...[7, 8].map((n) => ({ id: `${n}-basico`, nombre: `${n}.º básico`, asignaturas: MEDIA })),
  ...[1, 2].map((n) => ({ id: `${n}-medio`, nombre: `${n}.º medio`, asignaturas: MEDIA })),
  ...[3, 4].map((n) => ({ id: `${n}-medio`, nombre: `${n}.º medio`, asignaturas: TERMINAL })),
];

export function planDe(id: string) {
  const curso = CURSOS_PLAN.find((c) => c.id === id);
  if (!curso) return null;
  const cuartoMedio = id === "4-medio";
  return {
    ...curso,
    // 1.º a 4.º básico rinde una sola prueba; desde 5.º, una por asignatura.
    unaSolaPrueba: /^[1-4]-basico$/.test(id),
    etapas: [
      { cuando: "Marzo a agosto de 2027", que: "Contenidos de todas las asignaturas, a su ritmo" },
      { cuando: cuartoMedio ? "1 al 15 de septiembre" : "1 de septiembre al 15 de octubre", que: "Repaso" },
      { cuando: cuartoMedio ? "15 de septiembre de 2027" : "15 de octubre de 2027", que: "Cierre del año en Barkley" },
    ],
  };
}
