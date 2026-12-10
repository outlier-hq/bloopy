---
"@bloopy/ui": minor
---

Follow Emil Kowalski's rules on motion (ADR-0013, proposed).

- Every UI duration is 300ms or less, and exits are faster than enters. New tokens: `--duration-tooltip` (125ms), `--duration-popup` (180ms), and `--duration-popup-exit` (130ms). Dialogs and toasts take 250ms, sheets 300ms, and fills 300ms.
- `--spring` and `--spring-soft` no longer overshoot. They are a strong ease-out and the iOS drawer curve. The names stay.
- `chunky` scales to 0.96 when pressed. It no longer sinks or squishes, and the edge stays. Dense rows, such as menu items, table sort buttons, tree rows, and sidebar links, only change color.
- The command palette opens and closes without animation. Items that the keyboard highlights change color at once.
- Popups start at 95% scale, tooltips at 97%, and dialogs at 96%.
- With reduced motion, popups, dialogs, sheets, and toasts fade in place in 150ms instead of appearing at once, and nothing scales or slides.
