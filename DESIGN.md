# DESIGN.md

Style rules for building UI with Bloopy. They are for AI agents and people alike. Follow them to keep an app playful, consistent, and easy to use.

The reasons behind these rules are in [docs/design/foundations.md](docs/design/foundations.md). The tokens are in [packages/ui/src/styles.css](packages/ui/src/styles.css). Every component has a docs page at https://outlier-hq.github.io/bloopy/docs.

## The idea

Bloopy is "UI that feels good to press". Things people press float on a soft layered shadow. They shrink a little when pressed, and motion is quick and does not bounce. Rewards are bright and a little silly. Everything else stays calm, so the fun parts stand out.

## Install

Install components with the shadcn CLI. Do not copy them from GitHub by hand: the CLI also installs what each component needs, such as the theme and the press hook.

Add the `@bloopy` registry to `components.json` once:

```json
{
  "registries": {
    "@bloopy": "https://outlier-hq.github.io/bloopy/r/{name}.json"
  }
}
```

Then add items by name:

```sh
npx shadcn@latest add @bloopy/bloopy -o   # the theme and every component
npx shadcn@latest add @bloopy/button      # one component
```

The full URL, such as `https://outlier-hq.github.io/bloopy/r/button.json`, installs the same files without the `registries` entry. Use it for a one-off install. Use `@bloopy/<name>` in a project, because the shadcn MCP server can then search Bloopy too.

Components land in `@/components/ui`. Helpers land in `@/lib`, such as the feedback provider in `@/lib/feedback` and `Digits` in `@/lib/digits`. The press hook is in `@/hooks/use-press`.

Wrap the app once in `BloopyProvider` from `@/components/ui/provider`. Pass only what the app needs:

```tsx
<BloopyProvider direction="ltr" locale="id" messages={idMessages} sound={settings.sound} haptics={settings.haptics}>
  <App />
</BloopyProvider>
```

It wraps `DirectionProvider`, `LocaleProvider`, `FeedbackProvider`, and Base UI's `CSPProvider`, which still work on their own. If a strict Content Security Policy blocks inline styles, pass its `nonce`, so `ScrollArea` and `Select` keep working.

In Next.js, server components can render Bloopy components and `BloopyProvider`. Call style helpers such as `buttonStyles` only from client components. On the server, change the element with `asChild` instead, such as `<Button asChild><Link href="/learn">Learn</Link></Button>`.

## Pick the right component

