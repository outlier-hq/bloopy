import { Suspense, lazy, useEffect } from "react";

import { SkipLink } from "@/components/ui/skip-link";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

import { SiteHeader } from "./components/site-header.tsx";
import { pageTitle } from "./docs/titles.ts";
import { usePath } from "./lib/router.tsx";
import { SettingsProvider } from "./lib/settings.tsx";
import { DemoPage } from "./pages/demo.tsx";
import { HomePage } from "./pages/home.tsx";
import { NotFoundPage } from "./pages/not-found.tsx";

/*
 * These pages load on their own, so the main bundle stays small: the docs carry the text of every
 * component page, and the theme editor the registry data.
 */
const BlocksPage = lazy(async () => {
  const { BlocksPage: Page } = await import("./pages/blocks.tsx");

  return { default: Page };
});

const ChangelogPage = lazy(async () => {
  const { ChangelogPage: Page } = await import("./pages/changelog.tsx");

  return { default: Page };
});

const DocsPage = lazy(async () => {
  const { DocsPage: Page } = await import("./pages/docs.tsx");

  return { default: Page };
});

const ThemesPage = lazy(async () => await import("./pages/themes.tsx"));

const Page = () => {
  const path = usePath();

  // The HTML file of each route has the same title (see vite.config.ts). Set it again on each move.
  useEffect(() => {
    document.title = pageTitle(path);
  }, [path]);

  if (path === "/demo") {
    return <DemoPage />;
  }

  if (path === "/themes") {
    return <ThemesPage />;
  }

  if (path === "/blocks") {
    return <BlocksPage />;
  }

  if (path === "/changelog") {
    return <ChangelogPage />;
  }

  if (path === "/docs") {
    return <DocsPage slug="getting-started" />;
  }

  // An unknown docs page shows its own "not found", next to the docs navigation.
  if (path.startsWith("/docs/")) {
    return <DocsPage slug={path.slice("/docs/".length)} />;
  }

  return path === "/" ? <HomePage /> : <NotFoundPage />;
};

/** The Bloopy site: the landing page, the docs, the block packs, the theme editor, the changelog, and the demo app. */
export const App = () => (
  <SettingsProvider>
    <TooltipProvider>
      {/* The site's own text stays English, whatever language the demos speak. */}
      <SkipLink>Skip to content</SkipLink>
      <SiteHeader />
      <Suspense>
        <Page />
      </Suspense>
      <Toaster />
    </TooltipProvider>
  </SettingsProvider>
);
