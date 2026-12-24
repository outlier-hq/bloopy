---
title: Design foundations
status: approved
owner: Founder
updated: 2026-12-10
---

# Design foundations

This document records the decisions behind the Bloopy look and feel. The tokens live in [`packages/ui/src/styles.css`](../../packages/ui/src/styles.css). The rules that agents and contributors follow are in [`DESIGN.md`](../../DESIGN.md).

## The shape language: gummy

Bloopy surfaces look like soft candy that stands on a solid edge.

| Part | Decision |
| --- | --- |
| Edge | A solid edge under each raised fill, drawn with `box-shadow`, not a border. It takes no layout space, so a press does not move other elements. |
| Shine | A thin, light highlight on the top inside edge (`inset 0 2px`). It makes a flat fill look puffy without a gradient. |
| Press | The surface sinks by the full edge depth and squishes a little (`scale: 1.015 0.985`). |
| Release | The surface springs back with a bouncy curve that overshoots about 20%. |
| Corners | Large and round: 16px on a 48px control, fully round on icon buttons and pills. A surface that holds controls nests its corners: its radius is the control radius plus its padding, so 36px on a card and 40px on a dialog. |
| Labels | Sentence case and extra bold (800). We do not use all caps. |

How this differs from Duolingo: Duolingo draws a gray border on secondary buttons with a thick bottom border, uses all-caps labels, and its own green brand. Bloopy uses a shadow edge, a glossy top highlight, a squish and spring on release, sentence-case labels, and a grape primary.

## Color

- **Palette.** Seven candy hues: grape, bubblegum, tangerine, lemon, mint, sky, and cherry. Each has four values: a fill, an edge, a soft tint, and an ink for text on the tint.
- **Roles.** `primary` is grape. `success` is mint, `warning` is lemon, `info` is sky, and `destructive` is cherry. The reward roles are `xp` (lemon), `streak` (tangerine), and `heart` (cherry, for lives).
- **Text on fills.** White text sits only on the deep fills, at 4.5:1 or more: grape 4.7:1 and cherry 4.5:1 in light mode, grape 4.8:1 and cherry 4.9:1 in dark mode. The bright fills (mint, lemon, sky, tangerine, bubblegum) use dark ink text, at 7:1 or more. Measured with WCAG 2 contrast on 2026-12-09.
- **Fills on hover.** A filled button under the pointer takes its role's `-hover` token, which moves the fill away from its text: 8% toward black under white text (primary, destructive), 10% toward white under dark ink (success, warning, info). Hover never lowers the label's contrast. Lightening grape and cherry under white text, as Bloopy did before, dropped them to 3.9 to 4.8:1 in every theme. A theme that gives a fill the other kind of text flips its hover token, as Licorice does for its light primary color in dark mode. With the default theme, the label has 5.6:1 on primary and 5.5:1 on destructive in light mode, and 5.8:1 and 6.0:1 in dark mode. Measured with WCAG 2 contrast on 2026-12-24.
- **Edges of controls.** The focus ring (`--ring`) is solid and has at least 3:1 contrast with every surface: 3.6:1 in light mode and 5.1:1 in dark mode. The edge of a text box, checkbox, radio, or switch that is off (`--input`) has 3:1 or more, so people can see where to type and tap. Card edges (`--border`) are decoration and stay soft. A progress fill has a 2px outline in its ink color (`--success-ink`, and so on), with 3:1 or more on the track: a bright fill alone is too close to it.
- **Muted text.** `--muted-foreground` has 4.5:1 or more, and also APCA Lc 60 or more, on the background, the card, and `muted`, in light and dark mode. WCAG 2 overrates contrast on dark surfaces: at 6 to 8:1, muted text in dark mode scored only Lc 55 to 59 and looked faint. Measured with APCA-W3 0.0.98G-4g on 2026-12-10.
- **A checked switch.** The knob of a switch that is on takes `--knob-on`, which is `--primary-foreground` unless a theme sets it. So it has 4.5:1 or more on the primary track in every theme, including Licorice's light track in dark mode (it was 1.4:1) and a bright candy from the theme editor. The knob shows the state. The track does not need 3:1 on the card: in dark mode a primary color that carries white text at 4.5:1 is too dark for that in most presets (2.7 to 3.1:1).
- **Chart series.** `--chart-1` to `--chart-5` color the series of a chart, in this order: grape, sky, mint, tangerine, and bubblegum. They are deeper than the candy fills, so each mark has 3:1 or more on the background and the card in light and dark mode (WCAG 1.4.11). The order keeps neighbors apart for people with color blindness. It was checked with a color-vision simulation (Machado 2009) on 2026-12-09. Each preset sets its own five, led by its primary color, and keeps the same rules.
- **Color space.** All values are OKLCH, so lightness steps are even across hues.
- **Names.** The surface and role names match shadcn/ui (`background`, `primary`, `card`, `muted`, `border`, `ring`, and others). Other shadcn components pick up the Bloopy look when Bloopy is installed. Bloopy adds `-edge`, `-soft`, and `-ink` names.
- **Presets.** Five presets live in `packages/ui/src/themes/`:

  | Preset | Primary and surfaces | Night | Corners | Press |
  | --- | --- | --- | --- | --- |
  | Blueberry | Royal blue on cool surfaces | Deep indigo | 24px | 6px |
  | Lagoon | Teal on sea-glass | Navy | 12px | 4px |
  | Licorice | Black and white on neutral gray | Charcoal, with a light gray primary | 8px | 3px |
  | Sorbet | Berry on cream | Cocoa | 20px | 5px |
  | Toffee | Caramel on oat | Espresso | 14px | 5px |

  There is no green preset: green would read as success (mint) and sits too close to Duolingo's brand. A preset changes the surfaces, the primary color, the ring, and the shape. It keeps the candy palette, the feedback and reward roles, and the motion, so feedback looks the same in every theme. A preset that sets a color in `:root` also sets it in `.dark`.
