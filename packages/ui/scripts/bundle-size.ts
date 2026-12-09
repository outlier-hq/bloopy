/**
 * Measures what each component adds to an app's bundle, and checks it against a budget.
 *
 * Bundles each file in src/components and src/blocks on its own, the way an app bundles it after
 * `shadcn add`: a production Vite+ (Rolldown) build, minified, with React and react-dom external.
 * It reports two sizes per component, both minified and gzipped:
 *
 * - initial: the code that loads with the component.
 * - lazy: the code it loads later with `import()`, such as Shiki grammars. All of it, summed.
 *
 * With `--site`, it also reports the playground site's chunks from apps/www/dist, so run
 * `vp run build` first.
 *
 * It fails when a size is over its budget in bundle-size.json. With `--update`, it writes new
 * budgets instead: each measured size plus headroom.
 *
 *   vp run size [--site] [--update]
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

import { build } from "vite-plus";
import type { Rolldown } from "vite-plus";

type Chunk = Rolldown.OutputChunk;

interface Size {
  initial: number;
  lazy: number;
}

interface Budget {
  components: Partial<Record<string, Size>>;
  site: { main: number };
}

const isBudget = (value: unknown): value is Budget =>
  typeof value === "object" &&
  value !== null &&
  "components" in value &&
  "site" in value;

const ui = path.resolve(import.meta.dirname, "..");
const site = path.resolve(ui, "../../apps/www/dist");
const budgetFile = path.join(ui, "bundle-size.json");

/* A budget is the measured size plus 5%, and at least 1 kB more, rounded up to 0.1 kB. */
const withHeadroom = (bytes: number): number =>
  Math.ceil(Math.max(bytes * 1.05, bytes + 1000) / 100) * 100;

const gzip = (code: string | Uint8Array): number =>
  gzipSync(code, { level: 9 }).byteLength;

const kB = (bytes: number): string => (bytes / 1000).toFixed(1);

/* Every component and block file, by its registry name. */
const entries = (): { name: string; file: string }[] =>
  ["src/components", "src/blocks"].flatMap((dir) =>
    readdirSync(path.join(ui, dir))
      .filter((file) => /\.tsx?$/u.test(file))
      .map((file) => ({
        file: path.join(ui, dir, file),
        name: file.replace(/\.tsx?$/u, ""),
      }))
  );

/* React stays out of the bundle, because every app already has it. */
const external = /^react(?:-dom)?(?:\/.*)?$/u;

const bundle = async (file: string): Promise<Size> => {
  const result = await build({
    build: {
      emptyOutDir: false,
      minify: true,
      rolldownOptions: {
        external,
        input: file,
        preserveEntrySignatures: "exports-only",
      },
      write: false,
    },
    configFile: false,
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    logLevel: "silent",
    mode: "production",
    root: ui,
  });

  const output = Array.isArray(result) ? result[0] : result;

  if (output === undefined || !("output" in output)) {
    throw new Error(`The build of ${file} returned no output.`);
  }

  const chunks = new Map(
    output.output
      .filter((item): item is Chunk => item.type === "chunk")
      .map((chunk) => [chunk.fileName, chunk])
  );

  // The entry chunk and every chunk it imports statically load together.
  const initial = new Set<string>();

  const visit = (fileName: string) => {
    if (initial.has(fileName)) {
      return;
    }

    initial.add(fileName);

    for (const imported of chunks.get(fileName)?.imports ?? []) {
      visit(imported);
    }
  };

  for (const chunk of chunks.values()) {
    if (chunk.isEntry) {
      visit(chunk.fileName);
    }
  }

  let size: Size = { initial: 0, lazy: 0 };

  for (const chunk of chunks.values()) {
    const bytes = gzip(chunk.code);
    size = initial.has(chunk.fileName)
      ? { ...size, initial: size.initial + bytes }
      : { ...size, lazy: size.lazy + bytes };
  }

  return size;
};

