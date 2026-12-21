import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Transición ligera entre módulos (100 % GPU compositor: solo opacity + transform,
 * sin filter:blur ni listeners continuos de scroll que traben el desplazamiento).
 * Una vez visible en pantalla (viewport once:true), no consume recursos adicionales.
 */
export function TransicionModulo({
  children,
  conDestello = true,
}: {
  children: ReactNode;
  conDestello?: boolean;
}) {
  const reducir = useReducedMotion();

  if (reducir) {
    return <div>{children}</div>;
  }

  return (
    <div style={{ position: "relative" }}>
      {conDestello && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: "10%",
            right: "10%",
            height: 2,
            borderRadius: 999,
            background: "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.65) 35%, rgba(2,132,199,0.85) 50%, rgba(56,189,248,0.65) 65%, transparent 100%)",
            opacity: 0.55,
            zIndex: 5,
            pointerEvents: "none",
          }}
        />
      )}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.04 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
