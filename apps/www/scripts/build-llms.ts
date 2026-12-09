/**
 * Writes `public/llms.txt`: a plain-text map of Bloopy for AI agents. It lists every docs page,
 * and every component with its install command and its usage rules.
 * See https://llmstxt.org.
 *
 * It also writes `public/docs/<slug>.md`: each component page as Markdown, with its demos, API
 * reference, keyboard table, and accessibility notes. `llms.txt` links to these files.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { componentDocs } from "../src/docs/components.ts";
import type { ComponentDoc } from "../src/docs/components.ts";
import { docGroups } from "../src/docs/nav.ts";

const siteUrl = (
  process.env.BLOOPY_URL ?? "https://outlier-hq.github.io/bloopy"
).replace(/\/$/u, "");

const repo = "https://github.com/outlier-hq/bloopy";

const install = (item: string) =>
  `npx shadcn@latest add ${siteUrl}/r/${item}.json`;

const guides = docGroups[0]?.links ?? [];

const publicDir = path.resolve(import.meta.dirname, "../public");

const demosDir = path.resolve(import.meta.dirname, "../src/demos");

/** Escapes a value for a Markdown table cell. */
const cell = (text: string) =>
  text.replaceAll("|", "\\|").replaceAll("\n", " ");

const code = (text: string) => `\`${cell(text)}\``;

const pageMarkdown = (title: string, slug: string, doc: ComponentDoc) => {
  const lines = [
    `# ${title}`,
    "",
    `> ${doc.lede}`,
    "",
    `Web page: ${siteUrl}/docs/${slug}`,
    "",
    "## Install",
    "",
    "```sh",
    install(doc.item),
    "```",
    "",
    "## Use it well",
    "",
    ...doc.notes.map((note) => `- ${note}`),
    "",
  ];

  for (const demo of doc.demos) {
    const source = readFileSync(path.join(demosDir, `${demo}.tsx`), "utf-8");
    lines.push(`## Example: ${demo}`, "", "```tsx", source.trim(), "```", "");
  }

  if (doc.api !== undefined) {
    lines.push("## API reference", "");

    for (const part of doc.api) {
      lines.push(`### ${part.name}`, "");

      if (part.description !== undefined) {
        lines.push(part.description, "");
      }

      if (part.props.length > 0) {
        lines.push(
          "| Prop | Type | Default | Description |",
          "| --- | --- | --- | --- |",
          ...part.props.map(
            (prop) =>
              `| ${code(prop.name)} | ${code(prop.type)} | ${prop.default === undefined ? "-" : code(prop.default)} | ${cell(prop.description)} |`
          ),
          ""
        );
      }

      if (part.baseUi !== undefined && doc.baseUi !== undefined) {
        lines.push(
          `It also takes every prop of Base UI [\`${part.baseUi}\`](https://base-ui.com/react/components/${doc.baseUi}).`,
          ""
        );
      }
    }
  }

  if (doc.keyboard !== undefined && doc.keyboard.length > 0) {
    lines.push(
      "## Keyboard",
      "",
      "| Key | Action |",
      "| --- | --- |",
      ...doc.keyboard.map(
        (row) =>
          `| ${row.keys.split(" ").map(code).join(" ")} | ${cell(row.action)} |`
      ),
      ""
    );
  }

  if (doc.accessibility !== undefined) {
    lines.push(
      "## Accessibility",
      "",
      ...doc.accessibility.map((note) => `- ${note}`),
      ""
    );
  }

  return lines.join("\n");
};

mkdirSync(path.join(publicDir, "docs"), { recursive: true });

for (const link of docGroups.flatMap((group) => group.links)) {
  const doc = componentDocs.get(link.slug);

  if (doc !== undefined) {
    writeFileSync(
      path.join(publicDir, "docs", `${link.slug}.md`),
      pageMarkdown(link.title, link.slug, doc)
    );
  }
}

const components = docGroups.slice(1).flatMap((group) => [
  `\n### ${group.title}\n`,
  ...group.links.flatMap((link) => {
    const doc = componentDocs.get(link.slug);

    if (doc === undefined) {
      return [];
    }

    return [
      `#### [${link.title}](${siteUrl}/docs/${link.slug}.md)\n`,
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
  "Each component link below opens its docs page as Markdown, with examples, the API reference, keyboard keys, and accessibility notes. Drop `.md` from the link for the web page.",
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

writeFileSync(path.join(publicDir, "llms.txt"), text);

console.log(`Wrote llms.txt and the Markdown pages for ${siteUrl}.`);
