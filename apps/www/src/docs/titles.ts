/**
 * The title of each route. The app sets it when the page changes, and vite.config.ts writes it
 * into the HTML file of each route (see pages.ts). It reads only the navigation, so the main
 * bundle stays small.
 */
import { docLinks } from "./nav.ts";

const titles = new Map([
  ["/", "Bloopy: UI that feels good to press"],
  ["/blocks", "Blocks | Bloopy"],
  ["/changelog", "Changelog | Bloopy"],
  ["/demo", "Demo app | Bloopy"],
  ["/themes", "Themes | Bloopy"],
]);

const notFoundTitle = "Page not found | Bloopy";

/** The docs slug that a path shows, such as `button` for `/docs/button`. `/docs` shows the first guide. */
export const docSlug = (path: string) => {
  if (path === "/docs") {
    return "getting-started";
  }

  return path.startsWith("/docs/") ? path.slice("/docs/".length) : undefined;
};

/** The title of a route, or of the not-found page for any other path. */
export const pageTitle = (path: string) => {
  const slug = docSlug(path);

  if (slug !== undefined) {
    const link = docLinks.find((entry) => entry.slug === slug);

    return link === undefined ? notFoundTitle : `${link.title} | Bloopy`;
  }

  return titles.get(path) ?? notFoundTitle;
};
