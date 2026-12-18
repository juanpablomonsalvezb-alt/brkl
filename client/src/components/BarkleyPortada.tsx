import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Check, Play } from "lucide-react";
import { irAFraccion, useScrollFijo } from "@/hooks/use-scroll-fijo";
import "./barkley-portada.css";

const pasos = [
  ["Explora", "¿Cuánto es un medio?", "El estudiante elige cuándo estudiar. Una explicación visual le muestra cómo dividir una figura en dos partes iguales."],
  ["Practica", "¿Y si la dividimos en cuatro?", "Al comparar las figuras, descubre que dos cuartos ocupan el mismo espacio que un medio. Puede volver a la explicación a su ritmo."],
  ["Comprueba", "¿Representan la misma cantidad?", "¿Qué fracción equivale a un medio?"],
];

export type AccionPortada = "explora_clase" | "consulta_arancel" | "abre_test" | "ver_plataforma";
export function BarkleyPortada({ medir }: { medir: (accion: AccionPortada) => void }) {
  const [paso, cambiar] = useState(0);
  const [respuesta, elegir] = useState("");
  const fija = useScrollFijo();
  const reducir = !!useReducedMotion();
  const escena = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: escena, offset: ["start start", "end end"] });

  // En escritorio, el paso lo decide el scroll: la sección queda fija y la lección avanza al bajar.
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!fija) return;
    const siguiente = Math.min(pasos.length - 1, Math.floor(p * pasos.length));
    if (siguiente !== paso) { cambiar(siguiente); elegir(""); }
  });

  const elegirPaso = (i: number) => {
    if (fija) irAFraccion(escena.current, (i + 0.5) / pasos.length, reducir);
    cambiar(i); elegir("");
  };

  return <>
    <section ref={escena} className="bk-clase-escena" data-fija={fija || undefined} id="clase-barkley" aria-labelledby="bk-ejemplo">
      <div className="bk-clase">
        <div className="bk-clase-texto">
          <p className="bk-etiqueta">El método en práctica  /  Matemática</p>
          <h2 id="bk-ejemplo">Una lección sobre fracciones</h2>
          <div className="bk-pasos">{pasos.map(([nombre], i) =>
            <button type="button" key={nombre} aria-pressed={i===paso} onClick={()=>elegirPaso(i)}>{i+1}. {nombre}</button>)}</div>
          <div className="bk-paso-cuerpo" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={paso} initial={reducir ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reducir ? undefined : { opacity: 0, y: -10 }} transition={{ duration: .28, ease: [0.22, 1, 0.36, 1] }}>
                <span className="bk-numero" aria-hidden="true">0{paso+1}</span>
                <h3>{pasos[paso][1]}</h3>
                <p>{pasos[paso][2]}</p>
                {paso === 2 && <>
                  <div className="bk-respuesta">{["1/4", "2/4", "3/4"].map(valor =>
                    <button type="button" key={valor} aria-pressed={respuesta===valor} onClick={()=>elegir(valor)}>{valor}</button>)}</div>
                  <p>{respuesta==="2/4" ? "¡Exacto! Dos de cuatro partes iguales cubren la mitad. Ya puedes avanzar." : respuesta ? "Vuelve a comparar las figuras. ¿Cuántas de las cuatro partes están coloreadas? Inténtalo otra vez." : "Elige una respuesta para comprobarlo."}</p>
                </>}
              </motion.div>
            </AnimatePresence>
          </div>
          <a className="bk-tour" href="#plataforma" onClick={() => medir("ver_plataforma")}><Play size={16}/> Conocer la plataforma</a>
        </div>
        <div className="bk-escena" aria-hidden="true">
          <div className="bk-libro">
            <div className="bk-hoja bk-izq"><small>FRACCIONES</small><span className="bk-disco"/>½</div>
            <div className="bk-hoja bk-der" key={paso}><small>0{paso+1} / 03</small>
              {paso===0 ? <><span className="bk-entero"/>1 entero</> : <><span className="bk-disco bk-cuartos"/>{paso===1 || respuesta!=="2/4" ? (paso===1 ? "2/4" : "?") : <strong><Check/> ½ = 2/4</strong>}</>}
            </div>
          </div>
          {fija && <div className="bk-riel" aria-hidden="true">{pasos.map((_, i) => <i key={i} data-activo={i <= paso || undefined} />)}</div>}
        </div>
      </div>
    </section>
  </>;
}
