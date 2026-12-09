import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vite-plus/test";

import { registry } from "../registry.ts";

const root = path.join(import.meta.dirname, "..");
const shipped = new Set(registry.items.flatMap((item) => item.files));

const filesIn = (folder: string) =>
  readdirSync(path.join(root, folder)).map((file) => `${folder}/${file}`);

describe("the registry", () => {
  it("ships every component", () => {
    const components = filesIn("src/components");

    expect(components.filter((file) => !shipped.has(file))).toStrictEqual([]);
  });

  it("ships every language pack as its own registry:lib item", () => {
    const packs = registry.items.filter((item) =>
      item.files.every((file) => file.startsWith("src/locales/"))
    );

    expect(
      filesIn("src/locales").filter((file) => !shipped.has(file))
    ).toStrictEqual([]);
    expect(
      packs.filter(
        (item) =>
          item.type !== "registry:lib" ||
          item.files.length !== 1 ||
          !item.name.startsWith("locale-")
      )
    ).toStrictEqual([]);
  });

  it("ships every block as a registry:block item", () => {
    const blocks = new Set(
      registry.items
        .filter((item) => item.type === "registry:block")
        .flatMap((item) => item.files)
    );

    expect(
      filesIn("src/blocks").filter((file) => !blocks.has(file))
    ).toStrictEqual([]);
    expect(
      [...blocks].filter((file) => !file.startsWith("src/blocks/"))
    ).toStrictEqual([]);
  });

  it("builds blocks only from shipped files", () => {
    for (const block of filesIn("src/blocks")) {
      const source = readFileSync(path.join(root, block), "utf-8");

      const imports = [
        ...source.matchAll(/from "(?<specifier>\.[^"]+)"/gu),
      ].map((match) => path.join("src/blocks", match.groups?.specifier ?? ""));

      expect(
        imports.filter((file) => !shipped.has(file) && file !== "src/lib/cn.ts")
      ).toStrictEqual([]);
    }
  });

  it("points only at files that exist", () => {
    for (const file of shipped) {
      expect(() => readFileSync(path.join(root, file))).not.toThrow();
    }
  });
});
