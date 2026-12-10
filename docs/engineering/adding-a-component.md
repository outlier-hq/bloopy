---
title: Add a component
status: draft
owner: Founder
updated: 2026-12-09
---

# Add a component

This guide is the complete path for a new public component. Replace `<name>` with its kebab-case name, for example `swipe-action`.

## 1. Check that it belongs in Bloopy

- Read the [product brief](../product/brief.md). Bloopy is mobile first, for playful consumer products. Desktop and dashboard parts are welcome when they keep the same playful style.
- Read the "Pick the right component" table in `design/components.md`. Do not add a component that an existing one already covers.
- Open a GitHub issue first, so the design can be discussed before the code.

## 2. Build it

Create `packages/ui/src/components/<name>.tsx`.

- Start from the Base UI primitive that fits (`@base-ui/react/<primitive>`). Do not write focus, keyboard, or ARIA behavior yourself. See [ADR-0001](decision-records/0001-build-on-base-ui-and-tailwind.md).
- Style with Tailwind CSS and the tokens in `packages/ui/src/styles.css`. Do not hardcode colors, radii, or shadows. Add a token when you need a new value.
- Merge class names with `cn` from `src/lib/cn.ts`, and accept a `className` prop.
- Give pressable parts the press with `usePress` from `src/lib/use-press.ts`. Combine its props with `mergeProps` from Base UI.
- Take every word that people read or hear from `useLocale` in `src/lib/locale.tsx`: button text, `aria-label`s, text for screen readers only, and live region messages. Add the words to `Messages`, to `enMessages`, and to every pack in `src/locales/`. A word with a number in it is a function. Keep a prop for each word, and read it as `prop ?? messages.<group>.<key>`. A test in `tests/locale.test.tsx` fails on an English default. See [ADR-0010](decision-records/0010-translate-with-a-locale-provider-and-language-packs.md).
- Play sounds and haptics through `useFeedback` from `src/lib/feedback.tsx`. Add a `cue` prop when people may want to turn the cue off. Feedback stays off until the app adds a `FeedbackProvider`.
- Use logical sides, so the component mirrors in a right-to-left layout: `ps-4` and `pe-4`, `ms-2` and `me-2`, `start-0` and `end-0`, `text-start`, and `rounded-s-lg`, not `pl-`, `pr-`, `left-`, `right-`, or `text-left`. A `translate-x` that moves toward one side needs an `rtl:` variant that moves the other way, as in `switch.tsx`. A test in `tests/direction.test.tsx` fails on physical sides. When a physical side is on purpose, add it to that test's list with the reason.
- Design for touch: targets at least 44px tall, and 48px for default controls. A control that looks smaller, such as a checkbox, gets the `hit-area` utility. Respect safe areas in anything fixed to the screen edge.
- Respect reduced motion. The reduced-motion tokens shorten transitions, but they do not stop keyframe animations, because Tailwind inlines each `animate-*` value. Put `motion-reduce:animate-none`, or a calmer animation such as `motion-reduce:animate-fade`, next to every `animate-*` class that moves something. Check the component with reduced motion turned on.
- Write a short JSDoc comment on the component and on each prop that is not obvious.
- Give every part that renders its own element an `asChild` prop, so people can change the element, such as `<Card asChild><a href="/lesson">…</a></Card>`. Define the part with `definePart` from `src/lib/part.tsx`. It wraps the part in `forwardRef`, sets its `displayName`, and turns `asChild` into Base UI's `render`. Inside, wrap a Base UI part when one fits. Otherwise build the part with `useRender` and `mergeProps` from Base UI, as `TopAppBarTitle` does: pass your props first and the user's props last, and put data attributes in `state`. For a part with type parameters, use `defineGenericPart`. A test in `tests/render.test.tsx` fails on a new part without `asChild` or without `forwardRef`. When a part cannot take `asChild`, add it to that test's list with the reason.

`switch.tsx` is a small example that uses all of these.

### Mark client files

