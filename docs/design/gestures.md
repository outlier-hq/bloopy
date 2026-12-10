---
title: Gestures
status: draft
owner: Founder
updated: 2026-12-10
---

# Gestures

This page records how the gestures in Bloopy behave, so new gestures feel the same: swipe actions, pull to refresh, the hold button, slide to confirm, the slider, and the wheel picker. The numbers live at the top of each component's file.

Base UI has no primitive for these gestures. Bloopy writes the pointer handling itself, and keeps Base UI for everything people focus and press: each swipe action and the hold button are a Base UI `Button`, slide to confirm is a Base UI `Slider`, and the wheel picker is a Base UI `RadioGroup`.

## Rules for every gesture

1. **A gesture is a shortcut, never the only way.** Every gesture has a control that does the same thing with a keyboard, a switch, or a screen reader. Swipe actions are real buttons in the tab order. Pull to refresh has a Refresh button that shows when it gets focus.
2. **Scrolling wins.** A gesture starts only after the finger moves 8px, and only along its own axis. When the movement is mostly along the other axis, Bloopy lets the browser scroll and ignores the rest of that touch.
3. **The element follows the finger 1:1, then resists.** Past its limit, the element moves at a quarter of the finger's speed (swipe) or slows toward a ceiling (pull), so people feel the edge.
4. **Release springs to a rest point.** Bloopy snaps to the nearest rest point with `ease-spring-soft` and `--duration-release`. The soft spring is used because a bouncy spring would overshoot and show a gap past the last action.
5. **A cancelled gesture puts everything back.** `pointercancel`, `touchcancel`, a second finger, or Escape returns the element to where it was before the gesture. Nothing runs.
6. **A tick marks the point of no return.** When the gesture crosses the point where release would act, it plays the `tick` cue once. Crossing back and forth plays it again each time it crosses forward. Cues need a `FeedbackProvider`, so they are off by default.
7. **A drag is not a press.** After a drag, the click that the browser sends on release is swallowed, so a swipe never opens the row.
8. **Logical directions.** "Start" and "end" follow the reading direction. Bloopy reads `direction` from the element's computed style when the gesture starts, so a right-to-left layout mirrors the gesture.
9. **Reduced motion.** The reduced-motion tokens turn the springs into a short ease-out. Pull to refresh also stops moving the content, and shows the indicator in place.

## Swipe actions

| Topic | Decision |
| --- | --- |
| Axis | Horizontal. The row has `touch-action: pan-y`, so the browser keeps vertical scrolling and sends horizontal moves to Bloopy. |
| Start | 8px of movement, and more horizontal than vertical. Then the row captures the pointer. |
| Direction | Swiping toward the start reveals the `end` actions. Swiping toward the end reveals the `start` actions. Both mirror right to left. |
| Range | From fully open on one side to fully open on the other. Past that, the row moves at 25% of the finger's speed. |
| Release | Bloopy projects where the row would stop with its speed (offset + velocity × 200 ms) and snaps to the nearest rest point: closed, or open on a side that has actions. Without speed, the threshold is half the width of the actions. A quick flick opens or closes from a short distance. |
| Tick | When the row passes half the width of the actions. |
| One open row | Opening a row closes the other open row in the same `List`. |
| Closing | Tap the open row, press anywhere outside it, press Escape, move focus out of it, or press an action. |
| Keyboard | The actions are buttons in the tab order, before (`start`) or after (`end`) the row's content. When one gets focus, its side opens, so the focused button is never hidden. |
| Screen readers | Nothing is hidden from screen readers. They read the actions as buttons next to the row. |
| Mouse | A mouse can drag the row too. Text does not get selected while dragging. |

Not in v0.5: a full swipe that runs the outermost action, as in some mail apps. It is easy to trigger by mistake, and a destructive action needs an undo first.

## Pull to refresh

