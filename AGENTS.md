# AGENTS.md

Instructions for AI agents that read or change this repository.

## Project

Bloopy is an open-source React component library from Outlier. Its style is chunky, bubbly, soft, cartoonish, and gamified: "UI that feels good to press". Read [docs/product/brief.md](docs/product/brief.md) before you make design or scope decisions.

- Build components on Base UI (`@base-ui/react`). The command palette, toasts, the one-time code field, and gesture releases use cmdk, Sonner, input-otp, and Motion instead ([ADR-0016](docs/engineering/decision-records/0016-build-on-cmdk-sonner-input-otp-and-motion.md)). Do not write accessibility primitives from scratch.
- Define each part with `definePart` from `src/lib/part.tsx`, so it takes `asChild`, forwards its ref, and has a `displayName`. Do not give a part a public `render` prop.
- Style with Tailwind CSS v4 and the tokens in `packages/ui/src/styles.css`. Do not hardcode colors, radii, or shadows in components.
- Keep components composable, in the shadcn style. The library will ship as a shadcn registry.
- Design for touch first: large targets, bottom sheets, and safe areas.
- Give every number that changes `tabular-nums`. In the display font (`font-display`, Fredoka), also wrap it in `Digits` from `src/lib/digits.tsx`. Fredoka has no tabular figures, so `tabular-nums` alone does nothing there.
- Give text that can end with an ellipsis (`truncate`) a way to read the rest, such as `onPointerEnter={showCutOffText}` from `src/lib/cut-off-text.ts`.
- Do not make a label bolder for a state, such as selected, unless a hidden bold copy holds its width. A bolder label is wider and can wrap.
- Write hover styles with the `hover:` variant, never a bare `:hover` selector, so a tap on a phone does not stick in the hover look.
- Use logical sides (`ps-`, `me-`, `start-`, `end-`, `text-start`) instead of `pl-`, `mr-`, `left-`, `right-`, or `text-left`, so components mirror right to left. Give a sideways `translate-x` an `rtl:` variant.
- Put whole screens (blocks) in `packages/ui/src/blocks/` as `registry:block` items. Build them only from Bloopy components.
- Take the principles of Duolingo-style UI (a press you can feel, bright colors for meaning, rewards). Do not copy Duolingo's shapes, colors, or characters.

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
- Triage each issue with the five triage labels in [docs/agents/triage-labels.md](docs/agents/triage-labels.md).
- Write the pull request description with `.github/pull_request_template.md`.
- Do not add AI-tool attribution to commits or pull requests: no `Co-Authored-By` trailer for an AI tool, and no "Generated with" line.
- When a user corrects how you built something, apply the fix and add the reusable rule to this file in the same task.

## Design skills from outside the repo

You may have general design skills installed, such as Emil Kowalski's `emil-*` skills. Use them to find bugs: gestures that jump, contrast, layout shift, truncation, and frame drops. Bloopy follows the skills on motion: durations, bounce, the press, and reduced motion ([ADR-0013](docs/engineering/decision-records/0013-follow-emil-kowalski-on-motion.md), `proposed`). It also follows them on depth, pop-ins, and style: layered shadows, no pop-in from `scale-0`, an ink primary, modest radii, and semibold labels ([ADR-0014](docs/engineering/decision-records/0014-follow-emil-kowalski-on-depth-and-style.md), `proposed`). It follows them on the API: `asChild` and `forwardRef` on every part, and no `loading` on `Button` ([ADR-0015](docs/engineering/decision-records/0015-take-aschild-and-forward-refs-and-drop-button-loading.md), `proposed`). It builds on their libraries: cmdk, Sonner, input-otp, and Motion ([ADR-0016](docs/engineering/decision-records/0016-build-on-cmdk-sonner-input-otp-and-motion.md), `proposed`). Where they still disagree with Bloopy, Bloopy's docs win.

| Topic | The skills say | Bloopy does |
| --- | --- | --- |
| Docs | Split `DESIGN.md` into small files. | Keep one `DESIGN.md`. The build reads it. |
| Writing | A personal voice. | The rules under Writing below. |

Do not use `remove-animations` on Bloopy. It removes the rewards. `pick-ui-library` and `ask-sonner` are allowed: Bloopy now uses the libraries they pick, and Sonner for toasts. `emil-surfaces` is allowed: Bloopy now uses its layered shadows. A skill that saves design rules to `DESIGN.md`, such as `learn-taste`, must put rules for contributors in this file instead. Apps read `DESIGN.md`.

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
