---
title: "ADR-0012: Let the page scroll over a slider"
status: approved
owner: Founder
updated: 2026-12-10
---

# ADR-0012: Let the page scroll over a slider

| Field | Value |
| --- | --- |
| Status | `approved` |
| Date | 2026-12-10 |
| Owner | Founder |
| Scope | `Slider`, the hue and lightness sliders in `ColorPicker`, and [Gestures](../../design/gestures.md) |
| Replaces | None |
| Replaced by | None |
| Revisit when | Base UI adds a way to start a slider drag only after the pointer moves, or people report a slider that moved while they scrolled |

## Context

`Slider` sets `touch-action: none` on its root (`slider.tsx`), and so do the sliders in `ColorPicker` (`color-picker.tsx`). The root is as wide as its container, usually the full width of a phone screen, and 44px tall. On a touch screen, a vertical flick that starts on a slider does not scroll the page. A settings screen with three sliders has three bands that the finger cannot scroll from.

This breaks rule 2 of [Gestures](../../design/gestures.md#rules-for-every-gesture): "Scrolling wins." The other gestures follow it. `SwipeItem` and the thumb of `SlideToConfirm` use `touch-action: pan-y`, so a vertical move scrolls.

The simple fix does not work. With `touch-action: pan-y` on the root, the browser scrolls, but Base UI acts on `pointerdown`: a press on the track jumps the value to that point at once. The browser then sends `pointercancel` when the scroll starts, and Base UI keeps the new value. Each flick that starts on a slider would change it, which is worse than a page that does not scroll there.

`SlideToConfirm` avoids this: its track has `pointer-events: none`, so only the thumb takes a pointer, and pressing the track does nothing.

## Decision

We will use option D. A finger on the track of a slider waits until it has moved 8px. A move mostly along the slider starts a drag, a move mostly across it scrolls the page, and a tap jumps the value on `pointerup`. A finger on a thumb, a mouse, and a pen keep Base UI's behavior.

`useSliderTouch` (`src/lib/use-slider-touch.ts`) does this, and `Slider` and the `ColorPicker` sliders share it. The root has `touch-action: pan-y` (`pan-x` when vertical), and each thumb has `touch-action: none`. [Gestures](../../design/gestures.md#slider) records the behavior.

## Alternatives considered

| Option | How it works | Advantages | Disadvantages |
| --- | --- | --- | --- |
| A. Keep `touch-action: none` (today) | The whole slider takes every touch. | No code. A press on the track jumps the value, as on a desktop. A drag never scrolls by mistake. | The page cannot scroll from a slider. On a phone a full-width slider is a band that blocks the flick. It breaks "Scrolling wins." |
| B. `pan-y` on the root | The browser scrolls on a vertical move. | One class. The page scrolls. | Base UI jumps the value on `pointerdown`, before the browser knows it is a scroll. Every flick that starts on a slider changes it. |
| C. `pan-y`, and only the thumb takes a pointer | As in `SlideToConfirm`: the track has `pointer-events: none`, and the thumb has `touch-action: pan-y`. | Little code, and a pattern Bloopy already has. A flick on the track scrolls and changes nothing. | A tap on the track no longer moves the value, with a mouse too. The thumb is a 28px target, and people must find it to drag. |
| D. `pan-y`, and a touch on the track waits | A touch on the track does nothing on `pointerdown`. A move of 8px, mostly sideways, starts a drag from that point. A tap that lifts without moving jumps the value, on `pointerup`. A vertical move scrolls, and the value stays. A mouse and a pen keep today's behavior. | Follows "Scrolling wins" and the 8px rule of the other gestures. Keeps tap to jump and a drag from anywhere on the track. | The most code. Bloopy wraps Base UI's pointer handling for touch, and must test it on iOS Safari and Chrome on Android. A drag starts 8px late. |
| E. Keep `none`, and leave space for the thumb | Document that a screen with sliders keeps a margin where a finger can scroll, or puts sliders in a `Sheet`. | No code. | It moves the problem to every app, and a full-width slider on a phone still blocks the flick. |

## Consequences

**If D is chosen:**

- A flick that starts on a slider scrolls the page, as on native platforms.
- `Slider` and the `ColorPicker` sliders share one touch handler, with tests for a tap, a sideways drag, a vertical flick, and `pointercancel`.
- Gestures gets a "Slider" section with the same table as the other gestures.

**If A stays:**

- Nothing changes. Gestures notes that `Slider` is the one gesture where scrolling does not win, and why.

**Follow-up:**

- Check option D on a real phone (iOS Safari and Chrome on Android) in the playground, with a slider at the top, the middle, and the bottom of a page that scrolls.
