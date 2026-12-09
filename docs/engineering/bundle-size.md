---
title: Bundle size
status: draft
owner: Founder
updated: 2026-12-09
---

# Bundle size

People add Bloopy components one at a time. So the size that matters is what one component adds to an app that imports it. Each component has a size budget, and CI fails when a component grows past it.

## What the check measures

`vp run size` runs [`packages/ui/scripts/bundle-size.ts`](../../packages/ui/scripts/bundle-size.ts). It bundles each file in `packages/ui/src/components/` and `packages/ui/src/blocks/` on its own, the way an app bundles it after `shadcn add`:

- A production Vite+ (Rolldown) build, minified.
- React and react-dom are external, because every app already has them.
- Every export of the file is kept. An app that uses only some parts gets less.
- Sizes are gzipped at level 9.

It reports two sizes for each component:

| Size | Meaning |
| --- | --- |
| Initial | The code that loads with the component. |
| Lazy | The code that the component loads later with `import()`, summed. Only the code block has lazy code: Shiki and its grammars. A page downloads only the grammars it uses, so this number guards against a change that adds many more, not what one page downloads. |

Every component includes `cn` (clsx and tailwind-merge), 9.2 kB. A shadcn app already has it, so the cost a component adds to such an app is about 9 kB less than the table shows.

With `--site`, the check also reads the site build in `apps/www/dist`. It lists the 10 largest chunks and checks the main chunk, the one that every page loads.

## Run the check

```sh
vp run size           # components only
vp run build
vp run size --site    # components and the site's main chunk
```

The `Bundle size` job in [`ci.yml`](../../.github/workflows/ci.yml) builds the site and runs `vp run size --site` on every pull request.

## Update a budget

The budgets are in [`packages/ui/bundle-size.json`](../../packages/ui/bundle-size.json), in bytes. A budget is the measured size plus 5%, and at least 1 kB more.

When the check fails:

1. Find out why the component grew. Look for a new dependency, a whole package imported where one part would do, or a heavy component imported for one small part.
2. If the growth is worth it, run `vp run build`, then `vp run size --site --update`. This writes a new budget for every component and for the site's main chunk.
3. Commit `bundle-size.json`, and give the old and new size in the pull request.

A new component fails the check until it has a budget, so step 2 is part of [adding a component](adding-a-component.md).

## Sizes on 2026-12-09

Release 0.10.0, in kB, minified and gzipped. `vp run size` prints every component. These are the 13 largest, then the other components with a heavy dependency.

| Component | Initial | Lazy | Main cost |
| --- | ---: | ---: | --- |
| chart | 124.7 | 0 | Recharts 3 and its d3, Redux Toolkit, Immer, and es-toolkit parts |
| data-table | 81.7 | 0 | TanStack Table and the Base UI popover, sheet, and checkbox |
| date-picker | 80.8 | 0 | react-day-picker, date-fns, and the Base UI popover and sheet |
| menubar | 69.0 | 0 | The Base UI menu, and the sheet that it uses on touch screens |
| menu | 68.4 | 0 | The same |
| sidebar | 59.3 | 0 | The Base UI drawer and tooltip |
| command-palette | 58.3 | 0 | The Base UI autocomplete and dialog, and the sheet |
| combobox | 57.4 | 0 | The Base UI combobox |
| select | 51.9 | 0 | The Base UI select |
| context-menu | 50.0 | 0 | The Base UI menu |
| coach-marks | 47.1 | 0 | The Base UI popover |
| navigation-menu | 45.6 | 0 | The Base UI navigation menu |
| popover | 44.7 | 0 | The Base UI popover and Floating UI |
| calendar | 30.8 | 0 | react-day-picker and date-fns |
| resizable | 26.8 | 0 | react-resizable-panels |
| code-block | 21.8 | 232.0 | Shiki: 38.8 core and 23.5 JavaScript engine on first use, then 0.7 to 16.2 per grammar |

The smallest components, such as `card`, `kbd`, and `spinner`, are 9.3 to 9.5 kB, almost all of it `cn`.

What we checked:

- **Recharts** is tree-shaken. The chart bundle has only the cartesian parts that `chart.tsx` uses (bars, lines, areas, axes, tooltip, legend), and no pie, radar, brush, or other chart. 125 kB is the floor for those parts of Recharts 3. See [ADR-0006](decision-records/0006-build-the-chart-on-recharts.md).
- **Shiki** loads as [ADR-0007](decision-records/0007-highlight-code-with-shiki.md) decided: `shiki/core`, the JavaScript regex engine (no WebAssembly), and one lazy chunk per grammar. Nothing from Shiki is in the initial bundle.
- **TanStack Table** registers only the features the data table uses (`tableFeatures`), so the other features are left out.
- **No light component pulls in a heavy dependency.** Each heavy dependency has one importer: Recharts in `chart`, Shiki in `code-block`, TanStack Table in `data-table`, react-resizable-panels in `resizable`, and react-day-picker in `calendar` (which `date-picker` uses).

An option that the check found, not taken: the Shiki core chunk includes the HTML renderer, which `CodeBlock` does not use. Building the highlighter on `@shikijs/primitive` (`createShikiPrimitiveAsync` and `codeToTokensBase`) would make that chunk 15.7 kB instead of 38.8 kB, so the first code block on a page downloads about 23 kB less. It adds a dependency and moves away from `shiki/core`, which ADR-0007 approved, so it needs a new ADR first.

## The site

The site's main chunk was 922 kB minified, over the 800 kB warning limit in `apps/www/vite.config.ts`. The docs page and the changelog now load on their own with `lazy`, as the theme editor already did. The docs page carries the text of every component page (`apps/www/src/docs/components.ts`).

| Main chunk | Minified | Gzipped |
| --- | ---: | ---: |
| Before | 922.0 kB | 278.5 kB |
| After | 597.0 kB | 189.5 kB |

The home page and the demo app download 89 kB less. A docs page downloads a little less than before (266 kB), in three files instead of one.
