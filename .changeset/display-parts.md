---
"@bloopy/ui": minor
---

Add Link, Indicator, Skip link, Timeline, Stat, and Points counter, and safe-area utilities.

- `Link` is a link inside text, with tones, a router `render`, and an `external` mode that opens a new tab and tells screen readers. `Prose` links get the same thicker underline on hover.
- `Indicator` puts a dot or a count on the corner of a tab, an icon button, or an avatar. It caps at 99+, hides at 0, and pops when the count changes.
- `SkipLink` is a "Skip to content" link that keyboard users reach first. It moves focus to `#main`.
- `Timeline` shows dated events in order, with done, current, and upcoming states, vertical or horizontal.
- `Stat` and `StatGroup` show a number with a label, an icon, and a change such as "+12% this week".
- `PointsCounter` shows gems, coins, or another currency with an icon. The icon pops and the number counts up when it changes.
- The theme adds safe-area utilities, such as `pt-safe`, `pb-safe-offset-4`, `ps-safe`, and `inset-safe`, and the `--safe-top`, `--safe-bottom`, `--safe-start`, and `--safe-end` variables. Start and end follow the reading direction.
- New words in every language pack: `indicator`, `link`, `pointsCounter`, `skipLink`, `stat`, and `timeline`.
