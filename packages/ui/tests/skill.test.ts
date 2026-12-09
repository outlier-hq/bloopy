import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vite-plus/test";

import * as bloopy from "../src/index.ts";

const repo = path.join(import.meta.dirname, "../../..");
const skill = readFileSync(path.join(repo, "skills/bloopy/SKILL.md"), "utf-8");

const deploy = readFileSync(
  path.join(repo, ".github/workflows/deploy-www.yml"),
  "utf-8"
);

const field = (name: string) =>
  new RegExp(`^${name}: (?<value>.+)$`, "mu").exec(skill)?.groups?.value ?? "";

describe("the bloopy agent skill", () => {
  it("has the frontmatter that the Agent Skills format needs", () => {
    expect(skill.startsWith("---\n")).toBeTruthy();
    expect(field("name")).toBe("bloopy");
    expect(field("description").length).toBeGreaterThan(0);
    expect(field("description").length).toBeLessThanOrEqual(1024);
  });

  it("points to the site that the deploy publishes", () => {
    const siteUrl = /BLOOPY_URL: (?<url>\S+)/u.exec(deploy)?.groups?.url;

    expect(siteUrl).toBeDefined();
    expect(skill).toContain(`${siteUrl}/llms.txt`);
    expect(skill).toContain(`"@bloopy": "${siteUrl}/r/{name}.json"`);
  });

  it("names only components that exist", () => {
    const named = new Set(
      [...skill.matchAll(/`(?<name>[A-Z][A-Za-z]+)`/gu)].map(
        (match) => match.groups?.name
      )
    );

    const missing = [...named].filter(
      (name) => name !== undefined && !(name in bloopy)
    );

    expect(missing).toStrictEqual([]);
  });
});
