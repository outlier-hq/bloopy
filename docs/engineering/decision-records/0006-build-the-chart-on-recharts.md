---
title: "ADR-0006: Build the chart on Recharts"
status: approved
owner: Founder
updated: 2026-12-09
---

# ADR-0006: Build the chart on Recharts

| Field | Value |
| --- | --- |
| Status | `approved` |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy: `Chart` (`ChartContainer` and its parts) and the `--chart-1` to `--chart-5` tokens |
| Replaces | None |
| Replaced by | None |
| Revisit when | Recharts ships a major version, shadcn/ui moves its chart to another library, or Base UI ships a chart |

## Context

v0.10 adds the desktop and dashboard parts that need a dependency (see "Desktop and dashboard parts" in the [UI library landscape](../../product/ui-library-landscape.md)). A chart is one of them. People want to show XP by day, minutes practiced, or lessons by course, as bars, lines, and areas.

A chart needs scales, axis ticks, a tooltip that follows the pointer, a finger, and the keyboard, animation, and resizing. [ADR-0001](0001-build-on-base-ui-and-tailwind.md) says Bloopy does not write such primitives itself. Base UI (`@base-ui/react` 1.9.0) has no chart.

Facts about Recharts, checked on npm, in its package, and in its source on 2026-12-09:

- The latest version is 3.11.3, published on 2026-11-29. The license is MIT. Its peer dependencies are React 16.8 to 19, `react-dom`, and `react-is`.
- It draws SVG with React components (`BarChart`, `Bar`, `XAxis`, `Tooltip`), so each part takes CSS classes and CSS variables, such as `fill="var(--color-xp)"`.
- Version 3 keeps its state in a Redux store. Its dependencies are `@reduxjs/toolkit`, `react-redux`, `immer`, `reselect`, `victory-vendor` (d3 scales and shapes), `es-toolkit`, and four small packages. Because each part registers itself in the store, a part still works when it is wrapped in another component. Version 2 needed direct children.
- Its accessibility layer is on by default. The chart `svg` gets the `application` role and `tabindex="0"`. The left and right arrow keys move the tooltip through the data, and Enter hides or shows it. When the category axis is `reversed`, the arrow keys follow the visual direction.
- Animations default to `"auto"`, which turns them off when the reader asks for reduced motion (`prefers-reduced-motion`). The tooltip's slide also stops.
- A touch drag moves the tooltip. A tap shows it, through the mouse events that the browser sends after a tap.
- On the server, and in jsdom, it draws nothing until it can measure its container, unless `ResponsiveContainer` gets an `initialDimension`.
- The full UMD bundle is 688 KiB minified and 182 KB with gzip. An app bundles only the parts it imports: in the Bloopy site build, the chunk with `chart.tsx` and Recharts is 454 KB minified and 128 KB with gzip. It loads only on pages with a chart.
- shadcn/ui builds its Chart on Recharts. Its registry item depends on `recharts@3.8.0` and passes an `initialDimension`.
- Kumo, Cloudflare's library on Base UI (`@cloudflare/kumo` 2.20.0), builds its chart on ECharts. ECharts 6 is a peer dependency.

The other options, checked on npm on 2026-12-09:

| Library | Version | Renders | Theming | Keyboard and screen readers | Size |
| --- | --- | --- | --- | --- | --- |
| Recharts | 3.11.3 | SVG, React components | CSS classes and variables | Arrow keys and Enter, built in | 182 KB gzip full, 128 KB gzip as Bloopy uses it |
| ECharts | 6.1.0 | Canvas by default, SVG optional, an options object | A JavaScript theme object. Colors must be resolved values, so dark mode and presets need code. | An `aria` option writes a description. No keyboard path. | 369 KB gzip full, 170 KB gzip "simple" bundle |
| Chart.js | 4.6.3 | Canvas, an options object | JavaScript options. Canvas cannot read CSS variables. | None. Canvas needs a fallback. | 75 KB gzip, full bundle |
| visx | 4.0.0 | SVG, low-level primitives | CSS | None. Bloopy would build the tooltip, keyboard, and axes. | Small packages, plus `@react-spring/web` |
| Nivo | 0.99.0 | SVG or canvas | A JavaScript theme object | ARIA props, and bars that take focus with `isFocusable` | `@nivo/bar` last published in May 2025 |
| Unovis | 1.8.1 | SVG, a TypeScript core with React wrappers | CSS variables | An `ariaLabel` on the container. Only the graph component handles keys. | 10.9 MB unpacked core |

## Decision

We will build `Chart` on Recharts 3 (`recharts`, `^3.11.3`), in the shadcn/ui shape, so people who know the shadcn chart feel at home:

