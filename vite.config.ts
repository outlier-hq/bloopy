import ultracite from "ultracite/oxfmt";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import react from "ultracite/oxlint/react";
import vitest from "ultracite/oxlint/vitest";
import { defineConfig } from "vite-plus";

import { nestedCorners } from "./packages/ui/oxlint/index.ts";

// Vite+ settings for the whole repository: format (Oxfmt), lint (Oxlint), staged checks, and tasks.
const ignorePatterns = [
  ...(core.ignorePatterns ?? []),
  ...(ultracite.ignorePatterns ?? []),
  "**/*.md",
  ".changeset/**",
];

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ...ultracite,
    ignorePatterns,
  },
  lint: {
    jsPlugins: [
      { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
      // Bloopy's own lint rules for apps (ADR-0011). They check the site and the blocks here,
      // with the rules of @shadcn/lint that fit Bloopy.
      { name: "bloopy", specifier: "./packages/ui/oxlint/index.ts" },
      { name: "shadcn", specifier: "@shadcn/lint" },
    ],
    settings: {
      shadcn: {
        // The site imports Bloopy parts as an app does. The blocks import them by path.
        ui: "@/components/ui",
        componentImports: ["^\\.\\./components/"],
        // The tokens live in the package, which the site imports.
        themeImports: ["@bloopy/ui/styles.css"],
      },
    },
    extends: [core, react, vitest, antiSlop],
    options: { typeAware: true, typeCheck: true },
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      // Bloopy form controls render the input themselves, so a label may wrap them.
      "jsx-a11y/label-has-associated-control": [
        "error",
        {
          controlComponents: ["Checkbox", "Input", "Radio", "Slider", "Switch"],
        },
      ],
    },
    overrides: [
      {
        // The site and the blocks use Bloopy as an app does, so they follow the app rules.
        files: ["apps/www/src/**/*.tsx", "packages/ui/src/blocks/**/*.tsx"],
        rules: {
          "bloopy/logical-sides": "error",
          "bloopy/no-onclick-navigation": "error",
          "bloopy/prefer-bloopy-input": "error",
          "shadcn/no-arbitrary-values": [
            "error",
            { allow: ["layout", ...nestedCorners] },
          ],
          "shadcn/no-raw-colors": "error",
          "shadcn/no-unknown-classes": "error",
        },
      },
      {
        // From packages/ui, @shadcn/lint finds no stylesheet that imports Tailwind, so it does not
        // know Bloopy's own utilities, such as `focus-ring`. The site checks the same classes.
        files: ["packages/ui/src/blocks/**/*.tsx"],
        rules: { "shadcn/no-unknown-classes": "off" },
      },
    ],
    ignorePatterns,
  },
  run: {
    cache: true,
    tasks: {
      // Installs the registry with the shadcn CLI into new apps. See docs/engineering/distribution.md.
      "smoke-registry": {
        command: "vpx scripts/smoke-registry.ts",
        cwd: "apps/www",
        cache: false,
      },
    },
  },
});
