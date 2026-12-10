# DESIGN.md

Bloopy is "UI that feels good to press". Things people press float on a soft layered shadow and shrink a little when pressed. Motion is quick and doesn't bounce. Rewards are bright and a little silly, and everything else stays calm, so the fun parts stand out.

These are the style rules for building UI with Bloopy, for AI agents and people alike. This file holds the rules that apply to every screen and tells you which file to open next. The rest live in [`design/`](design), one short file per topic, so you load only what the task needs.

The reasons behind the rules are in [docs/design/foundations.md](docs/design/foundations.md). The tokens are in [packages/ui/src/styles.css](packages/ui/src/styles.css). Every component has a docs page at https://outlier-hq.github.io/bloopy/docs.

## Rules for every screen

- Use role tokens, such as `bg-primary`, `text-success-ink`, and `border-border`. Never hardcode a hex, `rgb()`, or `oklch()` value, and never use Tailwind's palette (`bg-blue-500`). A theme preset and dark mode change every token at once, and a hardcoded color stays behind with the wrong contrast.
- Never hardcode radii or shadows either. Use the `rounded-*` scale, `chunky`, `chunky-static`, and the `shadow-raised` and `shadow-overlay` utilities.
- Use at most one `primary` button per screen. A `Button` with no `variant` is `primary`, so write a `variant` on every other button.
- Make something look pressable only if it is pressable. Things people press use `Button`, `Choice`, `TabBarItem`, or `chunky`. Things people only read use `Card` or `chunky-static`.
- Keep motion under 300ms and use the duration tokens. Things people use all day, or open with a key, don't animate.
- Swap the element of a part with `asChild`: `<Button asChild><a href="/learn">Learn</a></Button>`. There is no `render` prop.
- Use logical sides (`ps-4`, `me-2`, `start-0`, `text-start`), not `pl-4`, `mr-2`, `left-0`, or `text-left`, so the layout mirrors in right-to-left languages.
- Give every number that changes `tabular-nums`. In `font-display`, also wrap it in `Digits`.
- Make touch targets at least 44px. Use `hit-area` on a control that looks smaller.
- Keep sound and haptics off unless the person turns them on.

If the app has the Bloopy lint rules (`@bloopy/ui/oxlint`), run the linter and fix each `bloopy/` and `shadcn/` warning as its message says. Several rules here are checked there, so you don't have to remember them.

## What to read for which task

| When you | Read |
| --- | --- |
| Set up Bloopy in an app | [design/install.md](design/install.md) |
| Pick a component for a task | [design/components.md](design/components.md) |
| Pick one option from a list, decide between "at once" and "on Save", or choose between two look-alikes | [design/choosing.md](design/choosing.md) |
| Add a button, or pick its variant | [design/buttons.md](design/buttons.md) |
| Pick a color for anything | [design/color.md](design/color.md) |
| Raise a surface, round a corner, or add a border | [design/shape.md](design/shape.md) |
| Style text or a number | [design/type.md](design/type.md) |
| Animate anything | [design/motion.md](design/motion.md) |
| Show a reward, a toast, or play a sound | [design/rewards.md](design/rewards.md) |
| Lay out a phone screen, or add a gesture | [design/touch.md](design/touch.md) |
| Support right to left, or another language | [design/languages.md](design/languages.md) |
| Name controls and label groups | [design/accessibility.md](design/accessibility.md) |
| Write a label, a message, or an empty state | [design/writing.md](design/writing.md) |

Building a whole screen? Read `components.md`, `choosing.md`, `buttons.md`, and `color.md` first. Those four catch most of the mistakes we see.
