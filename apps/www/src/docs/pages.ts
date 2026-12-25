/**
 * The title and description of each route, for the HTML file that vite.config.ts writes for it. A
 * shared link unfurls with them. The app sets only the title (see titles.ts), so it does not load
 * the docs of every component.
 */
import { blockDocs } from "./blocks.ts";
import { componentDocs } from "./components.ts";
import { guideLedes } from "./guide-ledes.ts";
import { docSlug, pageTitle } from "./titles.ts";

export interface PageMeta {
  title: string;
  description: string;
}

const isGuide = (slug: string): slug is keyof typeof guideLedes =>
  Object.hasOwn(guideLedes, slug);

const descriptions = new Map([
  [
    "/",
    "A chunky, bubbly React component library with a reward kit built in: streaks, XP bars, confetti, and a friendly blob named Bloop. Built on Base UI and Tailwind CSS.",
  ],
  [
    "/blocks",
    "Whole app screens built from Bloopy components, in packs: onboarding, paywall and shop, and streaks and progress. One free block in each.",
  ],
  [
    "/changelog",
    "What changed in each release of @bloopy/ui, newest first. Follow it with the RSS feed.",
  ],
  [
    "/demo",
    "A daily quiz app made only of Bloopy components. Take a lesson, get an answer wrong on purpose, and level up.",
  ],
  [
    "/themes",
    "Pick a Bloopy theme preset, tune its color, roundness, and press depth, and copy the CSS.",
  ],
]);

/** Plain text from the inline Markdown in a lede: `code` and **bold** lose their marks. */
const plain = (text: string) => text.replaceAll(/`|\*\*/gu, "");

const description = (path: string) => {
  const slug = docSlug(path);

  if (slug === undefined) {
    return descriptions.get(path);
  }

  const lede = isGuide(slug)
    ? guideLedes[slug]
    : (componentDocs.get(slug)?.lede ?? blockDocs.get(slug)?.lede);

  return lede === undefined ? undefined : plain(lede);
};

/** The title and description of a route, or of the not-found page for any other path. */
export const pageMeta = (path: string): PageMeta => ({
  description: description(path) ?? "There is no page at this address.",
  title: pageTitle(path),
});
