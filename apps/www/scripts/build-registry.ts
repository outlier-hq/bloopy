/**
 * Builds the Bloopy shadcn registry from the @bloopy/ui source.
 *
 * Reads the registry source (packages/ui/registry.ts), inlines each file, rewrites relative imports
 * to shadcn aliases, finds npm and registry dependencies, and turns the token stylesheet into
 * `cssVars` and `css`. Writes public/r/<name>.json for each item and public/r/registry.json.
 *
 * Items link to each other by absolute URL. Set BLOOPY_URL to the site URL, without a trailing
 * slash, when the site is not at the default URL.
 *
 * A block (`registry:block`) is a screen built from Bloopy components. Its files ship as
 * `registry:component`, so the shadcn CLI puts them in `components/`, and the components it imports
 * become its registry dependencies.
 *
 * A theme preset (a `registry:theme` in `src/themes/`) ships only its `cssVars` and depends on
 * the Bloopy theme, so the shadcn CLI writes its tokens over the Bloopy ones.
 *
 * A language pack (a `registry:lib` in `src/locales/`) lands in `lib/locales/`, and depends on the
 * `locale` item through its import. `bloopy.json` installs every item except blocks, presets, and
 * language packs.
 *
 *   vpx scripts/build-registry.ts
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { registry } from "@bloopy/ui/registry";
import type { RegistryItemType, RegistrySourceItem } from "@bloopy/ui/registry";

/* Block files ship as `registry:component`, which the shadcn CLI puts in the components folder. */
type RegistryFileType =
  | Exclude<RegistryItemType, "registry:block">
  | "registry:component";

interface RegistryFile {
  path: string;
  type: RegistryFileType;
  content?: string;
}

interface CssObject {
  [key: string]: string | CssObject;
}

interface RegistryItem {
  $schema?: string;
  name: string;
  type: RegistryItemType | "registry:style";
  title: string;
  description: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryFile[];
  cssVars?: Record<"theme" | "light" | "dark", Record<string, string>>;
  css?: CssObject;
}

const ui = path.resolve(import.meta.dirname, "../../../packages/ui");
const out = path.resolve(import.meta.dirname, "../public/r");

const siteUrl = (
  process.env.BLOOPY_URL ?? "https://outlier-hq.github.io/bloopy"
).replace(/\/$/u, "");

const itemUrl = (name: string) => `${siteUrl}/r/${name}.json`;

interface Placement {
  importPath: string;
  target: string;
  type: RegistryFileType;
}

/* Where a file lands in the user's project, how other files import it, and its file type. */
const placement = (file: string, type: RegistryItemType): Placement => {
  const { base, name } = path.parse(file);

  if (type === "registry:lib" && file.startsWith("src/locales/")) {
    return {
      importPath: `@/lib/locales/${name}`,
      target: `lib/locales/${base}`,
      type,
    };
  }

  if (type === "registry:lib") {
    return { importPath: `@/lib/${name}`, target: `lib/${base}`, type };
  }

  if (type === "registry:hook") {
    return { importPath: `@/hooks/${name}`, target: `hooks/${base}`, type };
  }

  if (type === "registry:block") {
    return {
      importPath: `@/components/${name}`,
      target: `components/${base}`,
      type: "registry:component",
    };
  }

  return {
    importPath: `@/components/ui/${name}`,
    target: `ui/${base}`,
    type: "registry:ui",
  };
};

/* Each source file (absolute path), the item that ships it, and its import path. */
const owners = new Map<string, { item: string; importPath: string }>(
  registry.items.flatMap((item: RegistrySourceItem) =>
    item.type === "registry:theme"
      ? []
      : item.files.map((file) => [
          path.join(ui, file),
          {
            importPath: placement(file, item.type).importPath,
            item: item.name,
          },
        ])
  )
);

// The shadcn CLI creates lib/utils.ts with the same `cn` helper.
owners.set(path.join(ui, "src/lib/cn.ts"), {
  importPath: "@/lib/utils",
  item: "",
});

const packageName = (specifier: string) => {
  const parts = specifier.split("/");

  return specifier.startsWith("@")
    ? parts.slice(0, 2).join("/")
    : (parts[0] ?? specifier);
};

const peerPackages = new Set(["react", "react-dom"]);

/*
 * The version range of each npm package, from the pnpm catalog. Items name their dependencies with
 * these ranges, such as `recharts@^3.11.3`, so the shadcn CLI installs a release within the major
 * version Bloopy is built and tested with, and a new major release cannot break an install.
 */
