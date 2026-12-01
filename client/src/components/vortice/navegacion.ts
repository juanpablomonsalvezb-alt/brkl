export interface ItemNav { id: string; texto: string; href: string; }
export const NAV_ESTUDIANTE: ItemNav[] = [
  { id: "inicio", texto: "Inicio", href: "/vortice" },
  { id: "aula", texto: "Aula", href: "/vortice/aula" },
  { id: "simulador", texto: "Ensayos", href: "/vortice/simulador" },
  { id: "curriculo", texto: "Currículo", href: "/vortice/curriculo" },
  { id: "saber", texto: "Lo que sé", href: "/vortice/conocimientos" },
  { id: "semana", texto: "Mi semana", href: "/vortice/semana" },
  { id: "calendario", texto: "Mi calendario", href: "/vortice/calendario" },
  { id: "ano", texto: "Mi año", href: "/vortice/mi-ano" },
  { id: "portafolio", texto: "Portafolio", href: "/vortice/portafolio" },
  { id: "apoyo", texto: "Apoyo", href: "/vortice/apoyo" },
];
export const BARRA_ESTUDIANTE = ["inicio", "aula", "semana"];
export const GRUPOS_NAVEGACION_ESTUDIANTE = [
  { titulo: "Aprendizaje", secciones: ["simulador", "curriculo", "saber", "portafolio"] },
  { titulo: "Planificación", secciones: ["calendario", "ano"] },
  { titulo: "Ayuda", secciones: ["apoyo"] },
];
export const NAV_FAMILIA: ItemNav[] = [
  { id: "resumen", texto: "Resumen", href: "/familia#resumen" },
  { id: "asignaturas", texto: "Asignaturas", href: "/familia#asignaturas" },
  { id: "evaluaciones", texto: "Evaluaciones", href: "/familia#evaluaciones" },
];
