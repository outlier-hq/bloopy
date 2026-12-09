import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vite-plus/test";

// Checks the "use client" rule in docs/engineering/adding-a-component.md, "Mark client files".

const root = path.join(import.meta.dirname, "../src");

const files = ["components", "lib", "blocks", "locales"].flatMap((folder) =>
  readdirSync(path.join(root, folder))
    .filter((file) => /\.tsx?$/u.test(file))
    .map((file) => `${folder}/${file}`)
);

const read = (file: string) => readFileSync(path.join(root, file), "utf-8");

/*
 * What only runs in the browser: a hook, a context, an event handler in JSX, or a browser API.
 * A server component cannot run these, so a file with them must be a client file.
 */
const clientOnly = [
  /\buse[A-Z]\w*\(/u,
  /\buse\(/u,
  /\bcreateContext\b/u,
  /\son[A-Z]\w*=\{/u,
  /\b(?:window|document|navigator)\b/u,
];

/*
 * A language pack holds functions, such as `(count) => ...`. A server component can pass a pack to
 * `BloopyProvider` only when the pack is a client file, because a function cannot cross from the
 * server to the client.
 */
const isLanguagePack = (file: string) => file.startsWith("locales/");

/* Other v0.13 pull requests own these files. Each one adds the directive there. */
const ownedElsewhere = new Set([
  "components/calendar.tsx",
  "components/date-picker.tsx",
  "components/field.tsx",
  "components/streak.tsx",
]);

const needsDirective = (file: string) =>
  isLanguagePack(file) ||
  clientOnly.some((pattern) => pattern.test(read(file)));

const hasDirective = (file: string) => read(file).startsWith('"use client";\n');

describe('"use client"', () => {
  it('starts every client file with "use client"', () => {
    expect(
      files.filter(
        (file) =>
          !ownedElsewhere.has(file) &&
          needsDirective(file) &&
          !hasDirective(file)
      )
    ).toStrictEqual([]);
  });

  it("leaves it out of files that a server component can run", () => {
    expect(
      files.filter((file) => !needsDirective(file) && hasDirective(file))
    ).toStrictEqual([]);
  });

  it("keeps it out of the index, so each file keeps its own", () => {
    expect(read("index.ts")).not.toContain('"use client"');
  });
});
