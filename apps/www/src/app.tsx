import { Suspense, lazy } from "react";

import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

import { SiteHeader } from "./components/site-header.tsx";
import { usePath } from "./lib/router.tsx";
import { SettingsProvider } from "./lib/settings.tsx";
import { ChangelogPage } from "./pages/changelog.tsx";
import { DemoPage } from "./pages/demo.tsx";
import { DocsPage } from "./pages/docs.tsx";
import { HomePage } from "./pages/home.tsx";

// The theme editor is the only page that needs the registry data, so it loads on its own.
const ThemesPage = lazy(async () => await import("./pages/themes.tsx"));

const Page = () => {
  const path = usePath();

  if (path === "/demo") {
    return <DemoPage />;
  }

  if (path === "/themes") {
    return (
      <Suspense>
        <ThemesPage />
      </Suspense>
    );
  }

  if (path === "/changelog") {
    return <ChangelogPage />;
  }

  if (path === "/docs") {
    return <DocsPage slug="getting-started" />;
  }

  if (path.startsWith("/docs/")) {
    return <DocsPage slug={path.slice("/docs/".length)} />;
  }

  return <HomePage />;
};

/** The Bloopy site: the landing page, the docs, the theme editor, the changelog, and the demo app. */
export const App = () => (
  <SettingsProvider>
    <TooltipProvider>
      <a
        href="#main"
        className="focus-ring bg-primary text-primary-foreground sr-only z-50 rounded-lg px-4 py-2 font-extrabold focus:not-sr-only focus:fixed focus:start-3 focus:top-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <Page />
      <Toaster />
    </TooltipProvider>
  </SettingsProvider>
);
