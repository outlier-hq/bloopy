# @bloopy/ui

## 0.15.0

### Minor Changes

- [#119](https://github.com/outlier-hq/bloopy/pull/119) [`ec8b3b3`](https://github.com/outlier-hq/bloopy/commit/ec8b3b3741dafccf4a78bf72ee91a018ba24df00) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add three free blocks, one from each paid pack: `welcome` (Onboarding), `purchase-success` (Paywall and shop), and `streak-milestone` (Streaks and progress). `StreakWeek` no longer warns about duplicate keys when two days share a label, such as the two "T"s of a week.

### Patch Changes

- [#127](https://github.com/outlier-hq/bloopy/pull/127) [`e7b479a`](https://github.com/outlier-hq/bloopy/commit/e7b479aff2947a219079fd499ad01545a7b00a59) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update `@base-ui/react` to 1.10, `react-day-picker` to 10.0.3, `react-resizable-panels` to 4.27.6, `@tanstack/react-table` to 9.3.3, and `shiki` to 4.7. While coach marks are open, Base UI now hides the rest of the page from screen readers with `aria-hidden`.

- [#133](https://github.com/outlier-hq/bloopy/pull/133) [`7b45a63`](https://github.com/outlier-hq/bloopy/commit/7b45a63e59a6436ab990febbd17229ec69f9160c) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Keep button labels readable on hover. Filled `Button` and pressed `ToggleButton` variants now use new `--primary-hover`, `--destructive-hover`, `--success-hover`, `--warning-hover`, and `--info-hover` tokens. Each moves the fill away from its label color, so the label keeps 4.5:1 contrast or more in every theme. Primary and destructive now darken on hover instead of lightening. A custom theme that gives a fill dark text should set that role's hover token to mix toward white, as the Licorice preset does in dark mode.

- [#143](https://github.com/outlier-hq/bloopy/pull/143) [`25c7fb7`](https://github.com/outlier-hq/bloopy/commit/25c7fb727e4954b2df7150afdbb25a46769485ff) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Play a cue once when a setting of `FeedbackProvider` changes. An open toast or `Celebration`, and the purchase and streak screens, used to play their cue again. `play` from `useFeedback` now stays the same function.

- [#142](https://github.com/outlier-hq/bloopy/pull/142) [`1dd5408`](https://github.com/outlier-hq/bloopy/commit/1dd5408ce25d998c6072c352caece42537fb86c1) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Select a row in a long `DataTable` with about half the work. A change to one row no longer renders the `DataTableSelectRow` checkbox of every other row on the page again.

- [#139](https://github.com/outlier-hq/bloopy/pull/139) [`8629cb2`](https://github.com/outlier-hq/bloopy/commit/8629cb255bb3eb8f26ebff2784ec1aad1649204b) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - End the hold when an app sets `disabled` on a `HoldButton` that someone is holding. It used to keep running and call `onConfirm`.

- [#141](https://github.com/outlier-hq/bloopy/pull/141) [`d26d2e2`](https://github.com/outlier-hq/bloopy/commit/d26d2e2ba5e8031f597038cd6ca61a7f0a08581c) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Make `FileUpload` fast for hundreds of files. Adding files no longer compares each new file with every other file, and the list makes one size formatter for each unit instead of one for each row on every render.

- [#143](https://github.com/outlier-hq/bloopy/pull/143) [`25c7fb7`](https://github.com/outlier-hq/bloopy/commit/25c7fb727e4954b2df7150afdbb25a46769485ff) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Read the time in the lesson complete screen as "1 minute 1 second" to screen readers, not "1 minutes 1 seconds".

- [#143](https://github.com/outlier-hq/bloopy/pull/143) [`25c7fb7`](https://github.com/outlier-hq/bloopy/commit/25c7fb727e4954b2df7150afdbb25a46769485ff) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Make `render` work on `TabBarItem` and `CarouselPrevious`. They ignored it, so `render={<a href="/learn" />}` gave a button instead of a link.

- [#140](https://github.com/outlier-hq/bloopy/pull/140) [`fa37682`](https://github.com/outlier-hq/bloopy/commit/fa37682fdaa8b2bfc2a89bcbbc672f8efcf87387) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Make `CodeBlock` fast for code that grows, such as an answer that streams in. It now highlights only the new text and renders only the lines that changed. Before, each new piece highlighted and rendered the whole block again.

## 0.14.0

### Minor Changes

- [#78](https://github.com/outlier-hq/bloopy/pull/78) [`b4e1ebe`](https://github.com/outlier-hq/bloopy/commit/b4e1ebec801ba519afb5b7553e1c03bba94e2124) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add lint rules for apps that use Bloopy, exported as `@bloopy/ui/oxlint` with a `recommended` config. They work in Oxlint and ESLint: `bloopy/prefer-bloopy-input`, `bloopy/no-onclick-navigation`, and `bloopy/logical-sides`. Each warning names the fix. A `shadcnLint` config sets up `@shadcn/lint` for hardcoded colors and values, with Bloopy's nested corners allowed. See ADR-0011.

- [#83](https://github.com/outlier-hq/bloopy/pull/83) [`ba5f3aa`](https://github.com/outlier-hq/bloopy/commit/ba5f3aa8ee43cf9af4b49d2c9c84415c6fe2b982) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Fix bugs and accessibility gaps from a review with outside design skills:

  - `Avatar` initials keep a whole emoji or accented letter, so "🦄 Kim" shows "🦄K", not "�K". A photo has a thin outline inside its edge, so a light photo stands apart from a light card.
  - The share in a `Poll` keeps its width as it changes. `NumberStepper` shows its number in Nunito, whose digits all have one width.
  - Text that ends with an ellipsis shows in full on hover while it is cut off: `ListItemTitle`, `TopAppBarTitle`, `BreadcrumbPage`, and the label of a `SidebarItem`. The new `showCutOffText` helper (registry item `cut-off-text`) does this for your own text. A long file name in `FileUpload` cuts off before its extension, and shows in full on hover.
  - The active leaf of a `TreeView` keeps its weight, so its label no longer rewraps. The centered row of a `WheelPicker` keeps the width of the wheel.
  - `chunky` sets `touch-action: manipulation`, so two quick taps on a `Button` press it twice instead of zooming in iOS Safari.
  - A link in `Prose` changes its underline on hover only on screens that can hover.
  - In dark mode, `--muted-foreground` is lighter in every theme, so muted text reaches APCA Lc 60 on the background, the card, and `muted`.

- [#80](https://github.com/outlier-hq/bloopy/pull/80) [`f5c01f5`](https://github.com/outlier-hq/bloopy/commit/f5c01f5ca5024b30719e8484c30ba243275bbcec) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Numbers that change keep their width. Fredoka, the display font, has no tabular figures, so `tabular-nums` did nothing in it. The time in `Countdown`, the count in `NumberTicker`, `PointsCounter`, `StreakCounter`, and compact `Hearts`, and the text in `ProgressRing` now put each digit in a cell of the same width. The new `Digits` helper (registry item `digits`) does this for your own numbers. `Badge` and the `Progress` value also get `tabular-nums`.

- [#81](https://github.com/outlier-hq/bloopy/pull/81) [`d1627b7`](https://github.com/outlier-hq/bloopy/commit/d1627b7d1803f62c7c7509299b8dc8cc14969372) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Fix gestures and motion, and make three prop names match the rest of Bloopy. These are breaking changes:

  - `toast()` takes `tone` instead of `type`. The tones are `primary`, `success`, `warning`, `destructive`, `info`, and `xp`: `default` is now `primary`, and `reward` is now `xp`. `ToastType` is now `ToastTone`.
  - `Poll` takes `onValueChange` instead of `onVote`.
  - `CoachMarks` takes `onIndexChange` instead of `onStepChange`. The value is still the index from 0.

  Fixes:

  - The fill of `Progress` and `XpBar` has a 2px outline in its ink color. A bright fill, such as lemon or mint, was too close to the track to see where it ends (1.2:1). The outline has 3:1 or more in every theme (WCAG 1.4.11).
  - A `SwipeItem` row that is still springing can be caught without a jump.
  - `PullToRefresh` moves its content directly, so a pull no longer restyles every row of a long list on each move. A pull that starts while the content springs back no longer jumps.
  - With reduced motion, a toast appears in place instead of sliding in.
  - `chunky` surfaces ease their colors instead of springing them, so a hover or a switch to dark mode does not overshoot.

- [#87](https://github.com/outlier-hq/bloopy/pull/87) [`de410bd`](https://github.com/outlier-hq/bloopy/commit/de410bd40d8c704bdacf75bd4b04279704463b4e) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - A page now scrolls when a finger flicks up or down on a `Slider` or a `ColorPicker` slider. A finger on the track waits until it has moved 8px: a move along the slider starts a drag, a move across it scrolls, and a tap jumps to that spot when the finger lifts. A finger on a thumb, a mouse, and a pen work as before. The new `useSliderTouch` hook does this, and is in the registry.

- [#86](https://github.com/outlier-hq/bloopy/pull/86) [`c076a4f`](https://github.com/outlier-hq/bloopy/commit/c076a4fddf39d832fd62f5c6877f5d2beb3b4b84) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - - The knob of a `Switch` that is on takes the new `--knob-on` token, which follows `--primary-foreground`. It now stands out on the track in every theme: in Licorice's dark mode it was almost the color of the light track (1.4:1), and so was a white knob on a bright candy from the theme editor.
  - More text that ends with an ellipsis shows in full on hover while it is cut off: `SelectValue`, a `Combobox` chip, the value of `DatePicker` and `TimePicker`, `CodeBlockTitle`, the current section in a collapsed `TableOfContents`, and a `SidebarGroup` label.

### Patch Changes

- [#84](https://github.com/outlier-hq/bloopy/pull/84) [`e0b93dd`](https://github.com/outlier-hq/bloopy/commit/e0b93dd586ae1bbf979bb66c1fe4b578377b895b) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Calm the motion that should not bounce:

  - A hover or an arrow-key highlight no longer springs past its color. Menu items, rows, tabs, dots, and about 20 other flat controls use the new `transition-spring` utility. It springs the squish and eases colors and opacity. `chunky` now eases its colors with the same curve, `--smooth`.
  - The command palette fades in and out quickly, instead of growing from 90%.
  - The selected day in `Calendar` and `DatePicker`, and a `ComboboxChip`, pop when someone picks them, not when they first appear with a value.
  - Every overlay leaves the same way, with `--smooth`. Popovers and tooltips no longer spring out. A sheet's backdrop fades as long as the sheet slides.
  - Close and clear buttons press with the press tokens: they shrink fast and spring back.
  - `NumberTicker` writes each frame to the page instead of rendering with React on each frame.

## 0.13.0

### Minor Changes

- [#73](https://github.com/outlier-hq/bloopy/pull/73) [`a1960db`](https://github.com/outlier-hq/bloopy/commit/a1960db5ade407091f53471c5262bcf91d88c40f) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Link, Indicator, Skip link, Timeline, Stat, and Points counter, and safe-area utilities.

  - `Link` is a link inside text, with tones, a router `render`, and an `external` mode that opens a new tab and tells screen readers. `Prose` links get the same thicker underline on hover.
  - `Indicator` puts a dot or a count on the corner of a tab, an icon button, or an avatar. It caps at 99+, hides at 0, and pops when the count changes.
  - `SkipLink` is a "Skip to content" link that keyboard users reach first. It moves focus to `#main`.
  - `Timeline` shows dated events in order, with done, current, and upcoming states, vertical or horizontal.
  - `Stat` and `StatGroup` show a number with a label, an icon, and a change such as "+12% this week".
  - `PointsCounter` shows gems, coins, or another currency with an icon. The icon pops and the number counts up when it changes.
  - The theme adds safe-area utilities, such as `pt-safe`, `pb-safe-offset-4`, `ps-safe`, and `inset-safe`, and the `--safe-top`, `--safe-bottom`, `--safe-start`, and `--safe-end` variables. Start and end follow the reading direction.
  - New words in every language pack: `indicator`, `link`, `pointsCounter`, `skipLink`, `stat`, and `timeline`.

- [#74](https://github.com/outlier-hq/bloopy/pull/74) [`22a4934`](https://github.com/outlier-hq/bloopy/commit/22a4934d3efc0ea46daa5c5deec71b5707fc146e) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the time picker, the date field, a range on the date picker, and a character count.

  - `TimePicker` picks a time of day, such as a daily reminder, on hour and minute wheels. It adds an AM and PM wheel where the language uses a 12-hour clock, takes a `minuteStep`, and opens in a popover on a desktop and a bottom sheet on a phone. The value is `HH:mm`.
  - `DateField` types a date that people know by heart, such as a birthday, in three number boxes in the order of their language. It moves on when a box is full, checks for a real date and for `min` and `max`, and works with `Field` and `Form`.
  - `DatePicker` takes `mode="range"` for a first and a last day, with two months side by side on a desktop, the range on the trigger in the reader's language, and optional `presets`. The single-date API does not change.
  - `FieldCount` shows "12/140" for an `Input` or a `Textarea` with a `maxLength`. It turns the warning color near the limit and the destructive color past it, and tells screen readers the count only near the limit, after typing pauses.
  - New words in every language pack: `dateField`, `fieldCount`, `timePicker`, and range words in `datePicker`.

- [#77](https://github.com/outlier-hq/bloopy/pull/77) [`9253ee2`](https://github.com/outlier-hq/bloopy/commit/9253ee223dd13d882af87871e63a5a16c9a397d0) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Make Bloopy ready for server components, and add one provider and a loading button.

  - Every file that uses hooks, context, event handlers, or browser APIs starts with `"use client"`, so a Next.js App Router page can render Bloopy components. Language packs start with it too, because their words include functions.
  - Every part that renders its own element takes `render`, built on Base UI's `useRender`, so `<Card render={<a href="/lesson" />}>` renders a link. This adds `render` to the parts of `Card`, `Alert`, `Badge`, `Kbd`, `EmptyState`, `Table`, `List`, `Leaderboard`, `Breadcrumb`, `Pagination`, `Sidebar`, `TopAppBar`, `Carousel`, `CodeBlock`, `FileUpload`, and more.
  - `BloopyProvider` sets the reading direction, the language, sound and haptics, and the nonce of a Content Security Policy in one place. It wraps `DirectionProvider`, `LocaleProvider`, `FeedbackProvider`, and Base UI's `CSPProvider`, which Bloopy now also exports. It ships as the `provider` registry item.
  - `Button` and `IconButton` take `loading`. The button shows a spinner without changing its width, sets `aria-busy`, keeps focus, and ignores presses. `loadingLabel` names it for screen readers, and the new `button.loading` message translates it in every language pack.

## 0.12.0

### Minor Changes

- [#71](https://github.com/outlier-hq/bloopy/pull/71) [`4816d0a`](https://github.com/outlier-hq/bloopy/commit/4816d0a86964b1886bb8580151e7e27c503c4a3d) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add `FileUpload`, `ColorPicker`, `ColorSwatch`, and `Poll`.

  - `FileUpload` is a real file input opened by a big button, with drag and drop on a desktop as an extra. It checks the type, the size, and the count, says why a file was not added through the field, and lists the files with thumbnails, a progress bar that your app drives, and remove buttons.
  - `ColorPicker` shows the palette colors as chunky round swatches that follow the theme, with optional hue, saturation, and lightness sliders and a hex field. Its value is a hex code. `ColorSwatch` shows a picked color.
  - `Poll` lets people vote with one tap, then fills a bar for each option to its share with a spring, with the percentage, the count, and a check on their own vote. Screen readers hear the results once.

- [#66](https://github.com/outlier-hq/bloopy/pull/66) [`41268c4`](https://github.com/outlier-hq/bloopy/commit/41268c427a103d04d750ee05f06e49fa40193f35) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add `HoldButton`, a button that people press and hold to confirm; `SlideToConfirm`, a thumb that people drag across a track to confirm; and `WheelPicker`, with `WheelPickerItem` and `WheelPickerGroup`, a phone-style wheel for a time, an age, or a quantity.

- [#67](https://github.com/outlier-hq/bloopy/pull/67) [`89556f1`](https://github.com/outlier-hq/bloopy/commit/89556f1504ded4094a125511d8d55b9ae88e45d1) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add five components for content pages:

  - `Heading`, `Text`, and `Prose` in `typography`. `Heading` sets its element from `level` and its look from `size`. `Text` takes a size and a tone. `Prose` styles rendered Markdown or CMS HTML in the Bloopy look, without `@tailwindcss/typography`.
  - `AspectRatio`, a box that keeps its shape, for pictures, video, and lesson thumbnails.
  - `TableOfContents`, links to the headings of a page with the current section marked as people scroll, and `useHeadings` to read the headings from rendered content. It is a list on a desktop and a collapsed "On this page" on a phone.
  - `TreeView`, a nested list of disclosures built on Base UI Collapsible, for course outlines, file lists, and docs navigation.
  - `InfiniteScroll`, which loads the next page as people scroll near the end of a list, with a Load more button for the keyboard and screen readers.

- [#69](https://github.com/outlier-hq/bloopy/pull/69) [`e9f4e07`](https://github.com/outlier-hq/bloopy/commit/e9f4e0739f1b28852423ce0209c1aeda851eac53) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add `LocaleProvider`, `useLocale`, and language packs for Indonesian, Spanish, Brazilian Portuguese, French, German, Japanese, Simplified Chinese, and Arabic. Every word that a component shows or says now comes from `Messages`, and `locale` sets the number and date formats. Without a provider, components speak English as before, and props still win over the pack.

- [#68](https://github.com/outlier-hq/bloopy/pull/68) [`5c32879`](https://github.com/outlier-hq/bloopy/commit/5c32879f73c6586b79dd57d143ac463a33fb02cf) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Autocomplete, Native select, Toggle group, Button group, and Copy button. Autocomplete suggests values for free text, such as a city or a username, and reuses the Combobox parts. Native select styles the browser's own `select` like the Select trigger and works with `Field` and `Form`. Toggle group holds chunky toggle buttons with one or many on, in a row or a column. Button group joins buttons into one bar, such as Previous and Next or a split button with a menu. Copy button copies a value, says "Copied" to screen readers, plays the success cue, and shows a clear state when the browser blocks the clipboard. `useCopyToClipboard` is exported for your own controls. `CodeBlockCopyButton` is now a Copy button, so it also says when a copy fails.

## 0.11.0

### Minor Changes

- [#57](https://github.com/outlier-hq/bloopy/pull/57) [`4e2892e`](https://github.com/outlier-hq/bloopy/commit/4e2892e91f6d786f36d658085dddee1813ef00c4) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Make prop names consistent before 1.0. These are breaking changes:

  - `PaginationLink` takes `active` instead of `isActive`.
  - `Achievement` and `AchievementBadge` take `color` instead of `tone`, and `AchievementTone` is now `AchievementColor`. `LessonComplete` takes `achievement.color`.
  - The `toast` type `error` is now `destructive`, and there is a new `warning` type.
  - The `SwipeAction` variant `muted` is now `neutral`, and it is the default.

  A new test checks the naming rules in "Name the props" in `docs/engineering/adding-a-component.md`.

### Patch Changes

- [#59](https://github.com/outlier-hq/bloopy/pull/59) [`3b0b79a`](https://github.com/outlier-hq/bloopy/commit/3b0b79a30f9a9f746cef2f6d9936ca766147766b) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - `Calendar` names each day with the number people see, such as "Sunday, November 29, 2026" instead of "Sunday, November 29th, 2026", so voice control can match it (WCAG 2.5.3, Label in Name). Pass `labels.labelDayButton` to use your own names.

- [#62](https://github.com/outlier-hq/bloopy/pull/62) [`9db4421`](https://github.com/outlier-hq/bloopy/commit/9db442183a229a842f1fe60f887439dfe7bde697) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - `CarouselContent`, the scroll area of `PullToRefresh`, and the results of `LessonComplete` take keyboard focus, so people can scroll them with the arrow keys in Safari too. Safari does not let the keyboard scroll an area that has nothing focusable in it.

- [#62](https://github.com/outlier-hq/bloopy/pull/62) [`9db4421`](https://github.com/outlier-hq/bloopy/commit/9db442183a229a842f1fe60f887439dfe7bde697) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Registry items name each npm dependency with the version range Bloopy is built and tested with, such as `recharts@^3.11.3`, so the shadcn CLI no longer installs a new major version that could break the component.

## 0.10.0

### Minor Changes

- [#55](https://github.com/outlier-hq/bloopy/pull/55) [`61a2906`](https://github.com/outlier-hq/bloopy/commit/61a2906624017d174832f15d4a965fa687f1ec69) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add `Chart`, built on Recharts 3 (ADR-0006). `ChartContainer` takes a shadcn-style `config` of series names and colors, and `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, and `ChartLegendContent` work as in shadcn/ui. `ChartBar`, `ChartLine`, `ChartArea`, `ChartXAxis`, and `ChartYAxis` add the Bloopy look: candy bars on a darker edge, thick round lines, and axes that mirror right to left. The theme adds five chart colors, `--chart-1` to `--chart-5`, with 3:1 contrast in light and dark mode.

- [#53](https://github.com/outlier-hq/bloopy/pull/53) [`532a067`](https://github.com/outlier-hq/bloopy/commit/532a06765b6ad831b3f1116cae7844306c1fbc15) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add `CodeBlock`: code in a raised card, highlighted by Shiki with the candy inks, so the colors follow dark mode and every theme preset. It has `CodeBlockHeader`, `CodeBlockTitle`, `CodeBlockLanguage`, a pressable `CodeBlockCopyButton` that plays a cue and announces "Copied", and `CodeBlockContent` with optional line numbers and marked lines. It highlights 20 languages, including Python, HTML, CSS, SQL, and shell, and loads each grammar on first use. The code shows as plain text until then, and always reads left to right. See ADR-0007.

- [#52](https://github.com/outlier-hq/bloopy/pull/52) [`80fa0e7`](https://github.com/outlier-hq/bloopy/commit/80fa0e733c461fe04f3871e83dd1ee6bcb7a7d1a) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Data table, on TanStack Table v9 (`@tanstack/react-table`). `useDataTable` makes the table, and composable parts show it: `DataTable`, `DataTableToolbar`, `DataTableSearch`, `DataTableColumnToggle`, `DataTableContent`, `DataTableSelectAll`, `DataTableSelectRow`, `DataTableFooter`, `DataTableSelectionCount`, and `DataTablePagination`. Headers press to sort and set `aria-sort`, the column list is a popover on a desktop and a sheet on a phone, and the pagination is `Pagination` wired to the table. The `data-table` registry item installs `@tanstack/react-table`.

- [#54](https://github.com/outlier-hq/bloopy/pull/54) [`2dcd5f5`](https://github.com/outlier-hq/bloopy/commit/2dcd5f52a534971d4ed6b705e7c87d2b6545450e) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add resizable panels: `ResizablePanelGroup`, `ResizablePanel`, and `ResizableHandle`, built on react-resizable-panels 4 (ADR-0008). Panels sit side by side or stacked, and people resize them by dragging the line between them or with the arrow keys. `withHandle` adds a chunky grip that sinks while it is dragged. The handle has a 44px hit area on touch screens. In right-to-left text, the first panel sits at the start side, and the arrow keys and drags move the handle the way they point.

## 0.9.0

### Minor Changes

- [#50](https://github.com/outlier-hq/bloopy/pull/50) [`75619d0`](https://github.com/outlier-hq/bloopy/commit/75619d0bfba8cbf6b46ef7012e8ec750cd343b75) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add five theme presets as `registry:theme` items: Blueberry, Lagoon, Licorice, Sorbet, and Toffee (`theme-blueberry`, `theme-lagoon`, and so on). They install on top of the Bloopy theme. The site gets a theme editor at `/themes`: pick a preset, make any candy the primary color, tune the roundness and press depth, and copy the CSS.

## 0.8.0

### Minor Changes

- [#48](https://github.com/outlier-hq/bloopy/pull/48) [`9ccde36`](https://github.com/outlier-hq/bloopy/commit/9ccde3627e3bb7e3dcc02794ff41a26fc1a53d22) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Table, Pagination, Toolbar, Preview card, Scroll area, Meter, Collapsible, and Separator. `MenuSeparator` now builds on `Separator`, with no change in how it looks.

- [#49](https://github.com/outlier-hq/bloopy/pull/49) [`5be946f`](https://github.com/outlier-hq/bloopy/commit/5be946f464f0b979d1f25acc0f0ee0fd631894ab) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the desktop navigation parts. `Sidebar` is a side panel that collapses to icons on a wide screen and slides in from the start side as a sheet on a phone. `CommandPalette` searches for any action, with groups, an empty state, and keyboard hints, in a dialog on a desktop and a bottom sheet on a phone. `NavigationMenu` gives a site header pressable triggers and springy panels of links. `Menubar` and `ContextMenu` open menus with the look of `Menu`, and a long press opens a context menu on a touch screen. `Breadcrumb` shows the trail of pages, with a menu for a long middle and separators that mirror right to left. `Kbd` and `KbdGroup` show keys and shortcuts. `menu.tsx` now exports `MenuDropdown` and `menuPopupStyles`, which the new menus share.

- [#45](https://github.com/outlier-hq/bloopy/pull/45) [`c4cb387`](https://github.com/outlier-hq/bloopy/commit/c4cb3879955176ad5d6ddda8061612e270e6fdba) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add `InputGroup`, with `PasswordInput` (a "Show" button) and `SearchInput` (a clear button and Escape to clear), plus `Form`, `Fieldset`, and `CheckboxGroup` with a "Select all" box. A new forms guide shows them with React Hook Form and TanStack Form.

- [#46](https://github.com/outlier-hq/bloopy/pull/46) [`815b51b`](https://github.com/outlier-hq/bloopy/commit/815b51b3dafe6470b705f638485af365b5066bb2) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the lesson kit. `Alert` shows a message inside a screen, such as "You are offline", in the info, success, warning, and destructive tones, with an icon or Bloop and an action. `AvatarGroup` stacks avatars with a ring and a "+N" count, and reads as one sentence to screen readers. `SpeechBubble` lets Bloop or a tutor speak, with a tail that points at the speaker and mirrors right to left. `AnswerFeedback` is the panel that slides up after "Check" in a lesson: right or wrong, why, and "Continue". It plays the success or error cue, moves focus to "Continue", and keeps clear of the home indicator. `Leaderboard` ranks people by XP in an ordered `List`, with medals for the top three, the current person highlighted, and promotion and demotion zones. `List` takes a `render` prop, so it can be an `ol`, and `Avatar` takes its size from an `AvatarGroup`.

## 0.7.0

### Minor Changes

- [#42](https://github.com/outlier-hq/bloopy/pull/42) [`a3d1cb8`](https://github.com/outlier-hq/bloopy/commit/a3d1cb88ac4a24c6013e1e523df62373cacd374f) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add `Carousel`, slides that people swipe with native scroll snap, with dots, next and previous buttons, and `useCarousel` for controls of your own. Add `CoachMarks`, a short tour that dims the screen around each target and explains it in a bubble, with Next, Back, and Skip. `Popover` now exports `PopoverArrow` and `popoverPopupStyles`, which coach marks share.

- [#43](https://github.com/outlier-hq/bloopy/pull/43) [`6e9b988`](https://github.com/outlier-hq/bloopy/commit/6e9b9884975d22c1302f0b5f56bd1fb5e66d21c4) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add `Rating`, stars or any icon that people press to rate, built on a radio group. Each star sinks into its edge, and a read-only mode shows an average with part of a star filled. Add `Countdown`, a timer for a timed quiz or an offer, as a ring that drains or as text. The app owns the clock, the countdown turns yellow as time runs out, ticks in the last seconds, and tells screen readers the time at set points.

## 0.6.0

### Minor Changes

- [#37](https://github.com/outlier-hq/bloopy/pull/37) [`c9e1bc9`](https://github.com/outlier-hq/bloopy/commit/c9e1bc939161877e8388f4cd26ad4f385dd59746) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add `TopAppBar`, the bar at the top of a phone screen with a back button, a title, and actions. It shows an edge once content scrolls under it. Add `Fab`, a floating action button for the main action of a screen, with an optional label and `--fab-offset` to lift it above a tab bar. The Menu page gains an action sheet example.

## 0.5.0

### Minor Changes

- [#33](https://github.com/outlier-hq/bloopy/pull/33) [`357ebe0`](https://github.com/outlier-hq/bloopy/commit/357ebe02a60b5d18c123d565f3641f4cab9c0538) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add List, Swipe actions, and Pull to refresh, the first gestures in Bloopy.

  - **List**: `List`, `ListItem`, `ListItemButton`, `ListItemLink`, `ListItemStart`, `ListItemContent`, `ListItemTitle`, `ListItemDescription`, and `ListItemEnd`. Chunky rows for an inbox, a list of lessons, or settings. `variant="grouped"` puts the rows in one card, and a pressed row tints and its content sinks a little. `variant="separate"` makes each row a chunky tile that sinks into its edge. Rows are at least 64px tall.
  - **Swipe actions**: `SwipeItem`, `SwipeItemContent`, `SwipeActions`, and `SwipeAction`. Swipe a list row toward the start to show its `end` actions, or toward the end to show its `start` actions. Both mirror right to left. The row follows the finger, resists past its actions, and springs to the nearest rest point, with the speed of a flick taken into account. A tick plays at the point where the row opens. A vertical move scrolls as usual. The actions are buttons in the tab order: focusing one opens its side, Escape closes the row, and screen readers read the actions next to the row. One row stays open at a time in a `List`.
  - **Pull to refresh**: `PullToRefresh`. A scroll area that people pull down from the top to load new content. A ring fills to the threshold, a tick plays, and a release springs the content to a spinner while `onRefresh` runs, then a pop plays. It uses `overscroll-behavior: contain` and cancels the touch while pulling, so the browser's own pull to refresh does not run as well. Keyboard and screen reader users get a Refresh button that shows on focus, `aria-busy`, and a live region. With reduced motion, the content stays still and the indicator shows in place.
  - **Docs**: `docs/design/gestures.md` records the gesture design: thresholds, springs, cancelling, and scrolling.

- [#31](https://github.com/outlier-hq/bloopy/pull/31) [`c00b188`](https://github.com/outlier-hq/bloopy/commit/c00b188cb953eb7c244e5ee5b472eb2d03df7a1c) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Combobox.

  - **Combobox**: an input that filters a long list as people type, such as a list of countries. The input sits in the same soft well as `Input`, with a clear button and a chunky chevron that sinks when pressed. The list is a raised card of big 48px options, with a check mark that pops in and a friendly message when nothing matches. It stays a dropdown on phones, because the on-screen keyboard leaves no room for a sheet. Parts: `Combobox`, `ComboboxInput`, `ComboboxContent`, `ComboboxList`, `ComboboxItem`, `ComboboxEmpty`, `ComboboxGroup`, `ComboboxGroupLabel`, `ComboboxCollection`, and `ComboboxSeparator`. Pass `multiple` and use `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, and `ComboboxValue` to pick several options, shown as chips that pop in. It plays a pop when the value changes. Built on Base UI Combobox.

- [#32](https://github.com/outlier-hq/bloopy/pull/32) [`bd11abe`](https://github.com/outlier-hq/bloopy/commit/bd11abe8220d5ab1f2f66e3ecd86ae9c2a1b6b98) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Calendar and Date picker.

  - **Calendar**: `Calendar`. A month of big round 44px days, built on DayPicker (`react-day-picker` 10), which gives the grid its keyboard support and screen reader names. Each day sinks when pressed and plays the pop cue. The picked day pops up as a raised primary bubble, and today has a soft tint. The month buttons are chunky and sink when pressed, and the month name uses the display font. It supports `mode="single"`, `"multiple"`, and `"range"`, with a soft band behind a range. It reads the direction from `DirectionProvider`, so the arrows and the arrow keys mirror in right-to-left text. With reduced motion, the picked day appears without the pop.
  - **Date picker**: `DatePicker`. A field in the same soft well as `Select`, with a chunky calendar button. It opens the calendar in a popover on a desktop and in a bottom sheet with a title on a phone. Pass `sheet` to choose the look yourself. Picking a day closes the calendar and plays the pop cue (`cue={false}` turns it off). It takes `value`, `defaultValue`, and `onValueChange`, a `placeholder`, `disabled`, `locale` and `formatOptions` for `Intl.DateTimeFormat`, `calendarProps`, and a `name` that submits the date as `YYYY-MM-DD`. In a `Field`, `FieldLabel` names it, and screen readers hear the label and the date.
  - **useSheetQuery**: the phone check that `Menu` uses is now a shared hook, `useSheetQuery` (registry item `use-sheet-query`). Menu works as before.
  - **Dependency**: the `calendar` registry item installs `react-day-picker`. See ADR-0004.

## 0.4.0

### Minor Changes

- [#28](https://github.com/outlier-hq/bloopy/pull/28) [`c98201d`](https://github.com/outlier-hq/bloopy/commit/c98201dccda4322fac8521f773fc231322ea7fbd) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the first block, `lesson-complete`, and right-to-left support.

  - **Lesson complete block**: a whole screen for the end of a lesson, built only from Bloopy components. Bloop cheers, confetti bursts, XP, accuracy, and time count up, the XP bar fills, the streak grows by a day, and a big Continue button waits at the bottom. It fills the screen and keeps clear of the notch and the home indicator. Install it with `npx shadcn@latest add https://outlier-hq.github.io/bloopy/r/lesson-complete.json`. It lands in `components/lesson-complete.tsx`. It is the first `registry:block` item, and it is free. `bloopy.json` does not include blocks.
  - **Right to left**: a new `DirectionProvider` and `useDirection` (registry item `direction`) tell Base UI the reading direction, so arrow keys move sliders, tabs, and radios the right way. Set `dir="rtl"` on the `html` element as well.
  - **Mirrored components**: Progress and XpBar fill from the right, the Switch thumb turns on to the left, and the Dialog close button, Select, Accordion, Choice, Toast, and the locked AchievementBadge use logical sides. Tooltip and Popover arrows support `side="inline-start"` and `side="inline-end"`. The "+10 XP" chip keeps its order. Tabs and SegmentedControl move their pill again when the direction changes.

- [#26](https://github.com/outlier-hq/bloopy/pull/26) [`8e4f344`](https://github.com/outlier-hq/bloopy/commit/8e4f34401efac6d51dab44b8669ea9171be928d3) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add OTP field, Chip, Toggle button, Skeleton, and Spinner.

  - **OTP field**: `OtpField`, `OtpFieldSlot`, and `OtpFieldSeparator`. Big slots for a one-time sign-in code, built on Base UI OTP Field. It fills from a paste or from the code the phone suggests (`autocomplete="one-time-code"`). Slots use 24px text, so iOS does not zoom in. The focused slot lifts, and the row shakes when its `Field` is invalid. With reduced motion, it does not shake or lift. Slots after the first are named "Character 2 of 6" and so on.
  - **Chip**: `Chip` and `ChipGroup`. Pressable pills for picking any number of options, such as topics, built on Base UI Toggle and Toggle Group. Each chip sinks when pressed. When it is on, it turns the primary tint and its plus turns into a check mark.
  - **Toggle button**: `ToggleButton`. A chunky button that stays on or off, such as a favorite, built on Base UI Toggle. It takes the `Button` sizes and a `tone` for its on fill, and an outline icon inside it fills in when it is on.
  - **Skeleton**: `Skeleton`. A soft block that stands in for content while it loads. It breathes with opacity only and stays still with reduced motion.
  - **Spinner**: `Spinner`. Three candy dots that hop in turn, in an `output` with the `status` role and a visually hidden label. With reduced motion, the dots fade in turn instead of hopping.
  - **Tokens**: new `animate-hop` and `animate-breathe` loops. Set `--animate-delay` on an element to start one later.

- [#27](https://github.com/outlier-hq/bloopy/pull/27) [`84a663c`](https://github.com/outlier-hq/bloopy/commit/84a663ca60f84f4db8472612196087ca3e6c3200) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Alert dialog and Menu.

  - **Alert dialog**: asks people to confirm an action they cannot undo, such as "Quit the lesson? You'll lose your progress." It reuses the card, backdrop, and spring of `Dialog`, has no close button, and does not close on a backdrop tap. Built on Base UI Alert Dialog.
  - **Menu**: a list of big pressable actions behind a button. It drops down from its trigger on a desktop and slides up as a bottom sheet on a phone, from the same parts: `Menu`, `MenuTrigger`, `MenuContent`, `MenuItem`, `MenuSeparator`, `MenuGroup`, and `MenuGroupLabel`. Pass `sheet` to choose the look yourself. Items sink when pressed, play the press cue, and take a `destructive` variant. Built on Base UI Menu and, on phones, on `Sheet`.

- [#25](https://github.com/outlier-hq/bloopy/pull/25) [`4fd7243`](https://github.com/outlier-hq/bloopy/commit/4fd72435f0d1cb7c5b37f7ec800838a8824cddc1) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Progress ring, Hearts, and Steps.

  - **Progress ring**: a chunky ring for a daily goal, with an icon or a count in the middle. The fill springs around the ring. When the ring fills on screen, the middle bumps, the success cue plays, and screen readers hear "Goal complete". It has the `progressbar` role.
  - **Hearts**: lives as plump candy hearts, in a row or as one heart and a count for a top bar. A lost heart pops off, the row shakes, and the error cue plays. A life that comes back pops in. It has the `meter` role, with a value such as "3 of 5 lives". `Heart` is the icon alone.
  - **Steps**: progress through a short flow, such as onboarding, as segments that fill or dots that grow. It is a list, and the current step has `aria-current="step"`. It runs and fills from the right in right-to-left text.
  - **Tokens**: a new `heart` reward role (cherry) with `-foreground`, `-edge`, `-soft`, and `-ink` steps, and a `pop-out` animation for a lost heart.

## 0.3.0

### Minor Changes

- [#21](https://github.com/outlier-hq/bloopy/pull/21) [`f6b446e`](https://github.com/outlier-hq/bloopy/commit/f6b446ece8140bb59c6f151b745dc493d5d3b858) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Fix the press animation, and polish touch targets, contrast, and motion after a UI audit.

  - **Press animation**: `focus-ring` no longer sets `transition-property`. It replaced the press transition of `chunky`, so Button, IconButton, Checkbox, Radio, Choice, AccordionTrigger, and the NumberStepper buttons sank and sprang back with no animation. The focus ring now shows at once.
  - **Touch targets**: a new `hit-area` utility grows the hit area of a small control to 44px on touch screens (40px with a mouse) without changing its look. Button sizes `sm` and `icon-sm`, Checkbox, Radio, Switch, Tabs, and the close buttons of Dialog and Toast use it. The Slider control is 44px tall.
  - **Press cue on touch**: `usePress` plays the cue when a finger lifts, so a touch that turns into a scroll stays silent. It takes an optional `attribute`, which Segment uses to set `data-held`.
  - **Layout**: a `block` Button can now shrink, so two of them share a row in `DialogFooter` instead of spilling out of the dialog. StreakWeek is a seven-column grid and fits a 390px phone.
  - **Contrast**: `--ring` is solid (3:1 or more on every surface), `--input` has 3:1 contrast, and dark grape and cherry are deeper so white text has 4.5:1. Placeholders use `muted-foreground` at full strength. Checkbox, Radio, and a Switch that is off use the `--input` edge. Text boxes keep a soft focus halo made from `--ring`.
  - **Motion**: Dialog, Select, Popover, and Tooltip start at 90% scale with the soft spring. Moving between tooltips shows the next one at once. Toasts leave faster than they arrive. Progress, XpBar, and the Switch thumb animate with `translate` and `scale` instead of `width`. Sheets use the new `--duration-sheet` and `--duration-sheet-exit` tokens, and progress fills use `--duration-fill`. Reduced motion makes all three instant.
  - **Rewards**: StreakCounter wiggles only when the count changes, and AchievementBadge pops only when it unlocks on screen, not each time they appear. XpBar announces each gain from a live region that stays in the page.
  - **Shape and type**: Card and Dialog corners nest around the controls inside them. Dialog, Sheet, Card, Popover, Toast, and Celebration titles use `text-wrap: balance`, and their descriptions use `pretty`.

## 0.2.0

### Minor Changes

- [#18](https://github.com/outlier-hq/bloopy/pull/18) [`bb0ed5e`](https://github.com/outlier-hq/bloopy/commit/bb0ed5e4768f0c933ed4c34c5dc04f7228654ae4) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add Accordion, Empty state, and Number ticker, and add snap points to Sheet.

  - **Accordion**: chunky headers that sink when pressed, a chevron that flips with a spring, and panels that animate their height. Built on Base UI Accordion.
  - **Empty state**: Bloop, a title, a description, and an actions slot for a screen with nothing in it yet. Pass children to `EmptyStateArt` to replace the mascot.
  - **Number ticker**: a number that counts up or down to its value and bumps, for XP, coins, and streaks. It formats with `Intl.NumberFormat`, ticks when feedback is on, jumps with reduced motion, and gives screen readers only the final value.
  - **Sheet snap points**: pass `snapPoints`, `snapPoint`, and `onSnapPointChange` to `Sheet`. `SheetContent` now composes the snap offset with the swipe and its overshoot bleed. Its content scrolls under the grab handle, so people can always drag the sheet by its top. With snap points, the content scrolls only at the top snap point (`1`).
  - **Sheet backdrop**: while people swipe, the backdrop now fades only to 40%, and it stays dimmed at a lower snap point, because the sheet is still modal there. Closing still fades it out fully.

- [#15](https://github.com/outlier-hq/bloopy/pull/15) [`c087f32`](https://github.com/outlier-hq/bloopy/commit/c087f32290886a85bacfbe1195f589485cb917cc) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add four form controls:

  - `Select`: a soft well with a chunky chevron that opens a raised list of big options. A check mark pops in next to the chosen one.
  - `Textarea`: a text box for longer answers in the same well as `Input`. It ships in the `field` item and grows as you type.
  - `NumberStepper`: a number with big round minus and plus buttons that sink when pressed and tick at each step. The buttons turn gray at `min` and `max`.
  - `SegmentedControl` and `Segment`: a pill of segments where one is always chosen, with a bubble that springs to it.

### Patch Changes

- [#16](https://github.com/outlier-hq/bloopy/pull/16) [`226a354`](https://github.com/outlier-hq/bloopy/commit/226a3544d83071399b4acfc0bcdc2cdc4d3b0886) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Respect reduced motion in every animation. With reduced motion, field errors and wrong choices no longer shake, the streak flame no longer wiggles or bumps, and the +XP chip fades in place instead of floating up.

## 0.1.0

### Minor Changes

- [#4](https://github.com/outlier-hq/bloopy/pull/4) [`9a07b58`](https://github.com/outlier-hq/bloopy/commit/9a07b582adc047b2b63a42a6235a521291917819) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add surfaces and overlays: `Card`, `ChoiceGroup` and `Choice` (answer tiles with correct and incorrect states), `Badge`, `Avatar`, `Progress`, `Tabs`, `Dialog`, `Sheet` (a swipeable bottom sheet), `Toaster` and `toast`, `Tooltip`, `Popover`, and `TabBar` for mobile navigation.

- [#1](https://github.com/outlier-hq/bloopy/pull/1) [`c7f8b6a`](https://github.com/outlier-hq/bloopy/commit/c7f8b6a6e6efd0795ce99811f918b18349767c7c) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the candy design system: light and dark tokens, press depth, springs, and the `chunky` utility. The Button gets variants, sizes, and a spring press. Add `IconButton`, `FeedbackProvider` for opt-in sound and haptics, and the `usePress` hook.

- [#3](https://github.com/outlier-hq/bloopy/pull/3) [`f89efaa`](https://github.com/outlier-hq/bloopy/commit/f89efaaabcafe2e2181bdcc6f9961925173bbb0b) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add form controls: `Field` (with `FieldLabel`, `FieldDescription`, and `FieldError`), `Input`, `Checkbox`, `RadioGroup` and `Radio`, `Switch`, and `Slider`. Each one presses, springs, and plays an optional cue. Add the `knob` and `shake` tokens.

- [#6](https://github.com/outlier-hq/bloopy/pull/6) [`c242334`](https://github.com/outlier-hq/bloopy/commit/c242334ca200cdfd46f7329101b7133531f86ad6) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Ship Bloopy as a shadcn registry. `registry.ts` lists each item, and the site builds `r/<name>.json` from the source, with shadcn import aliases, dependencies, and the theme as `cssVars`.

- [#5](https://github.com/outlier-hq/bloopy/pull/5) [`15acb1c`](https://github.com/outlier-hq/bloopy/commit/15acb1cdf12b919d207616afbd54632845997a96) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - Add the reward kit: `XpBar` (springs forward and floats a "+XP" chip), `StreakCounter`, `StreakWeek`, and `Flame`, `AchievementBadge` and `Achievement`, `Celebration` for big wins, `confetti()`, and `Mascot`, the Bloop blob with five moods.

### Patch Changes

- [#7](https://github.com/outlier-hq/bloopy/pull/7) [`18a7650`](https://github.com/outlier-hq/bloopy/commit/18a76507a07dc3c436c109b6d757d40b3b597dad) Thanks [@ahargunyllib](https://github.com/ahargunyllib)! - `Slider` is now generic, so `onValueChange` gives a `number` when you pass a number. A disabled `Choice` with a `status` no longer fades, so a checked answer stays easy to read.