| To do this | Use | Not |
| --- | --- | --- |
| Run an action | `Button` | A `div` with `onClick`, or a styled `a` |
| Run an action with only an icon | `IconButton` with `aria-label` | `Button` with no text |
| Join two or three related actions, such as Previous and Next, or a split button with a menu | `ButtonGroup`, with a `ButtonGroupSeparator` and a `MenuTrigger` for a split button | `Button`s in a `div` with no gap, or a `Toolbar` |
| Copy a value, such as an invite code or a link | `CopyButton` | A `Button` with your own clipboard code and no message |
| Go to another page | `a` or your router link, styled with `buttonStyles()` | `Button` with `onClick` that navigates |
| Link to a page from inside a sentence, such as "Forgot password?" | `Link`, with `external` for another site | An `a` you style by hand, or a `ghost` `Button` |
| Pick one answer in a quiz or a big list | `ChoiceGroup` and `Choice` | `RadioGroup` |
| Pick one option in a form | `RadioGroup` and `Radio` | `ChoiceGroup` |
| Let people rate something, such as a lesson | `Rating` | A `RadioGroup` of numbers, or a row of `IconButton`s |
| Ask a quick question and show what everyone answered, such as a class vote | `Poll` with `PollOption`s | A `ChoiceGroup` with bars you draw yourself |
| Show an average rating | `Rating` with `readOnly` | Star icons with no accessible name |
| Turn a setting on or off right away | `Switch` | `Checkbox` |
| Tick an item in a form that people submit | `Checkbox` | `Switch` |
| Tick any number of items in a list, with "Select all" | `CheckboxGroup` and `CheckboxGroupItem` | `Checkbox`es with your own select-all state |
| Enter text | `Field`, `FieldLabel`, and `Input` | A bare `Input` without a label |
| Enter a password | `Field`, `FieldLabel`, and `PasswordInput` | An `Input` with your own show button |
| Search a list or a page | `SearchInput` | An `Input` with a search icon placed on top |
| Put an icon, a unit, or a button inside an input | `InputGroup`, `InputGroupAddon`, and `InputGroupInput` | An icon placed over an `Input` with padding |
| Submit a form and show server errors on its fields | `Form` with `errors`, and a `Field` with a `name` for each control | A `form` with your own error state |
| Group related fields under a title, such as an address | `Fieldset` and `FieldsetLegend` | A heading above a `div` |
| Enter a longer answer, such as a note | `Field`, `FieldLabel`, and `Textarea` | An `Input` |
| Show how many characters are left, such as in a bio or a username | `FieldCount` after an `Input` or `Textarea` with `maxLength` | Your own counter under the input, or a live region that speaks on every key |
| Enter a one-time code, such as a sign-in code | `Field`, `FieldLabel`, and `OtpField` | Six separate `Input`s, or one `Input` |
| Pick one option from five or more in a form | `Select` | `RadioGroup` with a long list |
| Pick one option on a phone where the platform picker works better, or from a very long list such as time zones | `NativeSelect` in a `Field` | A `select` styled by hand, or a `Select` with 400 options |
| Pick one option from a long list people search, such as a country | `Combobox` | A `Select` with 100 options |
| Enter free text with suggestions, such as a city or a username | `Autocomplete` | A `Combobox`, which makes people pick from the list |
| Pick one day in a form, such as a start date | `Field`, `FieldLabel`, and `DatePicker` | An `Input` with `type="date"`, or a `Calendar` in your own `Popover` |
| Pick a range of days, such as a report filter | `DatePicker` with `mode="range"`, and `presets` for "Last 7 days" | Two `DatePicker`s, or a `Calendar` with `mode="range"` in your own `Popover` |
| Enter a date that people know by heart, such as a birthday | `Field`, `FieldLabel`, and `DateField` | A `DatePicker`, which makes people page back through years, or one `Input` with a date pattern |
| Pick a time of day, such as a daily reminder | `Field`, `FieldLabel`, and `TimePicker` | An `Input` with `type="time"`, or `WheelPicker`s in your own `Sheet` |
| Show a month on the page to pick a day or a range of days | `Calendar` | A grid of `Button`s |
| Let people add a file, such as a profile photo or homework | `Field`, `FieldLabel`, and `FileUpload` with `FileUploadTrigger` | A bare `<input type="file">`, or a drop zone that only works with a drag |
| Pick a color, such as an avatar or a team color | `ColorPicker` | `<input type="color">`, or a row of colored `Button`s |
| Show a color people picked | `ColorSwatch` | A colored `div` with no name |
| Pick one of two to four short options that apply right away | `SegmentedControl` and `Segment` | `Tabs` or a row of `Button`s |
| Turn a few options on or off, each on its own, such as text styles or list filters | `ToggleGroup` and `ToggleGroupItem` | A `SegmentedControl`, which keeps exactly one on, or `ToggleButton`s with your own group state |
| Pick any number of short options, such as topics | `ChipGroup` and `Chip` | A list of `Checkbox`es, or `Badge`s with `onClick` |
| Turn one thing on or off, such as a favorite | `ToggleButton` | A `Button` that swaps its variant, or a `Switch` |
| Change a small count one step at a time | `NumberStepper` | `Slider` or an `Input` with `type="number"` |
| Confirm an action that is hard to undo but needs no dialog, such as "Hold to delete" | `HoldButton` | A `Button` that acts on the first tap, or an `AlertDialog` for a small action |
| Confirm one deliberate action at the bottom of a phone screen, such as paying or starting a test | `SlideToConfirm` | A `Slider` that you watch for 100, or a second "Are you sure?" screen |
| Pick a time, an age, or a quantity from a long ordered list on a phone | `WheelPicker` in a `Sheet`, with `WheelPickerGroup` for hours and minutes | A `Select` with 60 options, or an `Input` with `type="time"` |
| Ask a question that needs an answer | `Dialog` | A `Sheet` on desktop |
| Confirm an action that loses something, such as quitting a lesson | `AlertDialog` | A `Dialog` with a close button |
| Show options or detail on a phone | `Sheet` | `Dialog` or `Popover` |
| Name an icon control | `Tooltip` | `Popover` |
| Show detail people read or use | `Popover` | `Tooltip` |
| Offer extra actions behind a button, such as Share and Report | `Menu` | A `Popover` of buttons, or a `Sheet` you open only on phones |
| Offer a few actions on one thing as an action sheet, on every screen | `Menu` with `sheet` | A `Sheet` full of `Button`s |
| Offer the actions of one thing on right-click or long press, as a shortcut | `ContextMenu`, with the same actions in a visible `Menu` | A `ContextMenu` as the only way to an action |
| Offer many commands at the top of a desktop app, such as File and Edit | `Menubar` | A row of `Menu`s, or `Tabs` |
| Navigate a desktop app with many sections | `Sidebar` (a sheet on phones) | A `TabBar` on desktop, or a `Sheet` you open only on phones |
| Let keyboard users jump past the header and the navigation | `SkipLink` first in the page, and `id="main"` on the `main` | A link you hide and show by hand |
| Show the main links of a site header, with panels of links | `NavigationMenu` | A row of `Menu`s, or `Tabs` |
| Show where a page sits in a deep tree, such as a lesson in a unit | `Breadcrumb` | A row of links divided by slashes |
| Link to the sections of a long page, such as a docs page or a guide | `TableOfContents` | A list of links that you mark as current by hand |
| Let people search for any action or page in a desktop app | `CommandPalette` | A `Combobox` that runs commands, or a search `Input` in a `Dialog` |
| Show a keyboard shortcut | `Kbd` and `KbdGroup` | A `Badge`, or text in a `code` element |
| Show code that people read or copy, such as a step in a coding lesson | `CodeBlock`, with a `CodeBlockCopyButton` | A `pre` you color by hand, or a `Card` with monospace text |
| Write a title or body text outside a component | `Heading` with a `level`, and `Text` | A `div` with font classes, or a heading level picked for its size |
| Show Markdown or CMS content, such as a lesson or a help article | `Prose` around the HTML | Classes on each element by hand, or `@tailwindcss/typography` |
| Keep a picture, a video, or a thumbnail at one shape | `AspectRatio` with a `ratio` | A fixed height, or the padding trick |
| Show a list of things people open, such as messages or lessons | `List` with `ListItemButton` or `ListItemLink` | A stack of `Card`s or `Button`s |
| Offer quick actions on a list row, such as Archive and Delete | `SwipeItem` and `SwipeAction` in a `List` | A row of small icon buttons on every row |
| Let people load new content at the top of a feed | `PullToRefresh` | A Refresh button alone, or the browser's own pull to refresh |
| Load more of a long list as people scroll to its end, such as a feed | `InfiniteScroll` around the `List` | A scroll listener you write, or a list with no Load more button |
| Let people open one of many answers or sections | `Accordion` | A list of `Card`s with a show-more button |
| Let people open one section, such as "Show more" under a tip | `Collapsible` | An `Accordion` with one item, or a `Button` that swaps the text |
| Show a nested outline that people open, such as units and lessons, folders, or docs pages | `TreeView` | Nested `Accordion`s, or a `role="tree"` you write by hand |
| Set apart groups that space alone does not | `Separator` | A `div` with a border, or an `hr` styled by hand |
| Show a phone sheet at half height that people can drag to full | `Sheet` with `snapPoints={[0.5, 1]}` | Two sheets of different heights |
| Confirm that something happened | `toast()` | A `Dialog` |
| Show a message inside a screen, such as "You are offline" or a tip | `Alert` | A `toast()` that people miss, or a `Card` with a colored border |
| Navigate a phone app | `TabBar` and `TabBarItem` | `Tabs` |
| Show the title of a phone screen, with Back and a few actions | `TopAppBar` | A `div` with a heading and buttons |
| Float the one main action of a phone screen, such as New lesson | `Fab` | A fixed `Button`, or more than one `Fab` |
| Switch between views of the same thing | `Tabs` | `TabBar` |
| Show a status or a count | `Badge` | A small `Button` or a `Chip` |
| Show an unread count, or "online", on a tab, an icon button, or an avatar | `Indicator` around it | A `Badge` that you place with absolute positioning |
| Show a few of the people who do something, such as friends on a course | `AvatarGroup` with `max` | A row of `Avatar`s that each read their name |
| Rank people by XP, as in a league | `Leaderboard` and `LeaderboardItem` | A `List` or a table you style by hand |
| Hold the place of content that is loading | `Skeleton` | A `Spinner` in the middle of an empty card |
| Show a short wait in a button, such as saving | A disabled `Button` whose label says what happens, such as "Saving…" | A `Spinner` alone, or "Loading..." |
| Show a short wait elsewhere | `Spinner` | A `Skeleton` |
| Show progress through a task | `Progress` | `XpBar` |
| Show an amount in a known range, such as storage used | `Meter` | `Progress`, which screen readers read as a task |
| Show where people are in a short flow, such as onboarding | `Steps` | `Progress` or a "2/4" `Badge` |
| Show dated events in order, such as a learning history or the status of an order | `Timeline` | `Steps`, or a `List` with dates |
| Show a few slides people swipe, such as welcome screens or a row of lesson cards | `Carousel` with `CarouselDots` | `Tabs`, or a carousel that moves by itself |
| Point out the parts of a new screen, once | `CoachMarks` | A `Popover` on each part, or a `Dialog` full of screenshots |
| Show progress toward a daily or weekly goal | `ProgressRing` | `Progress` or `XpBar` |
| Show experience points | `XpBar` | `Progress` |
| Count up XP, coins, or gems after a win | `NumberTicker` | A plain number that jumps |
| Show a number with a label, such as the stats on a profile or a dashboard | `Stat` in a `StatGroup`, with a `NumberTicker` inside | A `Card` with a big number styled by hand |
| Show gems, coins, or another currency in the top bar of a game | `PointsCounter` next to the `StreakCounter` | An icon and a `NumberTicker` in a `div` |
| Show days in a row | `StreakCounter` and `StreakWeek` | A `Badge` with a number |
| Show lives that a wrong answer costs | `Hearts` | A row of icons or a `Badge` with a number |
| Say if an answer in a lesson was right, and move on | `AnswerFeedback` in place of the "Check" button | A `toast()` or a `Dialog` |
| Show the time left in a timed quiz or an offer | `Countdown` | A `ProgressRing` or a text that you update by hand |
| Show a milestone | `Achievement` or `AchievementBadge` | A `Card` with an icon |
| Mark a big win | `Celebration` | `confetti()` with no message |
| Add a small burst of joy | `confetti()` | `Celebration` |
| Fill a screen or list that has nothing in it yet | `EmptyState` | A bare `Mascot` and a line of text |
| Cheer someone on | `Mascot` | A stock illustration |
| Let Bloop, or a tutor, say something | `SpeechBubble` next to a `Mascot` or an `Avatar` | A `Card` or a `Tooltip` |
| Show the end of a lesson | The `lesson-complete` block | A `Celebration` on top of the lesson |
| Show data people compare across rows and columns, on a desktop screen | `Table` | A grid of `div`s, or a `List` with columns |
| Let people sort, search, select, or hide the columns of data | `DataTable` with `useDataTable` | A `Table` with sort and filter state you wire by hand |
| Move through the pages of a long list or table | `Pagination` | A row of `Button`s, or Previous and Next alone |
| Group tools that act on one thing, such as Bold and Undo | `Toolbar` with `ToolbarToggle` and `ToolbarButton` | A row of `ToggleButton`s and `IconButton`s |
| Preview a profile or a lesson behind a link, on hover | `PreviewCard` | A `Tooltip` with rich content, or a `Popover` that opens on hover |
| Scroll a list inside a fixed space, with styled scrollbars | `ScrollArea` | A `div` with `overflow-auto` and browser scrollbars |
| Let people resize a split view on a desktop or tablet, such as a list next to its detail | `ResizablePanelGroup`, `ResizablePanel`, and `ResizableHandle` (one panel or a `Sheet` on phones) | A `div` you resize with your own pointer code, or panels people must drag on a phone |
| Show a trend or compare amounts, such as XP each day this week | `ChartContainer` with `ChartBar`, `ChartLine`, or `ChartArea`, and a sentence or `Table` that says the same | A grid of `div`s as bars, or a chart with no text alternative |
| Show one amount in a known range | `Meter` or `ProgressRing` | A chart with one bar |

