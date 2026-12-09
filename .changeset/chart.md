---
"@bloopy/ui": minor
---

Add `Chart`, built on Recharts 3 (ADR-0006). `ChartContainer` takes a shadcn-style `config` of series names and colors, and `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, and `ChartLegendContent` work as in shadcn/ui. `ChartBar`, `ChartLine`, `ChartArea`, `ChartXAxis`, and `ChartYAxis` add the Bloopy look: candy bars on a darker edge, thick round lines, and axes that mirror right to left. The theme adds five chart colors, `--chart-1` to `--chart-5`, with 3:1 contrast in light and dark mode.
