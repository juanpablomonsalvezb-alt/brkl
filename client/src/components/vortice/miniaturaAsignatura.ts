export function miniaturaAsignatura(slug: string, name: string, track: string | null | undefined): string | null {
  const norm = `${slug} ${name}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (norm.includes("matemat")) return "matematica";
  if (norm.includes("lengua")) return "lenguaje";
  if (norm.includes("histor") || norm.includes("geograf")) return "historia";
  if (norm.includes("cienc")) return track === "media" ? "ciencias-media" : "ciencias-naturales";
  if (norm.includes("ingl")) return "ingles";
  if (norm.includes("arte")) return "artes";
  if (norm.includes("tecnolog")) return "tecnologia";
  if (norm.includes("filos")) return "filosofia";
  if (norm.includes("ciudad")) return "educacion-ciudadana";
  if (norm.includes("electiv")) return "electivo";
  return null;
}
