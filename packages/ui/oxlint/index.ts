/**
 * Lint rules for apps that use Bloopy. Each rule turns a rule in DESIGN.md or design/ into a check, so an
 * agent or a person sees the mistake while they write the code. See ADR-0011.
 *
 * The plugin uses the ESLint rule API, so it works in Oxlint as a JS plugin and in ESLint.
 * It checks only what is special to Bloopy. Hardcoded colors and values are the job of
 * `@shadcn/lint`, which reads the app's theme; `shadcnLint` below sets it up for Bloopy.
 */
import type { Plugin } from "vite-plus/lint/plugins";

import { logicalSides } from "./rules/logical-sides.ts";
import { noOnclickNavigation } from "./rules/no-onclick-navigation.ts";
import { preferBloopyInput } from "./rules/prefer-bloopy-input.ts";

const plugin: Plugin = {
  meta: { name: "bloopy" },
  rules: {
    "logical-sides": logicalSides,
    "no-onclick-navigation": noOnclickNavigation,
    "prefer-bloopy-input": preferBloopyInput,
  },
};

export default plugin;

/**
 * Every rule as a warning. Add it to `extends` in an Oxlint config. To make the rules errors,
 * set them to `"error"` in your own `rules`.
 */
export const recommended = {
  jsPlugins: [{ name: "bloopy", specifier: "@bloopy/ui/oxlint" }],
  rules: {
    "bloopy/logical-sides": "warn",
    "bloopy/no-onclick-navigation": "warn",
    "bloopy/prefer-bloopy-input": "warn",
  },
} as const;

/**
 * Bloopy's nested corners: a surface that holds controls has the control radius plus its padding,
 * as design/shape.md says. They are arbitrary values on purpose, because they follow `--radius`.
 */
export const nestedCorners = [
  "rounded-[calc(var(--radius-lg)+0.75rem)]",
  "rounded-[calc(var(--radius-lg)+1.25rem)]",
  "rounded-[calc(var(--radius-xl)-4px)]",
];

/**
 * The rules of `@shadcn/lint` that fit Bloopy, as warnings. Install `@shadcn/lint` and add this
 * to `extends` next to `recommended`. It leaves out `shadcn/no-restyle`: Bloopy parts take
 * padding, gaps, and shapes from the app, as the docs show, and that rule refuses them.
 */
export const shadcnLint = {
  jsPlugins: [{ name: "shadcn", specifier: "@shadcn/lint" }],
  rules: {
    "shadcn/no-arbitrary-values": [
      "warn",
      { allow: ["layout", ...nestedCorners] },
    ],
    "shadcn/no-raw-colors": "warn",
    "shadcn/no-unknown-classes": "warn",
  },
} as const;
