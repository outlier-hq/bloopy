---
name: bloopy
description: Build React UI with Bloopy, a shadcn registry of chunky, playful components that sink when pressed, with a reward kit (XP, streaks, hearts, celebrations) and optional sound and haptics. Use when a project uses Bloopy (its components.json lists the @bloopy registry, or components/ui holds Bloopy files), or when someone asks for a playful, gamified, or tactile mobile UI in React with Tailwind CSS v4.
---

# Bloopy

Bloopy is "UI that feels good to press". Things people press look like soft candy on a solid edge, sink when pressed, and spring back. Rewards are bright. Everything else stays calm.

The site is https://outlier-hq.github.io/bloopy. Every link below starts there.

## Read first

Fetch these before you write UI. They are always current; this skill is only the short version.

1. `https://outlier-hq.github.io/bloopy/llms.txt`: every component and block, with its install command and a link to its docs.
2. `https://github.com/outlier-hq/bloopy/blob/main/DESIGN.md`: the style rules and the "Pick the right component" table.
3. Before you use a component for the first time, fetch its docs page as Markdown: `https://outlier-hq.github.io/bloopy/docs/<name>.md`, for example `docs/sheet.md`. It has examples, the API, keyboard keys, and accessibility notes.
4. When a tool needs the API as data, fetch `https://outlier-hq.github.io/bloopy/components.json`: every component with its parts, props, keyboard keys, accessibility notes, and example source.

## Set up

Bloopy needs React 19, Tailwind CSS v4, and shadcn. If the project has no `components.json`, run `npx shadcn@latest init` first.

Add the `@bloopy` registry to `components.json`, so the CLI and the shadcn MCP server find Bloopy by name:

```json
{
  "registries": {
    "@bloopy": "https://outlier-hq.github.io/bloopy/r/{name}.json"
  }
}
```

Then install:

```sh
npx shadcn@latest add @bloopy/bloopy -o   # the theme, fonts, feedback provider, and every component
npx shadcn@latest add @bloopy/button      # one component and what it needs
npx shadcn@latest add @bloopy/lesson-complete   # a block: a whole screen
```

- `@bloopy/bloopy` replaces the theme. When you add single components to a project that has another shadcn theme, add `@bloopy/theme` first, or the Bloopy colors do not win.
- To change the look, add a theme preset after the theme: `@bloopy/theme-blueberry`, `@bloopy/theme-lagoon`, `@bloopy/theme-licorice`, `@bloopy/theme-sorbet`, or `@bloopy/theme-toffee`. The theme editor at https://outlier-hq.github.io/bloopy/themes tunes the primary color, roundness, and press depth, and gives CSS to paste.
- `-o` lets Bloopy replace the button that `shadcn init` made.
- Components land in `@/components/ui`, the feedback provider in `@/lib/feedback`, and the press hook in `@/hooks/use-press`. Blocks land in `@/components`.
- Wrap the app once in `BloopyProvider` from `@/components/ui/provider` (`@bloopy/provider`). It takes `direction`, `locale`, `messages`, `sound`, `haptics`, and the `nonce` of a Content Security Policy. Pass only what the app needs.
- For an app in another language, add its pack, such as `@bloopy/locale-id`, and pass it: `<BloopyProvider locale="id" messages={idMessages}>`. Packs are `locale-id`, `locale-es`, `locale-pt-br`, `locale-fr`, `locale-de`, `locale-ja`, `locale-zh-cn`, and `locale-ar`. Arabic also needs `direction="rtl"`.
- In Next.js, Bloopy files that need the browser start with `"use client"`, so server components can render them. Call style helpers such as `buttonStyles` only from client components. On the server, use `render`, such as `<Button render={<Link href="/learn" />}>`.
- With the shadcn MCP server, search and add items from `@bloopy` instead of running the CLI by hand.

## Pick the right component

Use the table in `DESIGN.md`. The choices that agents get wrong most:

