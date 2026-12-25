/*
 * On its own, so the docs pages can show these without loading the text of every component, which
 * pages.ts imports.
 */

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
