// Plan de Inglés complementario: unidades de los textos Mineduc de cada curso.
// Para publicar contenido, agrega lecciones al arreglo del nivel (oaId: "ing-<nivel>-u<n>")
// y su libro en client/src/data/libros/ingles-<nivel>-oa<n>.json.
import type { Leccion3b } from "../lecciones3b/tipos";

export const INGLES_1A4: Record<"1b" | "2b" | "3b" | "4b", { texto: string; unidades: string[]; lecciones: Leccion3b[] }> = {
  "1b": { texto: "INGME26E1B", unidades: ["Saying who you are and family", "School objects, colors and numbers 1 to 5", "Parts of the body", "Domestic animals", "Food", "Parts of the house", "Weather and seasons", "Toys and games"], lecciones: [] },
  "2b": { texto: "INGME26E2B", unidades: ["Wild animals", "Free time and sports", "Clothes", "Professions and tools", "Me and my class", "Places in town", "Celebrations", "Musical instruments"], lecciones: [] },
  "3b": { texto: "INGSA26E3B", unidades: ["Time for school", "Sports and free-time activities", "Seasons come and go", "Wild animals", "Transport", "Summer fun"], lecciones: [] },
  "4b": { texto: "INGSA26E4B", unidades: ["Around town", "Around the world", "The universe", "Minibeasts", "Summer camp", "Story world"], lecciones: [] },
};
