/**
 * Installs the Bloopy registry with the real shadcn CLI into new Vite apps, then type checks and
 * builds each app. It fails when an item does not install, or when the app does not type check
 * or build after the install.
 *
 * 1. Starts a static server for public/ on a free local port.
 * 2. Builds the registry with BLOOPY_URL set to that server, so items link to each other there.
 * 3. Creates one new app with `shadcn init` (the Vite template and Base UI). Each case below
 *    gets its own copy of it.
 * 4. Runs each case: `shadcn add`, then `tsc -b` and `vite build` in the app.
 *
 * Cases:
 * - everything: `bloopy.json`, then every block, every theme preset, and every language pack, by
 *   URL, as the README says.
 * - each block alone, by the `@bloopy` namespace, so one command must bring all it needs.
 * - with --each: each other item alone, by the `@bloopy` namespace. This is slow.
 * - next-app-router: a Next.js app (`shadcn init --template next`) whose server component page
 *   renders `BloopyProvider`, `Button`, and `Card`, then `next build`. It fails when a file that
 *   needs the browser lacks "use client".
 *
 * The app imports every installed file, so `vite build` resolves every import, not only the ones
 * that the starter App uses.
 *
 *   vpx scripts/smoke-registry.ts                  # everything, and each block
 *   vpx scripts/smoke-registry.ts --each           # also each item alone
 *   vpx scripts/smoke-registry.ts --only=chart,kbd # only these items, each alone
 *   vpx scripts/smoke-registry.ts --only=next-app-router # only the Next.js case
 *   vpx scripts/smoke-registry.ts --keep           # keep the apps for a look afterwards
 *   vpx scripts/smoke-registry.ts --jobs=2         # cases at a time (default 3)
 *
 * The output in public/r/ links to the local server afterwards. `vp run dev` and `vp run build`
 * build it again.
 */
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  createReadStream,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";

import { registry } from "@bloopy/ui/registry";

/*
 * The shadcn CLI version under test. Update it on purpose, run this script, and fix what breaks.
 * The Vite template, its TypeScript, and the npm packages that items depend on still come from
 * npm at their latest versions, like they do for people who install Bloopy.
 */
const shadcn = "shadcn@4.24.1";

const { values: options } = parseArgs({
  options: {
    each: { default: false, type: "boolean" },
    jobs: { default: "3", type: "string" },
    keep: { default: false, type: "boolean" },
    only: { type: "string" },
  },
});

const www = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(www, "public");

const types = new Map([
  [".css", "text/css"],
  [".html", "text/html"],
  [".js", "text/javascript"],
  [".json", "application/json"],
  [".txt", "text/plain"],
]);

