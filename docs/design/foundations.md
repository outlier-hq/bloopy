---
title: Design foundations
status: approved
owner: Founder
updated: 2026-12-10
---

# Design foundations

This document records the decisions behind the Bloopy look and feel. The tokens live in [`packages/ui/src/styles.css`](../../packages/ui/src/styles.css). The rules that agents and contributors follow are in [`DESIGN.md`](../../DESIGN.md) and the topic files in [`design/`](../../design).

## Shape and depth

Bloopy follows Emil Kowalski's rules for surfaces and style ([ADR-0014](../engineering/decision-records/0014-follow-emil-kowalski-on-depth-and-style.md)): depth comes from layered translucent shadows, corners are modest, and labels are not heavy.

| Part | Decision |
| --- | --- |
| Depth | A raised surface floats on `--elevation-raised`: a 1px translucent ring that stands in for a border, a tight shadow under it, and a wide soft one. Popups, dialogs, and sheets float higher on `--elevation-overlay`. Translucent layers work on any background, where a solid edge suited only one. There is no top shine. |
| Dark mode | Shadows vanish on a dark surface, so each stack becomes one faint white ring. |
| Borders | A line that separates stays a border: a divider, a table cell, the edge of a text box. `--border` is translucent, so it recedes on any surface. A raised surface has no border of its own; the ring in its shadow draws it. |
| Press | The surface scales to 0.96. It never goes lower, which looks exaggerated. ([ADR-0013](../engineering/decision-records/0013-follow-emil-kowalski-on-motion.md)) |
| Release | The surface returns with the same quick ease-out (150ms), without a bounce. Letting go mid-press glides back. |
| Pop in | Nothing appears from nothing. A pop-in starts at 95% and fades in, even a small one, such as a radio dot or a check mark. |
| Corners | 10px on a 40px control (`--radius`), fully round on icon buttons, switches, avatars, and pills. A surface that holds controls nests its corners: its radius is the control radius plus its padding, so 30px on a card and 34px on a dialog. |
| Labels | Sentence case and semibold (600). We do not use all caps, and a label keeps its weight when it is selected or current. |

How this differs from Duolingo: Duolingo draws a thick bottom border under its buttons, uses all-caps labels, and its own green brand. Bloopy floats on soft shadows, uses sentence-case labels, and an ink primary.

## Color

