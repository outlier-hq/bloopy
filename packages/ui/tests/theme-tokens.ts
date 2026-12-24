/**
 * Reads the token stylesheets and measures color contrast, for the theme tests.
 *
 * A theme is the base stylesheet (`src/styles.css`) plus, for a preset, the preset stylesheet in
 * `src/themes/`. `resolveTokens` gives every token's final value in light or dark mode,
 * `contrast` gives the WCAG 2 contrast ratio of two OKLCH colors, and `apca` gives their APCA
 * lightness contrast.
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
    Object.entries(raw).map(([name, value]) => [
      name,
      evaluateHover(resolve(value)),
    ])
  );
};

const clip = (channel: number) => Math.min(1, Math.max(0, channel));

/* The linear red, green, and blue of an `oklch(L C H)` color, clipped to sRGB. */
const linearRgb = (color: string) => {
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

  return [
    clip(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    clip(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    clip(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ] as const;
};

/** The relative luminance of an `oklch(L C H)` color, clipped to sRGB. */
const luminance = (color: string) => {
  const [red, green, blue] = linearRgb(color);

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const oklchPattern = /oklch\((?<l>[\d.]+) (?<c>[\d.]+) (?<h>[\d.]+)\)/u;

const oklchParts = (color: string) => {
  const match = oklchPattern.exec(color);

  if (match?.groups === undefined) {
    throw new Error(`Not an opaque oklch() color: ${color}`);
  }

  return [
    Number(match.groups.l),
    Number(match.groups.c),
    Number(match.groups.h),
  ] as const;
};

/**
 * A fill mixed `amount` (0 to 1) of the way toward black or white in oklch, as the `--*-hover`
 * tokens in styles.css mix it. Black and white have no chroma and no hue, so the fill keeps its
 * hue.
 */
export const mixFill = (
  fill: string,
  toward: "black" | "white",
  amount: number
) => {
  const [lightness, chroma, hue] = oklchParts(fill);
  const target = toward === "white" ? 1 : 0;

  return `oklch(${lightness * (1 - amount) + target * amount} ${chroma * (1 - amount)} ${hue})`;
};

/* The hover tokens, after var() is replaced, so contrast() can measure them. */
const hoverPattern =
  /^color-mix\( ?in oklch, (?<fill>oklch\([^)]*\)), (?<toward>black|white) (?<amount>[\d.]+)% ?\)$/u;

const evaluateHover = (value: string) => {
  const groups = hoverPattern.exec(value)?.groups;

  return groups === undefined
    ? value
    : mixFill(
        groups.fill ?? "",
        groups.toward === "white" ? "white" : "black",
        Number(groups.amount) / 100
      );
};

/** The WCAG 2 contrast ratio of two opaque `oklch()` colors. */
export const contrast = (first: string, second: string) => {
  const [lighter, darker] = [luminance(first), luminance(second)].toSorted(
    (x, y) => y - x
  );

  return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05);
};

/* The screen luminance that APCA uses: sRGB values to the power 2.4, with a soft clamp near black. */
const apcaLuminance = (color: string) => {
  const [red, green, blue] = linearRgb(color).map((channel) =>
    channel <= 0.0031308
      ? 12.92 * channel
      : 1.055 * channel ** (1 / 2.4) - 0.055
  );

  const y =
    0.2126729 * (red ?? 0) ** 2.4 +
    0.7151522 * (green ?? 0) ** 2.4 +
    0.072175 * (blue ?? 0) ** 2.4;

  // APCA's black clamp exponent is 1.414 exactly, not the square root of 2.
  // oxlint-disable-next-line approx-constant
  return y < 0.022 ? y + (0.022 - y) ** 1.414 : y;
};

/**
 * The APCA lightness contrast (Lc) of text on a surface, from 0 to about 106, for light text on
 * dark or dark text on light. It follows APCA-W3 0.0.98G-4g. WCAG 2 overrates contrast on dark
 * surfaces, and APCA does not, so dark mode checks both.
 */
export const apca = (text: string, on: string) => {
  const textY = apcaLuminance(text);
  const surfaceY = apcaLuminance(on);

  if (Math.abs(surfaceY - textY) < 0.0005) {
    return 0;
  }

  const raw =
    surfaceY > textY
      ? (surfaceY ** 0.56 - textY ** 0.57) * 1.14
      : (textY ** 0.62 - surfaceY ** 0.65) * 1.14;

  return raw < 0.1 ? 0 : (raw - 0.027) * 100;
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
  // A filled button under the pointer keeps its label readable.
  ...["primary", "destructive", "success", "warning", "info"].map((role) => ({
    min: 4.5,
    on: `${role}-hover`,
    text: `${role}-foreground`,
  })),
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
  // The knob of a switch that is on shows its state on the primary track (WCAG 1.4.11).
  { min: 3, on: "primary", text: "knob-on" },
  // Chart marks are graphics that people need to read, so they need 3:1 too.
  ...["background", "card"].flatMap((on) =>
    [1, 2, 3, 4, 5].map((series) => ({ min: 3, on, text: `chart-${series}` }))
  ),
];

/**
 * Muted text, such as a description or a hint, also needs APCA Lc 60 on the surfaces it sits on.
 * WCAG 2 passes it at 6:1 on a dark surface where it still reads as faint.
 */
export const apcaPairs: Pair[] = ["background", "card", "muted"].map((on) => ({
  min: 60,
  on,
  text: "muted-foreground",
}));