- **Theme editor.** The site's `/themes` page lets people pick a preset, make any candy the primary color, and tune the radius and press depth. A deep candy (grape, cherry) takes white text; a bright one takes `--candy-foreground`.
- **Checked by a test.** `packages/ui/tests/themes.test.ts` measures every pair above, with WCAG 2 and, for muted text, APCA, in light and dark mode, for the default theme, each preset, and each candy as the primary color.
- **Dark mode.** A deep grape night background, not black. Fills stay bright. Edges get darker, and soft tints become dark tinted surfaces with light ink.

## Motion

| Token | Value | Use |
| --- | --- | --- |
| `--duration-press` | 70ms, ease-out | Sinking on press. Fast, so the press feels instant. |
| `--duration-release` | 420ms | Springing back on release |
| `--duration-enter` | 360ms | A popup or dialog opening |
| `--duration-exit` | 160ms | A popup, dialog, or toast closing. Leaving is quicker than arriving. |
| `--duration-sheet` | 500ms | A sheet sliding up the screen. `--duration-sheet-exit` (350ms) for sliding down. |
| `--duration-fill` | 700ms | A progress fill moving to its new value |
| `--spring` | `linear()` spring, about 20% overshoot | Presses, toggles, and rewards |
| `--spring-soft` | `linear()` spring, about 3% overshoot | Overlays and large surfaces |
| `--smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | Things that must not bounce |

Colors and opacity ease out with `--smooth`. They never spring, so a hover or a switch to dark mode does not overshoot. `chunky` springs only its movement and its edge.

A flat control that tints and squishes, such as a menu item, a row, or a close button, uses `transition-spring`. Like `chunky`, it springs movement and the edge, and eases colors and opacity. The press itself takes `--duration-press` with ease-out.

Every overlay leaves with `--smooth` over `--duration-exit`. A sheet's backdrop fades over `--duration-sheet`, as long as the sheet takes to slide up. The command palette only fades, over `--duration-exit`, because people open it from the keyboard many times a day.

Something that pops, such as a selected day or a new chip, pops when someone changes it, not when it first appears.

Two exceptions are on purpose:

- The desktop `Sidebar` animates its `width` when it collapses. The page next to it must grow into the space, and only a width change moves it. The sidebar is on desktop only, and people rarely collapse it, so the cost of a layout on each frame is small.
- `SlideToConfirm` springs back with a CSS transition of fixed length, so a quick flick and a slow release look the same. Carrying the speed of the finger needs a spring in JavaScript. Bloopy has none, and `AGENTS.md` prefers Base UI to a library such as Motion. People usually slide to the end or let go slowly, so this is not worth a new dependency.

With `prefers-reduced-motion: reduce`, the springs become a plain ease-out, enter and exit animations are instant (sheets, toasts, and progress fills too), and confetti does not play. The press still changes the edge, because that is feedback and not decoration.

The focus ring shows at once, without a transition. `focus-ring` must not set `transition-property`, because buttons also use `chunky`, and the last `transition-property` wins: the press would stop animating. A test in `packages/ui/tests/styles.test.ts` checks this.

## Type

- **Nunito** (variable, SIL Open Font License) for interface text. It is round and very legible at small sizes.
- **Fredoka** (variable, SIL Open Font License) for display headings and big numbers, such as a streak count.

Both are open source, and neither is the font of a known brand.

Nunito's digits all have the same width. Fredoka's do not, and Fredoka has no tabular figures, so `tabular-nums` does nothing in it. A Fredoka number that changes, such as a timer or a count, puts each digit in a cell of the same width with `Digits` from `src/lib/digits.tsx`. Otherwise the number grows and shrinks as it changes, and the text around it moves. An input cannot hold those cells, so the number in `NumberStepper` is Nunito.

A label that gets bolder for a state also gets wider, and can wrap to a new line. A row that is selected or current keeps its weight and changes its tint, as in `TreeView`. Where the weight carries the state, a hidden copy of the label at the bolder weight holds the width, as in `WheelPickerItem`.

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
