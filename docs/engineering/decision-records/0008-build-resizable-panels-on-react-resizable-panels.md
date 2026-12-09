---
title: "ADR-0008: Build resizable panels on react-resizable-panels"
status: approved
owner: Founder
updated: 2026-12-09
---

# ADR-0008: Build resizable panels on react-resizable-panels

| Field | Value |
| --- | --- |
| Status | `approved` |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy: `ResizablePanelGroup`, `ResizablePanel`, and `ResizableHandle` |
| Replaces | None |
| Replaced by | None |
| Revisit when | Base UI ships a splitter, react-resizable-panels ships a new major version, or a mounted group follows a change of direction itself |

## Context

The v0.10 scope adds resizable panels: a split view, such as a lesson list next to a lesson, with a line between the panels that people drag. The [UI library landscape](../../product/ui-library-landscape.md#desktop-and-dashboard-parts) marks it as a part that needs a dependency, so it starts with an ADR, as the calendar did with [ADR-0004](0004-build-the-calendar-on-react-day-picker.md).

The handle must follow the WAI-ARIA window splitter pattern: a focusable element with the `separator` role, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` for the size of the panel before it, and `aria-controls` for that panel. The arrow keys move it, Home and End move it to the ends, and Enter hides or shows a panel that can collapse. It must also work with a finger, mirror in right-to-left text, render on the server, and let apps save the sizes.

[ADR-0001](0001-build-on-base-ui-and-tailwind.md) says Bloopy builds on Base UI and does not write accessibility primitives itself. On 2026-12-09, Base UI (`@base-ui/react` 1.9.0) had no splitter or resizable part. Its package has no export with "split", "resize", or "panel" in the name.

Facts about react-resizable-panels, checked on npm, in its type definitions, and in its change log on 2026-12-09:

- The latest version is 4.27.2, published on 2026-12-07. Version 4.0.0 came out on 2025-12-16. It had about 34 million downloads in the week to 2026-12-07. The license is MIT.
- It has no dependencies. Its peer dependencies are React 18 or 19, `react-dom`, and `@types/react` (optional).
- Version 4 renamed the parts: `PanelGroup` is now `Group`, `PanelResizeHandle` is now `Separator`, and the `direction` prop is now `orientation`. Sizes take units, such as `"30%"`, `"200px"`, or `"20rem"`. A number is in pixels.
- The separator has the `separator` role, `aria-orientation`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-controls`. The arrow keys, Home, End, Enter (collapse), and F6 (next separator) work.
- It handles touch with pointer events, sets `touch-action` so panels still scroll the other way, and takes a `resizeTargetMinimumSize` for a larger hit area on coarse pointers.
- It renders on the server. Default sizes in percent can shift a little during hydration.
- `useDefaultLayout` saves and restores the sizes in `localStorage`, `sessionStorage`, cookies, or any other storage.
- The package also ships a `Workspace` (tabs that dock and float) and a two-dimensional `Grid`. The published ESM file is 269 kB before minification. It sets `"sideEffects": false`, so an app that imports only `Group`, `Panel`, and `Separator` does not ship the rest.
- shadcn/ui builds its `Resizable` on version 4, with the part names `ResizablePanelGroup`, `ResizablePanel`, and `ResizableHandle` (with `withHandle`).

**Right to left.** Checked in Chrome on the Bloopy site with version 4.27.2:

- The panels follow the CSS direction, so in a right-to-left layout the first panel sits at the start side, on the right.
- When a group mounts, react-resizable-panels orders its panels by where they sit on the screen (`offsetLeft`), not by their order in the DOM. So the left arrow key and a drag to the left move the handle to the left, in both directions.
- In a right-to-left layout, the handle's `aria-valuenow` and `aria-controls` describe the panel on its left, which is the panel after it in the DOM. Home, End, and Enter act on that panel too.
- It orders the panels only when the group mounts. After the direction changes on a mounted group, the left arrow key moves the handle to the right, and drags go the wrong way.

## Decision

We will build `ResizablePanelGroup`, `ResizablePanel`, and `ResizableHandle` on react-resizable-panels 4, with shadcn's part names and its `withHandle` prop. Bloopy adds:

- A chunky grip (`withHandle`) with the `--knob` and `--knob-edge` tokens. It sinks onto its edge by `--press-depth-sm` while people drag it, and springs back when they let go.
- The `hit-area` utility on the handle, and a matching `resizeTargetMinimumSize` of 44px for a finger and 40px for a mouse.
- The `focus-ring` utility on a plain handle. With a grip, the grip shows the ring, so the ring does not cut across it.
- A key on the group from `useDirection()`, so the group mounts again when the direction from `DirectionProvider` changes, and react-resizable-panels orders the panels again. The state inside the panels starts over when that happens. Tests in `packages/ui/tests/resizable.test.tsx` cover a right-to-left group and a change of direction.

The registry build adds `react-resizable-panels` to the `dependencies` of the `resizable` item, because `resizable.tsx` imports it.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| Zag `@zag-js/splitter` 1.49.1, or Ark UI `Splitter` | The window splitter pattern, with right-to-left arrow keys built in (a `dir` prop). Framework agnostic. | A state machine library with its own `@zag-js/react` adapter and props API, next to Base UI. Ark UI brings every Zag machine (3.3 MB unpacked). shadcn does not use it. | It adds a second primitive system to Bloopy, as React Aria would have for the calendar. |
| allotment 1.20.6 | The VS Code split view. Snapping and a polished drag. | Six dependencies, its own stylesheet, and no `separator` role, ARIA values, or keyboard support on the handles. | It fails the window splitter pattern. |
| react-split-pane 3.3.0 | Small. The `separator` role, `aria-valuenow`, and arrow keys, Home, and End. | No collapse with Enter and no saved layouts. About 0.4 million downloads a week. shadcn does not use it. | It does less than react-resizable-panels, and people who know shadcn would learn a new API. |
| Our own, on pointer events | No dependency. Full control. | Pointer capture, touch, keyboard, ARIA values, constraints, collapse, nesting, server rendering, and saved layouts to write and maintain. | [ADR-0001](0001-build-on-base-ui-and-tailwind.md) and `AGENTS.md` rule it out. |
| Wait for Base UI | One primitive library | No splitter on its public roadmap on 2026-12-09 | v0.10 needs resizable panels now. |

## Consequences

**Positive:**

- The panels get a tested window splitter: keyboard, ARIA values, touch, collapse, nesting, server rendering, and saved layouts, without Bloopy code for them.
- People who know shadcn's `Resizable` use the same part names. People who install the `resizable` item get one npm package with no dependencies of its own.

**Negative:**

- Bloopy has another source of primitives. Version 4 renamed every part, so a new major version can break `Resizable`.
- In a right-to-left layout, the handle's value is the size of the panel after it in the DOM (the panel on its left). Screen readers announce that panel's size.
- When the direction changes, the group mounts again, so the state inside its panels starts over. Apps rarely change direction while a screen is open.
- `resizeTargetMinimumSize` is a number, so it repeats the `--hit-size` values (40px and 44px) instead of reading the token.
- In the site build, the `resizable` chunk (the three parts and the library code they use) is 57 kB minified and 18 kB gzipped. The `calendar` chunk is 70 kB and 21 kB.

**Follow-up:**

- Report upstream that a mounted `Group` does not follow a change of direction. Remove the key when react-resizable-panels handles it.
- When Base UI ships a splitter, write an ADR that compares it with this one.
- Consider a version range for npm dependencies in the registry build (for example `react-resizable-panels@^4`), so a new major version does not install by surprise. This applies to `react-day-picker` too.