/* The site's JavaScript chunks, largest first, and the one index.html loads. */
const siteChunks = () => {
  const assets = path.join(site, "assets");

  if (!existsSync(assets)) {
    throw new Error(`No site build in ${site}. Run \`vp run build\` first.`);
  }

  const html = readFileSync(path.join(site, "index.html"), "utf-8");

  const main = /<script[^>]+src="[^"]*\/assets\/(?<file>[^"]+\.js)"/u.exec(html)
    ?.groups?.file;

  const chunks = readdirSync(assets)
    .filter((file) => file.endsWith(".js"))
    .map((file) => {
      const code = readFileSync(path.join(assets, file));

      return { file, gzip: gzip(code), min: code.byteLength };
    })
    .toSorted((a, b) => b.gzip - a.gzip);

  const mainChunk = chunks.find((chunk) => chunk.file === main);

  if (!mainChunk) {
    throw new Error("Could not find the main chunk in index.html.");
  }

  return { chunks, main: mainChunk };
};

const args = new Set(process.argv.slice(2));
const update = args.has("--update");
const checkSite = args.has("--site");

const readBudget = (): Budget => {
  if (!existsSync(budgetFile)) {
    return { components: {}, site: { main: 0 } };
  }

  const value: unknown = JSON.parse(readFileSync(budgetFile, "utf-8"));

  if (!isBudget(value)) {
    throw new Error(`${budgetFile} is not a budget file.`);
  }

  return value;
};

const budget = readBudget();

const items = entries();

const sizes = await Promise.all(
  items.map(async ({ file }) => await bundle(file))
);

const failures: string[] = [];
const next: Budget = { components: {}, site: budget.site };

console.log("Component sizes in kB, minified and gzipped.\n");

console.log("| Component | Initial | Budget | Lazy | Budget |");

console.log("| --- | ---: | ---: | ---: | ---: |");

for (const [index, { name }] of items.entries()) {
  const size = sizes[index];
  const limit = budget.components[name];
  next.components[name] = {
    initial: withHeadroom(size.initial),
    lazy: size.lazy === 0 ? 0 : withHeadroom(size.lazy),
  };

  if (limit === undefined) {
    failures.push(`${name} has no budget.`);
  } else {
    for (const key of ["initial", "lazy"] as const) {
      if (size[key] > limit[key]) {
        failures.push(
          `${name} ${key} is ${kB(size[key])} kB, over its ${kB(limit[key])} kB budget.`
        );
      }
    }
  }

  const initialLimit = limit === undefined ? "-" : kB(limit.initial);
  const lazyLimit = limit === undefined ? "-" : kB(limit.lazy);

  console.log(
    `| ${name} | ${kB(size.initial)} | ${initialLimit} | ${kB(size.lazy)} | ${lazyLimit} |`
  );
}

for (const name of Object.keys(budget.components)) {
  if (next.components[name] === undefined) {
    failures.push(`${name} has a budget but no file.`);
  }
}

if (checkSite) {
  const { chunks, main } = siteChunks();
  next.site = { main: withHeadroom(main.gzip) };
  console.log("\nSite chunks in kB, largest first.\n");
  console.log("| Chunk | Minified | Gzipped |");
  console.log("| --- | ---: | ---: |");

  for (const chunk of chunks.slice(0, 10)) {
    const label = chunk === main ? `${chunk.file} (main)` : chunk.file;
    console.log(`| ${label} | ${kB(chunk.min)} | ${kB(chunk.gzip)} |`);
  }

  console.log(
    `\nThe main chunk is ${kB(main.gzip)} kB gzipped. Budget: ${kB(budget.site.main)} kB.`
  );

  if (main.gzip > budget.site.main) {
    failures.push(
      `The site's main chunk is ${kB(main.gzip)} kB, over its ${kB(budget.site.main)} kB budget.`
    );
  }
}

if (update) {
  writeFileSync(budgetFile, `${JSON.stringify(next, null, 2)}\n`);
  console.log(
    `\nWrote new budgets to ${path.relative(process.cwd(), budgetFile)}.`
  );
} else if (failures.length > 0) {
  console.error(`\n${failures.join("\n")}`);
  console.error(
    "\nMake the component smaller, or raise its budget with `vp run size --update`. See docs/engineering/bundle-size.md."
  );
  process.exitCode = 1;
} else {
  console.log("\nEvery size is within its budget.");
}
