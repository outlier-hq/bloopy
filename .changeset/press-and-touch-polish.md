---
"@bloopy/ui": minor
---

Fix the press animation, and polish touch targets, contrast, and motion after a UI audit.

- **Press animation**: `focus-ring` no longer sets `transition-property`. It replaced the press transition of `chunky`, so Button, IconButton, Checkbox, Radio, Choice, AccordionTrigger, and the NumberStepper buttons sank and sprang back with no animation. The focus ring now shows at once.
- **Touch targets**: a new `hit-area` utility grows the hit area of a small control to 44px on touch screens (40px with a mouse) without changing its look. Button sizes `sm` and `icon-sm`, Checkbox, Radio, Switch, Tabs, and the close buttons of Dialog and Toast use it. The Slider control is 44px tall.
- **Press cue on touch**: `usePress` plays the cue when a finger lifts, so a touch that turns into a scroll stays silent. It takes an optional `attribute`, which Segment uses to set `data-held`.
- **Layout**: a `block` Button can now shrink, so two of them share a row in `DialogFooter` instead of spilling out of the dialog. StreakWeek is a seven-column grid and fits a 390px phone.
- **Contrast**: `--ring` is solid (3:1 or more on every surface), `--input` has 3:1 contrast, and dark grape and cherry are deeper so white text has 4.5:1. Placeholders use `muted-foreground` at full strength. Checkbox, Radio, and a Switch that is off use the `--input` edge. Text boxes keep a soft focus halo made from `--ring`.
- **Motion**: Dialog, Select, Popover, and Tooltip start at 90% scale with the soft spring. Moving between tooltips shows the next one at once. Toasts leave faster than they arrive. Progress, XpBar, and the Switch thumb animate with `translate` and `scale` instead of `width`. Sheets use the new `--duration-sheet` and `--duration-sheet-exit` tokens, and progress fills use `--duration-fill`. Reduced motion makes all three instant.
- **Rewards**: StreakCounter wiggles only when the count changes, and AchievementBadge pops only when it unlocks on screen, not each time they appear. XpBar announces each gain from a live region that stays in the page.
- **Shape and type**: Card and Dialog corners nest around the controls inside them. Dialog, Sheet, Card, Popover, Toast, and Celebration titles use `text-wrap: balance`, and their descriptions use `pretty`.
