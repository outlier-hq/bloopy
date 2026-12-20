/**
 * Writes `public/llms.txt`: a plain-text map of Bloopy for AI agents. It lists every docs page,
 * and every component with its install command and its usage rules.
 * See https://llmstxt.org.
 *
 * It also writes `public/docs/<slug>.md`: each component page as Markdown, with its demos, API
 * reference, keyboard table, and accessibility notes, and each block page with its example and
 * the components it uses. `llms.txt` links to these files.
 *
 * It also writes `public/components.json`: the same component and block data as JSON, for agents
 * and tools that want props, parts, and examples without parsing Markdown.
 *
 * It also writes `public/llms-full.txt`: `DESIGN.md` and every component and block page in one
 * file, for agents that read everything at once.
 *
 * Each component page says what the component is not for. That comes from the "Pick the right
 * component" table in `DESIGN.md`, and the build fails when a row of the table cannot be read.
 *
 * It also copies the changelog of `@bloopy/ui` to `public/changelog.md`, and writes it as an RSS
 * feed to `public/changelog.xml`.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import uiPackage from "../../../packages/ui/package.json" with { type: "json" };
import { blockDocs } from "../src/docs/blocks.ts";
import type { BlockDoc } from "../src/docs/blocks.ts";
import { parseChangelog } from "../src/docs/changelog.ts";
import type { Change } from "../src/docs/changelog.ts";
import { componentDocs } from "../src/docs/components.ts";
import type { ComponentDoc } from "../src/docs/components.ts";
import { docGroups } from "../src/docs/nav.ts";
import {
  namesIn,
  notForBySlug,
  parsePicks,
  pickSentence,
  slugsByPart,
} from "../src/docs/pickers.ts";

const siteUrl = (
  process.env.BLOOPY_URL ?? "https://outlier-hq.github.io/bloopy"
).replace(/\/$/u, "");

const repo = "https://github.com/outlier-hq/bloopy";

const install = (item: string) =>
  `npx shadcn@latest add ${siteUrl}/r/${item}.json`;

const guides = docGroups[0]?.links ?? [];

const publicDir = path.resolve(import.meta.dirname, "../public");

const demosDir = path.resolve(import.meta.dirname, "../src/demos");

const design = readFileSync(
  path.resolve(import.meta.dirname, "../../../DESIGN.md"),
  "utf-8"
);

const picks = parsePicks(design);
const parts = slugsByPart(componentDocs);

if (picks.length === 0) {
  throw new Error('DESIGN.md has no "Pick the right component" table.');
}

for (const pick of picks) {
  const named = [...namesIn(pick.use)].some((name) => parts.has(name));

  if (pick.not === "" || !(named || pick.use.includes("block"))) {
    throw new Error(
      `This row of "Pick the right component" in DESIGN.md needs three cells, and a component or block in backticks in "Use": ${pick.task}`
    );
  }
}

const notFor = notForBySlug(picks, componentDocs);

/** Escapes a value for a Markdown table cell. */
const cell = (text: string) =>
  text.replaceAll("|", "\\|").replaceAll("\n", " ");

const code = (text: string) => `\`${cell(text)}\``;

/** The anatomy of a compound component as a JSX code block, with a heading or a label. */
const anatomy = (doc: ComponentDoc, heading: string) =>
  doc.anatomy === undefined
    ? []
    : [heading, "", "```tsx", doc.anatomy, "```", ""];

/** The "Not for" section of a component page, or nothing when no row of the table names it. */
const notForLines = (slug: string) => {
  const rows = notFor.get(slug) ?? [];

  return rows.length === 0
    ? []
    : ["## Not for", "", ...rows.map((pick) => `- ${pickSentence(pick)}`), ""];
};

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
    ...anatomy(doc, "## Anatomy"),
    "## Use it well",
    "",
    ...doc.notes.map((note) => `- ${note}`),
    "",
    ...notForLines(slug),
  ];

  for (const demo of doc.demos) {
    const source = readFileSync(path.join(demosDir, `${demo}.tsx`), "utf-8");
    lines.push(`## Example: ${demo}`, "", "```tsx", source.trim(), "```", "");
  }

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

  if (doc.keyboard.length > 0) {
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

  lines.push(
    "## Accessibility",
    "",
    ...doc.accessibility.map((note) => `- ${note}`),
    ""
  );

  return lines.join("\n");
};

