import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vite-plus/test";

import { registry } from "../registry.ts";

const root = path.join(import.meta.dirname, "..");
const shipped = new Set(registry.items.flatMap((item) => item.files));

describe("the registry", () => {
  it("ships every component", () => {
    const components = readdirSync(path.join(root, "src/components")).map(
      (file) => `src/components/${file}`
    );

    expect(components.filter((file) => !shipped.has(file))).toStrictEqual([]);
  });

  it("points only at files that exist", () => {
    for (const file of shipped) {
      expect(() => readFileSync(path.join(root, file))).not.toThrow();
    }
  });
});
