---
"@bloopy/ui": minor
---

Add Calendar and Date picker.

- **Calendar**: `Calendar`. A month of big round 44px days, built on DayPicker (`react-day-picker` 10), which gives the grid its keyboard support and screen reader names. Each day sinks when pressed and plays the pop cue. The picked day pops up as a raised primary bubble, and today has a soft tint. The month buttons are chunky and sink when pressed, and the month name uses the display font. It supports `mode="single"`, `"multiple"`, and `"range"`, with a soft band behind a range. It reads the direction from `DirectionProvider`, so the arrows and the arrow keys mirror in right-to-left text. With reduced motion, the picked day appears without the pop.
- **Date picker**: `DatePicker`. A field in the same soft well as `Select`, with a chunky calendar button. It opens the calendar in a popover on a desktop and in a bottom sheet with a title on a phone. Pass `sheet` to choose the look yourself. Picking a day closes the calendar and plays the pop cue (`cue={false}` turns it off). It takes `value`, `defaultValue`, and `onValueChange`, a `placeholder`, `disabled`, `locale` and `formatOptions` for `Intl.DateTimeFormat`, `calendarProps`, and a `name` that submits the date as `YYYY-MM-DD`. In a `Field`, `FieldLabel` names it, and screen readers hear the label and the date.
- **useSheetQuery**: the phone check that `Menu` uses is now a shared hook, `useSheetQuery` (registry item `use-sheet-query`). Menu works as before.
- **Dependency**: the `calendar` registry item installs `react-day-picker`. See ADR-0004.
