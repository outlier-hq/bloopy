import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";
import type { Plugin } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";

import uiPackage from "../../packages/ui/package.json" with { type: "json" };
import { componentDocs } from "./src/docs/components.ts";
import { routes } from "./src/docs/nav.ts";
import { pageMeta } from "./src/docs/pages.ts";
import { notForBySlug, parsePicks } from "./src/docs/pickers.ts";

// The production URL. The site and the registry build both read it.
const siteUrl = new URL(
  process.env.BLOOPY_URL ?? "https://outlier-hq.github.io/bloopy"
);

const ui = path.resolve(import.meta.dirname, "../../packages/ui/src");

// The released version of @bloopy/ui. The site shows it, so it never falls behind a release.
const { version } = uiPackage;

/* The site URL without the trailing slash, for absolute links in the head. */
const site = siteUrl.href.replace(/\/$/u, "");

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

/* index.html marks where the head of each page goes. */
const headMarker = "<!-- bloopy:page-head -->";

/*
 * The title, description, and link preview of a page. A chat app or a search engine reads them
 * without running JavaScript, so a shared docs link shows that page, not the home page. A path
 * that is not a route gets the not-found title and stays out of search results.
 */
const pageHead = (route: string) => {
  const { title, description } = pageMeta(route);
  const known = routes.includes(route);
  // GitHub Pages serves each route from a folder, so the URL it answers without a redirect ends in a slash.
  // /docs shows the first guide, so it points search engines there.
  const canonical = route === "/docs" ? "/docs/getting-started" : route;
  const url = `${site}${canonical === "/" ? "" : canonical}/`;

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    known
      ? `<link rel="canonical" href="${url}" />`
      : '<meta name="robots" content="noindex" />',
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    ...(known ? [`<meta property="og:url" content="${url}" />`] : []),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Bloopy" />',
    `<meta property="og:image" content="${site}/og.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Bloop, the Bloopy mascot, next to the words: UI that feels good to press." />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<link rel="alternate" type="application/rss+xml" title="Bloopy changelog" href="${site}/changelog.xml" />`,
  ].join("\n    ");
};

/* The latin files of the two fonts. Every page shows them above the fold. */
const preloadFonts =
  /^assets\/(?:fredoka|nunito)-latin-wght-normal-[\w-]+\.woff2$/u;

/*
 * GitHub Pages serves static files only. Write index.html for each route, with the head of that
 * page, so deep links load with status 200 and unfurl as that page. 404.html serves any other path.
 *
 * The fonts load from the CSS, which asks for them only once the app renders text. Preload the two
 * that every page uses, so they arrive with the JavaScript instead of after it.
 */
