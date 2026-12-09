---
title: Gestures
status: draft
owner: Founder
updated: 2026-12-09
---

# Gestures

Swipe actions and pull to refresh are the first gestures in Bloopy. This page records how they behave, so later gestures feel the same. The numbers live at the top of `swipe-actions.tsx` and `pull-to-refresh.tsx`.

Base UI has no primitive for these gestures. Bloopy writes the pointer handling itself, and keeps Base UI for everything people focus and press: each action is a Base UI `Button`.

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
