/**
 * Lint rules for apps that use Bloopy. Each rule turns a rule in DESIGN.md into a check, so an
 * agent or a person sees the mistake while they write the code. See ADR-0011.
 *
 * The plugin uses the ESLint rule API, so it works in Oxlint as a JS plugin and in ESLint.
 */
import type { Plugin } from "vite-plus/lint/plugins";

import { logicalSides } from "./rules/logical-sides.ts";
import { noOnclickNavigation } from "./rules/no-onclick-navigation.ts";
import { noRawStyle } from "./rules/no-raw-style.ts";
import { preferBloopyInput } from "./rules/prefer-bloopy-input.ts";

const plugin: Plugin = {
  meta: { name: "bloopy" },
  rules: {
    "logical-sides": logicalSides,
    "no-onclick-navigation": noOnclickNavigation,
    "no-raw-style": noRawStyle,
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
    "bloopy/no-raw-style": "warn",
    "bloopy/prefer-bloopy-input": "warn",
  },
} as const;