- **Palette.** Seven candy hues: grape, bubblegum, tangerine, lemon, mint, sky, and cherry. Each has four values: a fill, an edge (a deeper shade for lines and strokes), a soft tint, and an ink for text on the tint.
- **Surfaces and primary.** A warm paper neutral (hue 85, almost no chroma) with an ink primary: near-black in light mode, near-white in dark mode. Violet was the default that nobody chose, and it is the strongest sign of a generated interface, so grape is now a candy for decoration. The primary is the one point of view: quiet surfaces, ink actions, and candy only where it means something.
- **Roles.** `primary` is ink. `success` is mint, `warning` is lemon, `info` is sky, and `destructive` is cherry. The reward roles are `xp` (lemon), `streak` (tangerine), and `heart` (cherry, for lives).
- **Text on fills.** The ink primary carries white text at 16:1 in light mode and dark ink at 14.3:1 in dark mode. Among the candies, white text sits only on the deep fills, at 4.5:1 or more: grape 4.7:1 and cherry 4.5:1 in light mode, grape 4.8:1 and cherry 4.9:1 in dark mode. The bright fills (mint, lemon, sky, tangerine, bubblegum) use dark ink text, at 7:1 or more. Measured with WCAG 2 contrast on 2026-12-09.
- **Edges of controls.** The focus ring (`--ring`) is solid and has at least 3:1 contrast with every surface: 7.0:1 in light mode and 8.9:1 in dark mode. The edge of a text box, checkbox, radio, or switch that is off (`--input`) has 3:1 or more, so people can see where to type and tap. Lines (`--border`) are translucent decoration and stay soft. A progress fill has a 2px outline in its ink color (`--success-ink`, and so on), with 3:1 or more on the track: a bright fill alone is too close to it.
- **Muted text.** `--muted-foreground` has 4.5:1 or more, and also APCA Lc 60 or more, on the background, the card, and `muted`, in light and dark mode. WCAG 2 overrates contrast on dark surfaces: at 6 to 8:1, muted text in dark mode scored only Lc 55 to 59 and looked faint. Measured with APCA-W3 0.0.98G-4g on 2026-12-10.
- **A checked switch.** Its state needs 3:1 in one of two ways: the knob on the primary track, or the track on the card. In dark mode the primary color of most presets also carries white text at 4.5:1, which leaves it too dark for 3:1 on the card (2.7 to 3.1:1). There the knob, at the end of the track, shows the state at 4.4:1 or more. The default theme flips its primary to near-white in dark mode, so its track shows the state on the card at 13.2:1. In Licorice the light track and the knob are close (1.4:1), and the track shows the state on the card at 10.6:1.
- **Chart series.** `--chart-1` to `--chart-5` color the series of a chart, in this order: ink, sky, mint, tangerine, and bubblegum. They are deeper than the candy fills, so each mark has 3:1 or more on the background and the card in light and dark mode (WCAG 1.4.11). The order keeps neighbors apart for people with color blindness. It was checked with a color-vision simulation (Machado 2009) on 2026-12-09. Each preset sets its own five, led by its primary color, and keeps the same rules.
- **Color space.** All values are OKLCH, so lightness steps are even across hues.
- **Names.** The surface and role names match shadcn/ui (`background`, `primary`, `card`, `muted`, `border`, `ring`, and others). Other shadcn components pick up the Bloopy look when Bloopy is installed. Bloopy adds `-edge`, `-soft`, and `-ink` names, and the `--elevation-*` shadows.
- **Presets.** Five presets live in `packages/ui/src/themes/`:

  | Preset | Primary and surfaces | Night | Corners |
  | --- | --- | --- | --- |
  | Blueberry | Royal blue on cool surfaces | Deep indigo | 24px |
  | Lagoon | Teal on sea-glass | Navy | 12px |
  | Licorice | Black and white on neutral gray | Charcoal, with a light gray primary | 8px |
  | Sorbet | Berry on cream | Cocoa | 20px |
  | Toffee | Caramel on oat | Espresso | 14px |

  There is no green preset: green would read as success (mint) and sits too close to Duolingo's brand. A preset changes the surfaces, the primary color, the ring, and the shape. It keeps the candy palette, the feedback and reward roles, and the motion, so feedback looks the same in every theme. A preset that sets a color in `:root` also sets it in `.dark`.
- **Theme editor.** The site's `/themes` page lets people pick a preset, make any candy the primary color, and tune the radius. A deep candy (grape, cherry) takes white text; a bright one takes `--candy-foreground`.
- **Checked by a test.** `packages/ui/tests/themes.test.ts` measures every pair above, with WCAG 2 and, for muted text, APCA, in light and dark mode, for the default theme, each preset, and each candy as the primary color.
- **Dark mode.** A warm charcoal night, not black. Fills stay bright, the primary flips to near-white ink, shadows become faint white rings, and soft tints become dark tinted surfaces with light ink.

## Motion

Bloopy follows Emil Kowalski's rules for product motion ([ADR-0013](../engineering/decision-records/0013-follow-emil-kowalski-on-motion.md)): motion is quick, does not bounce, and depends on how often people see it.

| How often | Motion |
| --- | --- |
| All day, or from a key | None. The command palette opens and closes at once. A highlight that the arrow keys move changes at once. |
| Now and then | Brief, under 300ms: popups, dialogs, sheets, toasts. |
| Rarely | May do more: a celebration and its confetti. |

