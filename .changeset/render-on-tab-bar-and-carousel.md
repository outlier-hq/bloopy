---
"@bloopy/ui": patch
---

Make `render` work on `TabBarItem` and `CarouselPrevious`. They ignored it, so `render={<a href="/learn" />}` gave a button instead of a link.
