---
title: "ADR-0015: Take asChild and forward refs on every part, and drop Button loading"
status: proposed
owner: Founder
updated: 2026-12-10
---

# ADR-0015: Take asChild and forward refs on every part, and drop Button loading

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-10 |
| Owner | Founder |
| Scope | Every part in `packages/ui/src/components` and `packages/ui/src/blocks`, `Button`, the language packs, `tests/render.test.tsx`, the site, `DESIGN.md`, the `bloopy` agent skill, and [Adding a component](../adding-a-component.md) |
| Replaces | The `render` prop as the public way to change a part's element |
| Replaced by | None |
| Revisit when | The founder decides after trying it, or Base UI or shadcn drops `asChild` |

## Context

This ADR is the third of four that explore one question: what if Bloopy follows Emil Kowalski's design skills everywhere they disagree with Bloopy? [ADR-0013](0013-follow-emil-kowalski-on-motion.md) did motion, and [ADR-0014](0014-follow-emil-kowalski-on-depth-and-style.md) did the look. This ADR and [ADR-0016](0016-build-on-cmdk-sonner-input-otp-and-motion.md) do the API and the dependencies.

`AGENTS.md` said that Bloopy's docs win over the skills on two topics of the API:

| Topic | The skills say | Bloopy did |
| --- | --- | --- |
| Element swaps | Take `asChild`, as Radix does, and wrap each component in `forwardRef` with a `displayName`. | The `render` prop from Base UI on every part, and `ref` as a plain prop, which React 19 allows. |
| Loading | Disable the button and change its label, such as "Saving…". | `loading` on `Button`: a spinner over the label, the same width, and focus kept. |

## Decision

We will follow the skills on both.

- **`asChild`.** Every part that renders its own element takes `asChild`. With `asChild`, the part renders its one child instead of its own element, and merges its props, classes, and ref into the child. The child's own children become the part's children. `<Button asChild><a href="/learn">Learn</a></Button>` is a link that looks like a button.
- **No public `render`.** The parts no longer take `render`. Inside, they still use Base UI's `render`, `useRender`, and `mergeProps`: `asChild` turns the child into that `render`.
- **`forwardRef` and `displayName`.** Every part is a `forwardRef` component, and its `displayName` is its export name, so React DevTools and error messages name it.
- **One helper.** `definePart(displayName, render)` in `src/lib/part.tsx` does all three. `defineGenericPart` keeps the type parameters of a generic part, such as `Slider<Value>`, which `forwardRef` loses. The registry ships the helper as the `part` item. The helpers carry `@__NO_SIDE_EFFECTS__`, so a bundler still drops the parts that an app does not use.
- **Base UI triggers and closes.** `DialogTrigger`, `DialogClose`, `SheetTrigger`, `PopoverTrigger`, `TooltipTrigger`, and the others that were plain re-exports of Base UI now go through `definePart` too, so they take `asChild`.
- **Exceptions.** Parts that render no element of their own keep no `asChild`: providers, roots that only hold state, `Responsive`, the chart parts that Recharts renders, the calendar, and the resizable panels. The parts that cmdk and input-otp render keep their own element too (see ADR-0016). `tests/render.test.tsx` lists each exception with its reason, and fails on a new part without `asChild` or without `forwardRef`.
- **No `loading` on `Button`.** `loading` and `loadingLabel` are gone, with the Spinner inside the button and the `button.loading` words in every language pack. While an action runs, an app disables the button and changes its label: `<Button disabled={saving}>{saving ? "Saving…" : "Save"}</Button>`. `SlideToConfirm` and `InfiniteScroll` keep `loading`, because there it is a state of the control, not a label.

## Alternatives considered

- **Keep `render`.** This is what `AGENTS.md` said before. Base UI, which Bloopy builds on, uses `render`, and so does shadcn's Base UI style. `asChild` is the Radix way. The founder wants to try the skills' version first.
- **Take both `render` and `asChild`.** Two ways to do one thing. The docs, the skill, and the tests would teach both, and people would mix them in one app.
- **Wrap only the components people swap often.** Fewer changes, but people cannot guess which parts take `asChild`, and the skills ask for every part.
- **Keep `loading` next to `disabled`.** It keeps the width and the focus, but the skills ask for one way, and a label that says what happens is clearer than a spinner alone.

## Consequences

- Every app that passes `render` to a Bloopy part breaks. The change is mechanical: `<Part render={<Child {...childProps} />}>kids</Part>` becomes `<Part asChild><Child {...childProps}>kids</Child></Part>`. The docs, demos, blocks, and tests moved this way.
- Every app that passes `loading` to a `Button` breaks. It passes `disabled` and changes the label instead.
- A disabled button drops keyboard focus while the action runs, and a new label can change the button's width. `DESIGN.md` asks for a label of about the same length, such as "Save" and "Saving…", or a `block` button.
- The diff of the first commit is large, because wrapping each part in `definePart` indents its body. Review it with whitespace hidden.
- A part that someone copies with `shadcn add` now imports `@/lib/part`. The registry adds it as a dependency of each item.