const titleOf = (slug: string) =>
  docGroups.flatMap((group) => group.links).find((link) => link.slug === slug)
    ?.title ?? slug;

const blockMarkdown = (title: string, slug: string, doc: BlockDoc) => {
  const source = readFileSync(path.join(demosDir, `${doc.demo}.tsx`), "utf-8");

  return [
    `# ${title}`,
    "",
    `> ${doc.lede}`,
    "",
    `Web page: ${siteUrl}/docs/${slug}`,
    "",
    "## Install",
    "",
    `It installs into \`components/${doc.item}.tsx\`, with every component it uses.`,
    "",
    "```sh",
    install(doc.item),
    "```",
    "",
    "## Built from",
    "",
    ...doc.uses.map((use) => `- [${titleOf(use)}](${siteUrl}/docs/${use}.md)`),
    "",
    "## Use it well",
    "",
    ...doc.notes.map((note) => `- ${note}`),
    "",
    "## Example",
    "",
    "```tsx",
    source.trim(),
    "```",
    "",
    "## Accessibility",
    "",
    ...doc.accessibility.map((note) => `- ${note}`),
    "",
  ].join("\n");
};

mkdirSync(path.join(publicDir, "docs"), { recursive: true });

/** Every component and block page as Markdown, in the order of the docs navigation. */
const pages: string[] = [];

for (const link of docGroups.flatMap((group) => group.links)) {
  const doc = componentDocs.get(link.slug);
  const block = blockDocs.get(link.slug);

  let markdown: string | undefined;

  if (doc !== undefined) {
    markdown = pageMarkdown(link.title, link.slug, doc);
  } else if (block !== undefined) {
    markdown = blockMarkdown(link.title, link.slug, block);
  }

  if (markdown !== undefined) {
    writeFileSync(path.join(publicDir, "docs", `${link.slug}.md`), markdown);
    pages.push(markdown);
  }
}

const componentGroups = docGroups
  .slice(1)
  .filter((group) => group.links.some((link) => componentDocs.has(link.slug)));

const components = componentGroups.flatMap((group) => [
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
      ...anatomy(doc, "Anatomy:"),
      ...doc.notes.map((note) => `- ${note}`),
      "",
    ];
  }),
]);

const blocks = docGroups
  .flatMap((group) => group.links)
  .flatMap((link) => {
    const doc = blockDocs.get(link.slug);

    if (doc === undefined) {
      return [];
    }

    return [
      `### [${link.title}](${siteUrl}/docs/${link.slug}.md)\n`,
      doc.lede,
      "",
      `Install: \`${install(doc.item)}\``,
      "",
      ...doc.notes.map((note) => `- ${note}`),
      "",
    ];
  });

