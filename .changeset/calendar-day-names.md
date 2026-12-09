---
"@bloopy/ui": patch
---

`Calendar` names each day with the number people see, such as "Sunday, November 29, 2026" instead of "Sunday, November 29th, 2026", so voice control can match it (WCAG 2.5.3, Label in Name). Pass `labels.labelDayButton` to use your own names.