const catalog = new Map(
  [
    ...readFileSync(
      path.resolve(import.meta.dirname, "../../../pnpm-workspace.yaml"),
      "utf-8"
    )
      .split(/^catalog:\n/mu)[1]
      .split(/^\S/mu)[0]
      .matchAll(/^ {2}"?(?<name>[^":\s]+)"?: (?<range>\S+)$/gmu),
  ].map((match) => [match.groups?.name ?? "", match.groups?.range ?? ""])
);

/** Adds the catalog range to an npm package name. Fails when the catalog does not list it. */
const withVersion = (name: string) => {
  const range = catalog.get(name);

  if (range === undefined || !/^[\^~]?\d/u.test(range)) {
    throw new Error(
      `${name} needs a version range in the catalog in pnpm-workspace.yaml.`
    );
  }

  return `${name}@${range}`;
};

/*
 * Peer dependencies that a package needs at the same version as React. Recharts reads React
 * elements with `react-is`, and a package manager may give it an old copy that misreads React 19
 * elements. See ADR-0006.
 */
const companions = new Map([["recharts", ["react-is"]]]);

const buildFile = (item: RegistrySourceItem, file: string) => {
  const source = path.join(ui, file);
  const dependencies = new Set<string>();
  const registryDependencies = new Set<string>();

  const content = readFileSync(source, "utf-8").replaceAll(
    /from "(?<specifier>[^"]+)"/gu,
    (match, specifier: string) => {
      if (!specifier.startsWith(".")) {
        const name = packageName(specifier);

        if (!peerPackages.has(name)) {
          dependencies.add(withVersion(name));
        }

        for (const companion of companions.get(name) ?? []) {
          dependencies.add(withVersion(companion));
        }

        return match;
      }

      const owner = owners.get(path.resolve(path.dirname(source), specifier));

      if (owner === undefined) {
        throw new Error(
          `${file} imports ${specifier}, which no registry item ships.`
        );
      }

      if (owner.item !== "" && owner.item !== item.name) {
        registryDependencies.add(itemUrl(owner.item));
      }

      return `from "${owner.importPath}"`;
    }
  );

  // The directive must stay the first line, or Next.js treats the file as a server component.
  if (
    content.trimStart().startsWith('"use client"') &&
    !content.startsWith('"use client";\n')
  ) {
    throw new Error(`${file} must start with "use client";.`);
  }

  const { target, type } = placement(file, item.type);

  return {
    dependencies,
    file: { content, path: target, type },
    registryDependencies,
  };
};

interface RegistryIndex {
  $schema: string;
  name: string;
  homepage: string;
  items: Omit<RegistryItem, "css" | "cssVars">[];
}

interface CssBlock {
  declarations: Record<string, string>;
  blocks: Record<string, CssBlock>;
}

/* Finds the index of the `}` that closes the block opened just before `start`. */
const closingBrace = (source: string, start: number) => {
  let depth = 1;
  let index = start;

  while (depth > 0 && index < source.length) {
    if (source[index] === "{") {
      depth += 1;
    } else if (source[index] === "}") {
      depth -= 1;
    }

    index += 1;
  }

  return index - 1;
};

/* Finds the next `;` or `{` outside parentheses. */
const statementEnd = (source: string, start: number) => {
  let parens = 0;

  for (let index = start; index < source.length; index += 1) {
    const character = source[index];

    if (character === "(") {
      parens += 1;
    } else if (character === ")") {
      parens -= 1;
    } else if (parens === 0 && (character === ";" || character === "{")) {
      return index;
    }
  }

  return source.length;
};

/* A small parser for the token stylesheet. It skips statement at-rules such as @source. */
const parseCss = (source: string): CssBlock => {
  const block: CssBlock = { blocks: {}, declarations: {} };
  let index = 0;

  while (index < source.length) {
    const end = statementEnd(source, index);
    const head = source.slice(index, end).trim().replaceAll(/\s+/gu, " ");

    if (end >= source.length) {
      break;
    }

    if (source[end] === "{") {
      const close = closingBrace(source, end + 1);
      block.blocks[head] = parseCss(source.slice(end + 1, close));
      index = close + 1;
    } else {
      const colon = head.indexOf(":");

      if (head !== "" && !head.startsWith("@")) {
        block.declarations[head.slice(0, colon).trim()] = head
          .slice(colon + 1)
          .trim();
      }

      index = end + 1;
    }
  }

  return block;
};

const toCssObject = (block: CssBlock): CssObject => ({
  ...block.declarations,
  ...Object.fromEntries(
    Object.entries(block.blocks).map(([selector, child]) => [
      selector,
      toCssObject(child),
    ])
  ),
});

