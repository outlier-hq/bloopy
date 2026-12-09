import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";
import type { Plugin } from "vite-plus";

import uiPackage from "../../packages/ui/package.json" with { type: "json" };
import { routes } from "./src/docs/nav.ts";

// The production URL. The site and the registry build both read it.
const siteUrl = new URL(
  process.env.BLOOPY_URL ?? "https://outlier-hq.github.io/bloopy"
);

const ui = path.resolve(import.meta.dirname, "../../packages/ui/src");

// The released version of @bloopy/ui. The site shows it, so it never falls behind a release.
const { version } = uiPackage;

/*
 * GitHub Pages serves static files only. Copy index.html to each route, so deep links load with
 * status 200, and to 404.html for any other path.
 */
const routePages = (): Plugin => ({
  apply: "build",
  closeBundle() {
    const dist = path.resolve(import.meta.dirname, "dist");
    const index = path.join(dist, "index.html");

    for (const route of routes.filter((entry) => entry !== "/")) {
      mkdirSync(path.join(dist, route), { recursive: true });
      copyFileSync(index, path.join(dist, route, "index.html"));
    }

    copyFileSync(index, path.join(dist, "404.html"));
  },
  name: "bloopy-route-pages",
});

export default defineConfig(({ command }) => ({
  // Demos load with their page (see demo-frame.tsx). Warn if the main bundle grows past this.
  build: { chunkSizeWarningLimit: 800 },
  base: command === "build" ? `${siteUrl.pathname.replace(/\/$/u, "")}/` : "/",
  define: {
    __SITE_URL__: JSON.stringify(siteUrl.href.replace(/\/$/u, "")),
    __BLOOPY_VERSION__: JSON.stringify(version),
  },
  plugins: [react(), tailwindcss(), routePages()],
  resolve: {
    // Demos import Bloopy the way an app does after `shadcn add`.
    alias: {
      "@/components/ui": path.join(ui, "components"),
      // Blocks install next to components/ui. This entry comes second, so ui imports match first.
      "@/components": path.join(ui, "blocks"),
      "@/hooks/use-press": path.join(ui, "lib/use-press.ts"),
      "@/lib/feedback": path.join(ui, "lib/feedback.tsx"),
      "@/lib/utils": path.join(ui, "lib/cn.ts"),
    },
  },
}));
