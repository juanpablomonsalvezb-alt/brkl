import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Indica si conviene usar animaciones ligadas al scroll (secciones fijas).
 * Solo en escritorio con mouse, pantalla suficientemente alta y sin la
 * preferencia "reducir movimiento". En celular y tablet se usa la versión
 * nativa (deslizar con el dedo o apilado), que no secuestra el scroll.
 */
export function useScrollFijo() {
  const reducir = useReducedMotion();
  const [apto, setApto] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1000px) and (min-height: 620px) and (pointer: fine)");
    const actualizar = () => setApto(mq.matches);
    actualizar();
    mq.addEventListener("change", actualizar);
    return () => mq.removeEventListener("change", actualizar);
  }, []);
  return apto && !reducir;
}

/** Lleva el scroll de la ventana a una fracción (0 a 1) del recorrido de una sección fija. */
export function irAFraccion(seccion: HTMLElement | null, fraccion: number, reducir: boolean) {
  if (!seccion) return;
  const recorrido = seccion.offsetHeight - window.innerHeight;
  const top = seccion.getBoundingClientRect().top + window.scrollY + recorrido * fraccion;
  window.scrollTo({ top, behavior: reducir ? "auto" : "smooth" });
}
