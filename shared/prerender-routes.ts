// Única fuente de rutas públicas del SPA que se prerenderizan y se sirven con
// HTML completo (a personas y a bots por igual). La usan script/prerender.ts,
// script/build.ts y api/index.ts. Al agregar una ruta acá, sumarla también a
// los rewrites de vercel.json hacia /api/handler.js.
export const PRERENDER_ROUTES = [
  "/colegio", "/formacion", "/familias", "/admision",
  "/",
  "/sin-limites",
  "/neurodivergentes",
  "/adulto-acompanante",
  "/asi-esta-construido",
  "/todo-incluido",
  "/herramientas-de-estudio",
  "/preguntas-frecuentes",
  "/examenes-libres-y-resultados",
  "/por-que-barkley",
  "/prepara-tus-examenes",
  "/together",
  "/electivos",
  "/privacidad",
  "/terminos",
  "/reembolso",
  "/mallas",
  "/en",
  "/en/support",
] as const;

export const SITE_URL = "https://www.barkleyinstituto.cl";

export function snapshotFile(route: string): string {
  return route === "/" ? "index.html" : `${route.slice(1)}.html`;
}

// Archivos estáticos que sirve la función para que su texto pueda vencer (ruta → archivo en dist/public).
// En Vercel se borran de dist/public: un estático tiene prioridad sobre el rewrite de vercel.json.
export const ESTATICOS_CON_VIGENCIA: Record<string, string> = {
  "/llms.txt": "llms.txt",
};

/** Shell del SPA sin la identidad de la portada (canónica, og:url, FAQ): sirve a rutas privadas y al 404. */
export function limpiarFallback(html: string): string {
  return html
    // El shell es estático: no puede vencer solo, así que no anuncia el plazo de la matrícula gratis.
    .replace(/ \(gratis hasta el 31 de diciembre\)/g, "")
    .replace(/\s*<link rel="canonical"[^>]*>/i, "")
    .replace(/\s*<meta property="og:url"[^>]*>/i, "")
    .replace(/\s*<link rel="preload" as="image"[^>]*>/gi, "")
    .replace(/\s*<script type="application\/ld\+json"[^>]*>(?:(?!<\/script>)[\s\S])*?"FAQPage"[\s\S]*?<\/script>/gi, "");
}

// Rutas del SPA que no se prerenderizan. Lo que no esté acá ni en PRERENDER_ROUTES responde 404.
// script/rutas-404.check.ts falla si una ruta de client/src/App.tsx queda fuera.
const RUTA_SPA = /^\/(?:(?:familia|tutor|admin\/evaluaciones-perfil)|(?:dashboard|course|drive-sync|textbook-config|textbook-config-new|reservations|plan-settings|level-plan-settings|planes-2026|barkley-admin|evaluation-links-admin|gemini-copilots-admin|faq-admin|paes-admin|reservations-admin|academic-copilot|payment-result|plataforma|together|asi-trabajamos|vortice)(?:\/.*)?)\/?$/i;

export function esRutaSpa(ruta: string): boolean {
  const sinSlash = ruta.length > 1 ? ruta.replace(/\/$/, "") : ruta;
  return RUTA_SPA.test(ruta) || (PRERENDER_ROUTES as readonly string[]).includes(sinSlash.toLowerCase());
}
