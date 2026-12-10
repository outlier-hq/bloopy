# DESIGN.md

Style rules for building UI with Bloopy. They are for AI agents and people alike. Follow them to keep an app playful, consistent, and easy to use.

The reasons behind these rules are in [docs/design/foundations.md](docs/design/foundations.md). The tokens are in [packages/ui/src/styles.css](packages/ui/src/styles.css). Every component has a docs page at https://outlier-hq.github.io/bloopy/docs.

## The idea

Bloopy is "UI that feels good to press". Things people press look like soft candy on a solid edge. They sink when pressed and spring back when released. Rewards are bright and a little silly. Everything else stays calm, so the fun parts stand out.

## Install

Install components with the shadcn CLI. Do not copy them from GitHub by hand.

```sh
npx shadcn@latest add https://outlier-hq.github.io/bloopy/r/bloopy.json -o   # everything
npx shadcn@latest add https://outlier-hq.github.io/bloopy/r/button.json      # one component
```

Components land in `@/components/ui`. The feedback provider is in `@/lib/feedback`, and the press hook is in `@/hooks/use-press`.

Wrap the app once in `BloopyProvider` from `@/components/ui/provider`. Pass only what the app needs:

```tsx
<BloopyProvider direction="ltr" locale="id" messages={idMessages} sound={settings.sound} haptics={settings.haptics}>
  <App />
</BloopyProvider>
```

It wraps `DirectionProvider`, `LocaleProvider`, `FeedbackProvider`, and Base UI's `CSPProvider`, which still work on their own. If a strict Content Security Policy blocks inline styles, pass its `nonce`, so `ScrollArea` and `Select` keep working.

In Next.js, server components can render Bloopy components and `BloopyProvider`. Call style helpers such as `buttonStyles` only from client components. On the server, change the element with `render` instead, such as `<Button render={<Link href="/learn" />}>`.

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
| Pick a time of day in a form, such as a daily reminder | `Field`, `FieldLabel`, and `TimePicker` | An `Input` with `type="time"`, or `WheelPicker`s in your own `Sheet` |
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
| Show a short wait, such as saving | `Spinner` | A `Skeleton`, or text that says "Loading..." |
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

### Text and list pickers

- `Autocomplete`: people type free text, and suggestions help them. The text is the value, such as a city or a username.
- `Combobox`: people must pick one of the options in a long list, and typing finds it, such as a country.
- `Select`: people pick one option from a short, fixed list. Use `NativeSelect` when the phone's own picker works better, or the list is very long and people know what they want.
- `CommandPalette`: people search for an action or a page to go to, not a value.

### Toggle group or segmented control

- `ToggleGroup`: each option turns on or off on its own, such as Bold and Italic, or filters. With `multiple`, any number are on. Without it, one or none is on.
- `SegmentedControl`: exactly one of a few options is chosen, such as one view or one difficulty. It never has none.

### Timeline or steps

- `Timeline`: events with dates, in order, such as the status of an order or a learning history. People read it. Events can be done, happening now, or coming up.
- `Steps`: where people are in a flow of screens that they move through now, such as onboarding. It has no dates, and it shows only progress.

## Buttons

- Use one `primary` button per screen, for the main action.
- Use `secondary` for other actions, `soft` for quiet actions in a group, and `ghost` for the least important ones, such as "Skip".
- Use `success`, `warning`, `info`, and `destructive` only when the button's meaning matches. A "Check" button turns `success` or `destructive` after the answer is checked. "Quit" and "Delete" are `destructive`.
- Use `block` for the main action at the bottom of a phone screen.
- Write labels in sentence case, with a verb when you can: "Start lesson", not "START" or "Lesson".
- While the action runs, such as a form that saves, pass `loading`. The button keeps its width and focus, shows a spinner, and ignores presses. Do not change its label to "Loading..." or disable it yourself.

## Color

- Use role tokens: `bg-primary`, `text-primary-ink`, `bg-success-soft`, `border-border`. Never hardcode a hex, `rgb()`, or `oklch()` value, and never use Tailwind's default palette (`bg-blue-500`).
- Put text on a soft tint with its `-ink` token: `bg-success-soft text-success-ink`.
- Put text on a fill with its `-foreground` token: `bg-primary text-primary-foreground`.
- Use the candy hues (`grape`, `bubblegum`, `tangerine`, `lemon`, `mint`, `sky`, `cherry`) for decoration, such as medals and mascot colors. Use roles for meaning.
- Color chart series with `--chart-1` to `--chart-5`, in order, through a chart `config`. Do not color a series with a candy fill such as `--lemon`: the fills are too light to read as a mark.
- Keep `xp` (lemon) for XP, `streak` (tangerine) for streaks, and `heart` (cherry) for lives, so they mean the same thing everywhere.
- Do not add colors. To rebrand, pick a theme preset (`theme-blueberry`, `theme-lagoon`, `theme-licorice`, `theme-sorbet`, or `theme-toffee`), or tune one in the theme editor at https://outlier-hq.github.io/bloopy/themes and paste its CSS. Change role tokens by hand only for what the editor does not cover.
- Keep contrast: 4.5:1 for text, and 3:1 for the focus ring (`--ring`) and the edges of controls (`--input`). Card edges (`--border`) are decoration and may stay soft. Check a new token pair before you use it.

## Shape and depth

- Make something look pressable only if it is pressable. Things people press use `Button`, `Choice`, `TabBarItem`, or the `chunky` utility. Things people only read use `Card` or `chunky-static`, which has an edge but does not sink.
- Do not hardcode press depth, radii, or shadows. Use `--press-depth`, the `rounded-*` scale, and `chunky`.
- Do not add drop shadows or gradients. Depth comes from the solid edge and the top shine.
- Keep corners round. Do not use `rounded-none` or `rounded-sm` on Bloopy surfaces.
- Nest corners. A surface that holds controls has the control radius plus its padding, as `Card` and `DialogContent` do: `rounded-[calc(var(--radius-lg)+1.25rem)]` with `p-5`.

