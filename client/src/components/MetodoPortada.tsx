import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Escenario } from "./MetodoHerramientas";
import "./metodo-portada.css";

const pilares = [
  { id: "asincrono", name: "Aprendizaje asincrónico", title: "Un horario que cabe en su día.", text: "Tu hijo puede empezar Ciencias por la mañana, detenerse para entrenar y retomar por la tarde. Las lecciones están disponibles sin conectarse a clases en vivo.", href: "/colegio", link: "Conocer la jornada de estudio" },
  { id: "brujula", name: "Brújula™", title: "Una semana con dirección.", text: "Brújula organiza el estudio en bloques. Si el martes cambia el plan familiar, el estudiante puede reordenar su semana y ver cuándo retomar la asignatura pendiente.", href: "/como-funciona-brujula/", link: "Explorar Brújula" },
  { id: "together", name: "Together™", title: "Estudiar en compañía.", text: "Tu hijo entra a una sala de estudio silenciosa. Cada estudiante trabaja en su propia tarea y comparte ese tiempo de concentración con otros, sin cámara ni chat.", href: "/together", link: "Conocer la sala de estudio" },
  { id: "vortice", name: "Vórtice™", title: "El aula, por dentro.", text: "Vórtice es la plataforma del colegio. Al abrir un contenido, tu hijo encuentra la guía, las páginas del libro y los recursos para estudiar. Después puede practicar y comprobar lo aprendido.", href: "/vortice/demo", link: "Entrar al aula de muestra" },
  { id: "umbral", name: "Umbral™", title: "Avanzar al comprender.", text: "Al terminar un módulo, tu hijo comprueba lo que aprendió. Con un 70 % o más en la prueba final se abre el siguiente. Si necesita otro intento, puede volver al contenido y practicar.", href: "/como-funciona-umbral/", link: "Ver cómo funciona Umbral" },
] as const;

export function MetodoPortada() {
  const [indice, elegir] = useState(0);
  const pilar = pilares[indice];
  return <section className="bk-metodo" aria-labelledby="bk-metodo-title">
    <div className="bi-wrap">
      <p className="bi-label">El método Barkley</p>
      <h2 id="bk-metodo-title">Así se aprende en Barkley.</h2>
      <div className="bk-metodo-nav" aria-label="Explorar el método" role="group">
        {pilares.map((item, i) => <button key={item.id} type="button" aria-pressed={i === indice} onClick={() => elegir(i)}>{item.name}</button>)}
      </div>
      <div className="bk-metodo-panel">
        <div className="bk-metodo-arte" key={pilar.id}>
          <Escenario h={{ ...pilar, color: "#64bbcb" }} />
        </div>
        <div className="bk-metodo-copy" aria-live="polite">
          <p className="bi-label">{pilar.name}</p>
          <h3>{pilar.title}</h3>
          <p>{pilar.text}</p>
          <a href={pilar.href}>{pilar.link} <ArrowUpRight size={17} aria-hidden="true"/></a>
        </div>
      </div>
    </div>
  </section>;
}
