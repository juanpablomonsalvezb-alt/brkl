import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Filtro óptico de transición al bajar de un módulo a otro:
 * - En escritorio (>= 768px): foco óptico (blur 7px → 0px), profundidad (scale 0.975 → 1)
 *   y barrido luminoso Electric Cyan completándose rápido antes de llegar al centro.
 * - En móvil (< 768px, tráfico Instagram/TikTok): sin desenfoque (nítido al instante)
 *   con elevación suave y destello Electric Cyan para máxima fluidez al deslizar rápido.
 */
export function TransicionModulo({
  children,
  conDestello = true,
}: {
  children: ReactNode;
  conDestello?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducir = useReducedMotion();
  const [esMovil, setEsMovil] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const actualizar = () => setEsMovil(mq.matches);
    actualizar();
    mq.addEventListener("change", actualizar);
    return () => mq.removeEventListener("change", actualizar);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: esMovil ? ["start 98%", "start 78%"] : ["start 98%", "start 64%"],
  });

  const progreso = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.25,
  });

  const opacity = useTransform(progreso, [0, 0.7, 1], [esMovil ? 0.78 : 0.55, 0.97, 1]);
  const y = useTransform(progreso, [0, 1], [esMovil ? 20 : 36, 0]);
  const scale = useTransform(progreso, [0, 1], [esMovil ? 0.988 : 0.975, 1]);
  const filter = useTransform(
    progreso,
    [0, 0.6, 1],
    esMovil
      ? ["none", "none", "none"]
      : ["blur(7px) saturate(0.9)", "blur(1.5px) saturate(0.97)", "blur(0px) saturate(1)"],
  );
  const destelloScaleX = useTransform(progreso, [0.1, 0.85, 1], [0.2, 1, 0.75]);
  const destelloOpacity = useTransform(progreso, [0, 0.45, 0.9, 1], [0, 0.9, 0.4, 0.14]);

  if (reducir) {
    return <div>{children}</div>;
  }

  return (
    <div ref={ref} style={{ position: "relative", overflowX: "clip" }}>
      {conDestello && (
        <motion.div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: "8%",
            right: "8%",
            height: 2,
            borderRadius: 999,
            background: "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.85) 35%, rgba(2,132,199,1) 50%, rgba(56,189,248,0.85) 65%, transparent 100%)",
            boxShadow: "0 0 18px 1px rgba(2,132,199,0.4)",
            scaleX: destelloScaleX,
            opacity: destelloOpacity,
            transformOrigin: "center",
            zIndex: 15,
            pointerEvents: "none",
          }}
        />
      )}
      <motion.div
        style={{
          opacity,
          y,
          scale,
          filter: esMovil ? undefined : filter,
          transformOrigin: "50% 0%",
          willChange: esMovil ? "transform, opacity" : "transform, opacity, filter",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
