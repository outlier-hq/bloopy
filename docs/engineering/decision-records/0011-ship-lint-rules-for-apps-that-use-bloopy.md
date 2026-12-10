---
title: "ADR-0011: Ship lint rules for apps that use Bloopy"
status: approved
owner: Founder
updated: 2026-12-10
---

# ADR-0011: Ship lint rules for apps that use Bloopy

| Field | Value |
| --- | --- |
| Status | `approved` |
| Date | 2026-12-10 |
| Owner | Founder |
| Scope | A new Oxlint plugin for apps that use Bloopy, a `@shadcn/lint` config, its docs page, `llms.txt`, and the `bloopy` agent skill |
| Replaces | None |
| Replaced by | None |
| Revisit when | Most rules fire on correct code, or the shadcn registry lets an item add lint rules on its own |

## Context

AI agents write much of the code that uses Bloopy. Bloopy teaches them the style with [`DESIGN.md`](../../../DESIGN.md), `llms.txt`, each docs page, and the `bloopy` agent skill. Each of these is text that an agent may skip or forget. Nothing checks the code it writes.

The mistakes repeat, and most of them show in the code:

- A native input where Bloopy has a component, such as `<input type="date">` in place of `DatePicker`, or `<input type="color">` in place of `ColorPicker`.
- A `Button` with `onClick` that navigates, where `DESIGN.md` says to use a link styled with `buttonStyles()`.
- A hardcoded color, radius, or shadow on a Bloopy part, such as `bg-[#58cc02]` or `shadow-none` on a `Button`. A shadow class breaks the press depth.
- A physical side, such as `pl-4` or `left-0`, in place of a logical one, so the layout does not mirror right to left.

Mintlify's Mentha design system (https://www.mintlify.design) ships an Oxlint preset with ten rules, such as `no-restyle`, `icon-button-needs-label`, and `no-onclick-navigation`. Its docs tell agents to run the linter and fix what it reports. Bloopy does not need some of Mentha's rules. For example, the type of `IconButton` already requires `aria-label`. Mentha has the same stack as Bloopy: Base UI, Tailwind CSS v4 tokens, and Oxlint.

One difference matters. Mentha ships as an npm package, so its components are closed. Bloopy ships as a shadcn registry first ([ADR-0002](0002-ship-as-a-shadcn-registry.md)), so people own the source that they install. A rule that forbids every change to a component works against that.

shadcn ships `@shadcn/lint` (MIT, 0.2.5 on 2026-11-02), an Oxlint and ESLint plugin for Tailwind CSS v4 that is also built for agents. It reads the app's `@theme` tokens and finds its components through `components.json`, which every Bloopy app has. Its `no-raw-colors`, `no-arbitrary-values`, and `no-unknown-classes` rules check hardcoded colors and values better than a Bloopy rule can: they suggest the nearest token, such as `bg-destructive` for `bg-red-500`, and the same value on the scale, such as `rounded-md` for `rounded-[12px]`. It has no rule for right to left, native inputs, or navigation in `onClick`. Its `no-restyle` rule, set to allow only layout classes, fired 106 times on correct code in Bloopy's demos, such as `p-4` on `Card`.

## Decision

We will ship an Oxlint plugin with lint rules for apps that use Bloopy. Each rule turns a rule in `DESIGN.md` into a check.

- **Rules.** Start with three, each named after the rule in `DESIGN.md` that it checks. They cover only what is special to Bloopy:
  - `bloopy/prefer-bloopy-input`: no `<input>` with `type` `date`, `time`, `color`, `file`, `number`, or `password`, and no bare `<select>`. The warning names the Bloopy component to use, from the "Pick the right component" table.
  - `bloopy/no-onclick-navigation`: a `Button` does not call a router or set `location` in `onClick`.
  - `bloopy/logical-sides`: no `pl-`, `pr-`, `left-`, `right-`, `border-l`, `rounded-tl`, or `text-left` in `className`, unless an `rtl:` or `ltr:` variant makes it physical on purpose. The warning names the logical class. `tests/direction.test.tsx` checks Bloopy's own components with the same pattern.
- **Hardcoded colors and values: use `@shadcn/lint`.** Bloopy does not write its own rule for them. `@bloopy/ui/oxlint` exports `shadcnLint`, a config with `shadcn/no-raw-colors`, `shadcn/no-unknown-classes`, and `shadcn/no-arbitrary-values` that allows layout values and Bloopy's nested corners, such as `rounded-[calc(var(--radius-lg)+1.25rem)]`. It leaves `shadcn/no-restyle` off, because Bloopy parts take padding, gaps, and shapes from the app. A first Bloopy rule, `no-raw-style`, was dropped before release for this.
- **Opt in, and a warning by default.** The preset turns the rules on as warnings. An app that wants them as errors says so. The rules check how an app uses Bloopy, not the source of a component, so people can still change the components they own.
- **Shipping.** The plugin lives in `packages/ui/oxlint/` and is exported as `@bloopy/ui/oxlint`, with a `recommended` config. It uses the ESLint rule API that Oxlint JS plugins use, so it also works in ESLint. It reaches apps with the npm package at v1. Until then, the repository turns the rules on as errors for the site and the blocks, which use Bloopy as an app does.
- **Docs and agents.** A "Lint rules" guide on the site lists each rule, what it catches, and how to fix it. `llms.txt` and the `bloopy` skill tell agents to run the linter and fix each warning by changing a prop or wrapping the part, never by editing the component to silence the rule.
- **Tests.** Each rule gets tests with valid and invalid code, as the rules in `vite-plus/oxlint-plugin` do.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| Keep the rules as text only | No code to keep up | Agents skip text. No one sees a mistake until review. | It is the problem this ADR solves. |
| A strict `no-restyle` rule, as Mentha and `@shadcn/lint` have | Strongest guard for the style | People own the source of a registry component. A rule against every change fights that, and they turn it off. It fired 106 times on correct demo code. | The color and value rules of `@shadcn/lint` block only the classes that break the style. |
| A Bloopy rule for hardcoded colors, radii, and shadows (`no-raw-style`) | No second plugin to install | It duplicates `@shadcn/lint`, which reads the theme and suggests the right token | `@shadcn/lint` does it better, and the shadcn team keeps it up. |
| Ship the plugin as a registry item | No npm package before v1 | A lint config is not app code. The shadcn CLI copies files but does not set up a linter. | It ships with the npm package at v1 instead. |
| A type-level guard, such as props that refuse `disabled` with `loading` | Fails at once in the editor | Types cannot check `className` strings or the body of `onClick`, and harder types make errors harder to read | Lint covers every case. Types can still help where they stay simple. |

## Consequences

**Positive:**

- An agent gets a concrete warning, with a fix, at the moment it breaks a rule.
- Each rule in `DESIGN.md` that becomes a lint rule is checked, not only read.
- The same rules can check Bloopy's own demos and blocks in this repository.

**Negative:**

- A new public surface to keep stable: rule names and options are an API.
- A rule that warns on correct code teaches people to ignore the linter. Each rule needs tests with real app code, and a rule that fires often on correct code is removed.
- Rules that read `className` cannot see classes built at run time, such as `cn(...)` with variables. They check string literals only.
- Apps that want every check install two plugins. `@shadcn/lint` is young (0.2), and its options may change.

**Follow-up:**

- Revisit `shadcnLint` when `@shadcn/lint` changes its options or adds a rule that fits Bloopy.
- At v1, build `@bloopy/ui/oxlint` to JavaScript. The export points to TypeScript source now, and Node does not strip types from files inside `node_modules`.
