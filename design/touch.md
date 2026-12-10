# Touch and layout

Bloopy is built for a phone held in one hand. Desktop works too, but when the two disagree, the phone wins.

- Design for a phone first. Make targets at least 44px tall. The default controls are 48px.
- For a control that must look smaller than 44px, such as a checkbox or a close button, add the `hit-area` utility. It grows the area people can hit to 44px on touch screens (40px with a mouse) without changing the look.
- Put the main action at the bottom of the screen on phones, where thumbs reach.
- Use `Sheet` for overlays on phones and `TabBar` for app navigation. Put a `TopAppBar` at the top of each screen.
- Use at most one `Fab` per screen. It marks the one action people take most, and a second one makes people choose, and covers more of the content. Do not use a `Fab` for Back, Settings, or an action that loses something. Above a `TabBar`, set `--fab-offset` so it does not cover the bar.
- A gesture is a shortcut, never the only way. `SwipeAction`s are buttons in the tab order, and `PullToRefresh` has a Refresh button for the keyboard. Keep the same rule in your own gestures. See [docs/design/gestures.md](docs/design/gestures.md).
- Keep inputs at 16px text, so iOS does not zoom in.
- Respect safe areas. `Sheet`, `TabBar`, `TopAppBar`, `Fab`, `Toaster`, and the `lesson-complete` block already do. In your own screens, set `viewport-fit=cover` in the viewport meta tag and use the safe-area utilities, such as `pt-safe` and `pb-safe-offset-4`. Do not write `env(safe-area-inset-*)` by hand.
