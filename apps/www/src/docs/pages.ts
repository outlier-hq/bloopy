/**
 * The title and description of each route, for the HTML file that vite.config.ts writes for it. A
 * shared link unfurls with them. The app sets only the title (see titles.ts), so it does not load
 * the docs of every component.
 */
import { blockDocs } from "./blocks.ts";
import { componentDocs } from "./components.ts";
import { docSlug, pageTitle } from "./titles.ts";

export interface PageMeta {
  title: string;
  description: string;
}

/** The lede under the title of each guide. The guide pages show it, and it is their description. */
export const guideLedes = {
  "for-agents":
    "Everything an AI agent needs to build with Bloopy and keep the style right.",
  forms:
    "Build forms that check their fields and show server errors, with Bloopy alone or with React Hook Form or TanStack Form.",
  "getting-started":
    "Add Bloopy to a React app with the shadcn CLI in two commands.",
  "lint-rules":
    "Lint rules that catch the mistakes agents and people make with Bloopy, and tell them the fix.",
  principles:
    "The interface guidelines Bloopy follows, and the design engineers we learned them from.",
  "right-to-left":
    "Mirror every component for languages that read right to left.",
  "safe-areas":
    "Keep content clear of the notch, the rounded corners, and the home indicator on a phone.",
  "sound-and-haptics":
    "Optional sound effects and vibration that make each press feel real.",
  theme:
    "Bloopy's look comes from a small set of CSS variables. Change them to make it yours.",
  translate:
    "Show every component's words in your people's language, with a provider and a language pack.",
} as const satisfies Record<string, string>;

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
