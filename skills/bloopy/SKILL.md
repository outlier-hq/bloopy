---
name: bloopy
description: Build React UI with Bloopy, a shadcn registry of chunky, playful components that shrink a little when pressed, with a reward kit (XP, streaks, hearts, celebrations) and optional sound and haptics. Use when a project uses Bloopy (its components.json lists the @bloopy registry, or components/ui holds Bloopy files), or when someone asks for a playful, gamified, or tactile mobile UI in React with Tailwind CSS v4.
---

# Bloopy

Bloopy is "UI that feels good to press". Things people press float on a soft layered shadow and shrink a little when pressed. Motion is quick and does not bounce: under 300ms, and none at all on things people use all day, such as the command palette. Rewards are bright. Everything else stays calm.

The site is https://outlier-hq.github.io/bloopy. Every link below starts there.

## Read first

Fetch these before you write UI. They are always current; this skill is only the short version.

1. `https://outlier-hq.github.io/bloopy/llms.txt`: every component and block, with its install command and a link to its docs.
2. `https://github.com/outlier-hq/bloopy/blob/main/DESIGN.md`: the rules for every screen, and which file in `design/` to read for each task. Fetch the topic files the task needs, such as `design/components.md` for the "Pick the right component" table.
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
- To change the look, add a theme preset after the theme: `@bloopy/theme-blueberry`, `@bloopy/theme-lagoon`, `@bloopy/theme-licorice`, `@bloopy/theme-sorbet`, or `@bloopy/theme-toffee`. The theme editor at https://outlier-hq.github.io/bloopy/themes tunes the primary color and roundness, and gives CSS to paste.
- `-o` lets Bloopy replace the button that `shadcn init` made.
- Components land in `@/components/ui`, the feedback provider in `@/lib/feedback`, and the press hook in `@/hooks/use-press`. Blocks land in `@/components`.
- Wrap the app once in `BloopyProvider` from `@/components/ui/provider` (`@bloopy/provider`). It takes `direction`, `locale`, `messages`, `sound`, `haptics`, and the `nonce` of a Content Security Policy. Pass only what the app needs.
- For an app in another language, add its pack, such as `@bloopy/locale-id`, and pass it: `<BloopyProvider locale="id" messages={idMessages}>`. Packs are `locale-id`, `locale-es`, `locale-pt-br`, `locale-fr`, `locale-de`, `locale-ja`, `locale-zh-cn`, and `locale-ar`. Arabic also needs `direction="rtl"`.
- In Next.js, Bloopy files that need the browser start with `"use client"`, so server components can render them. Call style helpers such as `buttonStyles` only from client components. On the server, use `asChild`, such as `<Button asChild><Link href="/learn">Learn</Link></Button>`.
- With the shadcn MCP server, search and add items from `@bloopy` instead of running the CLI by hand.

## Build a screen

Walk these steps in order for each screen. The files in `design/` have the full tables and flowcharts that each step names: `components.md`, `choosing.md`, `buttons.md`, and `color.md`.

1. **Decide if changes count at once or on Save.** A settings screen applies each change at once: `Switch`, `SegmentedControl`, or `Select`, no Save button, and no toast for each change, because the control already shows it. Show a `toast()` only when a save fails. A profile or a sign-up saves the changes together: a `Form` with `Checkbox` and `RadioGroup`, and one Save button. Never put a `Switch` above a Save button, because each one tells people the opposite.
2. **Pick each control from the "Pick the right component" table.** For one option from a list, walk the "Pick one option from a list" flowchart: 2 to 4 options show at once, and 5 or more go in a list. A list that people would rather type to find, such as 40 languages, is a `Combobox`.
3. **Pick each button's variant with the button flowchart.** A `Button` with no `variant` is `primary`, so write a `variant` on every other button. A screen has at most one `primary`, so people know where to press next.
4. **Style with role tokens.** Pick the role by meaning, then the shade: `-foreground` on a fill, `-ink` on a `-soft` tint.
5. **Run the checks at the end of this skill.**

## The choices that agents get wrong most

