---
"@bloopy/ui": minor
---

Add Combobox.

- **Combobox**: an input that filters a long list as people type, such as a list of countries. The input sits in the same soft well as `Input`, with a clear button and a chunky chevron that sinks when pressed. The list is a raised card of big 48px options, with a check mark that pops in and a friendly message when nothing matches. It stays a dropdown on phones, because the on-screen keyboard leaves no room for a sheet. Parts: `Combobox`, `ComboboxInput`, `ComboboxContent`, `ComboboxList`, `ComboboxItem`, `ComboboxEmpty`, `ComboboxGroup`, `ComboboxGroupLabel`, `ComboboxCollection`, and `ComboboxSeparator`. Pass `multiple` and use `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, and `ComboboxValue` to pick several options, shown as chips that pop in. It plays a pop when the value changes. Built on Base UI Combobox.
