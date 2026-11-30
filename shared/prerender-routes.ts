// Única fuente de rutas públicas del SPA que se prerenderizan y se sirven con
// HTML completo (a personas y a bots por igual). La usan script/prerender.ts,
// script/build.ts y api/index.ts. Al agregar una ruta acá, sumarla también a
// los rewrites de vercel.json hacia /api/handler.js.
export const PRERENDER_ROUTES = [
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
  "/tour-plataforma",
  "/privacidad",
  "/terminos",
  "/reembolso",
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
  "/blog/terminar-el-colegio-siendo-adulto": "blog/terminar-el-colegio-siendo-adulto/index.html",
};
