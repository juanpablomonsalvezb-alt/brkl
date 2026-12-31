import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { ESTATICOS_CON_VIGENCIA, PRERENDER_ROUTES, aligerarSnapshot, assetsTrasPintado, esRutaSpa, limpiarFallback, snapshotFile } from "../shared/prerender-routes";
import { matriculaGratisVigente, vencerMatriculaGratis } from "../shared/precios";

const ASSET_TAG = /<(?:script|link)\b[^>]*["']\/assets\/[^>]*>(?:\s*<\/script>)?/gi;
const HEAD = /(<head[^>]*>)([\s\S]*?)(<\/head>)/i;

const REDIRECCIONES_EXACTAS: Record<string, { destino: string; permanente: boolean }> = {
  "/blog/terminar-el-colegio-siendo-adulto": { destino: "/guia-examenes-libres/", permanente: true },
  "/tour-plataforma": { destino: "/asi-esta-construido", permanente: false },
  "/colegio-online-arica": { destino: "/colegio-online-chile/#arica", permanente: true },
  "/colegio-online-antofagasta": { destino: "/colegio-online-chile/#antofagasta-ciudad", permanente: true },
  "/colegio-online-coquimbo": { destino: "/colegio-online-chile/#coquimbo-ciudad", permanente: true },
  "/colegio-online-la-serena": { destino: "/colegio-online-chile/#la-serena", permanente: true },
  "/colegio-online-valparaiso": { destino: "/colegio-online-chile/#valparaiso-ciudad", permanente: true },
  "/colegio-online-vina-del-mar": { destino: "/colegio-online-chile/#vina-del-mar", permanente: true },
  "/colegio-online-santiago": { destino: "/colegio-online-chile/#santiago", permanente: true },
  "/colegio-online-puente-alto": { destino: "/colegio-online-chile/#puente-alto", permanente: true },
  "/colegio-online-maipu": { destino: "/colegio-online-chile/#maipu", permanente: true },
  "/colegio-online-la-florida": { destino: "/colegio-online-chile/#la-florida", permanente: true },
  "/colegio-online-las-condes": { destino: "/colegio-online-chile/#las-condes", permanente: true },
  "/colegio-online-san-bernardo": { destino: "/colegio-online-chile/#san-bernardo", permanente: true },
  "/colegio-online-penalolen": { destino: "/colegio-online-chile/#penalolen", permanente: true },
  "/colegio-online-pudahuel": { destino: "/colegio-online-chile/#pudahuel", permanente: true },
  "/colegio-online-quilicura": { destino: "/colegio-online-chile/#quilicura", permanente: true },
  "/colegio-online-rancagua": { destino: "/colegio-online-chile/#rancagua", permanente: true },
  "/colegio-online-talca": { destino: "/colegio-online-chile/#talca", permanente: true },
  "/colegio-online-concepcion": { destino: "/colegio-online-chile/#concepcion", permanente: true },
  "/colegio-online-temuco": { destino: "/colegio-online-chile/#temuco", permanente: true },
  "/colegio-online-puerto-montt": { destino: "/colegio-online-chile/#puerto-montt", permanente: true },
  "/adaptativo": { destino: "/neurodivergentes", permanente: true },
  "/blog/clase-sincrónica-vs-asincrónica": { destino: "/blog/clase-sincronica-vs-asincronica/", permanente: true },
  "/blog/clase-sincronica-vs-asincrónica": { destino: "/blog/clase-sincronica-vs-asincronica/", permanente: true },
};

function contenidoDeRoot(snapshot: string): string | null {
  const marcadorInicio = '<div id="root">';
  const inicio = snapshot.indexOf(marcadorInicio);
  if (inicio === -1) return null;
  const desde = inicio + marcadorInicio.length;
  let profundidad = 1;
  let i = desde;
  while (i < snapshot.length) {
    const abre = snapshot.indexOf("<div", i);
    const cierra = snapshot.indexOf("</div>", i);
    if (cierra === -1) return null;
    if (abre !== -1 && abre < cierra) {
      profundidad++;
      i = abre + 4;
    } else {
      profundidad--;
      if (profundidad === 0) return snapshot.slice(desde, cierra);
      i = cierra + 6;
    }
  }
  return null;
}

function componer(shell: string, snapshot: string): string {
  const marcadorVacio = '<div id="root"></div>';
  const headShell = shell.match(HEAD);
  const headSnap = snapshot.match(HEAD);
  const contenido = contenidoDeRoot(snapshot);
  if (!headShell || !headSnap || contenido === null || !shell.includes(marcadorVacio)) return shell;

  const assets = headShell[2].match(ASSET_TAG) ?? [];
  const head = headSnap[2].replace(ASSET_TAG, "") + assetsTrasPintado(assets);
  const lang = snapshot.match(/<html[^>]*\blang="([^"]+)"/i)?.[1];
  const conLang = lang ? shell.replace(/(<html[^>]*\blang=")[^"]*(")/i, (_m, a, b) => `${a}${lang}${b}`) : shell;
  return conLang
    .replace(HEAD, (_m, abre, _h, cierra) => `${abre}${head}${cierra}`)
    .replace(marcadorVacio, () => `<div id="root">${contenido}</div>`);
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // 1. Redirección canónica de host (apex -> www) y redirecciones SEO de vercel.json
  app.use((req, res, next) => {
    const host = (req.hostname || "").toLowerCase();
    if (host === "barkleyinstituto.cl" || host === "brkl.vercel.app") {
      return res.redirect(301, `https://www.barkleyinstituto.cl${req.originalUrl}`);
    }
    let ruta = req.path;
    try {
      ruta = decodeURIComponent(ruta);
    } catch {
      // mantener req.path si la URI viene malformada
    }
    const sinSlash = ruta.length > 1 && ruta.endsWith("/") ? ruta.slice(0, -1) : ruta;
    const redir = REDIRECCIONES_EXACTAS[sinSlash];
    if (redir) {
      return res.redirect(redir.permanente ? 301 : 302, redir.destino);
    }
    return next();
  });

  // 2. Snapshots prerenderizados SEO + /llms.txt (misma paridad que Vercel api/index.ts)
  const shellPath = path.resolve(distPath, "index.html");
  const spaShellHtml = fs.existsSync(shellPath) ? fs.readFileSync(shellPath, "utf-8") : "";
  const prerenderDir = path.resolve(distPath, "prerendered");

  for (const ruta of PRERENDER_ROUTES) {
    const archivo = path.resolve(prerenderDir, snapshotFile(ruta));
    if (!fs.existsSync(archivo) || !spaShellHtml) continue;
    const html = componer(spaShellHtml, aligerarSnapshot(fs.readFileSync(archivo, "utf-8")));
    const vencido = vencerMatriculaGratis(html, Number.POSITIVE_INFINITY);
    app.get(ruta, (_req, res) => {
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Speculation-Rules", '"/speculation-rules.json"');
      res.type("html").send(matriculaGratisVigente() ? html : vencido);
    });
  }

  for (const [ruta, archivoRel] of Object.entries(ESTATICOS_CON_VIGENCIA)) {
    const archivo = path.resolve(distPath, archivoRel);
    if (!fs.existsSync(archivo)) continue;
    const texto = fs.readFileSync(archivo, "utf-8");
    const vencido = vencerMatriculaGratis(texto, Number.POSITIVE_INFINITY);
    app.get(ruta, (_req, res) => {
      res.setHeader("Cache-Control", "no-cache");
      res.type(ruta.endsWith(".txt") ? "text/plain; charset=utf-8" : "html")
        .send(matriculaGratisVigente() ? texto : vencido);
    });
  }

  // 3. Estáticos con cabeceras de caché optimizadas para Cloudflare CDN
  app.use(
    express.static(distPath, {
      setHeaders(res, filePath) {
        const rel = "/" + path.relative(distPath, filePath).replace(/\\/g, "/");
        if (rel.startsWith("/assets/")) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        } else if (rel.startsWith("/images/") || rel.startsWith("/videos/") || rel.startsWith("/logos/")) {
          res.setHeader("Cache-Control", "public, max-age=604800, stale-while-revalidate=2592000");
        } else if (rel === "/speculation-rules.json") {
          res.setHeader("Content-Type", "application/speculationrules+json");
          res.setHeader("Cache-Control", "public, max-age=3600");
        } else if (rel.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-cache");
          res.setHeader("Speculation-Rules", '"/speculation-rules.json"');
        }
      },
    }),
  );

  // 4. Fallback SPA. Una ruta inexistente responde 404 real (con 200, Google la trata como soft 404);
  // la persona igual ve la página "no encontrada" que pinta el SPA.
  const fallback = limpiarFallback(spaShellHtml);
  app.use("/{*path}", (req, res) => {
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Speculation-Rules", '"/speculation-rules.json"');
    res.status(esRutaSpa(req.baseUrl || "/") ? 200 : 404).type("html").send(fallback);
  });
}
