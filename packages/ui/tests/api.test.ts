import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vite-plus/test";

// Checks the prop naming rules in docs/engineering/adding-a-component.md, "Name the props".

const componentsDir = path.join(import.meta.dirname, "../src/components");

const sources = readdirSync(componentsDir)
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => ({
    file,
    source: readFileSync(path.join(componentsDir, file), "utf-8"),
  }));

const palette = ["grape", "bubblegum", "tangerine", "lemon", "mint", "sky"];

const findAll = (pattern: RegExp) =>
  sources.flatMap(({ file, source }) =>
    [...source.matchAll(pattern)].map((match) => `${file}: ${match[0].trim()}`)
  );

describe("prop names", () => {
  it("names booleans without an `is` prefix", () => {
    expect(findAll(/^\s+is[A-Z]\w*\??: boolean/gmu)).toStrictEqual([]);
  });

  it("calls the red color `destructive` and the quiet color `neutral`", () => {
    expect(findAll(/^\s+(?<name>error|danger|muted):\s+"bg-/gmu)).toStrictEqual(
      []
    );
    expect(findAll(/\|\s*"(?<name>error|danger|muted)"/gu)).toStrictEqual([]);
  });

  it("names palette colors `color`, and keeps `tone` for semantic colors", () => {
    const tones = findAll(/export type \w+Tone =[^;]+;/gu).filter((type) =>
      palette.some((name) => type.includes(`"${name}"`))
    );

    expect(tones).toStrictEqual([]);
  });
});
