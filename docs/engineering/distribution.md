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
| npm | Not in v0.1. `@bloopy/ui` stays private for now. The founder decided on 2026-12-09 that Bloopy will also ship as an npm package later. The registry stays the main channel, because it gives people the source of a style library that they will change. Package name and timing: TBD. |
| Source | [`packages/ui/registry.ts`](../../packages/ui/registry.ts) lists each item and its files. A test fails when a component is missing from it. |
| Build | [`apps/www/scripts/build-registry.ts`](../../apps/www/scripts/build-registry.ts) runs before every site build and dev server. The output in `apps/www/public/r/` is not committed. |
| Links | Items link to each other by absolute URL. The build reads `BLOOPY_URL`. The default is the production site. |
| Install everything | `bloopy.json` is a `registry:style` item that depends on every item. |
| Hosting | GitHub Pages at https://outlier-hq.github.io/bloopy, deployed by [`deploy-www.yml`](../../.github/workflows/deploy-www.yml) on each push to `main`. It needs no secrets. Moving to Cloudflare with Alchemy and Infisical, like other Outlier apps, is a follow-up: it needs a Cloudflare account token in Infisical and a Secret Sync for this repository. |
| Agents | The site serves `llms.txt`, built by [`apps/www/scripts/build-llms.ts`](../../apps/www/scripts/build-llms.ts) from the docs content. The style rules are in [`DESIGN.md`](../../DESIGN.md). |

The reasons for the channel and the host are in [ADR-0002](decision-records/0002-ship-as-a-shadcn-registry.md) and [ADR-0003](decision-records/0003-host-on-github-pages-for-v0-1.md).

## The site on a static host

GitHub Pages serves files only. The site build copies `index.html` to a folder for each route (such as `docs/button/index.html`) and to `404.html`, so deep links load. The base path comes from `BLOOPY_URL`, so a custom domain needs only a new `BLOOPY_URL`.

## How the build changes the source

- Relative imports become shadcn aliases: components to `@/components/ui/<name>`, `src/lib/feedback.tsx` to `@/lib/feedback`, `src/lib/use-press.ts` to `@/hooks/use-press`, and `src/lib/cn.ts` to `@/lib/utils`. The shadcn CLI creates `lib/utils.ts` with the same `cn`.
- npm dependencies come from the imports. React is a peer and is not listed.
- Every item depends on `theme.json`.
- `theme.json` comes from `packages/ui/src/styles.css`: `:root` becomes `cssVars.light`, `.dark` becomes `cssVars.dark`, `@theme inline` becomes `cssVars.theme`, and keyframes, utilities, and the reduced-motion query go into `css`. It also adds the Nunito and Fredoka font packages and their `@import`s.

## Things we learned from the shadcn CLI

Tested on 2026-12-09 with shadcn 4.24.1 in a new Vite app after `shadcn init -d`.

- The CLI replaces existing CSS variables only when the item you add is a `registry:theme` or `registry:style`. A theme that arrives as a dependency only adds new variables. So people install the theme first, or install `bloopy.json`, which is a style.
- shadcn themes set every role, such as `--primary`, again in `.dark`. Bloopy sets roles once in `:root` as aliases (`--primary: var(--grape)`). The build copies these aliases into `cssVars.dark`, so they replace the shadcn values in dark mode too.
- `shadcn init` creates its own `button.tsx`. Adding Bloopy's button asks before it overwrites the file. Pass `--overwrite` to skip the question.