- A phone app navigates with `TabBar`, not `Tabs`. Each screen has a `TopAppBar` at the top, and at most one `Fab` for its main action.
- Overlays on phones are a `Sheet`. Extra actions go in a `Menu`, which becomes a sheet on phones. Pass `sheet` for an action sheet on every screen.
- A quiz answer is a `ChoiceGroup`. A form option is a `RadioGroup`.
- A setting that applies at once is a `Switch`. A form tick is a `Checkbox`.
- A password is a `PasswordInput`, and a search is a `SearchInput`. A form that submits is a `Form` with a named `Field` for each control, and server errors go in its `errors`.
- XP is an `XpBar`, a daily goal is a `ProgressRing`, and task progress is a `Progress`.
- A quiz timer is a `Countdown`: your app lowers its `value` each second. A rating is a `Rating`, and an average is a `Rating` with `readOnly`.
- A big win is a `Celebration`. A small one is a `toast()` with `tone: "xp"`.
- After "Check" in a lesson, show `AnswerFeedback` in place of the button. It plays the cue and moves focus, so do not do either yourself. A message that stays on a screen is an `Alert`, not a `toast()`.
- An amount in a range, such as storage, is a `Meter`, not a `Progress`. One "Show more" section is a `Collapsible`; a set of sections is an `Accordion`.
- A nested outline, such as units and lessons or a file list, is a `TreeView`. It is a list of disclosures, not an ARIA tree, so do not add `role="tree"` or arrow keys. Rendered Markdown goes in `Prose`, and its headings feed a `TableOfContents` through `useHeadings`.
- A long feed loads more with `InfiniteScroll` around the `List`. Keep its Load more button: it is the keyboard and screen reader path.
- Desktop data that only shows is a `Table` with `Pagination`. Data that people sort, search, or select is a `DataTable` from `useDataTable`. On a phone, a table scrolls sideways inside its card, so prefer a `List` when it has more than three columns.
- A trend or a comparison is a chart: `ChartContainer` with a `config` of series colors (`var(--chart-1)` to `var(--chart-5)`), a Recharts chart inside, and `ChartBar`, `ChartLine`, or `ChartArea`. Give it a name and a sentence or a `Table` that says the same thing.
- A desktop app navigates with a `Sidebar`, which becomes a sheet on phones. Search for any action is a `CommandPalette`. Show shortcuts with `Kbd`.
- Code that people read or copy, such as a step in a coding lesson, is a `CodeBlock` with a `CodeBlockCopyButton`. Pass its `language`, such as `"python"`, so it gets colors.
- A split view that people resize is a `ResizablePanelGroup` of `ResizablePanel`s with a `ResizableHandle` between each pair. Use it on a desktop or a tablet. On a phone, show one panel and open the other in a `Sheet`.

## Rules

- Use role tokens, such as `bg-primary`, `text-success-ink`, and `border-border`. Never hardcode a color, a radius, or a press depth, and never use Tailwind's default palette.
- Use one `primary` button per screen. Use `secondary`, `soft`, or `ghost` for the rest.
- Only things people press look pressable. They use `Button`, `Choice`, or the `chunky` utility. Things people only read use `Card` or `chunky-static`.
- Design for a phone first: targets at least 44px tall, the main action at the bottom, and safe areas respected. Bloopy's sheets and bars already keep clear of the notch and the home indicator. For your own screens, set `viewport-fit=cover` and use the safe-area utilities, such as `pt-safe` and `pb-safe-offset-4`.
- Use logical sides, so the UI mirrors right to left: `ps-4`, `me-2`, `start-0`, `text-start`. Not `pl-4`, `mr-2`, `left-0`, or `text-left`.
- Do not pass English words to a Bloopy component only to name it, such as `label="Loading"`. `BloopyProvider` names it in the app's language.
- Keep sound and haptics off unless the person turns them on. They start only when `BloopyProvider` gets `sound` or `haptics`.
- While a button's action runs, pass `loading` to the `Button`. It keeps its width and focus, shows a spinner, and ignores presses. Do not swap its text for "Loading..." or disable it yourself.
- To change the element a part renders, pass `render`, such as `<Card render={<a href="/lesson" />}>`. Do not wrap it in another element.
- Reward real progress, such as a finished lesson, and never a click.
- Give every icon-only control an `aria-label`, and every `Input` a `Field` with a `FieldLabel`.
- Do not add drop shadows, gradients, or new keyframe animations. Depth comes from the solid edge, and motion from the tokens.

## Check your work

- If the project has the Bloopy lint rules (`@bloopy/ui/oxlint`, often with `@shadcn/lint`), run the linter and fix each `bloopy/` and `shadcn/` warning as its message says: change a prop, use the token it names, or wrap the part. Do not edit a component's source to silence a rule. The rules are at https://outlier-hq.github.io/bloopy/docs/lint-rules.
- No hex, `rgb()`, or `oklch()` values and no `blue-500`-style classes in your code.
- No `pl-`, `pr-`, `left-`, `right-`, or `text-left` classes.
- One `primary` button on each screen.
- Each icon button has an `aria-label`.
- The screen works at 390px wide with no sideways scroll.
