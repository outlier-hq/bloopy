---
"@bloopy/ui": minor
---

Numbers that change keep their width. Fredoka, the display font, has no tabular figures, so `tabular-nums` did nothing in it. The time in `Countdown`, the count in `NumberTicker`, `PointsCounter`, `StreakCounter`, and compact `Hearts`, and the text in `ProgressRing` now put each digit in a cell of the same width. The new `Digits` helper (registry item `digits`) does this for your own numbers. `Badge` and the `Progress` value also get `tabular-nums`.
