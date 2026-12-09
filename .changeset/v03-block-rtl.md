---
"@bloopy/ui": minor
---

Add the first block, `lesson-complete`, and right-to-left support.

- **Lesson complete block**: a whole screen for the end of a lesson, built only from Bloopy components. Bloop cheers, confetti bursts, XP, accuracy, and time count up, the XP bar fills, the streak grows by a day, and a big Continue button waits at the bottom. It fills the screen and keeps clear of the notch and the home indicator. Install it with `npx shadcn@latest add https://outlier-hq.github.io/bloopy/r/lesson-complete.json`. It lands in `components/lesson-complete.tsx`. It is the first `registry:block` item, and it is free. `bloopy.json` does not include blocks.
- **Right to left**: a new `DirectionProvider` and `useDirection` (registry item `direction`) tell Base UI the reading direction, so arrow keys move sliders, tabs, and radios the right way. Set `dir="rtl"` on the `html` element as well.
- **Mirrored components**: Progress and XpBar fill from the right, the Switch thumb turns on to the left, and the Dialog close button, Select, Accordion, Choice, Toast, and the locked AchievementBadge use logical sides. Tooltip and Popover arrows support `side="inline-start"` and `side="inline-end"`. The "+10 XP" chip keeps its order. Tabs and SegmentedControl move their pill again when the direction changes.