- A phone app navigates with `TabBar`, not `Tabs`. Each screen has a `TopAppBar` at the top. Use at most one `Fab`, for the action people take most: a second one makes people choose, and covers more of the content.
- Overlays on phones are a `Sheet`, because a centered dialog is out of thumb reach. Extra actions go in a `Menu`, which becomes a sheet on phones. Pass `sheet` for an action sheet on every screen.
- A quiz answer is a `ChoiceGroup`. A form option is a `RadioGroup`.
- A password is a `PasswordInput`, and a search is a `SearchInput`. A form that submits is a `Form` with a named `Field` for each control, and server errors go in its `errors`.
- XP is an `XpBar`, a daily goal is a `ProgressRing`, and task progress is a `Progress`. An amount in a range, such as storage, is a `Meter`, because screen readers read a `Progress` as a task that will finish.
- A quiz timer is a `Countdown`: your app lowers its `value` each second. A rating is a `Rating`, and an average is a `Rating` with `readOnly`.
- After "Check" in a lesson, show `AnswerFeedback` in place of the button. It plays the cue and moves focus, so do not do either yourself, or people hear two cues.
- Something that happened is a `toast()` from `@/components/ui/toast`, with a `title` and a `tone`: `primary`, `success`, `warning`, `destructive`, `info`, or `xp`. A message that must stay on the screen is an `Alert`, because a toast leaves before some people read it.
- A big win, such as a level up, is a `Celebration`. A small one is a `toast()` with `tone: "xp"`.
- A loss that people cannot undo is `destructive`. A big one, such as all progress, asks in an `AlertDialog`. A small one, such as one note, is a `HoldButton`.
- One "Show more" section is a `Collapsible`. A set of sections is an `Accordion`.
- A nested outline, such as units and lessons or a file list, is a `TreeView`. It is a list of disclosures, not an ARIA tree, so do not add `role="tree"` or arrow keys. Rendered Markdown goes in `Prose`, and its headings feed a `TableOfContents` through `useHeadings`.
- A long feed loads more with `InfiniteScroll` around the `List`. Keep its Load more button: it is the keyboard and screen reader path.
- Desktop data that only shows is a `Table` with `Pagination`. Data that people sort, search, or select is a `DataTable` from `useDataTable`. On a phone, show data with more than three columns as a `List`, one row per item: a wide table scrolls sideways inside its card, and people lose the row they read.
- A trend or a comparison is a chart: `ChartContainer` with a `config` of series colors (`var(--chart-1)` to `var(--chart-5)`), a Recharts chart inside, and `ChartBar`, `ChartLine`, or `ChartArea`. Give it a name and a sentence or a `Table` that says the same thing, because a screen reader cannot read the bars.
- A desktop app navigates with a `Sidebar`, which becomes a sheet on phones. Search for any action is a `CommandPalette`. Show shortcuts with `Kbd`.
- Code that people read or copy is a `CodeBlock` with a `CodeBlockCopyButton`. Pass its `language`, such as `"python"`, so it gets colors.
- A split view that people resize is a `ResizablePanelGroup` of `ResizablePanel`s with a `ResizableHandle` between each pair, on a desktop or a tablet. On a phone, show one panel and open the other in a `Sheet`, because a finger cannot drag a thin handle.

## Rules

- Use role tokens, such as `bg-primary`, `text-success-ink`, and `border-border`. Never hardcode a color, a radius, or a shadow, and never use Tailwind's default palette. A theme preset and dark mode change the tokens, and a hardcoded value stays behind.
- Use a role, such as `success` or `destructive`, only for its meaning. Decoration uses a candy hue, such as `grape`. People learn that red means wrong, so a red avatar reads as an error.
- Red is always `destructive`. There is no `danger` or `error` variant or tone.
- While a button's action runs, disable it and change its label to say what is happening, such as "Saving…". Keep the new label about as long as the old one, so the button keeps its width.
- In `font-display` (Fredoka), wrap a number that changes in `Digits` from `@/lib/digits`, with `tabular-nums`. Fredoka has no tabular figures, so without `Digits` the number changes width and the text around it jumps. `Digits` takes only `children`: to hide it from screen readers, wrap it in a `span` with `aria-hidden`.
- Use logical sides: `ps-4`, `me-2`, `start-0`, `text-start`. Not `pl-4`, `mr-2`, `left-0`, or `text-left`. Logical sides flip by themselves in right-to-left languages.
- Only things people press look pressable. They use `Button`, `Choice`, or the `chunky` utility. Things people only read use `Card` or `chunky-static`, so people do not press a card and wait.
- Design for a phone first: targets at least 44px tall, the main action at the bottom where the thumb reaches, and safe areas respected. Bloopy's sheets and bars already keep clear of the notch and the home indicator. For your own screens, set `viewport-fit=cover` and use the safe-area utilities, such as `pt-safe` and `pb-safe-offset-4`.
- Do not pass English words to a Bloopy component only to name it, such as `label="Loading"`. `BloopyProvider` names it in the app's language, and your words would win over it.
- Keep sound and haptics off until the person turns them on in a setting. A sound that people did not ask for is loud in a classroom or on a train. Pass the setting to the provider: `<BloopyProvider sound={settings.sound} haptics={settings.haptics}>`.
- To change the element a part renders, pass `asChild` and put the element inside, such as `<Card asChild><a href="/lesson">…</a></Card>`. Do not wrap it in another element. A wrapper nests a link and a button, or takes the focus without the part's focus ring.
- Reward real progress, such as a finished lesson or a goal met. Never reward a click, such as saving settings: a reward that comes for nothing teaches people that rewards mean nothing.
- Give every icon-only control an `aria-label`, and every `Input` a `Field` with a `FieldLabel`.
- Do not add your own shadows, shines, gradients, or new keyframe animations. Depth comes from `chunky`, `shadow-raised`, and `shadow-overlay`, and motion from the tokens, so dark mode, a theme preset, and reduced motion still reach them. Labels are semibold (600), never bolder, and keep their weight when selected.

## Check your work

- If the project has the Bloopy lint rules (`@bloopy/ui/oxlint`, often with `@shadcn/lint`), run the linter and fix each `bloopy/` and `shadcn/` warning as its message says: change a prop, use the token it names, or wrap the part. Do not edit a component's source to silence a rule. The rules are at https://outlier-hq.github.io/bloopy/docs/lint-rules.
- Search your code for each of these. Each one is a bug:
  - a hex, `rgb()`, or `oklch()` value, or a `blue-500`-style class,
  - a `pl-`, `pr-`, `left-`, `right-`, or `text-left` class,
  - a `Button` with no `variant` next to another `Button` with no `variant` on the same screen,
  - `disabled` on a `Button` while its action runs,
  - a `font-display` number that changes and has no `Digits`,
  - a `Switch` in a screen with a Save button,
  - `variant="danger"`, `tone: "error"`, or `toast.success()`.
- Each icon button has an `aria-label`.
- The screen works at 390px wide with no sideways scroll.
