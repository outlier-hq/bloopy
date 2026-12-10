---
"@bloopy/ui": minor
---

Fix gestures and motion, and make three prop names match the rest of Bloopy. These are breaking changes:

- `toast()` takes `tone` instead of `type`. The tones are `primary`, `success`, `warning`, `destructive`, `info`, and `xp`: `default` is now `primary`, and `reward` is now `xp`. `ToastType` is now `ToastTone`.
- `Poll` takes `onValueChange` instead of `onVote`.
- `CoachMarks` takes `onIndexChange` instead of `onStepChange`. The value is still the index from 0.

Fixes:

- The fill of `Progress` and `XpBar` has a 2px outline in its ink color. A bright fill, such as lemon or mint, was too close to the track to see where it ends (1.2:1). The outline has 3:1 or more in every theme (WCAG 1.4.11).
- A `SwipeItem` row that is still springing can be caught without a jump.
- `PullToRefresh` moves its content directly, so a pull no longer restyles every row of a long list on each move. A pull that starts while the content springs back no longer jumps.
- With reduced motion, a toast appears in place instead of sliding in.
- `chunky` surfaces ease their colors instead of springing them, so a hover or a switch to dark mode does not overshoot.
