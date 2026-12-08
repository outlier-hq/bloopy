# @bloopy/ui

## 0.1.0

### Minor Changes

- [#4](https://github.com/outlier-hq/bloopy/pull/4) [`9a07b58`](https://github.com/outlier-hq/bloopy/commit/9a07b582adc047b2b63a42a6235a521291917819) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add surfaces and overlays: `Card`, `ChoiceGroup` and `Choice` (answer tiles with correct and incorrect states), `Badge`, `Avatar`, `Progress`, `Tabs`, `Dialog`, `Sheet` (a swipeable bottom sheet), `Toaster` and `toast`, `Tooltip`, `Popover`, and `TabBar` for mobile navigation.

- [#1](https://github.com/outlier-hq/bloopy/pull/1) [`c7f8b6a`](https://github.com/outlier-hq/bloopy/commit/c7f8b6a6e6efd0795ce99811f918b18349767c7c) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the candy design system: light and dark tokens, press depth, springs, and the `chunky` utility. The Button gets variants, sizes, and a spring press. Add `IconButton`, `FeedbackProvider` for opt-in sound and haptics, and the `usePress` hook.

- [#3](https://github.com/outlier-hq/bloopy/pull/3) [`f89efaa`](https://github.com/outlier-hq/bloopy/commit/f89efaaabcafe2e2181bdcc6f9961925173bbb0b) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add form controls: `Field` (with `FieldLabel`, `FieldDescription`, and `FieldError`), `Input`, `Checkbox`, `RadioGroup` and `Radio`, `Switch`, and `Slider`. Each one presses, springs, and plays an optional cue. Add the `knob` and `shake` tokens.

- [#6](https://github.com/outlier-hq/bloopy/pull/6) [`c242334`](https://github.com/outlier-hq/bloopy/commit/c242334ca200cdfd46f7329101b7133531f86ad6) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Ship Bloopy as a shadcn registry. `registry.ts` lists each item, and the site builds `r/<name>.json` from the source, with shadcn import aliases, dependencies, and the theme as `cssVars`.

- [#5](https://github.com/outlier-hq/bloopy/pull/5) [`15acb1c`](https://github.com/outlier-hq/bloopy/commit/15acb1cdf12b919d207616afbd54632845997a96) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the reward kit: `XpBar` (springs forward and floats a "+XP" chip), `StreakCounter`, `StreakWeek`, and `Flame`, `AchievementBadge` and `Achievement`, `Celebration` for big wins, `confetti()`, and `Mascot`, the Bloop blob with five moods.

### Patch Changes

- [#7](https://github.com/outlier-hq/bloopy/pull/7) [`18a7650`](https://github.com/outlier-hq/bloopy/commit/18a76507a07dc3c436c109b6d757d40b3b597dad) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - `Slider` is now generic, so `onValueChange` gives a `number` when you pass a number. A disabled `Choice` with a `status` no longer fades, so a checked answer stays easy to read.
