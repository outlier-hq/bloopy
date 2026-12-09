---
title: Add a component
status: draft
owner: Outlier
updated: 2026-12-09
---

# Add a component

This guide is the complete path for a new public component. Replace `<name>` with its kebab-case name, for example `swipe-action`.

## 1. Check that it belongs in Bloopy

- Read the [product brief](../product/brief.md). Bloopy is for mobile apps and playful consumer products, not dashboards or admin tools.
- Read the "Pick the right component" table in `DESIGN.md`. Do not add a component that an existing one already covers.
- Open a GitHub issue first, so the design can be discussed before the code.

## 2. Build it

Create `packages/ui/src/components/<name>.tsx`.

- Start from the Base UI primitive that fits (`@base-ui/react/<primitive>`). Do not write focus, keyboard, or ARIA behavior yourself. See [ADR-0001](decision-records/0001-build-on-base-ui-and-tailwind.md).
- Style with Tailwind CSS and the tokens in `packages/ui/src/styles.css`. Do not hardcode colors, radii, or press depth. Add a token when you need a new value.
- Merge class names with `cn` from `src/lib/cn.ts`, and accept a `className` prop.
- Give pressable parts the press with `usePress` from `src/lib/use-press.ts`. Combine its props with `mergeProps` from Base UI.
- Play sounds and haptics through `useFeedback` from `src/lib/feedback.tsx`. Add a `cue` prop when people may want to turn the cue off. Feedback stays off until the app adds a `FeedbackProvider`.
- Design for touch: targets at least 44px tall, and 48px for default controls. A control that looks smaller, such as a checkbox, gets the `hit-area` utility. Respect safe areas in anything fixed to the screen edge.
- Respect reduced motion. The reduced-motion tokens shorten transitions, but they do not stop keyframe animations, because Tailwind inlines each `animate-*` value. Put `motion-reduce:animate-none`, or a calmer animation such as `motion-reduce:animate-fade`, next to every `animate-*` class that moves something. Check the component with reduced motion turned on.
- Write a short JSDoc comment on the component and on each prop that is not obvious.

`switch.tsx` is a small example that uses all of these.

## 3. Export it

Export the component and its prop types from `packages/ui/src/index.ts`.

## 4. Add it to the registry

Add an item to `packages/ui/registry.ts` with its name, title, description, and files. The registry test fails when a component is missing. See [Distribution](distribution.md) for how the build turns the item into `<site>/r/<name>.json`.

## 5. Test it

Add tests in `packages/ui/tests/`, in the file for its group (for example `form-controls.test.tsx`), or in a new file.

- Import test helpers from `vite-plus/test`, and the component from `../src/index.ts`.
- Find elements by role and accessible name, as a screen reader would.
- Test the keyboard path, and the sound and haptic cue when the component has one.

## 6. Document it

The site, the docs page, and `llms.txt` all read the same data.

1. Add one or more demos in `apps/www/src/demos/<name>.tsx`. Each file exports `Demo` and imports the component from `@/components/ui/<name>`, as people will.
2. Add an entry to `apps/www/src/docs/components.ts`: a lede, the registry item, the demo names, and short usage notes.
3. Add a link to `apps/www/src/docs/nav.ts`, in the right group.
4. Add a row to the "Pick the right component" table in `DESIGN.md` when the component changes which component people should pick.
5. Add the component to the table in `README.md`.

## 7. Finish

1. Run `vp run changeset` and pick a minor change for `@bloopy/ui`.
2. Run `vp run ready` and `vp run build`.
3. Run `vp run dev` and check the docs page in light and dark mode, at phone width, with a keyboard, and with reduced motion.
4. Open a pull request with a Conventional Commits title, for example `feat(ui): add swipe action`. Add a screenshot or a recording of the component.