## Type

- Use `font-display` (Fredoka) for headings and big numbers. Use the default `font-sans` (Nunito) for everything else.
- Use bold and extra bold weights for labels. Use semibold for body text.
- Do not use all caps, except for small eyebrow labels above a heading.
- Give titles `text-balance` and descriptions `text-pretty`, so a line never ends with one lonely word.

## Motion

- Use the motion tokens: `ease-spring` for presses, toggles, and rewards; `ease-spring-soft` for overlays; `ease-smooth` for things that must not bounce.
- Use the duration tokens (`--duration-enter`, `--duration-exit`, `--duration-sheet`, `--duration-fill`, and others), not fixed milliseconds, so reduced motion can shorten them.
- Start an overlay at 90% scale, not smaller, and let it leave faster than it came.
- Animate `transform` and `opacity` (`translate`, `scale`), not `width` or `height`. Height is fine only where Base UI measures it, as in Accordion.
- Animate a reward when it changes, not each time it appears. A streak that is already 12 days stays still.
- Do not add new keyframe animations for things Bloopy already animates.
- Respect reduced motion. Bloopy components already do. If you add motion, use `motion-safe:` or check `prefers-reduced-motion`.

## Rewards

- Reward real progress: a finished lesson, a goal met, a streak kept. Do not reward a click.
- Use `Celebration` rarely, for a level up or a finished course. Use a `toast()` with `tone: "xp"` for small wins.
- Show the reward right after the action that earned it.
- A lost streak or a wrong answer is gentle: a sad mascot and a clear next step, not a punishment.

## Sound and haptics

- Keep both off by default. Turn them on with `<BloopyProvider sound haptics>` only from a setting the person controls.
- Do not play a cue on page load or on scroll. Play cues only in response to what the person does.
- Use the built-in cues. Components already play them, so do not call `play()` from a `Button`'s `onClick` as well.
- Give a custom pressable element `usePress`. On touch screens it plays the cue when the finger lifts, so a scroll that starts on the element stays silent.

## Touch and layout

- Design for a phone first. Make targets at least 44px tall. The default controls are 48px.
- For a control that must look smaller than 44px, such as a checkbox or a close button, add the `hit-area` utility. It grows the area people can hit to 44px on touch screens (40px with a mouse) without changing the look.
- Put the main action at the bottom of the screen on phones, where thumbs reach.
- Use `Sheet` for overlays on phones and `TabBar` for app navigation. Put a `TopAppBar` at the top of each screen.
- Use at most one `Fab` per screen. Above a `TabBar`, set `--fab-offset` so it does not cover the bar.
- A gesture is a shortcut, never the only way. `SwipeAction`s are buttons in the tab order, and `PullToRefresh` has a Refresh button for the keyboard. Keep the same rule in your own gestures. See [docs/design/gestures.md](docs/design/gestures.md).
- Keep inputs at 16px text, so iOS does not zoom in.
- Respect safe areas. `Sheet`, `TabBar`, `TopAppBar`, `Fab`, `Toaster`, and the `lesson-complete` block already do. In your own screens, set `viewport-fit=cover` in the viewport meta tag and use the safe-area utilities, such as `pt-safe` and `pb-safe-offset-4`. Do not write `env(safe-area-inset-*)` by hand.

## Right to left

- For Arabic, Hebrew, Persian, or Urdu, set `dir="rtl"` on the `html` element and pass `direction="rtl"` to `BloopyProvider`. Both are needed: `dir` mirrors the layout, and the provider makes arrow keys follow the reading direction.
- Use logical classes in your own UI: `ps-4`, `me-2`, `start-0`, `end-0`, `text-start`. Not `pl-4`, `mr-2`, `left-0`, or `text-left`.
- Flip icons that point, such as arrows, with `rtl:-scale-x-100`.
- Keep code and other left-to-right text in an element with `dir="ltr"`.

## Language

- Components speak English without setup. For another language, add its pack (`locale-id`, `locale-es`, `locale-pt-br`, `locale-fr`, `locale-de`, `locale-ja`, `locale-zh-cn`, or `locale-ar`) and pass it to the provider: `<BloopyProvider locale="id" messages={idMessages}>`. Set the same `lang` on the `html` element.
- Do not pass English words to a component only to name it, such as `label="Loading"` on a `Spinner`. The provider already gives it a name in the app's language. Pass a prop when the words are about your app, such as `label="Saving your streak"`.
- Pass the react-day-picker locale to `Calendar` and to `DatePicker` (`calendarProps={{ locale }}`), so the month and the weekdays match.

## Accessibility

- Every icon-only control has an `aria-label`.
- Every `Input` sits in a `Field` with a `FieldLabel`.
- Every `Dialog`, `AlertDialog`, and `Sheet` has a title. A `Menu` takes its name from its trigger.
- Label groups (`RadioGroup`, `ChoiceGroup`) with `aria-labelledby` or `aria-label`.
- Pass `label` to a `Mascot` that means something, and leave it out when it is decoration.
- Do not rely on color alone. A wrong answer also shakes and says "Not quite".
- Use the `focus-ring` utility for focus. The ring shows at once. Do not give a utility that sits next to `chunky` a `transition-property`, because the last one wins and the press stops animating.

## Writing

- Write short, friendly sentences in plain English. Talk to the person as "you".
- Cheer people on without overdoing it: "Nice one!" is better than "AMAZING!!!".
- Say what went wrong and what to do next: "Enter your email to save your streak."