### Pick one option from a list

Walk this from the top. Stop at the first answer.

```text
Do people look for an action or a page, not a value?
 └── Yes → CommandPalette
Is it an answer in a quiz or a lesson?
 └── Yes → ChoiceGroup
Is the text that people type the value, such as a city or a username?
 └── Yes → Autocomplete. A suggestion only helps them type.
How many options are there?
 ├── 2 to 4, and the choice applies at once → SegmentedControl
 ├── 2 to 4, in a form that people submit → RadioGroup
 └── 5 or more
      ├── Would people rather type than scroll, such as a country or a language? → Combobox
      ├── On a phone, is it a long list that people scroll to a value they know, such as a time zone? → NativeSelect
      └── Default → Select
```

A `RadioGroup` or a `SegmentedControl` shows every option at once, so people compare them without a tap. Past 4 options it grows too long, so a list takes over. A `Combobox` filters as people type, so a list of 40 languages takes three letters, not a long scroll.

### At once, or on Save

Decide this for the whole screen before you pick its controls.

```text
Does each change count the moment people make it, such as a setting?
 ├── Yes → Switch, SegmentedControl, Select, and no Save button.
 │         The control already shows the change, so do not confirm each one.
 │         If a save fails, put the old value back and say so in a toast() with tone "destructive".
 └── No, the changes go together, such as a profile or a sign-up
      → a Form with Checkbox, RadioGroup, and Select, and one primary Save button at the bottom.
```