| Topic | Decision |
| --- | --- |
| Scroller | `PullToRefresh` is its own scroll container. Give it a height, for example `flex-1 min-h-0` in an app shell or a fixed height. |
| Native pull | The scroller has `overscroll-behavior-y: contain`, so the scroll never chains to the page, and the browser's own pull to refresh (Chrome on Android, Safari on iOS) does not run as well. While a pull is active, Bloopy also cancels `touchmove`, so the scroller does not rubber band. |
| Start | Only when the scroller is at the top, the finger moves down 8px, and the move is more vertical than horizontal. A move up scrolls as usual. |
| Resistance | The content moves `160 × (1 − e^(−0.6 × d / 160))` pixels for a finger distance `d`. It never passes 160px. |
| Threshold | 64px of content movement. The indicator's ring fills on the way there, then its arrow flips. |
| Release past the threshold | The content springs to 56px and holds there with a spinner while `onRefresh` runs. When its promise settles, the content springs back and the `pop` cue plays. The spinner shows for at least 500ms, so a fast refresh does not flash. |
| Release before the threshold | The content springs back. Nothing runs. |
| Cancel | `touchcancel` or a second finger springs back with no refresh. |
| During a refresh | New pulls do nothing. Scrolling works. |
| Keyboard and screen readers | A Refresh button sits at the top of the scroller. It is visually hidden until it gets focus. The scroller has `aria-busy` while it refreshes, and a polite live region says "Refreshing" and then "Updated". |
| Mouse | A mouse can pull too, so the docs demo works on a desktop. |
| Reduced motion | The content does not move. The indicator appears in place at the top, its ring fills, and the spinner fades instead of hopping. |
| Errors | If `onRefresh` rejects, the content springs back with no cue. Show the error in your app, for example with a toast. |

## Hold button

| Topic | Decision |
| --- | --- |
| Start | A primary pointer press, or Space or Enter, starts the hold at once. The button sinks, as a pressed `Button` does. |
| Duration | 1.5 seconds by default (`duration`). That is three times the 500ms that phones wait for a long press, so a tap or a long press never confirms by mistake. It is short enough that the fill moves steadily and people do not wonder if it works. Use a shorter duration, such as 800ms, for a mild action. |
| Fill | A layer sweeps from the start edge to the end edge at a steady speed (linear), so the fill shows how much time is left. It is a deeper shade of the button: the button's edge color at 60%. It mirrors right to left. |
| Ticks | A `tick` plays at a quarter, a half, and three quarters. The `success` cue plays when it confirms. Nothing plays when the hold starts, so a touch that turns into a scroll stays silent. |
| Release early | The fill springs back with `ease-spring-soft` and `--duration-release`. Nothing runs. |
| Cancel | `pointercancel` (a touch that turns into a scroll), a pointer that leaves the button, Escape, or focus that leaves the button. The key repeat does not restart the hold. |
| Done | The fill stays full, a check pops in before the label, and the button stays done. Holding again does nothing. A controlled `done` that turns back to `false` lets people hold again. |
| Phones | The button cancels `contextmenu` and sets `-webkit-touch-callout: none`, so a long hold does not open a menu or a callout. |
| Keyboard and screen readers | It is a button. Its description is "Press and hold" (`holdLabel`). Space and Enter hold it. With VoiceOver and TalkBack, people double-tap and hold. |
| Reduced motion | The fill still sweeps at the same steady speed, because it shows the progress. Letting go fades it back without a bounce, and the check does not pop. |

## Slide to confirm

| Topic | Decision |
| --- | --- |
| Primitive | A Base UI `Slider` from 0 to 100 in steps of 1, so the thumb follows a finger smoothly. Base UI gives the drag, the keys, the direction, and the `slider` role. |
| Start | Only the thumb takes a pointer. Pressing the track does nothing, so a tap can never jump the thumb to the end. |
| Axis | The thumb has `touch-action: pan-y`. A vertical move scrolls the page, and the browser cancels the drag. |
| Range | The thumb stays inside the track (`thumbAlignment="edge"`). It moves with `translate`, not `inset-inline-start`, so the spring back stays on the compositor. The fill slides in behind it, and the words in the track fade out over the first 40%. |
| Confirm | The moment the thumb reaches the end, even before the finger lifts. The `success` cue plays, and the thumb locks at the end with a check, or a spinner while `loading`. |
| Release early | A drag that ends before the end springs the thumb back to the start with `ease-spring-soft` and `--duration-release`. |
| Keys | Arrow keys move a quarter of the track, so four presses confirm. End confirms at once, and Home goes back. Keys leave the thumb where it is. Screen reader swipes move the same way. A step of 1 would take 100 presses. |
| Reset | It stays done. A controlled `done` that turns back to `false` returns the thumb to the start, for example after a payment fails. |
| Right to left | Base UI reads the direction, and the thumb starts at the right edge. The chevron flips. |
| Reduced motion | The thumb and the fill go back with a short ease-out, without a bounce. |