/* A static file server for public/, so the shadcn CLI fetches the registry over HTTP. */
const server = createServer((request, response) => {
  const { pathname } = new URL(request.url ?? "/", "http://localhost");

  const file = path.join(
    publicDir,
    path.normalize(decodeURIComponent(pathname))
  );

  if (
    !file.startsWith(publicDir) ||
    !existsSync(file) ||
    !statSync(file).isFile()
  ) {
    response.writeHead(404).end();

    return;
  }

  response.writeHead(200, {
    "content-type": types.get(path.extname(file)) ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
});

server.listen(0, "127.0.0.1");

await once(server, "listening");

const address = server.address();

// A server on a TCP port has an address object. Only a pipe or socket server has a string.
if (!(address instanceof Object)) {
  throw new TypeError("The static server has no port.");
}

const siteUrl = `http://127.0.0.1:${address.port}`;

/* Runs a command, keeps its output, and shows the output only when the command fails. */
const run = async (
  command: string,
  args: string[],
  cwd: string,
  label: string
) => {
  const child = spawn(command, args, {
    cwd,
    env: { ...process.env, CI: "1", FORCE_COLOR: "0", NO_COLOR: "1" },
    // No input, so a question from the CLI fails the step instead of waiting.
    stdio: ["ignore", "pipe", "pipe"],
  });

  const output: Buffer[] = [];

  const keep = (chunk: Buffer) => {
    output.push(chunk);
  };

  child.stdout.on("data", keep);
  child.stderr.on("data", keep);

  await once(child, "close");

  if (child.exitCode !== 0) {
    throw new Error(
      `${label} failed with exit code ${child.exitCode}: ${command} ${args.join(" ")}\n` +
        `in ${cwd}\n\n${Buffer.concat(output).toString().trim()}`
    );
  }
};

const npx = async (args: string[], cwd: string, label: string) => {
  await run("npx", ["--yes", ...args], cwd, label);
};

/*
 * Copies the app with its node_modules (about 270 MB). `cp` makes a copy-on-write clone where the
 * file system has them (APFS, Btrfs, XFS), so the copy takes almost no disk space. Node's
 * `cpSync` does not clone on macOS.
 */
const copyApp = async (from: string, to: string) => {
  const args =
    process.platform === "darwin"
      ? ["-cR", from, to]
      : ["-R", "--reflink=auto", from, to];

  await run("cp", args, os.tmpdir(), "Copy the app");
};

interface Case {
  name: string;
  /* Each entry is one `shadcn add` command. */
  adds: string[][];
  /* The app to copy. The default is the Vite app. */
  base?: string;
  /* Files to write after the adds, by path in the app. */
  files?: Record<string, string>;
  /* The commands that type check and build the app, after `npx --yes`. */
  checks?: [args: string[], label: string][];
}

interface Result {
  name: string;
  seconds: number;
  error?: string;
}

/* One item alone, by the `@bloopy` namespace. */
const alone = (name: string): Case => ({
  adds: [[`@bloopy/${name}`]],
  name,
});

const root = mkdtempSync(path.join(os.tmpdir(), "bloopy-registry-smoke-"));
const base = path.join(root, "base");
const nextBase = path.join(root, "next-base");

const viteChecks: Case["checks"] = [
  [["tsc", "-b"], "Type check"],
  [["vite", "build"], "Build"],
];

/*
 * A server component page, as the App Router renders it by default. `next build` renders it on
 * the server, so a Bloopy file that uses hooks without "use client" fails the build. The language
 * pack crosses from the server to `BloopyProvider`, a client component, so it must be a client
 * module too.
 */
const nextPage = `import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BloopyProvider } from "@/components/ui/provider";
import { idMessages } from "@/lib/locales/id";

export default function Page() {
  return (
    <BloopyProvider locale="id" messages={idMessages}>
      <Card asChild>
        <section>
          <CardHeader>
            <CardTitle>Pelajaran 1</CardTitle>
          </CardHeader>
          <CardContent>
            <Button disabled>Menyimpan…</Button>
            <Button asChild variant="secondary">
              <a href="/learn">Belajar</a>
            </Button>
          </CardContent>
        </section>
      </Card>
    </BloopyProvider>
  );
}
`;

const nextCase: Case = {
  adds: [
    ["@bloopy/button", "@bloopy/card", "@bloopy/provider", "@bloopy/locale-id"],
  ],
  base: nextBase,
  checks: [[["next", "build"], "next build"]],
  files: { "app/page.tsx": nextPage },
  name: "next-app-router",
};

const runCase = async (test: Case): Promise<Result> => {
  const started = performance.now();
  const app = path.join(root, test.name.replaceAll(/[^\w-]/gu, "-"));

  try {
    await copyApp(test.base ?? base, app);

    for (const items of test.adds) {
      // oxlint-disable-next-line no-await-in-loop -- Each add builds on the one before it.
      await npx(
        [shadcn, "add", ...items, "--yes", "--overwrite"],
        app,
        `shadcn add ${items.join(" ")}`
      );
    }

    for (const [file, content] of Object.entries(test.files ?? {})) {
      writeFileSync(path.join(app, file), content);
    }

    for (const [args, label] of test.checks ?? viteChecks) {
      // oxlint-disable-next-line no-await-in-loop -- The build runs after the type check.
      await npx(args, app, label);
    }

    return { name: test.name, seconds: (performance.now() - started) / 1000 };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : String(error),
      name: test.name,
      seconds: (performance.now() - started) / 1000,
    };
  } finally {
    // The result keeps the output. Delete the app now, so the cases do not fill the disk.
    if (!options.keep) {
      rmSync(app, { force: true, recursive: true });
    }
  }
};

/* Runs the cases with at most `jobs` at a time, and prints each result when it ends. */
const runAll = async (cases: Case[], jobs: number) => {
  const results: Result[] = [];
  const queue = [...cases];

  const worker = async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      // oxlint-disable-next-line no-await-in-loop -- A worker runs one case at a time.
      const result = await runCase(next);
      const mark = result.error === undefined ? "ok  " : "FAIL";

      console.log(`${mark} ${result.name} (${result.seconds.toFixed(0)} s)`);
      results.push(result);
    }
  };

  await Promise.all(Array.from({ length: jobs }, worker));

  return results;
};

