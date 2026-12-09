---
"@bloopy/ui": minor
---

Add Alert dialog and Menu.

- **Alert dialog**: asks people to confirm an action they cannot undo, such as "Quit the lesson? You'll lose your progress." It reuses the card, backdrop, and spring of `Dialog`, has no close button, and does not close on a backdrop tap. Built on Base UI Alert Dialog.
- **Menu**: a list of big pressable actions behind a button. It drops down from its trigger on a desktop and slides up as a bottom sheet on a phone, from the same parts: `Menu`, `MenuTrigger`, `MenuContent`, `MenuItem`, `MenuSeparator`, `MenuGroup`, and `MenuGroupLabel`. Pass `sheet` to choose the look yourself. Items sink when pressed, play the press cue, and take a `destructive` variant. Built on Base UI Menu and, on phones, on `Sheet`.
