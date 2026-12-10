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
| `DESIGN.md`, `design/` | Style rules for apps. `DESIGN.md` holds the rules for every screen and links one file per topic in `design/`. The site build reads `design/components.md`. |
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

You may have general design skills installed, such as Emil Kowalski's `emil-*` skills. Bloopy follows them. Use them to build and to find bugs: gestures that jump, contrast, layout shift, truncation, and frame drops. Each area has a `proposed` ADR:

| Area | What Bloopy does | ADR |
| --- | --- | --- |
| Motion | Under 300ms, no bounce, a `scale(0.96)` press, no motion on things people use all day, and opacity fades under reduced motion. | [ADR-0013](docs/engineering/decision-records/0013-follow-emil-kowalski-on-motion.md) |
| Depth and style | Layered shadows, no pop-in from `scale-0`, an ink primary, modest radii, and semibold labels. | [ADR-0014](docs/engineering/decision-records/0014-follow-emil-kowalski-on-depth-and-style.md) |
| Component API | `asChild` and `forwardRef` on every part, and no `loading` on `Button`. | [ADR-0015](docs/engineering/decision-records/0015-take-aschild-and-forward-refs-and-drop-button-loading.md) |
| Libraries | cmdk, Sonner, input-otp, and Motion. | [ADR-0016](docs/engineering/decision-records/0016-build-on-cmdk-sonner-input-otp-and-motion.md) |
| Docs and writing | A short `DESIGN.md` that links one file per topic in `design/`, and the unslop-writing voice. | [ADR-0017](docs/engineering/decision-records/0017-follow-emil-kowalski-on-design-docs-and-writing.md) |

Where a skill and a file in this repo still disagree, the repo wins, and the disagreement is a bug in one of them: say which.

Do not use `remove-animations` on Bloopy. Bloopy already keeps motion short, and the skill would also strip the rewards, such as `Celebration` and `confetti()`, which are a rare moment the motion skills allow. `pick-ui-library`, `ask-sonner`, and `emil-surfaces` are allowed.

A skill that saves design rules, such as `learn-taste`, puts rules for apps in the topic file in `design/` that covers them, and links any new file from `DESIGN.md`. The build fails when a file in `design/` has no link. Rules for contributors go in this file, because apps read `DESIGN.md` and `design/`, not this file.

## Writing

Follow Emil Kowalski's `emil-unslop-writing` skill. Strip the tells of generated text, then put a person back in.

- Use the plain word: "use", not "leverage"; "is" and "has", not "serves as" or "boasts". Cut filler such as "in order to".
- Use the same term for the same thing. Repeating a word is fine. Cycling synonyms is not.
- Count the real items. Don't round a list up to three.
- Don't use em dashes. Use a period, a comma, or a colon before a list or an example.
- Write headings in sentence case. No decorative emoji, and no puffery: say what happened or what it does.
- Vary the rhythm. Short sentences, then a longer one when the thought needs room. Use "we" for the Bloopy team, and give an opinion when the reader would want one.
- Keep rules exact. A rule for agents has a number or a never/always, and a reason. Voice goes around the rules, not into them.
- Read it once more and ask: "Which sentence would make a reader think a model wrote this?" Fix it.

The rules for words inside apps that use Bloopy are in [design/writing.md](design/writing.md).

<!--VITE PLUS START-->

## Vite+

This project uses Vite+, a unified toolchain built on Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Run `vp help` for commands. Docs are at `node_modules/vite-plus/docs` or https://viteplus.dev/guide/.

- `vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script. Check `package.json` first.
- Run TypeScript files with `vpx <file>`. Do not add `tsx` or `ts-node`.
- Import test helpers from `vite-plus/test`, not from `vitest`.
- Run `vp install` after you pull changes.

<!--VITE PLUS END-->
