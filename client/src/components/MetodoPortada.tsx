import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { EscenaAnimadaMetodo, type PilarMetodoId } from "./EscenaAnimadaMetodo";
import "./metodo-portada.css";

const pilares: readonly {
  id: PilarMetodoId;
  name: string;
  title: string;
  text: string;
  href: string;
  link: string;
}[] = [
  {
    id: "asincrono",
    name: "Aprendizaje asincrónico",
    title: "Un horario que cabe en su día.",
    text: "Tu hijo puede empezar Ciencias por la mañana, detenerse para entrenar y retomar por la tarde. Las lecciones están disponibles sin conectarse a clases en vivo.",
    href: "/colegio",
    link: "Conocer la jornada de estudio",
  },
  {
    id: "brujula",
    name: "Brújula™",
    title: "Una semana con dirección.",
    text: "Brújula organiza el estudio en bloques. Si el martes cambia el plan familiar, el estudiante puede reordenar su semana y ver cuándo retomar la asignatura pendiente.",
    href: "/como-funciona-brujula/",
    link: "Explorar Brújula",
  },
  {
    id: "together",
    name: "Together™",
    title: "Estudiar en compañía.",
    text: "Tu hijo entra a una sala de estudio silenciosa. Cada estudiante trabaja en su propia tarea y comparte ese tiempo de concentración con otros, sin cámara ni chat.",
    href: "/together",
    link: "Conocer la sala de estudio",
  },
  {
    id: "vortice",
    name: "Vórtice™",
    title: "El aula, por dentro.",
    text: "Vórtice es la plataforma del colegio. Al abrir un contenido, tu hijo encuentra la guía, las páginas del libro y los recursos para estudiar. Después puede practicar y comprobar lo aprendido.",
    href: "/vortice/demo",
    link: "Entrar al aula de muestra",
  },
  {
    id: "umbral",
    name: "Umbral™",
    title: "Avanzar al comprender.",
    text: "Al terminar un módulo, tu hijo comprueba lo que aprendió. Con un 70 % o más en la prueba final se abre el siguiente. Si necesita otro intento, puede volver al contenido y practicar.",
    href: "/como-funciona-umbral/",
    link: "Ver cómo funciona Umbral",
  },
];

const TOTAL = pilares.length;
const dos = (n: number) => String(n).padStart(2, "0");

function Panel({ pilar, i, activo }: { pilar: (typeof pilares)[number]; i: number; activo: boolean }) {
  return (
    <section className="bk-metodo-panel" id={`metodo-${pilar.id}`} aria-labelledby={`titulo-${pilar.id}`}>
      <div className="bk-metodo-arte">
        <EscenaAnimadaMetodo id={pilar.id} activo={activo} />
      </div>
      <div className="bk-metodo-copy">
        <p className="bi-label"><span className="bk-metodo-num">{dos(i + 1)}</span>{pilar.name}</p>
        <h3 id={`titulo-${pilar.id}`}>{pilar.title}</h3>
        <p>{pilar.text}</p>
        <a href={pilar.href}>{pilar.link} <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

/** Carrusel nativo: se pasa con flechas o deslizando, sin retener el desplazamiento de la página. */
export function MetodoPortada() {
  const pista = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(0);
  const reducir = !!useReducedMotion();
  const paso = () => (pista.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
  const mover = (d: number) => {
    const el = pista.current;
    if (!el) return;
    const siguiente = Math.max(0, Math.min(TOTAL - 1, activo + d));
    const tarjeta = el.children[siguiente] as HTMLElement | undefined;
    if (!tarjeta) return;
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    el.scrollTo({ left: Math.max(0, tarjeta.offsetLeft - pad), behavior: reducir ? "auto" : "smooth" });
    setActivo(siguiente);
  };
  const alDeslizar = () => {
    const el = pista.current;
    if (!el) return;
    // En pantallas anchas la última tarjeta no llega al borde izquierdo: manda el final del recorrido.
    const alFinal = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setActivo(alFinal ? TOTAL - 1 : Math.min(TOTAL - 1, Math.round(el.scrollLeft / Math.max(1, paso() + 16))));
  };
  return (
    <section className="bk-metodo bk-metodo-d" aria-labelledby="bk-metodo-title">
      <div className="bi-wrap bk-metodo-cabeza">
        <div>
          <p className="bi-label">El método Barkley</p>
          <h2 id="bk-metodo-title">Así se aprende en Barkley.</h2>
        </div>
        <div className="bk-metodo-paginador">
          <span className="bk-metodo-contador" aria-hidden="true"><strong>{dos(activo + 1)}</strong> / {dos(TOTAL)}</span>
          <button type="button" className="bk-metodo-flecha" aria-label="Pilar anterior" onClick={() => mover(-1)} disabled={activo === 0}><ArrowLeft size={18} /></button>
          <button type="button" className="bk-metodo-flecha" aria-label="Pilar siguiente" onClick={() => mover(1)} disabled={activo === TOTAL - 1}><ArrowRight size={18} /></button>
        </div>
      </div>
      <div ref={pista} className="bk-metodo-carrusel" onScroll={alDeslizar}>
        {pilares.map((p, i) => <Panel key={p.id} pilar={p} i={i} activo={i === activo} />)}
      </div>
    </section>
  );
}
