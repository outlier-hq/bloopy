---
"@bloopy/ui": minor
---

Add OTP field, Chip, Toggle button, Skeleton, and Spinner.

- **OTP field**: `OtpField`, `OtpFieldSlot`, and `OtpFieldSeparator`. Big slots for a one-time sign-in code, built on Base UI OTP Field. It fills from a paste or from the code the phone suggests (`autocomplete="one-time-code"`). Slots use 24px text, so iOS does not zoom in. The focused slot lifts, and the row shakes when its `Field` is invalid. With reduced motion, it does not shake or lift. Slots after the first are named "Character 2 of 6" and so on.
- **Chip**: `Chip` and `ChipGroup`. Pressable pills for picking any number of options, such as topics, built on Base UI Toggle and Toggle Group. Each chip sinks when pressed. When it is on, it turns the primary tint and its plus turns into a check mark.
- **Toggle button**: `ToggleButton`. A chunky button that stays on or off, such as a favorite, built on Base UI Toggle. It takes the `Button` sizes and a `tone` for its on fill, and an outline icon inside it fills in when it is on.
- **Skeleton**: `Skeleton`. A soft block that stands in for content while it loads. It breathes with opacity only and stays still with reduced motion.
- **Spinner**: `Spinner`. Three candy dots that hop in turn, in an `output` with the `status` role and a visually hidden label. With reduced motion, the dots fade in turn instead of hopping.
- **Tokens**: new `animate-hop` and `animate-breathe` loops. Set `--animate-delay` on an element to start one later.
