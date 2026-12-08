/**
 * Writes `public/llms.txt`: a plain-text map of Bloopy for AI agents. It lists every docs page,
 * and every component with its install command and its usage rules.
 * See https://llmstxt.org.
 */
import { writeFileSync } from "node:fs";
import path from "node:path";

import { componentDocs } from "../src/docs/components.ts";
import { docGroups } from "../src/docs/nav.ts";

const siteUrl = (
  process.env.BLOOPY_URL ?? "https://outlier-hq.github.io/bloopy"
).replace(/\/$/u, "");

const repo = "https://github.com/outlier-hq/bloopy";

const install = (item: string) =>
  `npx shadcn@latest add ${siteUrl}/r/${item}.json`;

const guides = docGroups[0]?.links ?? [];

const components = docGroups.slice(1).flatMap((group) => [
  `\n### ${group.title}\n`,
  ...group.links.flatMap((link) => {
    const doc = componentDocs.get(link.slug);

    if (doc === undefined) {
      return [];
    }

    return [
      `#### [${link.title}](${siteUrl}/docs/${link.slug})\n`,
      doc.lede,
      "",
      `Install: \`${install(doc.item)}\``,
      "",
      ...doc.notes.map((note) => `- ${note}`),
      "",
    ];
  }),
]);

const text = [
  "# Bloopy",
  "",
  "> Bloopy is an open-source React component library with a chunky, bubbly, gamified style: UI that feels good to press. It has a reward kit (XP bars, streaks, achievements, celebrations, confetti, and a mascot named Bloop) and optional sound and haptics. It is built on Base UI and Tailwind CSS v4, and it ships as a shadcn registry.",
  "",
  "Requirements: React 19, Tailwind CSS v4, and a project set up with `npx shadcn@latest init`.",
  "",
  `Install everything (theme, fonts, feedback provider, and all components): \`${install("bloopy")} -o\``,
  "",
  "Components install into `@/components/ui`. The feedback provider installs into `@/lib/feedback` and the press hook into `@/hooks/use-press`.",
  "",
  "Rules:",
  "",
  "- Use role tokens such as `bg-primary` and `text-success-ink`. Never hardcode colors, radii, or press depth.",
  "- Use one `primary` button per screen.",
  "- Only things people press look pressable. Use `Button`, `Choice`, or the `chunky` utility for them.",
  "- Keep sound and haptics off unless the person turns them on.",
  "",
  "## Docs",
  "",
  `- [DESIGN.md](${repo}/blob/main/DESIGN.md): the full style rules. Read it before you build UI with Bloopy.`,
  ...guides.map((link) => `- [${link.title}](${siteUrl}/docs/${link.slug})`),
  `- [Registry index](${siteUrl}/r/registry.json): every registry item, for the shadcn CLI and MCP server.`,
  "",
  "## Components",
  ...components,
  "## Optional",
  "",
  `- [Demo app](${siteUrl}/demo): a daily quiz app made only of Bloopy components.`,
  `- [Source code](${repo})`,
  "",
].join("\n");

writeFileSync(path.resolve(import.meta.dirname, "../public/llms.txt"), text);

console.log(`Wrote llms.txt for ${siteUrl}.`);