| Token | Value | Use |
| --- | --- | --- |
| `--duration-press` | 150ms | The press: `chunky` scales to 0.96 |
| `--duration-release` | 150ms | The release, toggles, and color changes. The same as the press, so letting go mid-press glides back. |
| `--duration-tooltip` | 125ms | A tooltip, in and out |
| `--duration-popup` | 180ms | A menu, select, combobox, popover, preview card, or navigation menu opening. `--duration-popup-exit` (130ms) for closing. |
| `--duration-enter` | 250ms | A dialog or toast opening |
| `--duration-exit` | 150ms | A dialog or toast closing. Leaving is quicker than arriving. |
| `--duration-sheet` | 300ms | A sheet sliding up the screen. `--duration-sheet-exit` (200ms) for sliding down. |
| `--duration-fill` | 300ms | A progress fill moving to its new value |
| `--spring` | `cubic-bezier(0.23, 1, 0.32, 1)` | A strong ease-out for presses, toggles, and popups. It does not overshoot. The name stays so that apps keep working. |
| `--spring-soft` | `cubic-bezier(0.32, 0.72, 0, 1)` | The iOS drawer curve, for sheets and large surfaces. It does not overshoot. |
| `--smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | Colors, fills, and things that change on their own |

Popups start at 95% scale (a tooltip at 97%, a dialog at 96%) and grow from their trigger. Dense rows that people press all day, such as menu items, table rows, sidebar links, and command palette items, change color only. They do not scale.

With `prefers-reduced-motion: reduce`, popups, dialogs, sheets, and toasts fade in place in 150ms instead of scaling or sliding, progress fills jump to their value, the curves become a plain ease-out, and confetti does not play. Opacity and color fades stay, because they help people follow what changed and do not move anything. The press still scales, because it is feedback.

The focus ring shows at once, without a transition. `focus-ring` must not set `transition-property`, because buttons also use `chunky`, and the last `transition-property` wins: the press would stop animating. A test in `packages/ui/tests/styles.test.ts` checks this.

## Type

- **Nunito** (variable, SIL Open Font License) for interface text. It is round and very legible at small sizes.
- **Fredoka** (variable, SIL Open Font License) for display headings and big numbers, such as a streak count.

Both are open source, and neither is the font of a known brand.

Nunito's digits all have the same width. Fredoka's do not, and Fredoka has no tabular figures, so `tabular-nums` does nothing in it. A Fredoka number that changes, such as a timer or a count, puts each digit in a cell of the same width with `Digits` from `src/lib/digits.tsx`. Otherwise the number grows and shrinks as it changes, and the text around it moves. An input cannot hold those cells, so the number in `NumberStepper` is Nunito.

Weights: labels and headings are semibold (600), and body text is medium (500). A label that gets bolder for a state also gets wider, and can wrap to a new line, so no label changes weight for a state. A row that is selected or current keeps its weight and changes its color, as in `TreeView` and `WheelPickerItem`.

Text that ends with an ellipsis shows in full in the browser's tooltip while it is cut off (`showCutOffText` from `src/lib/cut-off-text.ts`). A file name in `FileUpload` cuts off before its extension, so people still see the type of file.

## Sound and haptics

- Off by default. An app turns them on with `<FeedbackProvider sound haptics>`, ideally from a user setting.
- Sounds are synthesized with the Web Audio API, so Bloopy ships no audio files.
- Haptics use the Vibration API. Safari on iOS does not support it, so the cue is silent there.
- Each pressable component takes a `cue` prop to change its sound or turn it off.

## Pressing on touch screens

iOS Safari applies `:active` only when the element has a touch listener. Bloopy sets a `data-pressed` attribute from pointer and keyboard events (the `usePress` hook) and styles both `data-pressed` and `:active`. Space and Enter press a control the same way a finger does.

A finger plays the press cue when it lifts, not when it lands. A touch that turns into a scroll is cancelled by the browser, so scrolling past a list of buttons makes no sound. A mouse and a key still play the cue at once.

`chunky` sets `touch-action: manipulation`, so two quick taps on a button press it twice. Without it, iOS Safari may read them as a double tap and zoom in.

Hover styles use Tailwind's `hover:` variant, which applies only under `@media (hover: hover)`, so a tap on a phone does not leave a hover look behind. Bloopy does not also require `(pointer: fine)`. A laptop with a touch screen, or a tablet with a trackpad, can really hover, and the theme stylesheet would change the `hover` variant for the whole app. A component never writes a bare `:hover` selector.

Small controls, such as checkboxes, radios, switches, and close buttons, keep their look and get a larger invisible hit area from the `hit-area` utility: 44px on touch screens and 40px with a mouse.