Do not put a `Switch` above a Save button. A `Switch` says the change already counts, and a Save button says it does not, so people cannot tell which is true.

### Toggle group or segmented control

- `ToggleGroup`: each option turns on or off on its own, such as Bold and Italic, or filters. With `multiple`, any number are on. Without it, one or none is on.
- `SegmentedControl`: exactly one of a few options is chosen, such as one view or one difficulty. It never has none.

### Timeline or steps

- `Timeline`: events with dates, in order, such as the status of an order or a learning history. People read it. Events can be done, happening now, or coming up.
- `Steps`: where people are in a flow of screens that they move through now, such as onboarding. It has no dates, and it shows only progress.

## Buttons

`Button` has eight variants: `primary`, `secondary`, `soft`, `ghost`, `success`, `warning`, `info`, and `destructive`. Nothing else exists. There is no `danger`, `error`, `outline`, or `link` variant. Red is always `destructive`.

A `Button` with no `variant` is `primary`. So write a `variant` on every other button.

Walk this from the top for each button. Stop at the first answer.

```text
Is it a "Check" button after the answer is checked?
 └── Yes → success if the answer is right, destructive if it is wrong
Does it lose something that people cannot get back, such as Quit lesson, Delete, or Reset progress?
 └── Yes → destructive. A big loss, such as all progress, asks in an AlertDialog. A small one, such as one note, is a HoldButton.
Does it spend something people earned, such as gems on a boost?
 └── Yes → warning
Is it the one main action of the screen, such as Save or Start lesson?
 └── Yes → primary (the default). Use block at the bottom of a phone screen.
Is it the least important action, such as Skip or Maybe later?
 └── Yes → ghost. Cancel is not: it is secondary.
Is it a quiet action next to others, such as Hint?
 └── Yes → soft
Default → secondary
```

