---
"@bloopy/ui": minor
---

A page now scrolls when a finger flicks up or down on a `Slider` or a `ColorPicker` slider. A finger on the track waits until it has moved 8px: a move along the slider starts a drag, a move across it scrolls, and a tap jumps to that spot when the finger lifts. A finger on a thumb, a mouse, and a pen work as before. The new `useSliderTouch` hook does this, and is in the registry.
