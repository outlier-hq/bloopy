---
"@bloopy/ui": minor
---

Fix bugs and accessibility gaps from a review with outside design skills:

- `Avatar` initials keep a whole emoji or accented letter, so "🦄 Kim" shows "🦄K", not "�K". A photo has a thin outline inside its edge, so a light photo stands apart from a light card.
- The share in a `Poll` keeps its width as it changes. `NumberStepper` shows its number in Nunito, whose digits all have one width.
- Text that ends with an ellipsis shows in full on hover while it is cut off: `ListItemTitle`, `TopAppBarTitle`, `BreadcrumbPage`, and the label of a `SidebarItem`. The new `showCutOffText` helper (registry item `cut-off-text`) does this for your own text. A long file name in `FileUpload` cuts off before its extension, and shows in full on hover.
- The active leaf of a `TreeView` keeps its weight, so its label no longer rewraps. The centered row of a `WheelPicker` keeps the width of the wheel.
- `chunky` sets `touch-action: manipulation`, so two quick taps on a `Button` press it twice instead of zooming in iOS Safari.
- A link in `Prose` changes its underline on hover only on screens that can hover.
- In dark mode, `--muted-foreground` is lighter in every theme, so muted text reaches APCA Lc 60 on the background, the card, and `muted`.