Use `info` only for an action about help, such as "How it works", and never as the main action.

- Use at most one `primary` button per screen. The bright fill tells people where to press next. Two of them, and people must stop and read both. A screen with no main action, such as a settings screen that saves at once, has none.
- Use a role variant (`success`, `warning`, `info`, `destructive`) only for its meaning, never for its color. People learn that red loses something and green means right, so a green "Start" or a red "Close" sends them the wrong signal.
- Write labels in sentence case, with a verb: "Start lesson", not "START" or "Lesson". The verb says what happens on the press.
- While the action runs, disable the button and change its label to say what is happening, such as "Saving…". The disabled button ignores a second press. Keep the new label about as long as the old one, so the button keeps its width.

```tsx
// Do: one primary, and a variant on every other button
<Button block disabled={saving} onClick={save}>{saving ? "Saving…" : "Save"}</Button>
<Button variant="secondary" onClick={close}>Cancel</Button>

// Don't: no variant means primary, so this screen has two
<Button onClick={save}>Save</Button>
<Button onClick={close}>Cancel</Button>

// Don't: a spinner alone does not say what is happening
<Button disabled={saving}>{saving ? <Spinner /> : "Save"}</Button>

// Don't: danger does not exist, and green does not mean "go"
<Button variant="danger">Reset progress</Button>
<Button variant="success">Start lesson</Button>
```

## Color

Use role tokens, such as `bg-primary`, `text-primary-ink`, `bg-success-soft`, and `border-border`. Never hardcode a hex, `rgb()`, or `oklch()` value, and never use Tailwind's default palette (`bg-blue-500`). A theme preset and dark mode change every token at once, and a hardcoded color stays behind with the wrong contrast.

Walk this to pick a color. Stop at the first answer.

