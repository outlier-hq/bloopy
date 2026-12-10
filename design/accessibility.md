# Accessibility

Bloopy components handle focus, names, and keyboard keys for you. These rules cover the gaps your own markup can open.

- Every icon-only control has an `aria-label`.
- Every `Input` sits in a `Field` with a `FieldLabel`. A `Switch` or a `Checkbox` sits inside a `label` with its text, so a tap on the text flips it too.
- Every `Dialog`, `AlertDialog`, and `Sheet` has a title. A `Menu` takes its name from its trigger.
- Label groups (`RadioGroup`, `ChoiceGroup`) with `aria-labelledby` or `aria-label`.
- Pass `label` to a `Mascot` that means something, and leave it out when it is decoration.
- Do not rely on color alone. A wrong answer also shakes and says "Not quite", so people who cannot tell red from green still know.
- Use the `focus-ring` utility for focus. The ring shows at once. Do not give a utility that sits next to `chunky` a `transition-property`, because the last one wins and the press stops animating.
