import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Calculator, PlayCircle, X } from "lucide-react";

/**
 * Barra superior minimalista de progreso de lectura (2px Electric Cyan)
 * + barra contextual flotante sobria al pasar el hero.
 * Respeta prefers-reduced-motion y nunca interfiere con SalesChatbot.
 */
export function MicroUXPremium({ mostrarBarraContextual = true }: { mostrarBarraContextual?: boolean }) {
  const reducir = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const escalaX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });
  const [visible, setVisible] = useState(false);
  const [cerrada, setCerrada] = useState(false);

  useEffect(() => {
    if (!mostrarBarraContextual) return;
    const onScroll = () => {
      const y = window.scrollY || 0;
      const fin = document.documentElement.scrollHeight - window.innerHeight - 260;
      setVisible(y > 640 && y < Math.max(800, fin));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mostrarBarraContextual]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg, #0284C7 0%, #38BDF8 100%)",
          transformOrigin: "0% 50%",
          scaleX: reducir ? scrollYProgress : escalaX,
          zIndex: 70,
          pointerEvents: "none",
        }}
      />

      {mostrarBarraContextual && (
        <AnimatePresence>
          {visible && !cerrada && (
            <motion.aside
              aria-label="Accesos rápidos"
              initial={reducir ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducir ? { opacity: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "fixed",
                left: 16,
                bottom: "calc(16px + var(--cta-bar, 0px) + env(safe-area-inset-bottom, 0px))",
                zIndex: 45,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 8px",
                borderRadius: 999,
                background: "rgba(10, 25, 47, 0.92)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(207, 220, 235, 0.22)",
                boxShadow: "0 14px 36px rgba(10, 25, 47, 0.32)",
                maxWidth: "calc(100vw - 88px)",
              }}
            >
              <a
                href="#simulador-plan"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 14px",
                  borderRadius: 999,
                  background: "#0284C7",
                  color: "#FFFFFF",
                  fontSize: 13,
                  fontWeight: 700,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                <Calculator size={14} aria-hidden="true" />
                Simular plan
              </a>
              <a
                href="/vortice/demo"
                className="hidden sm:inline-flex"
                style={{
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 13px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.1)",
                  color: "#FFFFFF",
                  fontSize: 13,
                  fontWeight: 600,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                <PlayCircle size={14} aria-hidden="true" />
                Probar Vórtice
              </a>
              <button
                type="button"
                onClick={() => setCerrada(true)}
                aria-label="Ocultar barra rápida"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 999,
                  border: "none",
                  background: "transparent",
                  color: "rgba(255,255,255,0.7)",
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <X size={14} />
              </button>
            </motion.aside>
          )}
        </AnimatePresence>
      )}
    </>
  );
}
