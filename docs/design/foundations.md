---
title: Design foundations
status: approved
owner: Founder
updated: 2026-12-09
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
| Corners | Large and round: 16px on a 48px control, 24px on cards, fully round on icon buttons and pills. |
| Labels | Sentence case and extra bold (800). We do not use all caps. |

How this differs from Duolingo: Duolingo draws a gray border on secondary buttons with a thick bottom border, uses all-caps labels, and its own green brand. Bloopy uses a shadow edge, a glossy top highlight, a squish and spring on release, sentence-case labels, and a grape primary.

## Color

- **Palette.** Seven candy hues: grape, bubblegum, tangerine, lemon, mint, sky, and cherry. Each has four values: a fill, an edge, a soft tint, and an ink for text on the tint.
- **Roles.** `primary` is grape. `success` is mint, `warning` is lemon, `info` is sky, and `destructive` is cherry. The reward roles are `xp` (lemon) and `streak` (tangerine).
- **Text on fills.** White text sits only on the deep fills (grape 4.7:1 and cherry 4.4:1). The bright fills (mint, lemon, sky, tangerine, bubblegum) use dark ink text, at 7:1 or more. Measured with WCAG 2 contrast on 2026-12-09.
- **Color space.** All values are OKLCH, so lightness steps are even across hues.
- **Names.** The surface and role names match shadcn/ui (`background`, `primary`, `card`, `muted`, `border`, `ring`, and others). Other shadcn components pick up the Bloopy look when Bloopy is installed. Bloopy adds `-edge`, `-soft`, and `-ink` names.
- **Dark mode.** A deep grape night background, not black. Fills stay bright. Edges get darker, and soft tints become dark tinted surfaces with light ink.

## Motion

| Token | Value | Use |
| --- | --- | --- |
| `--duration-press` | 70ms, ease-out | Sinking on press. Fast, so the press feels instant. |
| `--duration-release` | 420ms | Springing back on release |
| `--spring` | `linear()` spring, about 20% overshoot | Presses, toggles, and rewards |
| `--spring-soft` | `linear()` spring, about 3% overshoot | Overlays and large surfaces |
| `--smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | Things that must not bounce |

With `prefers-reduced-motion: reduce`, the springs become a plain ease-out, enter and exit animations are instant, and confetti does not play. The press still changes the edge, because that is feedback and not decoration.

## Type

- **Nunito** (variable, SIL Open Font License) for interface text. It is round and very legible at small sizes.
- **Fredoka** (variable, SIL Open Font License) for display headings and big numbers, such as a streak count.

Both are open source, and neither is the font of a known brand.

## Sound and haptics

- Off by default. An app turns them on with `<FeedbackProvider sound haptics>`, ideally from a user setting.
- Sounds are synthesized with the Web Audio API, so Bloopy ships no audio files.
- Haptics use the Vibration API. Safari on iOS does not support it, so the cue is silent there.
- Each pressable component takes a `cue` prop to change its sound or turn it off.

## Pressing on touch screens

iOS Safari applies `:active` only when the element has a touch listener. Bloopy sets a `data-pressed` attribute from pointer and keyboard events (the `usePress` hook) and styles both `data-pressed` and `:active`. Space and Enter press a control the same way a finger does.
