---
"@bloopy/ui": minor
---

Add Accordion, Empty state, and Number ticker, and add snap points to Sheet.

- **Accordion**: chunky headers that sink when pressed, a chevron that flips with a spring, and panels that animate their height. Built on Base UI Accordion.
- **Empty state**: Bloop, a title, a description, and an actions slot for a screen with nothing in it yet. Pass children to `EmptyStateArt` to replace the mascot.
- **Number ticker**: a number that counts up or down to its value and bumps, for XP, coins, and streaks. It formats with `Intl.NumberFormat`, ticks when feedback is on, jumps with reduced motion, and gives screen readers only the final value.
- **Sheet snap points**: pass `snapPoints`, `snapPoint`, and `onSnapPointChange` to `Sheet`. `SheetContent` now composes the snap offset with the swipe and its overshoot bleed. Its content scrolls under the grab handle, so people can always drag the sheet by its top. With snap points, the content scrolls only at the top snap point (`1`).
- **Sheet backdrop**: while people swipe, the backdrop now fades only to 40%, and it stays dimmed at a lower snap point, because the sheet is still modal there. Closing still fades it out fully.