```text
Does the color say something?
 ├── Right, or done → success
 ├── Wrong, or something is lost → destructive
 ├── Needs attention before people go on → warning
 ├── Neutral news or help → info
 └── XP → xp. A streak → streak. Lives → heart.
Is it the brand, such as the main action or the current tab?
 └── Yes → primary
Is it decoration, such as a medal, an avatar, or a mascot?
 └── Yes → a candy hue: grape, bubblegum, tangerine, lemon, mint, sky, or cherry
Default → a surface token: background, card, muted, foreground, muted-foreground, or border
```

Every role and candy hue has four shades. Pick one:

- A filled shape: the bare name, such as `bg-success`. Put text on it with `-foreground`: `bg-primary text-primary-foreground`.
- A soft tint behind text: `-soft`. Put text on it with `-ink`: `bg-success-soft text-success-ink`. The plain fill color on a tint is below 4.5:1.

```tsx
// Do: a role for meaning, a candy hue for decoration
<p className="rounded-lg bg-success-soft p-4 text-success-ink">You met your goal.</p>
<Avatar className="bg-grape-soft text-grape-ink" />

// Don't: a hardcoded color, Tailwind's palette, and a role as decoration
<p className="bg-green-100 text-[#1a7f37]">You met your goal.</p>
<Avatar className="bg-destructive-soft" />
```

- Use roles only for their meaning. People learn that red means wrong in a lesson. A red avatar then reads as an error.
- Keep `xp` (lemon) for XP, `streak` (tangerine) for streaks, and `heart` (cherry) for lives, so they mean the same thing on every screen.
- Color chart series with `--chart-1` to `--chart-5`, in order, through a chart `config`. Do not color a series with a candy fill such as `--lemon`: the fills are too light to read as a mark.
- Do not add colors. To rebrand, pick a theme preset (`theme-blueberry`, `theme-lagoon`, `theme-licorice`, `theme-sorbet`, or `theme-toffee`), or tune one in the theme editor at https://outlier-hq.github.io/bloopy/themes and paste its CSS. Change role tokens by hand only for what the editor does not cover. A new color has no `-edge`, `-soft`, or `-ink` shade, and no dark mode value.
- Keep contrast: 4.5:1 for text, and 3:1 for the focus ring (`--ring`) and the edges of controls (`--input`). Lines (`--border`) are translucent decoration and may stay soft. Measure a new token pair before you use it.

## Shape and depth

- Make something look pressable only if it is pressable. Things people press use `Button`, `Choice`, `TabBarItem`, or the `chunky` utility. Things people only read use `Card` or `chunky-static`, which floats on the same shadow but does not press.
- Raise a surface with a shadow, not a border. Use `chunky`, `chunky-static`, `shadow-raised`, or, for a popup, `shadow-overlay`. A solid border is tuned to one background, and a translucent shadow sits well on any. Dark mode turns each shadow into a faint white ring by itself.
- Keep a border where a line separates things: a divider, a table cell, the edge of a text box. Use `border-border` for it.
- Do not hardcode radii or shadows. Use the `rounded-*` scale and the `--elevation-*` shadows. A theme preset changes them, and a hardcoded value does not follow.
- Do not add a shine, a solid edge under a fill, or a gradient. One gradient on a screen, at most, and only when it has a job.
- Keep corners modest. `--radius` is 10px on a 40px control. Do not make every surface `rounded-2xl`: pick the radius from the scale for its size. Use `rounded-full` only for icon buttons, switches, avatars, and pills.
- Nest corners. A surface that holds controls has the control radius plus its padding, as `Card` and `DialogContent` do: `rounded-[calc(var(--radius-lg)+1.25rem)]` with `p-5`. Then the gap between the two curves stays even.

## Type

- Use `font-display` (Fredoka) for headings and big numbers. Use the default `font-sans` (Nunito) for everything else, because Fredoka is hard to read in long text.
- Use semibold (600) for labels and headings, and medium (500) for body text. Do not use bold or extra bold: heavy labels read as generated, and fewer weights read as decided.
- Keep a label at one weight. Show that it is selected or current with color, not weight: a bolder label gets wider and can wrap.
- Do not use all caps, except for small eyebrow labels above a heading. All caps reads as shouting, and it is slower to read.
- Give titles `text-balance` and descriptions `text-pretty`, so a line never ends with one lonely word.
- Give every number that changes `tabular-nums`. In `font-display`, also wrap it in `Digits` from `@/lib/digits`. Fredoka has no tabular figures, so `tabular-nums` alone does nothing there, and the number grows and shrinks as it changes, and the text around it moves. Bloopy's own counters, such as `NumberTicker` and `Countdown`, already do this.

