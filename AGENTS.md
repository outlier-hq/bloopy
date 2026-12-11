# AGENTS.md

Instructions for AI agents that read or change this repository.

## Project

Bloopy is an open-source React component library from Outlier. Its style is chunky, bubbly, soft, cartoonish, and gamified: "UI that feels good to press". Read [docs/product/brief.md](docs/product/brief.md) before you make design or scope decisions.

- Build components on Base UI (`@base-ui/react`). Do not write accessibility primitives from scratch.
- Style with Tailwind CSS v4 and the tokens in `packages/ui/src/styles.css`. Do not hardcode colors, radii, or press depth in components.
- Keep components composable, in the shadcn style. The library will ship as a shadcn registry.
- Design for touch first: large targets, bottom sheets, and safe areas.
- Give every number that changes `tabular-nums`. In the display font (`font-display`, Fredoka), also wrap it in `Digits` from `src/lib/digits.tsx`. Fredoka has no tabular figures, so `tabular-nums` alone does nothing there.
- Give text that can end with an ellipsis (`truncate`) a way to read the rest, such as `onPointerEnter={showCutOffText}` from `src/lib/cut-off-text.ts`.
- Do not make a label bolder for a state, such as selected, unless a hidden bold copy holds its width. A bolder label is wider and can wrap.
- Write hover styles with the `hover:` variant, never a bare `:hover` selector, so a tap on a phone does not stick in the hover look.
- Use logical sides (`ps-`, `me-`, `start-`, `end-`, `text-start`) instead of `pl-`, `mr-`, `left-`, `right-`, or `text-left`, so components mirror right to left. Give a sideways `translate-x` an `rtl:` variant.
- Put whole screens (blocks) in `packages/ui/src/blocks/` as `registry:block` items. Build them only from Bloopy components.
- Take the principles of Duolingo-style UI (press depth, springs, bright colors, round shapes). Do not copy Duolingo's shapes, colors, or characters.

## Layout

| Path | Contents |
| --- | --- |
| `packages/ui` | `@bloopy/ui`. Components in `src/components/`, tokens in `src/styles.css`, tests in `tests/`. |
| `apps/www` | The playground site. It imports `@bloopy/ui` from source. |
| `docs/` | Product and engineering documentation. |
| `skills/` | Agent skills for people who build with Bloopy, in the Agent Skills format. A test in `packages/ui/tests/skill.test.ts` keeps them in step with the code. |

Do not create empty directories for future work. Add a package or app only when real content exists for it.

## Workflow

- To add a component, follow [docs/engineering/adding-a-component.md](docs/engineering/adding-a-component.md).
- Run `vp run ready` before you hand off code. It formats, lints, type checks, finds unused code, and runs tests.
- Run `vp run build` when you change build or app code.
- Do not hardcode the `@bloopy/ui` version in the site. Use `__BLOOPY_VERSION__`, which `apps/www/vite.config.ts` reads from `packages/ui/package.json`, so the site never falls behind a release.
- Each pull request that changes a package adds a changeset (`vp run changeset`).
- Commit messages and pull request titles follow Conventional Commits, for example `feat(ui): add switch`.
- Never commit secrets. CI scans every pull request with TruffleHog.
- Releases and deploys follow [docs/engineering/releases.md](docs/engineering/releases.md).

## Decisions and issues

- Record an important decision as an ADR in `docs/engineering/decision-records/`. Write it as `proposed`. Only the founder sets `approved`.
- Bug reports and proposals from the public live in GitHub Issues. Outlier plans internal work in Linear. See [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).
- Sort each item before you file it. The repository is public, so a GitHub issue is public. Put engineering work that anyone may see or help with in GitHub Issues: bugs, tests, docs, translations, and component ideas. Put everything else in Outlier's Linear: founder decisions and reviews, accounts and secrets, hosting, release and launch timing, the version roadmap, and business plans such as paid blocks. When in doubt, use Linear.
- Triage each issue with the five triage labels in [docs/agents/triage-labels.md](docs/agents/triage-labels.md).
- Write the pull request description with `.github/pull_request_template.md`.
- Do not add AI-tool attribution to commits or pull requests: no `Co-Authored-By` trailer for an AI tool, and no "Generated with" line.
- When a user corrects how you built something, apply the fix and add the reusable rule to this file in the same task.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues on `outlier-hq/bloopy`. See `docs/agents/issue-tracker.md`.

### Triage labels

Triage uses the five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, and `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single context. There is no `GLOSSARY.md` yet. ADRs live in `docs/engineering/decision-records/` and keep their own format. See `docs/agents/domain.md`.

## Design skills from outside the repo

You may have general design skills installed, such as Emil Kowalski's `emil-*` skills. Use them to find bugs: gestures that jump, contrast, layout shift, truncation, and frame drops. Where they disagree with Bloopy, Bloopy's docs win. The skills assume a calm, minimal interface. Bloopy is bouncy on purpose.

| Topic | The skills say | Bloopy does |
| --- | --- | --- |
| Duration | Keep motion under 300ms. | Use the duration tokens: 360ms to enter, 420ms to release, 500ms for a sheet. |
| Bounce | Avoid bounce, or keep it small. | `--spring` overshoots about 20% on presses, toggles, and rewards. Overlays use `--spring-soft`. |
| Press | `scale(0.97)` on `:active`. | `chunky` sinks by `--press-depth` and squishes. |
| Depth | Layered soft shadows. | A solid edge and a top shine. No drop shadows or gradients. |
| Pop in | Never animate from `scale(0)`. | A small indicator, such as a radio dot, may pop in from `scale-0` with the spring. |
| Style | A violet primary, big radii, and heavy labels look AI-made. | These are recorded Bloopy choices. See `docs/design/foundations.md`. |
| Loading | Disable the button and change its label. | Pass `loading` to `Button`. |
| Element swaps | `asChild` and `forwardRef`. | The `render` prop on every part, and `ref` as a prop. |
| Libraries | cmdk, Sonner, input-otp, and Motion. | Base UI first ([ADR-0001](docs/engineering/decision-records/0001-build-on-base-ui-and-tailwind.md)). |
| Docs | Split `DESIGN.md` into small files. | Keep one `DESIGN.md`. The build reads it. |
| Writing | A personal voice. | The rules under Writing below. |

Do not use `remove-animations`, `pick-ui-library`, `ask-sonner`, or `emil-surfaces` on Bloopy. They remove the rewards, pick other libraries, cover a toast library Bloopy does not use, or replace the edge with soft shadows. A skill that saves design rules to `DESIGN.md`, such as `learn-taste`, must put rules for contributors in this file instead. Apps read `DESIGN.md`.

## Writing

Write documentation in plain English. Use short sentences, active voice, and the same term for the same thing.

<!--VITE PLUS START-->

## Vite+

This project uses Vite+, a unified toolchain built on Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Run `vp help` for commands. Docs are at `node_modules/vite-plus/docs` or https://viteplus.dev/guide/.

- `vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script. Check `package.json` first.
- Run TypeScript files with `vpx <file>`. Do not add `tsx` or `ts-node`.
- Import test helpers from `vite-plus/test`, not from `vitest`.
- Run `vp install` after you pull changes.

<!--VITE PLUS END-->
