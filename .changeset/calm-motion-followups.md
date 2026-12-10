---
"@bloopy/ui": patch
---

Calm the motion that should not bounce:

- A hover or an arrow-key highlight no longer springs past its color. Menu items, rows, tabs, dots, and about 20 other flat controls use the new `transition-spring` utility. It springs the squish and eases colors and opacity. `chunky` now eases its colors with the same curve, `--smooth`.
- The command palette fades in and out quickly, instead of growing from 90%.
- The selected day in `Calendar` and `DatePicker`, and a `ComboboxChip`, pop when someone picks them, not when they first appear with a value.
- Every overlay leaves the same way, with `--smooth`. Popovers and tooltips no longer spring out. A sheet's backdrop fades as long as the sheet slides.
- Close and clear buttons press with the press tokens: they shrink fast and spring back.
- `NumberTicker` writes each frame to the page instead of rendering with React on each frame.
