import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import os from "node:os";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import { metaImagesPlugin } from "./vite-plugin-meta-images";

/**
 * Solo en desarrollo local (`vite dev`): sirve un PDF de prueba desde ~/Downloads/7ºbasico/
 * con soporte real de HTTP Range Requests (206 Partial Content) para probar VisorLibro sin
 * guardar PDFs pesados en el repositorio. No tiene ningún efecto en `vite build`.
 */
function devLocalMineducPdfPlugin(): Plugin {
  const dir7b = path.join(os.homedir(), "Downloads", "7ºbasico");
  return {
    name: "dev-local-mineduc-pdf",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__dev_pdf__", (req, res, next) => {
        const clean = (req.url ?? "").split("?")[0].replace(/^\/+/, "");
        if (!/^[A-Z0-9_-]+\.pdf$/i.test(clean)) return next();
        const filePath = path.join(dir7b, clean);
        if (!fs.existsSync(filePath)) {
          res.statusCode = 404;
          res.end("PDF local de desarrollo no encontrado");
          return;
        }
        const stat = fs.statSync(filePath);
        const total = stat.size;
        const range = req.headers.range;
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Accept-Ranges", "bytes");
        res.setHeader("Cache-Control", "no-store");
        if (range) {
          const match = /bytes=(\d*)-(\d*)/.exec(range);
          const start = match?.[1] ? parseInt(match[1], 10) : 0;
          const end = match?.[2] ? Math.min(parseInt(match[2], 10), total - 1) : Math.min(start + 131071, total - 1);
          if (start >= total || end < start) {
            res.statusCode = 416;
            res.setHeader("Content-Range", `bytes */${total}`);
            res.end();
            return;
          }
          res.statusCode = 206;
          res.setHeader("Content-Range", `bytes ${start}-${end}/${total}`);
          res.setHeader("Content-Length", String(end - start + 1));
          fs.createReadStream(filePath, { start, end }).pipe(res);
          return;
        }
        res.statusCode = 200;
        res.setHeader("Content-Length", String(total));
        fs.createReadStream(filePath).pipe(res);
      });
    },
  };
}

export default defineConfig({
  plugins: [
    devLocalMineducPdfPlugin(),
    react(),
    // runtimeErrorOverlay(), // Temporalmente deshabilitado - podría estar causando el error
    tailwindcss(),
    // metaImagesPlugin(), // Temporalmente deshabilitado para debug
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  css: {
    postcss: {
      plugins: [],
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Vendors estables en chunks propios: cachean entre deploys aunque
        // cambie el código de la app, y reducen el chunk inicial.
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          // clsx caía dentro de "charts" y la portada bajaba recharts entero sin usarlo.
          if (id.includes("/clsx/")) return "react";
          if (id.includes("/react/") || id.includes("/react-dom/") || id.includes("/scheduler/")) return "react";
          if (id.includes("/framer-motion/") || id.includes("/motion-dom/")) return "motion";
          if (id.includes("/lucide-react/")) return "icons";
          if (id.includes("/recharts/") || id.includes("/d3-")) return "charts";
          if (id.includes("/@radix-ui/")) return "radix";
          if (id.includes("/@tanstack/")) return "query";
          if (id.includes("/date-fns/")) return "dates";
          if (id.includes("/lodash/")) return "lodash";
        },
      },
    },
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      allow: [
        path.resolve(import.meta.dirname),
        ...(fs.existsSync(path.resolve(import.meta.dirname, "node_modules"))
          ? [fs.realpathSync(path.resolve(import.meta.dirname, "node_modules"))]
          : []),
      ],
      deny: ["**/.*"],
    },
  },
});