```tsx
// Do
<p className="font-display text-5xl tabular-nums">
  <Digits>{goal}</Digits> XP
</p>

// Don't: in Fredoka, the 1 in "10" is narrower than the 5 in "50", so the line jumps
<p className="font-display text-5xl tabular-nums">{goal} XP</p>
```

Some screen readers read the cells of `Digits` one by one. Where people need to hear the number, wrap the `Digits` in a `span` with `aria-hidden`, and put the plain number next to it in an `sr-only` span. `Digits` takes only `children`, so it cannot take `aria-hidden` itself.

```tsx
<span className="sr-only">{goal} XP</span>
<span aria-hidden="true"><Digits>{goal}</Digits> XP</span>
```

## Motion

- Ask how often people will see it. Things people use all day, or open with a key, such as the command palette or moving through a menu with the arrow keys, do not animate. Things they open now and then animate briefly. Rare moments, such as a celebration, may do more. Motion on something people see a hundred times a day makes it feel slow.
- Keep UI motion under 300ms, and let things leave 20 to 30% faster than they came. People wait for what arrives, not for what leaves. Use the duration tokens, not fixed milliseconds, so reduced motion can shorten them: `--duration-tooltip` (125ms), `--duration-popup` (180ms) for menus, selects, and popovers, `--duration-enter` (250ms) for dialogs and toasts, and `--duration-sheet` (300ms).
- Use the easing tokens: `ease-spring` for presses, toggles, and popups; `ease-spring-soft` for sheets and large surfaces; `ease-smooth` for colors and fills. None of them overshoot. Do not add bounce: it makes UI feel slow and toy-like.
- A press scales to 0.96 with `chunky`, never lower. Lower looks exaggerated. Dense rows that people press all day, such as menu items, table rows, and command palette items, only change color.
- Start a popup at 95% scale (97% for a tooltip), never smaller, and grow it from its trigger with `origin-(--transform-origin)`, so it looks like it came out of what people pressed.
- Never pop anything in from `scale-0`, not even a radio dot or a check mark. Start at `scale-95` with `opacity-0`. Something that grows from nothing has no shape to follow.
- Animate `transform` and `opacity` (`translate`, `scale`), not `width` or `height`. The browser must lay out the page again on each frame of a height change, so it stutters on phones. Height is fine only where Base UI measures it, as in `Accordion`.
- Animate a reward when it changes, not each time it appears. A streak that is already 12 days stays still. Motion says "this just happened", so motion on every visit says nothing.
- Do not add new keyframe animations for things Bloopy already animates.
- Respect reduced motion. Bloopy components already do: they keep short fades and drop movement. If you add motion, use `motion-safe:` or check `prefers-reduced-motion`, and keep opacity fades that help people follow a change.

## Rewards and messages

- Reward real progress: a finished lesson, a goal met, a streak kept. Never reward a click, such as opening a page or saving settings. A reward that comes for nothing teaches people that rewards mean nothing.
- Use `Celebration` only for a level up or a finished course. Use a `toast()` with `tone: "xp"` for small wins. A big screen for a small win makes the big wins feel small.
- Show the reward right after the action that earned it, so people link the two.
- A lost streak or a wrong answer is gentle: a sad mascot and a clear next step, not a punishment. People who feel punished stop playing.
- Confirm that something happened with `toast()` from `@/components/ui/toast`. It takes one object with a `title` and a `tone`. The tones are `primary`, `success`, `warning`, `destructive`, `info`, and `xp`. `success`, `destructive`, and `xp` also play a cue. Render one `<Toaster />` near the root of the app.

```tsx
// Do: after a Save button, or a lesson
toast({ title: "Profile saved", tone: "success" });
toast({ title: "+20 XP", description: "Lesson done", tone: "xp" });

// Don't: toast has no methods, and there is no "error" tone
toast.success("Settings saved");
toast({ title: "Could not save", tone: "error" });
```

## Sound and haptics

- Keep both off by default. A sound that people did not ask for is loud in a classroom or on a train. Turn them on with `<BloopyProvider sound haptics>` only from a setting the person controls. Keep that setting in your app state, and pass it to the provider at the root: `sound={settings.sound}`.
- Do not play a cue on page load or on scroll. Play cues only in response to what the person does, so each sound means "you did that".
- Use the built-in cues. Components already play them, so do not call `play()` from a `Button`'s `onClick` as well. Two cues for one press sound like an echo.
- Give a custom pressable element `usePress`. On touch screens it plays the cue when the finger lifts, so a scroll that starts on the element stays silent.

