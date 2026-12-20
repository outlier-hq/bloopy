---
title: Distribution
status: approved
owner: Founder
updated: 2026-12-09
---

# Distribution

## Decisions

| Topic | Decision |
| --- | --- |
| Channel | A shadcn registry, served by the site at `<site>/r/<name>.json`. |
| npm | At v1 (founder, 2026-12-09). Until then `@bloopy/ui` stays private. The registry stays the main channel, because it gives people the source of a style library that they will change. Package name: TBD. |
| Source | [`packages/ui/registry.ts`](../../packages/ui/registry.ts) lists each item and its files. A test fails when a component is missing from it. |
| Build | [`apps/www/scripts/build-registry.ts`](../../apps/www/scripts/build-registry.ts) runs before every site build and dev server. The output in `apps/www/public/r/` is not committed. |
| Links | Items link to each other by absolute URL. The build reads `BLOOPY_URL`. The default is the production site. |
| Install everything | `bloopy.json` is a `registry:style` item that depends on every item except blocks, theme presets, and language packs. |
| Languages | `locale` is a `registry:lib` with `LocaleProvider` and the English words, and every component that shows or says words depends on it. Each other language is its own `registry:lib` item, such as `locale-id`, with one file in `src/locales/`. People add the languages they want. See [ADR-0010](decision-records/0010-translate-with-a-locale-provider-and-language-packs.md). |
| Providers | `provider` is a `registry:ui` item with `BloopyProvider`, which wraps the direction, locale, and feedback providers and Base UI's `CSPProvider`. It depends on `direction`, `locale`, and `feedback`, so one item sets up an app. |
| Server components | Each file that uses hooks, context, event handlers, or browser APIs starts with `"use client"`, and the build fails when the directive is not on the first line. The smoke test builds a Next.js App Router page that renders Bloopy from a server component. See [Mark client files](adding-a-component.md#mark-client-files). |
| Blocks | A block is a whole screen built only from Bloopy components, such as `lesson-complete`. Its source lives in `packages/ui/src/blocks/`, and it is not exported from `src/index.ts`, because it is an example screen that people copy and change, not part of the component API. It ships as a `registry:block` item. People add blocks one at a time, so `bloopy.json` leaves them out. `lesson-complete` and one block from each paid pack are free. Paid blocks live in the private repository `outlier-hq/bloopy-blocks` and ship from their own registry, which checks a licence key ([ADR-0018](decision-records/0018-sell-block-packs-through-a-private-registry.md)). |
| Hosting | GitHub Pages at https://outlier-hq.github.io/bloopy, deployed by [`deploy-www.yml`](../../.github/workflows/deploy-www.yml) on each push to `main`. It needs no secrets. Bloopy moves to Cloudflare with Alchemy and Infisical, like other Outlier apps, at v1, together with a custom domain (founder, 2026-12-09). The move needs a Cloudflare account token in Infisical and a Secret Sync for this repository. |
| Agents | The site serves `llms.txt`, `llms-full.txt` (`DESIGN.md` and every docs page in one file), and `components.json` (the same docs data as JSON: parts, props, what each component is not for, keyboard keys, accessibility notes, and example source), all built by [`apps/www/scripts/build-llms.ts`](../../apps/www/scripts/build-llms.ts) from the docs content. The style rules are in [`DESIGN.md`](../../DESIGN.md). The `bloopy` agent skill is in [`skills/bloopy/SKILL.md`](../../skills/bloopy/SKILL.md), and people install it with `npx skills add outlier-hq/bloopy`. It points to `llms.txt` and `DESIGN.md` instead of copying them. The lint rules for apps are in [`packages/ui/oxlint`](../../packages/ui/oxlint/index.ts), exported as `@bloopy/ui/oxlint` with a `shadcnLint` config for `@shadcn/lint`, which checks hardcoded colors and values ([ADR-0011](decision-records/0011-ship-lint-rules-for-apps-that-use-bloopy.md)). |
| Namespace | People add `"@bloopy": "<site>/r/{name}.json"` to the `registries` in `components.json`. Then `npx shadcn add @bloopy/<name>` works, and the shadcn MCP server can search Bloopy. The registry needs no change for this. An entry in the shadcn registry directory waits for v1, because the site URL changes with the custom domain. |

The reasons for the channel and the host are in [ADR-0002](decision-records/0002-ship-as-a-shadcn-registry.md) and [ADR-0003](decision-records/0003-host-on-github-pages-for-v0-1.md).

## The site on a static host

GitHub Pages serves files only. The site build copies `index.html` to a folder for each route (such as `docs/button/index.html`) and to `404.html`, so deep links load. The base path comes from `BLOOPY_URL`, so a custom domain needs only a new `BLOOPY_URL`.

## How the build changes the source

- Relative imports become shadcn aliases: components to `@/components/ui/<name>`, `src/lib/feedback.tsx` to `@/lib/feedback`, `src/lib/use-press.ts` to `@/hooks/use-press`, `src/locales/<code>.ts` to `@/lib/locales/<code>`, and `src/lib/cn.ts` to `@/lib/utils`. The shadcn CLI creates `lib/utils.ts` with the same `cn`.
- npm dependencies come from the imports. React is a peer and is not listed.
- Every item depends on `theme.json`.
- A block's files ship as `registry:component` with a path in `components/`, such as `components/lesson-complete.tsx`. The shadcn CLI puts them in the `components` alias, next to `components/ui/`, so they need no `target`. A `target` is required only for `registry:file` and `registry:page` files. The components a block imports become its `registryDependencies`, so one command installs the screen and everything it uses.
- `theme.json` comes from `packages/ui/src/styles.css`: `:root` becomes `cssVars.light`, `.dark` becomes `cssVars.dark`, `@theme inline` becomes `cssVars.theme`, and keyframes, utilities, and the reduced-motion query go into `css`. It also adds the Nunito and Fredoka font packages and their `@import`s.

## Things we learned from the shadcn CLI

The [registry smoke test](#registry-smoke-test) checks these with the shadcn version that it pins.

- The CLI replaces existing CSS variables only when the item you add is a `registry:theme` or `registry:style`. A theme that arrives as a dependency only adds new variables. So people install the theme first, or install `bloopy.json`, which is a style.
- shadcn themes set every role, such as `--primary`, again in `.dark`. Bloopy sets roles once in `:root` as aliases (`--primary: var(--grape)`). The build copies these aliases into `cssVars.dark`, so they replace the shadcn values in dark mode too.
- `shadcn init` creates its own `button.tsx`. Adding Bloopy's button asks before it overwrites the file. Pass `--overwrite` to skip the question.
- Adding a block, such as `lesson-complete.json`, creates `src/components/lesson-complete.tsx`, every component it uses in `components/ui/`, `lib/feedback.tsx`, and `hooks/use-press.ts`.
- With shadcn 4.24.1, `shadcn init` writes `lib/utils.ts` as `export { cn } from "cn"`. Bloopy components import `cn` from `@/lib/utils`, so they work with this file and with the older one that uses `clsx` and `tailwind-merge`.
- Items list each npm dependency with its range from the catalog in `pnpm-workspace.yaml`, such as `recharts@^3.11.3`. The shadcn CLI installs the newest release in that range, so a new major release of a dependency cannot break an install. The build fails when a component imports a package that the catalog does not list. To move to a new major version, change the catalog, then run the smoke test.

## Registry smoke test

[`apps/www/scripts/smoke-registry.ts`](../../apps/www/scripts/smoke-registry.ts) proves that the registry installs with the real shadcn CLI, and that the app then type checks and builds. It:

1. Starts a static server for `apps/www/public` on a free local port.
2. Builds the registry with `BLOOPY_URL` set to that server.
3. Creates a new app with `shadcn init --template vite --base base --preset nova`, and adds the `@bloopy` namespace to its `components.json`. The app imports every file in `components/`, `hooks/`, and `lib/`, so the build resolves every import.
4. Runs each case in its own copy of the app: `shadcn add --yes --overwrite`, then `tsc -b` and `vite build`.

| Case | What it adds |
| --- | --- |
| `everything` | `bloopy.json`, then each block, each theme preset, and each language pack, by URL, as the README says. |
| Each block alone | `@bloopy/<block>`, so one command must bring everything that the block needs. |
| `next-app-router` | A Next.js app from `shadcn init --template next` with `button`, `card`, `provider`, and `locale-id`. Its page is a server component that renders them, and `next build` must pass. A file that needs the browser but lacks `"use client"` fails it. |
| Each item alone | `@bloopy/<item>`, with `--each` only, because it takes 10 to 15 minutes. |

The script pins the shadcn CLI version (now 4.24.1). To move to a new version, change it in the script, run the test, and fix what breaks. The Vite template comes from npm at its latest version, and the npm dependencies at the newest release in their catalog range, as they do for people who install Bloopy.

Run it from the repository root. It needs network access to npm.

```sh
vp run smoke-registry                     # everything, each block, and Next.js (about 3 minutes)
vp run smoke-registry --each              # also each item alone
vp run smoke-registry --only=chart,table  # only these items, each alone
vp run smoke-registry --only=next-app-router  # only the Next.js case
vp run smoke-registry --keep              # keep the apps in the temp folder to look at them
vp run smoke-registry --each --jobs=2     # run 2 cases at a time (the default is 3)
```

Each case copies the app with its `node_modules`, about 270 MB. The script copies it with `cp`, which makes a copy-on-write clone on APFS (macOS), Btrfs, and XFS, so the copy takes almost no space. On other file systems, lower `--jobs` when disk space is short. Each case deletes its app when it ends, unless you pass `--keep`.

On failure it prints the failed command and its output for each case, and exits with code 1. Afterwards `apps/www/public/r/` links to the local server. `vp run dev` and `vp run build` build it again.

CI runs it in [`registry-smoke.yml`](../../.github/workflows/registry-smoke.yml), apart from the `Ready` job:

- On pull requests that change `packages/ui`, `apps/www/scripts`, `pnpm-workspace.yaml`, or `vite.config.ts`, and on each push to `main`: everything, each block, and the Next.js case.
- Each Monday, and by hand from the Actions tab: also each item alone.
