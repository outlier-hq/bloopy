import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vite-plus/test";

const css = readFileSync(
  path.resolve(import.meta.dirname, "../src/styles.css"),
  "utf-8"
);

const utility = (name: string) =>
  new RegExp(`@utility ${name} \\{[\\s\\S]*?\\n\\}`, "u").exec(css)?.[0];

/* The values of one declaration in a utility, split at the commas. */
const values = (block: string | undefined, property: string) =>
  new RegExp(`${property}:([^;]*);`, "u")
    .exec(block ?? "")?.[1]
    ?.split(",")
    .map((value) => value.trim()) ?? [];

const componentsDir = path.resolve(import.meta.dirname, "../src/components");

const components = readdirSync(componentsDir)
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => ({
    file,
    source: readFileSync(path.join(componentsDir, file), "utf-8"),
  }));

/* A line that puts the bouncy spring on a color transition. */
const springsColor = (line: string) =>
  /(?:^|[\s"'])ease-spring(?:[\s"']|$)/u.test(line) &&
  /transition-(?:colors|\[[^\]]*\b(?:color|background-color|border-color|fill|stroke)\b)/u.test(
    line
  );

describe("styles", () => {
  // Buttons, checkboxes, and radios use both utilities. A `transition-property` in `focus-ring`
  // replaces the one in `chunky`, and the press stops animating.
  it("keeps transitions out of focus-ring, so the chunky press still springs", () => {
    const focusRing = utility("focus-ring");

    expect(focusRing).toBeDefined();
    expect(focusRing).not.toMatch(/transition/u);
    expect(utility("chunky")).toMatch(/transition-property:\s*translate/u);
  });

  // Every pressable surface uses `chunky`. Without `manipulation`, two quick taps on a button,
  // such as the plus of a stepper, can zoom the page in iOS Safari.
  it("stops a double tap on a pressable surface from zooming", () => {
    expect(utility("chunky")).toMatch(/touch-action:\s*manipulation/u);
  });

  it.each(["chunky", "transition-spring"])(
    "springs movement in %s, and eases colors and opacity",
    (name) => {
      const block = utility(name);
      const properties = values(block, "transition-property");
      const timings = values(block, "transition-timing-function");

      expect(properties).toHaveLength(timings.length);

      for (const [index, property] of properties.entries()) {
        const moves = ["translate", "scale", "rotate", "box-shadow"].includes(
          property
        );

        expect([property, timings[index]]).toStrictEqual([
          property,
          moves ? "var(--spring)" : "var(--smooth)",
        ]);
      }
    }
  );

  // A bouncy spring on a color overshoots it, so a hover flashes past its color and back.
  it("does not spring colors in components", () => {
    const offenders = components.flatMap(({ file, source }) =>
      source
        .split("\n")
        .flatMap((line, index) =>
          springsColor(line) ? [`${file}:${index + 1}`] : []
        )
    );

    expect(offenders).toStrictEqual([]);
  });
});