const text = [
  "# Bloopy",
  "",
  "> Bloopy is an open-source React component library with a chunky, bubbly, gamified style: UI that feels good to press. It has a reward kit (XP bars, streaks, achievements, celebrations, confetti, and a mascot named Bloop) and optional sound and haptics. It is built on Base UI and Tailwind CSS v4, and it ships as a shadcn registry.",
  "",
  "Requirements: React 19, Tailwind CSS v4, and a project set up with `npx shadcn@latest init`.",
  "",
  `Install everything (theme, fonts, feedback provider, and all components): \`${install("bloopy")} -o\``,
  "",
  `Theme presets change the look on top of the theme. Add one: \`${install("theme-blueberry")}\` (royal blue, very round), \`theme-lagoon\` (teal, sea-glass surfaces), \`theme-licorice\` (black and white, crisp, for dashboards), \`theme-sorbet\` (berry, cream surfaces), or \`theme-toffee\` (caramel, oat surfaces). The theme editor at ${siteUrl}/themes tunes the primary color, roundness, and press depth, and gives CSS to paste.`,
  "",
  "Components install into `@/components/ui`. The feedback provider installs into `@/lib/feedback` and the press hook into `@/hooks/use-press`.",
  "",
  `To add items by name, add \`"registries": { "@bloopy": "${siteUrl}/r/{name}.json" }\` to \`components.json\`. Then run \`npx shadcn@latest add @bloopy/button\`, and the shadcn MCP server can search \`@bloopy\`.`,
  "",
  "Rules:",
  "",
  "- Use role tokens such as `bg-primary` and `text-success-ink`. Never hardcode colors, radii, or press depth.",
  "- Use one `primary` button per screen.",
  "- Only things people press look pressable. Use `Button`, `Choice`, or the `chunky` utility for them.",
  "- Keep sound and haptics off unless the person turns them on.",
  `- If the app has the Bloopy lint rules (\`@bloopy/ui/oxlint\`, often with \`@shadcn/lint\`), run the linter and fix each \`bloopy/\` and \`shadcn/\` warning as its message says. Do not edit a component to silence a rule. See ${siteUrl}/docs/lint-rules.`,
  `- Wrap the app once in \`BloopyProvider\` from \`@/components/ui/provider\` (\`${install("provider")}\`). It takes \`direction\`, \`locale\`, \`messages\`, \`sound\`, \`haptics\`, and the CSP \`nonce\`, and wraps \`DirectionProvider\`, \`LocaleProvider\`, \`FeedbackProvider\`, and Base UI's \`CSPProvider\`, which still work on their own.`,
  '- For a right-to-left app, set `dir="rtl"` on `html` and pass `direction="rtl"` to `BloopyProvider`. Use logical classes such as `ps-4` and `text-start`.',
  `- Components speak English by default. For another language, add its pack, such as \`${install("locale-id")}\`, and pass it: \`<BloopyProvider locale="id" messages={idMessages}>\`. Packs: \`locale-id\`, \`locale-es\`, \`locale-pt-br\`, \`locale-fr\`, \`locale-de\`, \`locale-ja\`, \`locale-zh-cn\`, and \`locale-ar\`. A component's own prop still wins over the pack.`,
  "",
  "## Docs",
  "",
  "Each component link below opens its docs page as Markdown, with examples, the API reference, keyboard keys, and accessibility notes. Drop `.md` from the link for the web page.",
  "",
  `- [DESIGN.md](${repo}/blob/main/DESIGN.md): the full style rules. Read it before you build UI with Bloopy.`,
  ...guides.map((link) => `- [${link.title}](${siteUrl}/docs/${link.slug})`),
  `- [Registry index](${siteUrl}/r/registry.json): every registry item, for the shadcn CLI and MCP server.`,
  `- [Component data](${siteUrl}/components.json): every component as JSON, with its parts, props, keyboard keys, accessibility notes, and example source. Use it when you need the API without reading Markdown.`,
  `- [Agent skill](${repo}/blob/main/skills/bloopy/SKILL.md): the \`bloopy\` skill in the Agent Skills format. Install it with \`npx skills add outlier-hq/bloopy\`.`,
  `- [Changelog](${siteUrl}/changelog.md): what changed in each release, newest first.`,
  `- [Everything in one file](${siteUrl}/llms-full.txt): \`DESIGN.md\` and every component and block page. It is large. Read it only when you need all of it.`,
  "",
  "## Components",
  ...components,
  "## Blocks",
  "",
  "Blocks are whole screens built only from Bloopy components. Each one installs into `components/` and pulls in the components it uses. `bloopy.json` does not include blocks: add the ones you want.",
  "",
  ...blocks,
  `Paid block packs (onboarding, paywall and shop, streaks and progress) come from a private registry with a licence key. See ${siteUrl}/blocks. Do not copy their code from anywhere else.`,
  "",
  "## Optional",
  "",
  `- [Demo app](${siteUrl}/demo): a daily quiz app made only of Bloopy components.`,
  `- [Source code](${repo})`,
  "",
].join("\n");

