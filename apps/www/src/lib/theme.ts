/**
 * Theme presets and the theme editor's output. Plain functions, so the settings, the editor page,
 * and the boot script in index.html agree on the CSS.
 *
 * A preset is a stylesheet in packages/ui/src/themes/, shipped as the registry item
 * `theme-<name>`. The editor adds tweaks on top of a preset: a primary color from the candy
 * palette, the corner radius, and the press depth. The editor page's extra details, such as
 * descriptions and swatch colors, are in theme-details.ts, so they load with that page only.
 */
const presetFiles = import.meta.glob<string>(
  "../../../../packages/ui/src/themes/*.css",
  { eager: true, import: "default", query: "?raw" }
);

export interface Preset {
  /** The registry item, such as `theme-lagoon`. */
  item: string;
  title: string;
  /** The preset's tokens. Empty for the Bloopy theme itself. */
  css: string;
}

const bloopy: Preset = { css: "", item: "theme", title: "Bloopy" };

export const presets: Preset[] = [
  bloopy,
  ...Object.entries(presetFiles).map(([file, css]) => {
    const name = file.slice(file.lastIndexOf("/") + 1, -".css".length);

    return {
      css,
      item: `theme-${name}`,
      title: `${name.charAt(0).toUpperCase()}${name.slice(1)}`,
    };
  }),
];

const comments = /\/\*[\s\S]*?\*\//gu;

export const findPreset = (item: string) =>
  presets.find((preset) => preset.item === item) ?? bloopy;

export const candies = [
  "grape",
  "bubblegum",
  "tangerine",
  "lemon",
  "mint",
  "sky",
  "cherry",
] as const;

export type Candy = (typeof candies)[number];

/* White text sits only on the deep candies. The bright ones take dark ink. */
const deepCandies = new Set<Candy>(["grape", "cherry"]);

/** The roles that already use a candy, so a primary in that color can be confused with them. */
export const candyRoles: Partial<Record<Candy, string>> = {
  cherry: "destructive actions and hearts",
  lemon: "warnings and XP",
  mint: "success",
  sky: "info",
  tangerine: "streaks",
};

export interface ThemeChoice {
  preset: string;
  /** A candy for the primary color, or undefined for the preset's own. */
  primary?: Candy;
  /** The corner radius in rem, or undefined for the preset's own. */
  radius?: number;
  /** The press depth in px, or undefined for the preset's own. */
  depth?: number;
}

const tokenValue = (css: string, name: string) =>
  new RegExp(`${name}:\\s*(?<value>[\\d.]+)`, "u").exec(css)?.groups?.value;

/** The radius (rem) and press depth (px) that a preset starts with. */
export const presetDefaults = (preset: Preset) => ({
  depth: Number(tokenValue(preset.css, "--press-depth") ?? 4),
  radius: Number(tokenValue(preset.css, "--radius") ?? 1),
});

/** The CSS for the tweaks of a choice, to paste after the theme. Empty when there are none. */
export const tweakCss = ({ primary, radius, depth }: ThemeChoice) => {
  const lines: string[] = [];

  if (radius !== undefined) {
    lines.push(`--radius: ${radius}rem;`);
  }

  if (depth !== undefined) {
    lines.push(
      `--press-depth: ${depth}px;`,
      `--press-depth-sm: ${depth - 1}px;`,
      `--press-depth-lg: ${depth + 2}px;`
    );
  }

  if (primary !== undefined) {
    const deep = deepCandies.has(primary);

    // Hover moves the fill away from its text: darker under white, lighter under dark ink.
    lines.push(
      `--primary: var(--${primary});`,
      `--primary-foreground: ${deep ? "oklch(1 0 0)" : "var(--candy-foreground)"};`,
      `--primary-hover: color-mix(in oklch, var(--primary), ${deep ? "black 8%" : "white 10%"});`,
      `--primary-edge: var(--${primary}-edge);`,
      `--primary-soft: var(--${primary}-soft);`,
      `--primary-ink: var(--${primary}-ink);`,
      `--accent: var(--${primary}-soft);`,
      `--accent-foreground: var(--${primary}-ink);`
    );
  }

  // `.dark` too, because a theme installed with shadcn sets the roles again in `.dark`.
  return lines.length === 0
    ? ""
    : `:root,\n.dark {\n${lines.map((line) => `  ${line}`).join("\n")}\n}\n`;
};

/**
 * The CSS that the site injects for a choice. The selectors gain `html`, so they win over the
 * base stylesheet wherever the browser puts it. This works because a preset sets each color in
 * `.dark` as well as in `:root` (packages/ui/tests/themes.test.ts checks this).
 */
export const pageCss = (choice: ThemeChoice) =>
  `${findPreset(choice.preset).css}\n${tweakCss(choice)}`
    .replaceAll(comments, "")
    .replaceAll(/^:root\b/gmu, "html:root")
    .replaceAll(/^\.dark\b/gmu, "html.dark")
    .trim();

/** The candy with this name, if there is one. */
export const findCandy = (name: string | null) =>
  candies.find((candy) => candy === name);

/* A number from storage, if it is in range. */
const inRange = (text: string | null, min: number, max: number) => {
  const value = Number(text ?? Number.NaN);

  return value >= min && value <= max ? value : undefined;
};

export const radiusRange = { max: 1.75, min: 0.25, step: 0.125 };
export const depthRange = { max: 8, min: 2, step: 1 };

/** Writes a choice for storage, as URL search params, such as `preset=theme-lagoon&primary=sky`. */
export const stringifyChoice = ({
  preset,
  primary,
  radius,
  depth,
}: ThemeChoice) => {
  const params = new URLSearchParams({ preset });

  if (primary !== undefined) {
    params.set("primary", primary);
  }

  if (radius !== undefined) {
    params.set("radius", String(radius));
  }

  if (depth !== undefined) {
    params.set("depth", String(depth));
  }

  return params.toString();
};

/** Reads a stored choice. Anything it does not know falls back to the preset's own value. */
export const parseChoice = (text: string | null): ThemeChoice => {
  const params = new URLSearchParams(text ?? "");

  return {
    depth: inRange(params.get("depth"), depthRange.min, depthRange.max),
    preset: findPreset(params.get("preset") ?? "").item,
    primary: findCandy(params.get("primary")),
    radius: inRange(params.get("radius"), radiusRange.min, radiusRange.max),
  };
};