Next.js renders components on the server unless a file starts with `"use client"`. Start a file with `"use client";` on the first line when it uses hooks, context, event handlers, or browser APIs such as `window` and `document`. Language packs also need it, because their words include functions, which cannot cross from the server to the client. Leave the directive out of a file that only passes props to other components, so it stays a server component.

A test in `tests/use-client.test.ts` fails when a client file lacks the directive, or a plain file has one. The registry build keeps the directive on the first line of each installed file.

A style helper, such as `buttonStyles`, lives in a client file, so a server component cannot call it. Document `asChild` as the server-side way to style another element.

### Name the props

Use the same name for the same idea in every component. A test in `tests/api.test.ts` checks the first three rules and the type of `cue`.

- **Booleans** have no `is` prefix: `active`, `disabled`, `unlocked`, not `isActive`.
- **Semantic colors** go in `tone` (or `variant` on a button-like part, as shadcn does). Use these names: `primary`, `neutral`, `success`, `warning`, `info`, `destructive`, `xp`, and `streak`. Red is always `destructive`, never `error` or `danger`. The quiet gray is `neutral`, never `muted`. A component may offer fewer names, but not other names for the same color.
- **Palette colors** go in `color` and use the palette names: `grape`, `bubblegum`, `tangerine`, `lemon`, `mint`, and `sky`, as in `Mascot` and `Achievement`.
- **Sizes** are `sm`, `md`, and `lg`. `md` is the default, except for a button that sits inside another component, such as `CarouselNext`, which defaults to `sm`.
- **Shape and layout** go in `variant`, such as `segments` or `dots` on `Steps`.
- **State** that people can control takes `value`, `defaultValue`, and `onValueChange`, or `open`, `defaultOpen`, and `onOpenChange`, as Base UI does. An overlay that only code opens, such as `Celebration`, may take `open` alone.
- **Cues** go in `cue`, and its type says what you can change:
  - `FeedbackCue | false` when the component plays one cue for one action, such as a press on `Button` or `ToolbarButton`, or a copy on `CopyButton`. The cue says nothing about the result, so people may pick another, such as `"success"`, or pass `false` for none. The doc comment reads "The feedback cue to play on press. Pass `false` for none."
  - `boolean` when the component picks the cue from what happened, such as `toggle-on` or `toggle-off` on `Switch` and `ToolbarToggle`, a `tick` at each step of `Slider`, or `success` when `SlideToConfirm` confirms. It may play more than one. People only turn the cues on or off, because another cue would say the wrong thing. The doc comment starts with "Plays" and ends with "Needs a FeedbackProvider."
- **Counts** start from 1 when people see them, such as `step` on `Steps` and `page` on `Pagination`, and from 0 when they are indexes, such as `onIndexChange` on `Carousel`.

## 3. Export it

Export the component and its prop types from `packages/ui/src/index.ts`.

## 4. Add it to the registry

Add an item to `packages/ui/registry.ts` with its name, title, description, and files. The registry test fails when a component is missing. See [Distribution](distribution.md) for how the build turns the item into `<site>/r/<name>.json`.

