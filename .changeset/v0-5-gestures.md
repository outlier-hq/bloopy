---
"@bloopy/ui": minor
---

Add List, Swipe actions, and Pull to refresh, the first gestures in Bloopy.

- **List**: `List`, `ListItem`, `ListItemButton`, `ListItemLink`, `ListItemStart`, `ListItemContent`, `ListItemTitle`, `ListItemDescription`, and `ListItemEnd`. Chunky rows for an inbox, a list of lessons, or settings. `variant="grouped"` puts the rows in one card, and a pressed row tints and its content sinks a little. `variant="separate"` makes each row a chunky tile that sinks into its edge. Rows are at least 64px tall.
- **Swipe actions**: `SwipeItem`, `SwipeItemContent`, `SwipeActions`, and `SwipeAction`. Swipe a list row toward the start to show its `end` actions, or toward the end to show its `start` actions. Both mirror right to left. The row follows the finger, resists past its actions, and springs to the nearest rest point, with the speed of a flick taken into account. A tick plays at the point where the row opens. A vertical move scrolls as usual. The actions are buttons in the tab order: focusing one opens its side, Escape closes the row, and screen readers read the actions next to the row. One row stays open at a time in a `List`.
- **Pull to refresh**: `PullToRefresh`. A scroll area that people pull down from the top to load new content. A ring fills to the threshold, a tick plays, and a release springs the content to a spinner while `onRefresh` runs, then a pop plays. It uses `overscroll-behavior: contain` and cancels the touch while pulling, so the browser's own pull to refresh does not run as well. Keyboard and screen reader users get a Refresh button that shows on focus, `aria-busy`, and a live region. With reduced motion, the content stays still and the indicator shows in place.
- **Docs**: `docs/design/gestures.md` records the gesture design: thresholds, springs, cancelling, and scrolling.
