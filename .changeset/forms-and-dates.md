---
"@bloopy/ui": minor
---

Add the time picker, the date field, a range on the date picker, and a character count.

- `TimePicker` picks a time of day, such as a daily reminder, on hour and minute wheels. It adds an AM and PM wheel where the language uses a 12-hour clock, takes a `minuteStep`, and opens in a popover on a desktop and a bottom sheet on a phone. The value is `HH:mm`.
- `DateField` types a date that people know by heart, such as a birthday, in three number boxes in the order of their language. It moves on when a box is full, checks for a real date and for `min` and `max`, and works with `Field` and `Form`.
- `DatePicker` takes `mode="range"` for a first and a last day, with two months side by side on a desktop, the range on the trigger in the reader's language, and optional `presets`. The single-date API does not change.
- `FieldCount` shows "12/140" for an `Input` or a `Textarea` with a `maxLength`. It turns the warning color near the limit and the destructive color past it, and tells screen readers the count only near the limit, after typing pauses.
- New words in every language pack: `dateField`, `fieldCount`, `timePicker`, and range words in `datePicker`.