## Slider

This section describes option D of [ADR-0012](../engineering/decision-records/0012-let-the-page-scroll-over-a-slider.md). The ADR is still `proposed`, so this behavior is a prototype until the founder approves it.

| Topic | Decision |
| --- | --- |
| Primitive | A Base UI `Slider`. Base UI gives the drag, the keys, the direction, and the `slider` role. `useSliderTouch` (`src/lib/use-slider-touch.ts`) sits in front of Base UI's pointer handling for a finger on the track. `Slider` and the sliders in `ColorPicker` share it. |
| Axis | The root has `touch-action: pan-y` (`pan-x` when vertical), so a vertical move scrolls the page. Each thumb has `touch-action: none`, so a finger on a thumb drags at once. |
| Start | A finger on the track does nothing on `pointerdown`. After it moves 8px, a move mostly along the slider starts a drag from where the finger is, and a move mostly across it lets the page scroll. The value does not change. |
| Tap | A finger that lifts before it moves 8px jumps the value to that point, on `pointerup`. |
| Mouse and pen | A press on the track jumps the value at once, and a drag follows, as in Base UI. |
| Cancel | `pointercancel` before the finger decides changes nothing. After a drag starts, Base UI handles it. |
| Keys and screen readers | Unchanged. The arrow keys, Page Up, Page Down, Home, and End come from Base UI. |

## Wheel picker

| Topic | Decision |
| --- | --- |
| Primitive | A Base UI `RadioGroup`. Each row is a `Radio`, so the arrow keys, roving focus, the form value, and the screen reader roles come from Base UI. Bloopy adds Home, End, Page Up, and Page Down (five rows), which Base UI radio groups do not have. |
| Scroll | Native scroll snap (`scroll-snap-type: y mandatory`, `scroll-snap-align: center`). A finger flings it with the platform's own momentum, and a mouse wheel and a trackpad spin it. Bloopy writes no pointer handling for the wheel. |
| Rows | Five rows show, each 44px tall. The scroller has half its height less half a row of padding at the top and the bottom, so the first and the last row can reach the band. |
| Band | A soft tint behind the middle row. A `WheelPickerGroup` draws one band across all its wheels. Rows fade toward the top and the bottom with a mask, so only `opacity` changes. |
| Scroll to value | The row in the band gets `data-centered` at once, on each scroll frame. The value changes when the scroll rests: on `scrollend`, or 120ms after the last `scroll` event where `scrollend` is missing. Bloopy then clicks that row, so Base UI calls `onValueChange`. |
| Value to scroll | When the value changes from a key, a press on a row, or the app, the wheel glides the chosen row into the band with `scrollTo`. The first time, it jumps without a glide. |
| Ticks | A `tick` plays each time a row passes the band, at most once every 40ms. Ticks and value changes wait for the person to touch, scroll, or press a key on the wheel, so nothing plays or changes when the page loads. |
| Disabled rows | A wheel that comes to rest on a disabled row glides back to the chosen row. |
| Page scroll | The scroller keeps the default `overscroll-behavior`. At the first or the last row, the next wheel or swipe scrolls the page, so the wheel never traps it. Bloopy never cancels `wheel` or `touchmove`. |
| In a sheet | Base UI's drawer leaves a touch on a scroller to the scroller, so a swipe spins the wheel and does not drag the sheet. |
| Right to left | Wheels in a group follow the reading direction. A time reads hours first in every language, so the docs give a time group `dir="ltr"`. |
| Not in v0.12 | A wheel that loops, as some phone clocks do, from 59 back to 00. Native scroll snap has an end, and a loop needs copies of the rows that screen readers would read twice. |
| Reduced motion | `scroll-behavior` turns to `auto`, so a key or a press jumps to the row instead of gliding. A fling keeps the platform's own momentum, because the finger drives it. |