writeFileSync(path.join(publicDir, "llms.txt"), text);

/** Pushes each Markdown heading down one level, so a page fits under one heading of the file. */
const nest = (markdown: string) => {
  let inCode = false;

  return markdown
    .split("\n")
    .map((line) => {
      if (line.startsWith("```")) {
        inCode = !inCode;
      }

      return !inCode && /^#{1,5} /u.test(line) ? `#${line}` : line;
    })
    .join("\n");
};

writeFileSync(
  path.join(publicDir, "llms-full.txt"),
  `${[
    "# Bloopy: the full docs",
    `> Every Bloopy docs page in one file, for @bloopy/ui ${uiPackage.version}. The short map is ${siteUrl}/llms.txt.`,
    nest(design.trim()),
    ...pages.map((page) => nest(page.trim())),
  ].join("\n\n")}\n`
);

/** The source of each demo, so an agent can copy a working example. */
const examples = (demos: string[]) =>
  demos.map((demo) => ({
    name: demo,
    source: readFileSync(path.join(demosDir, `${demo}.tsx`), "utf-8").trim(),
  }));

const manifest = {
  name: "bloopy",
  version: uiPackage.version,
  homepage: siteUrl,
  registry: `${siteUrl}/r/registry.json`,
  components: componentGroups.flatMap((group) =>
    group.links.flatMap((link) => {
      const doc = componentDocs.get(link.slug);

      if (doc === undefined) {
        return [];
      }

      return [
        {
          slug: link.slug,
          title: link.title,
          group: group.title,
          description: doc.lede,
          docs: `${siteUrl}/docs/${link.slug}.md`,
          registryItem: `${siteUrl}/r/${doc.item}.json`,
          install: install(doc.item),
          anatomy: doc.anatomy ?? null,
          baseUi:
            doc.baseUi === undefined
              ? null
              : `https://base-ui.com/react/components/${doc.baseUi}`,
          notes: doc.notes,
          notFor: (notFor.get(link.slug) ?? []).map(pickSentence),
          parts: doc.api.map((part) => ({
            name: part.name,
            description: part.description ?? null,
            baseUi: part.baseUi ?? null,
            props: part.props.map((prop) => ({
              name: prop.name,
              type: prop.type,
              default: prop.default ?? null,
              description: prop.description,
            })),
          })),
          keyboard: doc.keyboard,
          accessibility: doc.accessibility,
          examples: examples(doc.demos),
        },
      ];
    })
  ),
  blocks: docGroups
    .flatMap((group) => group.links)
    .flatMap((link) => {
      const doc = blockDocs.get(link.slug);

      if (doc === undefined) {
        return [];
      }

      return [
        {
          slug: link.slug,
          title: link.title,
          description: doc.lede,
          docs: `${siteUrl}/docs/${link.slug}.md`,
          registryItem: `${siteUrl}/r/${doc.item}.json`,
          install: install(doc.item),
          uses: doc.uses,
          notes: doc.notes,
          accessibility: doc.accessibility,
          examples: examples([doc.demo]),
        },
      ];
    }),
};

writeFileSync(
  path.join(publicDir, "components.json"),
  `${JSON.stringify(manifest, null, 2)}\n`
);

const changelogPath = path.resolve(
  import.meta.dirname,
  "../../../packages/ui/CHANGELOG.md"
);