/* The new app imports every file that the registry installs, so the build checks every import. */
const smokeEntry = `// Added by the Bloopy registry smoke test: import every installed file.
const modules = import.meta.glob(
  ["./components/**/*.{ts,tsx}", "./hooks/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  { eager: true }
);

console.log(Object.keys(modules).length);
`;

/* Adds the `@bloopy` namespace, as the site's guide tells people to set it up. */
const addNamespace = (app: string) => {
  const config = path.join(app, "components.json");

  // SAFETY: `shadcn init` just wrote this file, and its schema makes it an object.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See SAFETY above.
  const components = JSON.parse(readFileSync(config, "utf-8")) as {
    registries?: Record<string, string>;
  };

  components.registries = {
    ...components.registries,
    "@bloopy": `${siteUrl}/r/{name}.json`,
  };
  writeFileSync(config, `${JSON.stringify(components, undefined, 2)}\n`);
};

const prepareBase = async () => {
  console.log(`Creating a Vite app with ${shadcn} init in ${root}`);

  await npx(
    [
      shadcn,
      "init",
      "--template",
      "vite",
      "--base",
      "base",
      "--preset",
      "nova",
      "--name",
      "base",
      "--no-monorepo",
      "--yes",
    ],
    root,
    "shadcn init"
  );

  addNamespace(base);

  writeFileSync(path.join(base, "src/smoke.ts"), smokeEntry);

  const main = path.join(base, "src/main.tsx");
  writeFileSync(main, `import "./smoke"\n${readFileSync(main, "utf-8")}`);
};

const prepareNextBase = async () => {
  console.log(`Creating a Next.js app with ${shadcn} init in ${root}`);

  await npx(
    [
      shadcn,
      "init",
      "--template",
      "next",
      "--base",
      "base",
      "--preset",
      "nova",
      "--name",
      "next-base",
      "--no-monorepo",
      "--yes",
    ],
    root,
    "shadcn init (Next.js)"
  );

  addNamespace(nextBase);
};

let failed = true;

try {
  process.env.BLOOPY_URL = siteUrl;
  await import("./build-registry.ts");

  const { items } = registry;
  const url = (name: string) => `${siteUrl}/r/${name}.json`;
  const blocks = items.filter((item) => item.type === "registry:block");

  const presets = items.filter(
    (item) => item.type === "registry:theme" && item.name !== "theme"
  );

  const languagePacks = items.filter((item) =>
    item.files.every((file) => file.startsWith("src/locales/"))
  );

  const singles = items.filter((item) => item.type !== "registry:block");

  const only = options.only?.split(",").map((name) => name.trim());

  const unknown = only?.filter(
    (name) =>
      name !== "bloopy" &&
      name !== nextCase.name &&
      !items.some((item) => item.name === name)
  );

  if (unknown !== undefined && unknown.length > 0) {
    throw new Error(`No registry item is named ${unknown.join(", ")}.`);
  }

  const cases: Case[] =
    only === undefined
      ? [
          {
            adds: [
              [url("bloopy")],
              ...blocks.map((item) => [url(item.name)]),
              ...presets.map((item) => [url(item.name)]),
              ...languagePacks.map((item) => [url(item.name)]),
            ],
            name: "everything",
          },
          ...blocks.map((item) => alone(item.name)),
          nextCase,
          ...(options.each ? singles.map((item) => alone(item.name)) : []),
        ]
      : only.map((name) => (name === nextCase.name ? nextCase : alone(name)));

  if (cases.some((test) => test.base === undefined)) {
    await prepareBase();
  }

  if (cases.includes(nextCase)) {
    await prepareNextBase();
  }

  console.log(
    `Running ${cases.length} ${cases.length === 1 ? "case" : "cases"} against ${siteUrl} with ${shadcn}.`
  );

  const results = await runAll(
    cases,
    Math.max(1, Math.trunc(Number(options.jobs)) || 1)
  );

  const failures = results.filter((result) => result.error !== undefined);

  for (const failure of failures) {
    console.error(`\n--- ${failure.name} ---\n${failure.error}`);
  }

  if (failures.length > 0) {
    console.error(
      `\n${failures.length} of ${results.length} cases failed: ${failures
        .map((failure) => failure.name)
        .join(", ")}`
    );
  } else {
    console.log(
      `\nAll ${results.length} cases installed, type checked, and built.`
    );
    failed = false;
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
} finally {
  server.close();

  if (options.keep) {
    console.log(`Kept the apps in ${root}`);
  } else {
    rmSync(root, { force: true, recursive: true });
  }
}

process.exitCode = failed ? 1 : 0;