const routePages = (): Plugin => {
  let build = false;

  return {
    closeBundle() {
      if (!build) {
        return;
      }

      const dist = path.resolve(import.meta.dirname, "dist");
      const index = readFileSync(path.join(dist, "index.html"), "utf-8");

      if (!index.includes(headMarker)) {
        throw new Error(`index.html has no ${headMarker}.`);
      }

      for (const route of routes) {
        mkdirSync(path.join(dist, route), { recursive: true });
        writeFileSync(
          path.join(dist, route, "index.html"),
          index.replace(headMarker, pageHead(route))
        );
      }

      writeFileSync(
        path.join(dist, "404.html"),
        index.replace(headMarker, pageHead("/404"))
      );
    },
    configResolved(config) {
      build = config.command === "build";
    },
    name: "bloopy-route-pages",
    transformIndexHtml: {
      handler(html, context) {
        // The dev server writes the head of the page it serves. The build writes each one in closeBundle.
        if (context.server !== undefined) {
          const route = (context.originalUrl ?? "/").split(/[?#]/u)[0] ?? "/";

          return html.replace(
            headMarker,
            pageHead(route.replace(/(?<=.)\/$/u, ""))
          );
        }

        return Object.values(context.bundle ?? {})
          .filter((file) => preloadFonts.test(file.fileName))
          .map((file) => ({
            attrs: {
              as: "font",
              crossorigin: "",
              href: `${siteUrl.pathname.replace(/\/$/u, "")}/${file.fileName}`,
              rel: "preload",
              type: "font/woff2",
            },
            injectTo: "head" as const,
            tag: "link",
          }));
      },
      order: "post",
    },
  };
};

/*
 * `virtual:component-docs` maps each component page to a loader for its own text, so a docs page
 * downloads its text and not the text of every component. The text stays in src/docs/components.ts
 * and in the "Pick the right component" table of DESIGN.md. See src/env.d.ts for the types.
 */
const componentPages = (): Plugin => {
  const id = "virtual:component-docs";
  const design = path.resolve(import.meta.dirname, "../../DESIGN.md");

  return {
    load(resolved) {
      if (resolved === `\0${id}`) {
        const entries = [...componentDocs.keys()].map(
          (slug) => `["${slug}", () => import("${id}/${slug}")]`
        );

        return `export const componentPages = new Map([${entries.join(",")}]);`;
      }

      if (!resolved.startsWith(`\0${id}/`)) {
        return null;
      }

      this.addWatchFile(design);

      const slug = resolved.slice(`\0${id}/`.length);
      const picks = parsePicks(readFileSync(design, "utf-8"));

      return `export default ${JSON.stringify({
        doc: componentDocs.get(slug),
        picks: notForBySlug(picks, componentDocs).get(slug) ?? [],
      })}`;
    },
    name: "bloopy-component-docs",
    resolveId: (source) =>
      source === id || source.startsWith(`${id}/`) ? `\0${source}` : null,
  };
};

/*
 * The browser tests (see docs/engineering/browser-tests.md). They run in Chromium through
 * Playwright, with reduced motion and a fixed locale and time zone, so pages render the same on
 * every run.
 */
const browser = () => ({
  enabled: true,
  headless: true,
  instances: [{ browser: "chromium" as const }],
  provider: playwright({
    contextOptions: {
      locale: "en-US",
      reducedMotion: "reduce",
      timezoneId: "UTC",
    },
  }),
  viewport: { height: 900, width: 1280 },
});

export default defineConfig(({ command }) => ({
  // Demos load with their page (see demo-frame.tsx). Warn if the main bundle grows past this.
  build: { chunkSizeWarningLimit: 800 },
  base: command === "build" ? `${siteUrl.pathname.replace(/\/$/u, "")}/` : "/",
  define: {
    __SITE_URL__: JSON.stringify(siteUrl.href.replace(/\/$/u, "")),
    __BLOOPY_VERSION__: JSON.stringify(version),
    // The Blocks page shows previews and a Buy button only when these are set. See ADR-0018.
    __BLOOPY_BLOCKS_URL__: JSON.stringify(
      (process.env.BLOOPY_BLOCKS_URL ?? "").replace(/\/$/u, "")
    ),
    __BLOOPY_CHECKOUT_URL__: JSON.stringify(
      process.env.BLOOPY_CHECKOUT_URL ?? ""
    ),
  },
  plugins: [react(), tailwindcss(), componentPages(), routePages()],
  test: {
    projects: [
      {
        extends: true,
        test: {
          browser: {
            ...browser(),
            // Most phone users are on iOS Safari, which uses WebKit. Screenshots stay on Chromium.
            instances: [
              { browser: "chromium" as const },
              { browser: "webkit" as const },
            ],
          },
          include: ["tests/a11y.test.tsx", "tests/search.test.tsx"],
          name: "a11y",
        },
      },
      {
        extends: true,
        test: {
          browser: {
            ...browser(),
            expect: {
              // Any changed pixel fails, because the reference images come from the same image
              // as CI. Playwright ends the animations that end, and stops the ones that loop.
              toMatchScreenshot: {
                screenshotOptions: { animations: "disabled" as const },
              },
            },
          },
          include: ["tests/visual.test.tsx"],
          name: "visual",
        },
      },
    ],
  },
  resolve: {
    // Demos import Bloopy the way an app does after `shadcn add`.
    alias: {
      "@/components/ui": path.join(ui, "components"),
      // Blocks install next to components/ui. This entry comes second, so ui imports match first.
      "@/components": path.join(ui, "blocks"),
      "@/hooks/use-press": path.join(ui, "lib/use-press.ts"),
      "@/lib/feedback": path.join(ui, "lib/feedback.tsx"),
      "@/lib/locale": path.join(ui, "lib/locale.tsx"),
      "@/lib/locales": path.join(ui, "locales"),
      "@/lib/utils": path.join(ui, "lib/cn.ts"),
    },
  },
}));
