# Choosing between components

The table in [components.md](components.md) covers single picks. These are the choices with three or more answers, or a trap in them, so they get a flowchart. Walk a flowchart from the top and stop at the first answer.

## Pick one option from a list

Walk this from the top. Stop at the first answer.

```text
Do people look for an action or a page, not a value?
 └── Yes → CommandPalette
Is it an answer in a quiz or a lesson?
 └── Yes → ChoiceGroup
Is the text that people type the value, such as a city or a username?
 └── Yes → Autocomplete. A suggestion only helps them type.
How many options are there?
 ├── 2 to 4, and the choice applies at once → SegmentedControl
 ├── 2 to 4, in a form that people submit → RadioGroup
 └── 5 or more
      ├── Would people rather type than scroll, such as a country or a language? → Combobox
      ├── On a phone, is it a long list that people scroll to a value they know, such as a time zone? → NativeSelect
      └── Default → Select
```

A `RadioGroup` or a `SegmentedControl` shows every option at once, so people compare them without a tap. Past 4 options it grows too long, so a list takes over. A `Combobox` filters as people type, so a list of 40 languages takes three letters, not a long scroll.

## At once, or on Save

Decide this for the whole screen before you pick its controls.

```text
Does each change count the moment people make it, such as a setting?
 ├── Yes → Switch, SegmentedControl, Select, and no Save button.
 │         The control already shows the change, so do not confirm each one.
 │         If a save fails, put the old value back and say so in a toast() with tone "destructive".
 └── No, the changes go together, such as a profile or a sign-up
      → a Form with Checkbox, RadioGroup, and Select, and one primary Save button at the bottom.
```

Do not put a `Switch` above a Save button. A `Switch` says the change already counts, and a Save button says it does not, so people cannot tell which is true.

## Toggle group or segmented control

- `ToggleGroup`: each option turns on or off on its own, such as Bold and Italic, or filters. With `multiple`, any number are on. Without it, one or none is on.
- `SegmentedControl`: exactly one of a few options is chosen, such as one view or one difficulty. It never has none.

## Timeline or steps

- `Timeline`: events with dates, in order, such as the status of an order or a learning history. People read it. Events can be done, happening now, or coming up.
- `Steps`: where people are in a flow of screens that they move through now, such as onboarding. It has no dates, and it shows only progress.
