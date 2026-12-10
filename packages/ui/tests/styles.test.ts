import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vite-plus/test";

const css = readFileSync(
  path.resolve(import.meta.dirname, "../src/styles.css"),
  "utf-8"
);

const utility = (name: string) =>
  new RegExp(`@utility ${name} \\{[\\s\\S]*?\\n\\}`, "u").exec(css)?.[0];

const rootBlock = /:root \{[\s\S]*?\n\}/u.exec(css)?.[0] ?? "";

const token = (name: string) =>
  new RegExp(`--${name}:\\s*(?<value>[^;]+);`, "u")
    .exec(rootBlock)
    ?.groups?.value?.trim();

const ms = (name: string) => Number(token(name)?.replace(/ms$/u, "") ?? "NaN");

const durations = [
  "duration-press",
  "duration-release",
  "duration-tooltip",
  "duration-popup",
  "duration-popup-exit",
  "duration-enter",
  "duration-exit",
  "duration-sheet",
  "duration-sheet-exit",
  "duration-fill",
];

describe("styles", () => {
  // Buttons, checkboxes, and radios use both utilities. A `transition-property` in `focus-ring`
  // replaces the one in `chunky`, and the press stops animating.
  it("keeps transitions out of focus-ring, so the chunky press still animates", () => {
    const focusRing = utility("focus-ring");

    expect(focusRing).toBeDefined();
    expect(focusRing).not.toMatch(/transition/u);
    expect(utility("chunky")).toMatch(/transition-property:\s*scale/u);
  });

  // A press scales to 0.96. Lower looks exaggerated, and a sink would move the label.
  it("presses chunky to 0.96, without a sink", () => {
    const chunky = utility("chunky");

    expect(chunky).toMatch(/scale:\s*0\.96;/u);
    expect(chunky).not.toMatch(/translate:/u);
  });

  it("keeps every UI duration under 300ms, and exits faster than enters", () => {
    for (const name of durations) {
      expect(ms(name)).toBeLessThanOrEqual(300);
    }

    expect(ms("duration-exit")).toBeLessThan(ms("duration-enter"));
    expect(ms("duration-popup-exit")).toBeLessThan(ms("duration-popup"));
    expect(ms("duration-sheet-exit")).toBeLessThan(ms("duration-sheet"));
  });

  it("uses curves that do not overshoot", () => {
    for (const name of ["spring", "spring-soft", "smooth"]) {
      const points =
        /cubic-bezier\((?<points>[^)]+)\)/u
          .exec(token(name) ?? "")
          ?.groups?.points?.split(",")
          .map(Number) ?? [];

      expect(points).toHaveLength(4);
      // The y of both control points stays in 0 to 1, so the curve never passes its end.
      expect(points[1]).toBeLessThanOrEqual(1);
      expect(points[3]).toBeLessThanOrEqual(1);
    }
  });

  it("keeps fades but drops movement with reduced motion", () => {
    const reduced =
      /@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\n\}/u.exec(
        css
      )?.[0] ?? "";

    expect(reduced).toMatch(/--duration-enter:\s*150ms/u);
    expect(reduced).toMatch(
      /\[data-starting-style\],\s*\[data-ending-style\]\s*\{[^}]*scale:\s*none;[^}]*translate:\s*none;/u
    );
  });

  // Every pressable surface uses `chunky`. Without `manipulation`, two quick taps on a button,
  // such as the plus of a stepper, can zoom the page in iOS Safari.
  it("stops a double tap on a pressable surface from zooming", () => {
    expect(utility("chunky")).toMatch(/touch-action:\s*manipulation/u);
  });

  // Depth is a stack of translucent shadows, not a solid edge with a shine on top.
  it("raises surfaces on layered shadows, without an edge or a shine", () => {
    for (const name of ["chunky", "chunky-static"]) {
      expect(utility(name)).toMatch(
        /box-shadow:\s*var\(--chunky-shadow, var\(--elevation-raised\)\)/u
      );
    }

    expect(token("elevation-raised")?.split("),").length).toBe(3);
    expect(css).not.toMatch(/--shine:|--press-depth|--chunky-edge/u);
  });

  // Nothing appears from nothing: a pop-in starts at 95% or more.
  it("starts the pop-in at 95%, not from zero", () => {
    const popIn = /@keyframes pop-in \{[\s\S]*?\n\}/u.exec(css)?.[0];

    expect(popIn).toMatch(/scale:\s*0\.95;/u);

    const components = path.resolve(import.meta.dirname, "../src/components");

    const fromZero = readdirSync(components).filter((file) =>
      /\bscale-(?:0|50)\b/u.test(
        readFileSync(path.join(components, file), "utf-8")
      )
    );

    expect(fromZero).toStrictEqual([]);
  });
});
