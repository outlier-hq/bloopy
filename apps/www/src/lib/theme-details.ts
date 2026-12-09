/**
 * Details of the theme presets that only the theme editor page shows: a description from the
 * registry and a few colors for a swatch. Kept apart from theme.ts, so they load with that page.
 */
import { registry } from "@bloopy/ui/registry";

import type { Preset } from "./theme.ts";

import baseCss from "@bloopy/ui/styles.css?raw";

const comments = /\/\*[\s\S]*?\*\//gu;

/** A preset's description, from its registry item: "Teal on cool sea-glass surfaces, ...". */
export const presetDescription = (preset: Preset) => {
  if (preset.item === "theme") {
    return "Grape on lilac surfaces and a deep grape night. The default.";
  }

  const item = registry.items.find((entry) => entry.name === preset.item);

  // "A theme preset: teal on ... Add it after the Bloopy theme." becomes "Teal on ...".
  return (item?.description ?? "")
    .replace(/^A theme preset: (?<first>.)/u, (_match, first: string) =>
      first.toUpperCase()
    )
    .replace(/ Add it after the Bloopy theme\.$/u, "");
};

/* The custom properties in a stylesheet's top-level `:root` or `.dark` block. */
const declarations = (css: string, selector: ":root" | ".dark") => {
  const plain = css.replaceAll(comments, "");
  const start = plain.indexOf(`${selector} {`);

  if (start === -1) {
    return {};
  }

  const body = plain.slice(
    plain.indexOf("{", start) + 1,
    plain.indexOf("\n}", start)
  );

  return Object.fromEntries(
    [...body.matchAll(/(?<name>--[\w-]+)\s*:\s*(?<value>[^;]+);/gu)].map(
      (match) => [match.groups?.name ?? "", match.groups?.value.trim() ?? ""]
    )
  );
};

/** A few of a preset's colors in light or dark mode, for a swatch. */
export const presetColors = (preset: Preset, mode: "light" | "dark") => {
  const blocks =
    mode === "dark"
      ? [
          declarations(baseCss, ":root"),
          declarations(baseCss, ".dark"),
          declarations(preset.css, ":root"),
          declarations(preset.css, ".dark"),
        ]
      : [declarations(baseCss, ":root"), declarations(preset.css, ":root")];

  // Later blocks win, as in the browser.
  const tokens = Object.fromEntries(
    blocks.flatMap((block) => Object.entries(block))
  );

  const resolve = (name: string) => {
    let value = tokens[name] ?? "";

    while (value.startsWith("var(")) {
      value = tokens[value.slice(4, -1)] ?? "";
    }

    return value;
  };

  return {
    background: resolve("--background"),
    border: resolve("--card-edge"),
    primary: resolve("--primary"),
    primaryEdge: resolve("--primary-edge"),
  };
};
