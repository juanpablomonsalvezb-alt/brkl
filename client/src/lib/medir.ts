import type { insertFunnelEventSchema } from "@shared/schema";
import type { z } from "zod";

type Paso = z.infer<typeof insertFunnelEventSchema>["step"];

/**
 * Medición del embudo. Anónima: el id vive en sessionStorage (se borra al cerrar
 * la pestaña), no hay cookies ni datos personales, así que no requiere banner de
 * consentimiento. Si la medición falla, no pasa nada: nunca debe romper la página.
 */
export function medir(step: Paso) {
  try {
    let sid = sessionStorage.getItem("bk_sid");
    if (!sid) {
      sid = Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem("bk_sid", sid);
    }
    // Solo el dominio de origen, nunca la URL completa de donde viene.
    let source = "directo";
    if (document.referrer) {
      try {
        const h = new URL(document.referrer).hostname;
        source = h.includes(location.hostname) ? "interno" : h;
      } catch { /* referrer malformado: queda como directo */ }
    }
    const body = JSON.stringify({ step, path: location.pathname, source, sessionId: sid });
    // sendBeacon sobrevive a que el usuario cierre la pestaña justo después.
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
  } catch { /* la medición jamás debe interrumpir la página */ }
}

/** Para pasos que interesa contar una vez por sesión, como llegar a una página. */
export function medirUnaVez(step: Paso) {
  try {
    if (sessionStorage.getItem(`bk_${step}`)) return;
    sessionStorage.setItem(`bk_${step}`, "1");
  } catch { return; }
  medir(step);
}
