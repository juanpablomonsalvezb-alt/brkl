import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import { metaImagesPlugin } from "./vite-plugin-meta-images";

export default defineConfig({
  plugins: [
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
      deny: ["**/.*"],
    },
  },
});