- `ChartContainer` takes a `config` that maps each series key to a label and a color, and sets `--color-<key>` on itself. It sizes the chart with `ResponsiveContainer` and an `initialDimension`, and styles the Recharts axes, grid, and cursor with Bloopy tokens through CSS. It has the `figure` role, so it can take a name.
- `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, and `ChartLegendContent` work as in shadcn/ui. The tooltip is a Bloopy popover bubble, and the legend is a row of pills.
- `ChartBar`, `ChartLine`, `ChartArea`, `ChartXAxis`, and `ChartYAxis` are the Recharts parts with Bloopy defaults. `ChartBar` draws candy bars: a rounded fill on a darker edge that hangs below the baseline by `--press-depth-sm`, with a shine. The bars spring up. Lines are 4px with round ends.
- Charts import the chart itself (`BarChart`, `LineChart`, `AreaChart`) and other parts from `recharts`. Bloopy does not re-export Recharts.
- The theme adds `--chart-1` to `--chart-5`: grape, sky, mint, tangerine, and bubblegum, deeper than the candy fills. Each has 3:1 contrast with the background and the card, in light and dark mode, in every preset. Each preset sets its own five, led by its primary color (the founder's decision, 2026-12-09). The themes test checks the contrast and that every preset sets them. Neighbors in the order stay apart for color-blind readers.
- Right to left, `ChartXAxis` runs from the right (`reversed`), and `ChartYAxis` sits on the right. So time and order follow the reading direction, and the Recharts arrow keys follow too. Values still grow upward. `ChartTooltip` opens toward the start of the line. The chart's SVG keeps `direction: ltr`, because Recharts places its text for left to right, and in a right-to-left page the labels of a right-hand axis would run into the plot.
- A chart needs a text alternative. The docs say so, and each demo has a sentence or a table.

The registry build adds `recharts` to the `dependencies` of the `chart` item, because `chart.tsx` imports it. It also adds `react-is`. Recharts reads React elements with `react-is`, and a package manager can satisfy that peer with an old copy already in the app, which misreads React 19 elements. This repository got `react-is` 17.0.2 that way until `@bloopy/ui` listed `react-is` itself.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| ECharts, as Kumo does | Many chart types. Large data on canvas. | An options object, not components. Canvas by default. Theme colors are JavaScript values, so dark mode and presets need code. No keyboard path. About twice the size. | It cannot take Bloopy tokens through CSS, and it is far from the shadcn API. |
| Chart.js | Small. Fast on canvas. | Canvas cannot read CSS variables or take classes. No accessibility layer. | Same as ECharts, with less accessibility. |
| visx | Small, low-level SVG parts. CSS styling. | Bloopy would write the tooltip, the keyboard path, the legend, and the layout. | [ADR-0001](0001-build-on-base-ui-and-tailwind.md) rules out writing such primitives. |
| Nivo | Good-looking defaults. Focusable bars. | A JavaScript theme object, not CSS. No release of `@nivo/bar` since May 2025. | Theming and upkeep. |
| Unovis | CSS-variable theming. SVG. | A second component model (a TypeScript core with wrappers). Few React users. | Less familiar than Recharts, with no keyboard path. |
| Our own SVG | No dependency. Full control. | Scales, ticks, the tooltip, touch, the keyboard, resizing, and animation to write and maintain. | [ADR-0001](0001-build-on-base-ui-and-tailwind.md) and `AGENTS.md` rule it out. |
| Recharts parts with Bloopy styles only through CSS, as shadcn/ui does | No wrapper parts. | CSS cannot round bars, draw the edge and the shine, or mirror the axes. | Only part of the Bloopy look. Plain Recharts parts still work inside `ChartContainer`. |

## Consequences

**Positive:**

- Charts get scales, a tooltip, touch, a keyboard path, reduced motion, and resizing without Bloopy code for them.
- People who copy a shadcn chart get a working Bloopy chart with the same parts and config.
- Chart colors come from tokens and CSS variables, so they follow dark mode.

**Negative:**

- People who install the `chart` item get Recharts and its dependencies, including Redux Toolkit and d3 parts. A breaking change in Recharts can change `Chart`.
- A chart draws nothing on the server unless `initialDimension` fits. The default is 320 by 200.
- Recharts tooltips are not live regions, so screen readers do not read them. The text alternative carries the meaning.
- Recharts has no `dir` setting. Mirroring works through `ChartXAxis` and `ChartYAxis`. Plain `XAxis` and `YAxis` do not mirror.

**Follow-up:**

- Add pie, radial, and radar charts when people ask. Recharts has them, and `ChartContainer` already styles their sectors.
- When Recharts 4 ships, write an ADR that compares it with this one.
- Watch for shadcn/ui to move its chart to a new Recharts major version, and follow it.
