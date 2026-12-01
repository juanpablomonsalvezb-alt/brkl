export function saludoEstudiante(hora: number, nombre: string | null) {
  let saludo = "Buenas noches";
  if (hora >= 5 && hora < 7) saludo = "Ya está amaneciendo";
  else if (hora >= 7 && hora < 12) saludo = "Buenos días";
  else if (hora >= 12 && hora < 20) saludo = "Buenas tardes";
  return nombre?.trim() ? `${saludo}, ${nombre.trim()}` : saludo;
}