const variables = (block: CssBlock | undefined) =>
  Object.fromEntries(
    Object.entries(block?.declarations ?? {}).map(([name, value]) => [
      name.replace(/^--/u, ""),
      value,
    ])
  );

const fonts = ["@fontsource-variable/fredoka", "@fontsource-variable/nunito"];

/* A language pack is one language. People add the ones they want. */
const isLanguagePack = (item: RegistrySourceItem) =>
  item.files.every((file) => file.startsWith("src/locales/"));

/* A theme preset changes some tokens of the Bloopy theme, so it installs on top of it. */
const isPreset = (item: RegistrySourceItem) =>
  item.type === "registry:theme" &&
  item.files.every((file) => file.startsWith("src/themes/"));

const buildPreset = (item: RegistrySourceItem): RegistryItem => {
  const source = item.files
    .map((file) => readFileSync(path.join(ui, file), "utf-8"))
    .join("\n");

  const { ":root": light, ".dark": dark } = parseCss(
    source.replaceAll(/\/\*[\s\S]*?\*\//gu, "")
  ).blocks;

  return {
    cssVars: { dark: variables(dark), light: variables(light), theme: {} },
    description: item.description,
    name: item.name,
    registryDependencies: [itemUrl("theme")],
    title: item.title,
    type: item.type,
  };
};

const buildTheme = (item: RegistrySourceItem): RegistryItem => {
  const source = item.files
    .map((file) => readFileSync(path.join(ui, file), "utf-8"))
    .join("\n");

  const styles = parseCss(source.replaceAll(/\/\*[\s\S]*?\*\//gu, ""));

  const {
    ":root": light,
    ".dark": dark,
    "@theme inline": theme,
    ...rest
  } = styles.blocks;

  return {
    css: {
      // Load the two open-source fonts that the theme names.
      ...Object.fromEntries(fonts.map((font) => [`@import "${font}"`, {}])),
      ...toCssObject({ blocks: rest, declarations: {} }),
    },
    dependencies: fonts.map(withVersion),
    cssVars: {
      // shadcn themes set every role in .dark. Repeat the light aliases there, so they replace it.
      dark: {
        ...Object.fromEntries(
          Object.entries(variables(light)).filter(([, value]) =>
            value.startsWith("var(")
          )
        ),
        ...variables(dark),
      },
      light: variables(light),
      theme: variables(theme),
    },
    description: item.description,
    name: item.name,
    title: item.title,
    type: item.type,
  };
};

const buildItem = (item: RegistrySourceItem): RegistryItem => {
  if (isPreset(item)) {
    return buildPreset(item);
  }

  if (item.type === "registry:theme") {
    return buildTheme(item);
  }

  const built = item.files.map((file) => buildFile(item, file));

  return {
    dependencies: [
      ...new Set(built.flatMap((entry) => [...entry.dependencies])),
    ].toSorted(),
    description: item.description,
    files: built.map((entry) => entry.file),
    name: item.name,
    registryDependencies: [
      itemUrl("theme"),
      ...new Set(built.flatMap((entry) => [...entry.registryDependencies])),
    ],
    title: item.title,
    type: item.type,
  };
};

const items: RegistryItem[] = [
  ...registry.items.map(buildItem),
  {
    description:
      "Every Bloopy component, the reward kit, sound and haptics, and the theme.",
    name: "bloopy",
    // Blocks are whole screens, presets replace the look, and a language pack is one language.
    // People add the ones they want.
    registryDependencies: registry.items
      .filter(
        (item: RegistrySourceItem) =>
          item.type !== "registry:block" &&
          !isPreset(item) &&
          !isLanguagePack(item)
      )
      .map((item) => itemUrl(item.name)),
    title: "Bloopy",
    // A style, so the shadcn CLI replaces the existing theme variables instead of keeping them.
    type: "registry:style",
  },
];

const json = (value: RegistryItem | RegistryIndex) =>
  `${JSON.stringify(value, undefined, 2)}\n`;

rmSync(out, { force: true, recursive: true });

mkdirSync(out, { recursive: true });

for (const item of items) {
  writeFileSync(
    path.join(out, `${item.name}.json`),
    json({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      ...item,
    })
  );
}

writeFileSync(
  path.join(out, "registry.json"),
  json({
    $schema: "https://ui.shadcn.com/schema/registry.json",
    homepage: siteUrl,
    items: items.map(({ css: _css, cssVars: _cssVars, files, ...item }) => ({
      ...item,
      files: files?.map((file) => ({ path: file.path, type: file.type })) ?? [],
    })),
    name: registry.name,
  })
);

console.log(`Built ${items.length} registry items for ${siteUrl}.`);
