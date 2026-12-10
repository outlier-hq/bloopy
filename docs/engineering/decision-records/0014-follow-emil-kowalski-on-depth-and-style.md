---
title: "ADR-0014: Follow Emil Kowalski's rules on depth, pop-ins, and style"
status: proposed
owner: Founder
updated: 2026-12-10
---

# ADR-0014: Follow Emil Kowalski's rules on depth, pop-ins, and style

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-10 |
| Owner | Founder |
| Scope | The surface, color, radius, and elevation tokens in `packages/ui/src/styles.css`, the theme presets, `chunky` and `chunky-static`, every component that drew an edge, a shine, or a heavy label, `DESIGN.md`, the design foundations, the `bloopy` agent skill, the theme editor, and the site |
| Replaces | The shape language ("gummy"), the Roles and Dark mode parts of Color, and the label weights in the [design foundations](../../design/foundations.md) |
| Replaced by | None |
| Revisit when | The founder decides after trying it, or people say Bloopy no longer looks like Bloopy |

## Context

This ADR is the second of four that explore one question: what if Bloopy follows Emil Kowalski's design skills everywhere they disagree with Bloopy? [ADR-0013](0013-follow-emil-kowalski-on-motion.md) did motion. This one does the look. API and dependencies, and docs and writing, follow.

`AGENTS.md` said that Bloopy's docs win over the skills on three topics of the look:

| Topic | The skills say | Bloopy did |
| --- | --- | --- |
| Depth | Raise a surface with stacked translucent shadows: a 1px ring, a tight shadow, and a wide soft one. Keep borders for lines that separate. Dark mode turns each stack into a faint white ring (`emil-surfaces`, `emil-design-foundations`). | A solid edge under each raised fill and a light shine along its top. No shadows or gradients. |
| Pop in | Never enter from `scale(0)`. Start at 0.95 to 0.97 with opacity 0 (`emil-animations`). | Small indicators, such as a radio dot or a check mark, popped in from `scale-0`. |
| Style | Unchosen violet is the strongest sign of a generated interface. `rounded-2xl` on everything is another. Restraint reads as intent: fewer colors, fewer weights (`emil-unslop-design`, `emil-design-foundations`). | A grape (violet) primary on violet-tinted surfaces, 16px corners on a control, and extra bold (800) labels. |

## Decision

We will follow the skills on depth, pop-ins, and style.

- **Depth.** New tokens `--elevation-raised`, `--elevation-raised-hover`, and `--elevation-overlay` hold the shadow stacks, with Tailwind names `shadow-raised`, `shadow-raised-hover`, and `shadow-overlay`. In dark mode each becomes a 1px white ring at 9 to 14%. `chunky` and `chunky-static` draw `var(--chunky-shadow, var(--elevation-raised))`. A quiet part, such as a ghost button, a checkbox, or a radio, sets `[--chunky-shadow:none]`, and popups, dialogs, and toasts set `--elevation-overlay`. A raised surface loses its neutral border: the ring in its shadow draws it. Text boxes, dividers, and table cells keep their borders, because those lines separate. `--border` is translucent, so it recedes on any surface.
- **No edge, no shine.** `--shine`, `--press-depth`, `--press-depth-sm`, `--press-depth-lg`, `--card-edge`, `--secondary-edge`, and `--knob-edge` are gone, with every `--chunky-edge`, `--chunky-depth`, and `--chunky-shine` in the components. The recessed top shadow inside text boxes and tracks is gone too. Knobs, slider thumbs, and the slide-to-confirm thumb float on `shadow-raised`. Chart bars are flat. A star in `Rating` has no edge layer under it. `ProgressRing` draws a 2px outline in the ink color instead of an edge below the arc, as `Progress` does, so a bright fill still has 3:1 on the track. The theme editor loses its press depth control, and the presets lose their press values.
- **The `-edge` color tokens stay** for the roles and the candies, as a deeper shade for lines and strokes: the border of an `Alert`, the outline of a star or a heart, the stroke of a flame. Bloop, the mascot, uses them for shading.
- **Pop in.** Nothing enters from `scale-0` or `scale-50`. A radio dot, a check mark, a select or combobox item indicator, a chip's check mark, a combobox chip, the `Celebration` card, and a star in `Rating` start at `scale-95` with `opacity-0`. The `pop-in` and `rise` keyframes start at 0.95.
- **Primary and surfaces.** The default primary is ink: `oklch(0.25 0.012 70)` in light mode and `oklch(0.92 0.006 85)` in dark mode. Surfaces are a warm paper neutral (hue 85, chroma under 0.01), and the night is warm charcoal. The ring, the accent, `--candy-foreground`, and `--chart-1` follow. Grape stays as one of the seven candies, for decoration. A warm neutral keeps the default apart from Licorice, which is a cool gray.
- **Radius.** `--radius` is 10px instead of 16px, so the whole `rounded-*` scale shrinks. Nested corners still follow the rule: the outer radius is the inner radius plus the padding. Icon buttons, switches, avatars, and pills stay round. The sheet's top corners go from 32px to `rounded-2xl` (20px).
- **Weights.** Labels and headings are semibold (600). Body text is medium (500). Bold (700) and extra bold (800) are gone from the components and the site. No label changes weight for a state: the current sidebar link, table of contents entry, and language, and the centered row of a `WheelPicker`, change color only. The `WheelPicker` no longer needs a hidden bold copy of each label to hold its width.