## Touch and layout

- Design for a phone first. Make targets at least 44px tall. The default controls are 48px.
- For a control that must look smaller than 44px, such as a checkbox or a close button, add the `hit-area` utility. It grows the area people can hit to 44px on touch screens (40px with a mouse) without changing the look.
- Put the main action at the bottom of the screen on phones, where thumbs reach.
- Use `Sheet` for overlays on phones and `TabBar` for app navigation. Put a `TopAppBar` at the top of each screen.
- Use at most one `Fab` per screen. It marks the one action people take most, and a second one makes people choose, and covers more of the content. Do not use a `Fab` for Back, Settings, or an action that loses something. Above a `TabBar`, set `--fab-offset` so it does not cover the bar.
- A gesture is a shortcut, never the only way. `SwipeAction`s are buttons in the tab order, and `PullToRefresh` has a Refresh button for the keyboard. Keep the same rule in your own gestures. See [docs/design/gestures.md](docs/design/gestures.md).
- Keep inputs at 16px text, so iOS does not zoom in.
- Respect safe areas. `Sheet`, `TabBar`, `TopAppBar`, `Fab`, `Toaster`, and the `lesson-complete` block already do. In your own screens, set `viewport-fit=cover` in the viewport meta tag and use the safe-area utilities, such as `pt-safe` and `pb-safe-offset-4`. Do not write `env(safe-area-inset-*)` by hand.

## Right to left

- For Arabic, Hebrew, Persian, or Urdu, set `dir="rtl"` on the `html` element and pass `direction="rtl"` to `BloopyProvider`. Both are needed: `dir` mirrors the layout, and the provider makes arrow keys follow the reading direction.
- Use logical classes in your own UI: `ps-4`, `me-2`, `start-0`, `end-0`, `text-start`. Not `pl-4`, `mr-2`, `left-0`, or `text-left`. A logical class flips by itself in right-to-left text, and a physical one stays on the wrong side.
- Flip icons that point, such as arrows, with `rtl:-scale-x-100`. Give a sideways `translate-x` an `rtl:` variant too.
- Keep code and other left-to-right text in an element with `dir="ltr"`.

```tsx
// Do
<div className="flex items-center gap-3 ps-4 text-start">
  <span>Reminders</span>
  <ChevronRightIcon className="ms-auto rtl:-scale-x-100" />
</div>

// Don't: in Arabic, the padding and the arrow stay on the left
<div className="flex items-center gap-3 pl-4 text-left">
  <span>Reminders</span>
  <ChevronRightIcon className="ml-auto" />
</div>
```

## Language

- Components speak English without setup. For another language, add its pack (`locale-id`, `locale-es`, `locale-pt-br`, `locale-fr`, `locale-de`, `locale-ja`, `locale-zh-cn`, or `locale-ar`) and pass it to the provider: `<BloopyProvider locale="id" messages={idMessages}>`. Set the same `lang` on the `html` element, so screen readers use the right voice.
- Do not pass English words to a component only to name it, such as `label="Loading"` on a `Spinner`. The provider already gives it a name in the app's language, and your English words would win over it. Pass a prop when the words are about your app, such as `label="Saving your streak"`.
- Pass the react-day-picker locale to `Calendar` and to `DatePicker` (`calendarProps={{ locale }}`), so the month and the weekdays match.

## Accessibility

- Every icon-only control has an `aria-label`.
- Every `Input` sits in a `Field` with a `FieldLabel`. A `Switch` or a `Checkbox` sits inside a `label` with its text, so a tap on the text flips it too.
- Every `Dialog`, `AlertDialog`, and `Sheet` has a title. A `Menu` takes its name from its trigger.
- Label groups (`RadioGroup`, `ChoiceGroup`) with `aria-labelledby` or `aria-label`.
- Pass `label` to a `Mascot` that means something, and leave it out when it is decoration.
- Do not rely on color alone. A wrong answer also shakes and says "Not quite", so people who cannot tell red from green still know.
- Use the `focus-ring` utility for focus. The ring shows at once. Do not give a utility that sits next to `chunky` a `transition-property`, because the last one wins and the press stops animating.

## Writing

- Write short, friendly sentences in plain English. Talk to the person as "you".
- Cheer people on with at most one exclamation mark and no all caps: "Nice one!", not "AMAZING!!!". Praise that shouts every time stops meaning anything.
- Say what went wrong and what to do next: "Enter your email to save your streak."
