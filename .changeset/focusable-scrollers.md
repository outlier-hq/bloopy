---
"@bloopy/ui": patch
---

`CarouselContent`, the scroll area of `PullToRefresh`, and the results of `LessonComplete` take keyboard focus, so people can scroll them with the arrow keys in Safari too. Safari does not let the keyboard scroll an area that has nothing focusable in it.
