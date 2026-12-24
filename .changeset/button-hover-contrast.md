---
"@bloopy/ui": patch
---

Keep button labels readable on hover. Filled `Button` and pressed `ToggleButton` variants now use new `--primary-hover`, `--destructive-hover`, `--success-hover`, `--warning-hover`, and `--info-hover` tokens. Each moves the fill away from its label color, so the label keeps 4.5:1 contrast or more in every theme. Primary and destructive now darken on hover instead of lightening. A custom theme that gives a fill dark text should set that role's hover token to mix toward white, as the Licorice preset does in dark mode.
