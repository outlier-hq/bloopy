# @bloopy/ui

## 0.2.0

### Minor Changes

- [#18](https://github.com/outlier-hq/bloopy/pull/18) [`bb0ed5e`](https://github.com/outlier-hq/bloopy/commit/bb0ed5e4768f0c933ed4c34c5dc04f7228654ae4) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Accordion, Empty state, and Number ticker, and add snap points to Sheet.

  - **Accordion**: chunky headers that sink when pressed, a chevron that flips with a spring, and panels that animate their height. Built on Base UI Accordion.
  - **Empty state**: Bloop, a title, a description, and an actions slot for a screen with nothing in it yet. Pass children to `EmptyStateArt` to replace the mascot.
  - **Number ticker**: a number that counts up or down to its value and bumps, for XP, coins, and streaks. It formats with `Intl.NumberFormat`, ticks when feedback is on, jumps with reduced motion, and gives screen readers only the final value.
  - **Sheet snap points**: pass `snapPoints`, `snapPoint`, and `onSnapPointChange` to `Sheet`. `SheetContent` now composes the snap offset with the swipe and its overshoot bleed. Its content scrolls under the grab handle, so people can always drag the sheet by its top. With snap points, the content scrolls only at the top snap point (`1`).
  - **Sheet backdrop**: while people swipe, the backdrop now fades only to 40%, and it stays dimmed at a lower snap point, because the sheet is still modal there. Closing still fades it out fully.

- [#15](https://github.com/outlier-hq/bloopy/pull/15) [`c087f32`](https://github.com/outlier-hq/bloopy/commit/c087f32290886a85bacfbe1195f589485cb917cc) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add four form controls:

  - `Select`: a soft well with a chunky chevron that opens a raised list of big options. A check mark pops in next to the chosen one.
  - `Textarea`: a text box for longer answers in the same well as `Input`. It ships in the `field` item and grows as you type.
  - `NumberStepper`: a number with big round minus and plus buttons that sink when pressed and tick at each step. The buttons turn gray at `min` and `max`.
  - `SegmentedControl` and `Segment`: a pill of segments where one is always chosen, with a bubble that springs to it.

### Patch Changes

- [#16](https://github.com/outlier-hq/bloopy/pull/16) [`226a354`](https://github.com/outlier-hq/bloopy/commit/226a3544d83071399b4acfc0bcdc2cdc4d3b0886) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Respect reduced motion in every animation. With reduced motion, field errors and wrong choices no longer shake, the streak flame no longer wiggles or bumps, and the +XP chip fades in place instead of floating up.

## 0.1.0

### Minor Changes

- [#4](https://github.com/outlier-hq/bloopy/pull/4) [`9a07b58`](https://github.com/outlier-hq/bloopy/commit/9a07b582adc047b2b63a42a6235a521291917819) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add surfaces and overlays: `Card`, `ChoiceGroup` and `Choice` (answer tiles with correct and incorrect states), `Badge`, `Avatar`, `Progress`, `Tabs`, `Dialog`, `Sheet` (a swipeable bottom sheet), `Toaster` and `toast`, `Tooltip`, `Popover`, and `TabBar` for mobile navigation.

- [#1](https://github.com/outlier-hq/bloopy/pull/1) [`c7f8b6a`](https://github.com/outlier-hq/bloopy/commit/c7f8b6a6e6efd0795ce99811f918b18349767c7c) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the candy design system: light and dark tokens, press depth, springs, and the `chunky` utility. The Button gets variants, sizes, and a spring press. Add `IconButton`, `FeedbackProvider` for opt-in sound and haptics, and the `usePress` hook.

- [#3](https://github.com/outlier-hq/bloopy/pull/3) [`f89efaa`](https://github.com/outlier-hq/bloopy/commit/f89efaaabcafe2e2181bdcc6f9961925173bbb0b) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add form controls: `Field` (with `FieldLabel`, `FieldDescription`, and `FieldError`), `Input`, `Checkbox`, `RadioGroup` and `Radio`, `Switch`, and `Slider`. Each one presses, springs, and plays an optional cue. Add the `knob` and `shake` tokens.

- [#6](https://github.com/outlier-hq/bloopy/pull/6) [`c242334`](https://github.com/outlier-hq/bloopy/commit/c242334ca200cdfd46f7329101b7133531f86ad6) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Ship Bloopy as a shadcn registry. `registry.ts` lists each item, and the site builds `r/<name>.json` from the source, with shadcn import aliases, dependencies, and the theme as `cssVars`.

- [#5](https://github.com/outlier-hq/bloopy/pull/5) [`15acb1c`](https://github.com/outlier-hq/bloopy/commit/15acb1cdf12b919d207616afbd54632845997a96) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the reward kit: `XpBar` (springs forward and floats a "+XP" chip), `StreakCounter`, `StreakWeek`, and `Flame`, `AchievementBadge` and `Achievement`, `Celebration` for big wins, `confetti()`, and `Mascot`, the Bloop blob with five moods.

### Patch Changes

- [#7](https://github.com/outlier-hq/bloopy/pull/7) [`18a7650`](https://github.com/outlier-hq/bloopy/commit/18a76507a07dc3c436c109b6d757d40b3b597dad) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - `Slider` is now generic, so `onValueChange` gives a `number` when you pass a number. A disabled `Choice` with a `status` no longer fades, so a checked answer stays easy to read.