When the component adds an npm dependency, run `vp run smoke-registry --only=<name>`. It installs the item with the shadcn CLI into a new app and builds the app. See [Registry smoke test](distribution.md#registry-smoke-test).

## 5. Test it

Add tests in `packages/ui/tests/`, in the file for its group (for example `form-controls.test.tsx`), or in a new file.

- Import test helpers from `vite-plus/test`, and the component from `../src/index.ts`.
- Find elements by role and accessible name, as a screen reader would.
- Test the keyboard path, and the sound and haptic cue when the component has one.

## 6. Document it

The site, the docs page, and `llms.txt` all read the same data.

1. Add one or more demos in `apps/www/src/demos/<name>.tsx`. Each file exports `Demo` and imports the component from `@/components/ui/<name>`, as people will.
2. Add an entry to `apps/www/src/docs/components.ts`: a lede, the registry item, the demo names, and short usage notes.
   - A compound component, one with parts such as `Dialog` and `DialogContent`, also adds an `anatomy`: a JSX skeleton of how the parts nest, with no props. The docs page, its Markdown page, and `llms.txt` show it in an "Anatomy" section.
3. Add a link to `apps/www/src/docs/nav.ts`, in the right group. Site search reads the same data, so the component is searchable without more work.
4. Add a row to the "Pick the right component" table in `design/components.md` when the component changes which component people should pick. Name components in backticks. Each component named in the "Not" column, and not in the "Use" column, shows the row in a "Not for" section on its docs page. The build fails when a row lacks a cell, or names no component or block in "Use".
5. Add the component to the table in `README.md`.

## 7. Finish

1. Run `vp run changeset` and pick a minor change for `@bloopy/ui`.
2. Run `vp run ready` and `vp run build`.
3. Run `vp run size --update` to give the component a size budget, and commit `packages/ui/bundle-size.json`. See [Bundle size](bundle-size.md).
4. Run the [browser tests](browser-tests.md): `vp run test:a11y`, then `vp run test:visual --update` to make the reference screenshots for the new demos. Look at each new screenshot before you commit it.
5. Run `vp run dev` and review the docs page with the checklist below.
6. Open a pull request with a Conventional Commits title, for example `feat(ui): add swipe action`. Add a screenshot or a recording of the component.

## Review checklist

Check each item in the browser, not only in the code. Each rule names where it comes from.

- **Press.** It sinks on press and springs back on release with a mouse, a finger, and Space or Enter. A touch that becomes a scroll plays no cue. ([Rauno, Invisible details of interaction design](https://rauno.me/craft/interaction-design))
- **Targets.** Every control is at least 44px tall, or has `hit-area`. ([Jakub Krehel, Details that make interfaces feel better](https://jakub.kr/writing/details-that-make-interfaces-feel-better))
- **Focus.** Tab reaches every control, and the ring shows at once. ([Vercel, Web Interface Guidelines](https://vercel.com/design/guidelines))
- **Contrast.** Text has 4.5:1, and the focus ring and control edges have 3:1, in light and dark mode. ([oklch.fyi](https://oklch.fyi))
- **Motion.** Only `transform` and `opacity` animate. Overlays start at 90% scale from their trigger and leave faster than they came. Durations use tokens. ([Emil Kowalski, Great animations](https://emilkowal.ski/ui/great-animations))
- **Reduced motion.** With reduced motion on, nothing slides, bounces, or shakes. ([Emil Kowalski, Good vs great animations](https://emilkowal.ski/ui/good-vs-great-animations))
- **Layout.** Nothing spills or scrolls sideways at 390px. Numbers that change do not move the text around them: add `tabular-nums`, and wrap a number in the display font (Fredoka) in `Digits`. ([Vercel, Web Interface Guidelines](https://vercel.com/design/guidelines))
- **Shape and type.** Corners nest around the controls inside, and titles do not end with one lonely word. ([Jakub Krehel](https://jakub.kr/writing/details-that-make-interfaces-feel-better))
- **Right to left.** Turn on right to left with the arrows button in the site header. The component mirrors, and arrow keys follow the reading direction. ([Base UI, Direction Provider](https://base-ui.com/react/utils/direction-provider))

## Add a block

A block is a whole screen built only from Bloopy components, such as `lesson-complete`. See [Distribution](distribution.md#decisions) for how it ships.

1. Create `packages/ui/src/blocks/<name>.tsx`. Import components with relative paths, as components do. Do not export it from `src/index.ts`.
2. Add a `registry:block` item to `packages/ui/registry.ts`. The registry test fails when a block is missing.
3. Add tests in `packages/ui/tests/blocks.test.tsx`.
4. Add a demo in `apps/www/src/demos/<name>.tsx` that imports the block from `@/components/<name>`, an entry in `apps/www/src/docs/blocks.ts`, and a link in the "Blocks" group of `apps/www/src/docs/nav.ts`. The page shows the demo in a phone frame.
5. Check it at 390px and on desktop, in light and dark mode, and right to left.
6. Run `vp run size --update` to give the block a size budget.
