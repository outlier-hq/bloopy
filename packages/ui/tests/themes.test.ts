import { readdirSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vite-plus/test";

import { registry } from "../registry.ts";
import {
  apca,
  apcaPairs,
  contrast,
  contrastPairs,
  mixFill,
  readStylesheet,
  resolveTokens,
  tokenBlocks,
} from "./theme-tokens.ts";

const presets = readdirSync(path.join(import.meta.dirname, "../src/themes"))
  .filter((file) => file.endsWith(".css"))
  .map((file) => `themes/${file}`);

const base = readStylesheet("styles.css");

const candies = [
  "grape",
  "bubblegum",
  "tangerine",
  "lemon",
  "mint",
  "sky",
  "cherry",
];

const themes = [
  { name: "the default theme", stylesheets: [base] },
  ...presets.map((file) => ({
    name: file,
    stylesheets: [base, readStylesheet(file)],
  })),
];

describe("themes", () => {
  it("has five presets", () => {
    expect(presets).toHaveLength(5);
  });

  describe.each(themes)("$name", ({ stylesheets }) => {
    it.each(["light", "dark"] as const)(
      "passes every contrast pair in %s mode",
      (mode) => {
        const tokens = resolveTokens(stylesheets, mode);

        const failures = contrastPairs.flatMap(({ text, on, min }) => {
          const ratio = contrast(
            tokens[`--${text}`] ?? "",
            tokens[`--${on}`] ?? ""
          );

          return ratio < min ? [`${text} on ${on}: ${ratio.toFixed(2)}`] : [];
        });

        expect(failures).toStrictEqual([]);
      }
    );

    it.each(["light", "dark"] as const)(
      "keeps button labels as readable on hover in %s mode",
      (mode) => {
        const tokens = resolveTokens(stylesheets, mode);
        const roles = ["primary", "destructive", "success", "warning", "info"];

        const failures = roles.flatMap((role) => {
          const text = tokens[`--${role}-foreground`] ?? "";
          const atRest = contrast(text, tokens[`--${role}`] ?? "");
          const onHover = contrast(text, tokens[`--${role}-hover`] ?? "");

          return onHover < atRest
            ? [
                `${role}: ${atRest.toFixed(2)} at rest, ${onHover.toFixed(2)} on hover`,
              ]
            : [];
        });

        expect(failures).toStrictEqual([]);
      }
    );

    it.each(["light", "dark"] as const)(
      "gives muted text APCA Lc 60 in %s mode",
      (mode) => {
        const tokens = resolveTokens(stylesheets, mode);

        const failures = apcaPairs.flatMap(({ text, on, min }) => {
          const lc = apca(tokens[`--${text}`] ?? "", tokens[`--${on}`] ?? "");

          return lc < min ? [`${text} on ${on}: Lc ${lc.toFixed(1)}`] : [];
        });

        expect(failures).toStrictEqual([]);
      }
    );
  });

  // The theme editor (apps/www/src/lib/theme.ts) lets people make any candy the primary color.
  // White text goes on the deep candies and dark ink on the bright ones, as in the editor.
  describe.each(themes)(
    "$name with a candy as the primary color",
    ({ stylesheets }) => {
      it.each(["light", "dark"] as const)(
        "stays readable in %s mode",
        (mode) => {
          const tokens = resolveTokens(stylesheets, mode);
          const deep = new Set(["grape", "cherry"]);

          const failures = candies.flatMap((candy) => {
            const fill = tokens[`--${candy}`] ?? "";

            const text = deep.has(candy)
              ? "oklch(1 0 0)"
              : (tokens["--candy-foreground"] ?? "");

            const hover = deep.has(candy)
              ? mixFill(fill, "black", 0.08)
              : mixFill(fill, "white", 0.1);

            const ink = tokens[`--${candy}-ink`] ?? "";

            const pairs = [
              ["text on fill", contrast(text, fill)],
              ["text on hover", contrast(text, hover)],
              ["ink on soft", contrast(ink, tokens[`--${candy}-soft`] ?? "")],
              [
                "ink on background",
                contrast(ink, tokens["--background"] ?? ""),
              ],
              ["ink on card", contrast(ink, tokens["--card"] ?? "")],
            ] as const;

            return pairs.flatMap(([pair, ratio]) =>
              ratio < 4.5 ? [`${candy} ${pair}: ${ratio.toFixed(2)}`] : []
            );
          });

          expect(failures).toStrictEqual([]);
        }
      );
    }
  );

  // In dark mode the base `.dark` block, and the light aliases that the registry copies into it,
  // would win over a color that a preset sets only in `:root`.
  it.each(presets)("%s sets in .dark every color it sets in :root", (file) => {
    const baseBlocks = tokenBlocks(base);
    const { light, dark } = tokenBlocks(readStylesheet(file));

    const darkInBase = new Set([
      ...Object.keys(baseBlocks.dark),
      ...Object.entries(baseBlocks.light)
        .filter(([, value]) => value.startsWith("var("))
        .map(([name]) => name),
    ]);

    expect(
      Object.keys(light).filter(
        (name) => darkInBase.has(name) && !(name in dark)
      )
    ).toStrictEqual([]);
  });

  // A preset sets its own chart colors, led by its primary color, in light and dark mode.
  it.each(presets)("%s sets its own chart colors", (file) => {
    const { light, dark } = tokenBlocks(readStylesheet(file));
    const series = [1, 2, 3, 4, 5].map((index) => `--chart-${index}`);

    expect(
      series.filter((name) => !(name in light && name in dark))
    ).toStrictEqual([]);
  });

  // The site names a preset's registry item after its file (apps/www/src/lib/theme.ts).
  it("ships every preset as a registry:theme item named after its file", () => {
    const shipped = registry.items
      .filter(
        (item) =>
          item.type === "registry:theme" &&
          item.files.some((file) => file.startsWith("src/themes/"))
      )
      .map((item) => `${item.name} ${item.files.join(" ")}`)
      .toSorted();

    expect(shipped).toStrictEqual(
      presets
        .map((file) => `theme-${path.basename(file, ".css")} src/${file}`)
        .toSorted()
    );
  });
});
