---
title: "ADR-0013: Follow Emil Kowalski's rules on motion"
status: proposed
owner: Founder
updated: 2026-12-10
---

# ADR-0013: Follow Emil Kowalski's rules on motion

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-10 |
| Owner | Founder |
| Scope | The motion tokens and the `chunky` press in `packages/ui/src/styles.css`, every component that animates, `DESIGN.md`, the design foundations, the `bloopy` agent skill, and the site |
| Replaces | The Motion part of the [design foundations](../../design/foundations.md) and the Press and Release rows of its shape language |
| Replaced by | None |
| Revisit when | The founder decides after trying it, or people say Bloopy no longer feels good to press |

## Context

This ADR is the first of four that explore one question: what if Bloopy follows Emil Kowalski's design skills (`emil-animations`, `animate`, `review-animations`, `apple-design`, and others) everywhere they disagree with Bloopy? The four parts are motion (this ADR), look, API and dependencies, and docs and writing. Each is a pull request that builds on the one before, so the founder can try the whole result and keep only what works.

`AGENTS.md` said that Bloopy's docs win over the skills on four motion topics:

| Topic | The skills say | Bloopy did |
| --- | --- | --- |
| Duration | Keep UI motion under 300ms. Exits are 20 to 30% faster than enters. | 360ms to enter, 420ms to release, 500ms for a sheet, 700ms for a fill. |
| Bounce | Use no bounce in product UI. At most 0.1 to 0.3 for something toy-like. | `--spring` overshot about 20% on presses, toggles, and rewards. `--spring-soft` overshot about 3% on overlays. |
| Press | `scale(0.96)` on `:active` with a quick ease-out. Never below 0.95. Skip it on dense, frequent items. | `chunky` sank by `--press-depth` and squished (`scale: 1.015 0.985`), then sprang back. |
| Reduced motion | Drop movement. Keep opacity and color fades that help people follow a change. | Overlays became instant (1ms). |

The skills also decide motion by how often people see it. Something people use all day, or open with a key, such as a command palette or a highlight that the arrow keys move, does not animate. Something people open now and then animates briefly. A rare moment may do more.

## Decision

We will follow the skills on motion.

- **Duration.** Every UI duration is 300ms or less, and exits are faster than enters. The press and the release take 150ms. A tooltip takes 125ms. A new `--duration-popup` (180ms in, 130ms out) covers menus, selects, comboboxes, popovers, preview cards, and the navigation menu. Dialogs and toasts take 250ms in and 150ms out. A sheet takes 300ms in and 200ms out. A fill takes 300ms. Feedback that plays once, such as a shake, takes 300ms.
- **Bounce.** No curve overshoots. `--spring` becomes a strong ease-out, `cubic-bezier(0.23, 1, 0.32, 1)`. `--spring-soft` becomes the iOS drawer curve, `cubic-bezier(0.32, 0.72, 0, 1)`. The names stay, so apps that use `ease-spring` keep working. The `bump`, `pop-out`, `wiggle`, `shake`, and `rise` keyframes grow and move less, and `bump` no longer overshoots.
- **Press.** `chunky` scales to 0.96 and keeps its edge. It does not sink or squish. Other presses that went lower, such as `scale-90` on close buttons and calendar days, go to 0.96. Dense rows that people press all day only change color: menu, select, and combobox items, command palette items, menubar triggers, table sort buttons, tree rows, sidebar links, and rows in a `grouped` list.
- **How often.** The command palette opens and closes with no animation. Items that the keyboard highlights change color at once. A tooltip starts at 97% and keeps `data-instant`, so the next tooltip shows at once. Popups start at 95% and grow from their trigger. A dialog starts at 96%. Its backdrop uses the same duration and curve.
- **Reduced motion.** Popups, dialogs, sheets, and toasts fade in place in 150ms instead of scaling or sliding. A rule in `styles.css` resets `scale`, `translate`, and `transform` on `[data-starting-style]` and `[data-ending-style]`. It is not in a layer, so it wins over Tailwind's utilities without `!important`. Panels that change height or width open at once. Fills jump to their value. Confetti and looping decoration do not play. The press still scales, because it is feedback.

A rare reward, such as `Celebration` and its confetti, may still do more than other UI, because the skills allow more for rare moments. It uses the same curves, so it no longer bounces either.

## Alternatives considered

- **Keep Bloopy's motion.** This is what `AGENTS.md` said before. It keeps the bouncy feel that the [product brief](../../product/brief.md) asks for, but the founder wants to try the skills' version first.
- **Two lanes.** Use the skills' numbers for calm, frequent surfaces (tooltips, menus, the command palette) and keep Bloopy's springs for presses, toggles, and rewards. This keeps the most of both, but it does not answer the question of what Bloopy is like when it follows the skills fully. It stays the fallback if the founder keeps some of each.
- **Rename the tokens.** Names such as `--ease-out` would be more honest than `--spring` for a curve that does not bounce. Tailwind already uses `--ease-out`, and a rename breaks every app that uses `ease-spring`, so the names stay.

## Consequences

- Bloopy feels faster and calmer. Popups and dialogs arrive in under 300ms, the command palette is instant, and no element overshoots.
- Bloopy loses much of what made it Bloopy. The [product brief](../../product/brief.md) names Duolingo's "press that sinks the control" and asks for springs. The press now scales like most libraries, and nothing bounces. Point 1 of the brief's gap analysis, a tactile press in every component, gets weaker. The brief is approved by the founder, so this ADR does not change it. If the founder approves this ADR, the brief needs an update too.
- The solid edge stays for now. A press no longer collapses it, so the edge reads as decoration. The look ADR that follows decides what happens to it.
- `--press-depth` now sets only how high a surface stands. The theme editor still offers it.
- Reduced motion is gentler: people who ask for it still see short fades, so a popup does not flash in.
- Tests in `packages/ui/tests/styles.test.ts` check the new rules: every duration is 300ms or less, exits are faster than enters, no curve overshoots, the press scales to 0.96 without a sink, and reduced motion keeps fades but resets movement.
