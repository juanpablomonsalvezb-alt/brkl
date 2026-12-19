import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Filtro óptico de transición al bajar de un módulo a otro:
 * desenfoque suave de entrada (blur 10px → 0px), profundidad (scale 0.965 → 1)
 * y barrido luminoso Electric Cyan en el horizonte superior del módulo.
 *
 * No usar envolviendo secciones con position:sticky interno (como MetodoPortada),
 * porque transform/filter en un ancestro rompe sticky.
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
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 36%"],
  });

  const progreso = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.35,
  });

  const opacity = useTransform(progreso, [0, 0.75, 1], [0.48, 0.95, 1]);
  const y = useTransform(progreso, [0, 1], [44, 0]);
  const scale = useTransform(progreso, [0, 1], [0.968, 1]);
  const filter = useTransform(
    progreso,
    [0, 0.65, 1],
    ["blur(9px) saturate(0.86)", "blur(2px) saturate(0.96)", "blur(0px) saturate(1)"],
  );
  const destelloScaleX = useTransform(progreso, [0.15, 0.85, 1], [0.15, 1, 0.7]);
  const destelloOpacity = useTransform(progreso, [0, 0.45, 0.9, 1], [0, 0.95, 0.45, 0.15]);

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
            boxShadow: "0 0 22px 2px rgba(2,132,199,0.45)",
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
          filter,
          transformOrigin: "50% 0%",
          willChange: "transform, opacity, filter",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