copyFileSync(changelogPath, path.join(publicDir, "changelog.md"));

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/** The inline Markdown that changesets writes (`code`, **bold**, and [links](url)) as HTML. */
const inlineHtml = (markdown: string) =>
  markdown
    .split(/(?<token>`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/u)
    .map((part) => {
      const link = /^\[(?<label>[^\]]+)\]\((?<url>[^)]+)\)$/u.exec(
        part
      )?.groups;

      if (part.startsWith("`") && part.endsWith("`") && part.length > 1) {
        return `<code>${escapeXml(part.slice(1, -1))}</code>`;
      }

      if (part.startsWith("**") && part.endsWith("**")) {
        return `<strong>${escapeXml(part.slice(2, -2))}</strong>`;
      }

      if (link?.label !== undefined && link.url !== undefined) {
        return `<a href="${escapeXml(link.url)}">${escapeXml(link.label)}</a>`;
      }

      return escapeXml(part);
    })
    .join("");

const changeHtml = (change: Change) =>
  [
    `<p>${inlineHtml(change.summary)}</p>`,
    ...change.body.map((block) =>
      block.kind === "paragraph"
        ? `<p>${inlineHtml(block.text)}</p>`
        : `<ul>${block.items.map((item) => `<li>${inlineHtml(item)}</li>`).join("")}</ul>`
    ),
    change.pullRequest === undefined
      ? ""
      : `<p><a href="${escapeXml(change.pullRequest.url)}">Pull request ${escapeXml(change.pullRequest.label)}</a></p>`,
  ].join("");

/*
 * The date of each release is the date of its git tag, such as `@bloopy/ui@0.13.0`. The deploy
 * checks out the whole history, so the tags are there. Without them, the items have no date.
 */
const releaseDates = (() => {
  try {
    const refs = execFileSync(
      "git",
      [
        "for-each-ref",
        "--format=%(refname:short) %(creatordate:rfc2822)",
        "refs/tags/@bloopy/ui@*",
      ],
      { encoding: "utf-8" }
    );

    return new Map(
      refs
        .split("\n")
        .filter((line) => line !== "")
        .map((line) => {
          const space = line.indexOf(" ");

          return [
            line.slice(0, space).replace("@bloopy/ui@", ""),
            line.slice(space + 1),
          ];
        })
    );
  } catch {
    return new Map<string, string>();
  }
})();

const releases = parseChangelog(readFileSync(changelogPath, "utf-8"));

const feedItems = releases.map((release) => {
  const url = `${siteUrl}/changelog/#v${release.version}`;
  const date = releaseDates.get(release.version);

  const html = release.groups
    .map(
      (group) =>
        `<h3>${escapeXml(group.title)}</h3><ul>${group.changes.map((change) => `<li>${changeHtml(change)}</li>`).join("")}</ul>`
    )
    .join("");

  return [
    "    <item>",
    `      <title>@bloopy/ui ${release.version}</title>`,
    `      <link>${url}</link>`,
    `      <guid isPermaLink="true">${url}</guid>`,
    ...(date === undefined ? [] : [`      <pubDate>${date}</pubDate>`]),
    `      <description>${escapeXml(html)}</description>`,
    "    </item>",
  ].join("\n");
});

const latestDate = releaseDates.get(releases[0]?.version ?? "");

writeFileSync(
  path.join(publicDir, "changelog.xml"),
  `${[
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>Bloopy changelog</title>",
    `    <link>${siteUrl}/changelog/</link>`,
    `    <atom:link href="${siteUrl}/changelog.xml" rel="self" type="application/rss+xml" />`,
    "    <description>What changed in each release of @bloopy/ui, newest first.</description>",
    "    <language>en</language>",
    ...(latestDate === undefined
      ? []
      : [`    <pubDate>${latestDate}</pubDate>`]),
    ...feedItems,
    "  </channel>",
    "</rss>",
  ].join("\n")}\n`
);

console.log(
  `Wrote llms.txt, llms-full.txt, components.json, the Markdown pages, changelog.md, and changelog.xml for ${siteUrl}.`
);
