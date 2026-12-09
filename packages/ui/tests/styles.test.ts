import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vite-plus/test";

const css = readFileSync(
  path.resolve(import.meta.dirname, "../src/styles.css"),
  "utf-8"
);

const utility = (name: string) =>
  new RegExp(`@utility ${name} \\{[\\s\\S]*?\\n\\}`, "u").exec(css)?.[0];

describe("styles", () => {
  // Buttons, checkboxes, and radios use both utilities. A `transition-property` in `focus-ring`
  // replaces the one in `chunky`, and the press stops animating.
  it("keeps transitions out of focus-ring, so the chunky press still springs", () => {
    const focusRing = utility("focus-ring");

    expect(focusRing).toBeDefined();
    expect(focusRing).not.toMatch(/transition/u);
    expect(utility("chunky")).toMatch(/transition-property:\s*translate/u);
  });
});
