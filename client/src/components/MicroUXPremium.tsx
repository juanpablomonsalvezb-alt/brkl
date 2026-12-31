import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Línea superior de progreso de lectura. Los accesos fijos viven en BarraInscripcion (Home.tsx). */
export function MicroUXPremium() {
  const reducir = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const escalaX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed", top: 0, left: 0, right: 0, height: 3, zIndex: 70, pointerEvents: "none",
        background: "linear-gradient(90deg, #0284C7 0%, #38BDF8 100%)",
        transformOrigin: "0% 50%", scaleX: reducir ? scrollYProgress : escalaX,
      }}
    />
  );
}
