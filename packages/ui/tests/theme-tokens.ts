/**
 * Reads the token stylesheets and measures color contrast, for the theme tests.
 *
 * A theme is the base stylesheet (`src/styles.css`) plus, for a preset, the preset stylesheet in
 * `src/themes/`. `resolveTokens` gives every token's final value in light or dark mode, and
 * `contrast` gives the WCAG 2 contrast ratio of two OKLCH colors.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

const src = path.resolve(import.meta.dirname, "../src");

export type Mode = "light" | "dark";

type Declarations = Record<string, string>;

/* The custom properties in each top-level `selector { ... }` block whose selector is listed. */
const blocks = (css: string, selectors: string[]) => {
  const plain = css.replaceAll(/\/\*[\s\S]*?\*\//gu, "");
  const found = new Map<string, Declarations>();

  for (const selector of selectors) {
    const start = plain.indexOf(`\n${selector} {`);
    const declarations: Declarations = {};

    if (start !== -1) {
      const open = plain.indexOf("{", start);
      const body = plain.slice(open + 1, plain.indexOf("\n}", open));

      for (const match of body.matchAll(
        /(?<name>--[\w-]+)\s*:\s*(?<value>[^;]+);/gu
      )) {
        declarations[match.groups?.name ?? ""] = (
          match.groups?.value ?? ""
        ).replaceAll(/\s+/gu, " ");
      }
    }

    found.set(selector, declarations);
  }

  return found;
};

export const readStylesheet = (file: string) =>
  readFileSync(path.join(src, file), "utf-8");

/** The `:root` and `.dark` custom properties of a stylesheet. */
export const tokenBlocks = (css: string) => {
  const found = blocks(css, [":root", ".dark"]);

  return { dark: found.get(".dark") ?? {}, light: found.get(":root") ?? {} };
};

/**
 * Every token's value in one mode, with `var()` references replaced. Later stylesheets win, and
 * in dark mode each stylesheet's `.dark` block wins over its `:root` block, as in the browser.
 */
export const resolveTokens = (stylesheets: string[], mode: Mode) => {
  const raw: Declarations = {};

  for (const css of stylesheets) {
    const { light, dark } = tokenBlocks(css);
    Object.assign(raw, light, mode === "dark" ? dark : {});
  }

  const resolve = (value: string, depth = 0): string =>
    depth > 10
      ? value
      : value.replaceAll(/var\((?<name>--[\w-]+)\)/gu, (_match, name: string) =>
          resolve(raw[name] ?? "", depth + 1)
        );

  return Object.fromEntries(
    Object.entries(raw).map(([name, value]) => [name, resolve(value)])
  );
};

const linear = (channel: number) => Math.min(1, Math.max(0, channel));

/** The relative luminance of an `oklch(L C H)` color, clipped to sRGB. */
const luminance = (color: string) => {
  const match = /oklch\((?<l>[\d.]+) (?<c>[\d.]+) (?<h>[\d.]+)\)/u.exec(color);

  if (match?.groups === undefined) {
    throw new Error(`Not an opaque oklch() color: ${color}`);
  }

  const lightness = Number(match.groups.l);
  const chroma = Number(match.groups.c);
  const hue = (Number(match.groups.h) * Math.PI) / 180;
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  const red = linear(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);

  const green = linear(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);

  const blue = linear(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

/** The WCAG 2 contrast ratio of two opaque `oklch()` colors. */
export const contrast = (first: string, second: string) => {
  const [lighter, darker] = [luminance(first), luminance(second)].toSorted(
    (x, y) => y - x
  );

  return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05);
};

/** A text color, the surface under it, and the contrast it needs. */
interface Pair {
  text: string;
  on: string;
  min: number;
}

const roles = [
  "primary",
  "destructive",
  "success",
  "warning",
  "info",
  "xp",
  "streak",
  "heart",
];

/**
 * The pairs every theme must pass. Text needs 4.5:1. The focus ring, the edges of controls, and
 * the chart series colors need 3:1 (WCAG 1.4.11). See docs/design/foundations.md.
 */
export const contrastPairs: Pair[] = [
  ...["background", "card", "popover", "muted"].map((on) => ({
    min: 4.5,
    on,
    text: "foreground",
  })),
  ...["background", "card", "muted"].map((on) => ({
    min: 4.5,
    on,
    text: "muted-foreground",
  })),
  ...roles.flatMap((role) => [
    { min: 4.5, on: role, text: `${role}-foreground` },
    { min: 4.5, on: `${role}-soft`, text: `${role}-ink` },
  ]),
  { min: 4.5, on: "accent", text: "accent-foreground" },
  { min: 4.5, on: "background", text: "primary-ink" },
  { min: 4.5, on: "card", text: "primary-ink" },
  ...["background", "card"].flatMap((on) => [
    { min: 3, on, text: "ring" },
    { min: 3, on, text: "input" },
  ]),
  // The outline of a progress fill shows how far it reaches, so it needs 3:1 on the track.
  ...["primary", "success", "warning", "info", "xp", "streak"].map((role) => ({
    min: 3,
    on: "muted",
    text: `${role}-ink`,
  })),
  // Chart marks are graphics that people need to read, so they need 3:1 too.
  ...["background", "card"].flatMap((on) =>
    [1, 2, 3, 4, 5].map((series) => ({ min: 3, on, text: `chart-${series}` }))
  ),
];