## Alternatives considered

- **Keep Bloopy's look.** This is what `AGENTS.md` said before. The solid edge and the shine are the "gummy" look that the [product brief](../../product/brief.md) asks for, but the founder wants to try the skills' version first.
- **Keep the edges as borders.** Draw the old `-edge` color as a 1px border instead of a shadow. It keeps more candy, but the skills say a solid border is tuned to one background and reads flat, and the shadow stack replaces it.
- **Pick another hue for the primary.** Emil asks for a palette "derived from something real". Bloopy has no product yet to derive from, so ink is the restrained choice. A candy primary is still one click away in the theme editor.
- **Shrink the candy palette.** The skills prefer fewer colors. The seven candies carry meaning (success, warning, info, destructive, XP, streak, hearts), so this ADR keeps them. A later pass could drop bubblegum, which is decoration only.
- **Remove the illustration highlights.** The heart and the flame icons keep their small white highlight. They are drawings, not surfaces, and the skills' depth rules are about surfaces.

## Consequences

- Bloopy looks calmer and more like a product UI than a game: ink buttons on paper, soft floating cards, smaller corners, and lighter labels. The candy colors now stand out more, because only feedback and rewards use them.
- Bloopy loses most of what made it look like Bloopy. The [product brief](../../product/brief.md) names "thick bottom edges" from Duolingo, puffy pastel surfaces from 1st Pouf, and the keywords chunky, bubbly, and cartoonish. The edge, the shine, and the grape primary were the parts of the look that no other playful library had. The brief is approved by the founder, so this ADR does not change it. If the founder approves this ADR, the brief needs an update too.
- Licorice and the new default sit close together. Licorice is cool and 8px. The default is warm and 10px. If the founder keeps this ADR, Licorice could go, or become something else.
- Preset radii stay as they were, so Lagoon (12px) and Toffee (14px) are now rounder than the default.
- Contrast still passes every pair in `packages/ui/tests/themes.test.ts`. The ring is 7.0:1 on the background in light mode and 10.1:1 in dark mode. In dark mode the knob on the near-white track is 1.2:1, so the track on the card (13.2:1) carries a checked switch.
- Tests in `packages/ui/tests/styles.test.ts` check the new rules: `chunky` and `chunky-static` draw the elevation shadow, the shadow has three layers, the old edge, shine, and press depth tokens are gone, `pop-in` starts at 0.95, and no component starts from `scale-0` or `scale-50`.
- The visual tests in `apps/www/tests` need new snapshots.
