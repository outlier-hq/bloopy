---
title: Product brief
status: approved
owner: Founder
updated: 2026-12-20
---

# Product brief

## One line

Bloopy is a tactile React component library: **UI that feels good to press.**

## Why it exists

- It is an open-source project for an OSS program application.
- It is a design playground.
- It can become the UI layer of a future Outlier product. The product is not yet decided.

Wide adoption is not a goal. Quality and a clear, demoable idea are the goals.

## Style

Keywords: gamified, cartoonish, chunky, playful, soft, friendly, bubbly.

References:

- **Duolingo.** Thick bottom edges, a press that sinks the control, bright colors, round shapes, and rewards. Take the principles. Do not copy the shapes, colors, or characters.
- **1st Pouf.** Puffy, pastel, soft 3D surfaces.

## Audience and verticals

- Mobile apps and playful consumer web products come first.
- Desktop and dashboard parts are welcome too, such as a table, a sidebar, or a command palette, in the same playful style (founder, 2026-12-09). Bloopy is not a formal admin kit.
- Market: global.

Outlier records Bloopy in its company product registry: lifecycle stage `development`, strategic priority `medium` (founder, 2026-12-09).

## The gap

Research on 2026-12-09 found many playful shadcn-style libraries, each with a look: neobrutalism (NeoBrutalism, formerly RetroUI, and BoldKit), pixel (8bitcn), claymorphism (1st Pouf), paper (Looseleaf), and motion effects (Animate UI, Cult UI, Kokonut UI). No complete library was found that has:

1. A tactile press feel in every component, not only buttons.
2. Reward components: streaks, XP and progress bars, level-up toasts, and celebrations.
3. Mobile-first defaults: bottom sheets, tab bars, swipe actions, safe areas, and large touch targets.
4. Optional sound and haptics per component.

## Technical direction

| Topic | Decision |
| --- | --- |
| Primitives | Base UI (`@base-ui/react`) |
| Styling | Tailwind CSS v4 with design tokens |
| Platform | React first. React Native and other targets are possible later. Keep tokens independent of the platform. |
| Distribution | A shadcn registry, served from the site. An npm package ships at v1 (founder, 2026-12-09). See [distribution](../engineering/distribution.md). |
| AI agents | The shadcn MCP server, `llms.txt`, [`DESIGN.md`](../../DESIGN.md), the `bloopy` agent skill, and lint rules for apps ([ADR-0011](../engineering/decision-records/0011-ship-lint-rules-for-apps-that-use-bloopy.md)), so agents keep the style. |
| Hosting | GitHub Pages until v1. Cloudflare with Alchemy and Infisical, and a custom domain, at v1 (founder, 2026-12-09). |

## v0.1 scope

Shipped in v0.1:

- **Design system:** the candy palette, role tokens, the gummy shape language, springs, and Fredoka and Nunito type, in light and dark mode. See [design foundations](../design/foundations.md).
- **Controls:** Button, IconButton, Field and Input, Checkbox, Radio group, Switch, Slider, and Choice group.
- **Layout and display:** Card, Badge, Avatar, Progress, Tabs, and Tab bar.
- **Overlays:** Dialog, Sheet, Toast, Tooltip, and Popover.
- **Reward kit:** XP bar, Streak, Achievement, Celebration, Confetti, and the mascot Bloop.
- **Feedback:** a provider for synthesized sounds and haptics, off by default.
- **Site:** a landing page, docs for every component, and a demo quiz app.
- **For agents:** a shadcn registry, `llms.txt`, and `DESIGN.md`.

Not in v0.1: swipe actions, a select or combobox, a date picker, React Native, an npm package, a custom domain, and paid templates.

## v0.2 scope

Shipped on 2026-12-09: Select, Textarea, Number stepper, Segmented control, Accordion, Empty state, Number ticker, and Sheet snap points. Every component page gained an API reference, a keyboard table, accessibility notes, and a Markdown copy linked from `llms.txt`. The proposal is section 5 of the [UI library landscape](ui-library-landscape.md).

## v0.3 scope

Shipped on 2026-12-09: a fix for the press animation, and polish for touch targets, contrast, and motion after a UI audit.

## v0.4 scope

Shipped on 2026-12-09. It is the "Should" list from section 5 of the [UI library landscape](ui-library-landscape.md) (founder, 2026-12-09):

- **Controls:** OTP field, and a pressable Chip and Toggle button.
- **Overlays:** Alert dialog, and a Menu that shows as a sheet on phones.
- **Loading:** Skeleton and Spinner.
- **Reward kit:** Progress ring and Hearts.
- **Onboarding:** Steps.
- **Blocks:** one free block, a lesson-complete screen.
- **Global:** right-to-left layout through Base UI's Direction Provider.
- **Site:** search, a changelog page, and anatomy for compound components.

## v0.5 scope

Four items from the "Later" list in section 5 of the [UI library landscape](ui-library-landscape.md) (founder, 2026-12-09):

- **List:** chunky rows that people press, for an inbox, a list of lessons, or settings. It is the base for the two gestures.
- **Swipe actions:** swipe a list row to show actions such as Archive and Delete. The actions are buttons in the tab order, so the keyboard and screen readers reach them without the gesture, and the swipe mirrors right to left.
- **Pull to refresh:** pull a scroll area down to load new content, with a spring and optional sound and haptics. It is safe with reduced motion, and the browser's own pull to refresh does not run as well.
- **Combobox:** on Base UI Combobox, with chips for picking several options.
- **Date picker:** a calendar in a popover on a desktop and in a sheet on a phone. Base UI has no calendar, so it builds on react-day-picker. See [ADR-0004](../engineering/decision-records/0004-build-the-calendar-on-react-day-picker.md), which is `approved`.

Swipe and pull are the first gestures in Bloopy. Their design is in [Gestures](../design/gestures.md).

## v0.6 scope

Items from two rows of the "Later" list in section 5 of the [UI library landscape](ui-library-landscape.md) (founder, 2026-12-09):

- **Top app bar:** the bar at the top of a phone screen, with a back button, a title, and actions. It keeps clear of the notch, and it shows an edge once the page scrolls under it. With `TabBar`, it completes the frame of a phone screen.
- **Floating action button:** one round button for the main action of a screen, such as "New lesson". It floats above the content and the tab bar, keeps clear of the home indicator, and can carry a label.
- **Action sheet:** a list of actions that slides up from the bottom. `Menu` already shows as a sheet on phones, so this is not a new component. The Menu page gains an action sheet example, and `DESIGN.md` says when to use it.
- **Agent skills:** a `bloopy` skill in `skills/bloopy/SKILL.md`, in the open Agent Skills format. People install it with `npx skills add outlier-hq/bloopy`. It teaches an agent to install Bloopy, pick the right component, and keep the style. It points to `llms.txt` and `DESIGN.md` instead of copying them, so it does not fall behind.
- **MCP listing:** a `@bloopy` registry namespace, so people add components with `npx shadcn add @bloopy/button` and the shadcn MCP server finds Bloopy by name. The entry in the shadcn registry directory waits for v1, because the site URL changes with the custom domain.

The founder dropped versioned docs and "open in a sandbox" (2026-12-09). Carousel, coach marks, countdown, rating, and the theme editor stay on the "Later" list.

## v0.7 scope

Approved by the founder on 2026-12-09.

v0.7 takes the last component row of the "Later" list in section 5 of the [UI library landscape](ui-library-landscape.md): carousel, coach marks, countdown, and rating. These four serve onboarding and quizzes, the flows that the paid blocks will need. Base UI has none of them, so each one builds on parts Bloopy already has. None adds a dependency.

- **Carousel:** slides that people swipe, such as welcome screens or a row of lesson cards. It uses native scroll snap, so a swipe feels like the platform and mirrors right to left. Dots show the current slide, and next and previous buttons work with the keyboard. It follows the WAI-ARIA carousel pattern and never moves by itself.
- **Coach marks:** a short tour that points at parts of a screen, one step at a time, with "Next" and "Skip". Each step is a popover anchored to its target, with a cutout that lights the target. It reuses the step count from `Steps`, returns focus when the tour ends, and lets the app decide whether a person has seen it.
- **Countdown:** a timer for a timed quiz or a limited offer, as a ring that drains or as text. It reuses `ProgressRing`, changes color as time runs out, and can play a tick in the last seconds through the feedback provider. Screen readers hear the time at set points, not every second. The app owns the clock, so pausing and resuming are simple.
- **Rating:** stars, or any icon, that people press to rate a lesson. It builds on Base UI Radio group, so arrow keys and screen readers work, and each star presses with the same depth as a button. It has a read-only mode to show an average.

The theme editor stays on the "Later" list. Bloopy has one theme, so the value is still low.

## v0.8 scope

Approved by the founder on 2026-12-09.

A second audit compared Bloopy 0.7.0 with shadcn/ui, Base UI, Kumo, coss ui, and the Supabase Library. See section 6 of the [UI library landscape](ui-library-landscape.md). Every library built on Base UI has parts that Bloopy lacks, the best lesson patterns live only in the demo quiz, and the desktop parts are now in scope. v0.8 covers all three. No item adds a dependency.

Gaps that every Base UI library shares, and the lesson kit:

- **Alert:** a message inside a screen, such as "You are offline" or "No hearts left", in the info, success, warning, and danger tones. It can show Bloop and an action.
- **Input group:** an icon or a button at the start or end of an `Input`. It ships a password field with a "Show" button and a search field with a clear button.
- **Collapsible and Separator:** "Show more" for one section, and the divider that `Menu` already uses, from Base UI.
- **Form, Fieldset, and Checkbox group:** forms that submit, validate, and show server errors, on Base UI. A new guide shows them with React Hook Form and TanStack Form.
- **Avatar group:** a stack of avatars with a "+3" count, for "3 friends are learning this".
- **Speech bubble:** Bloop, or a tutor, says something. It points at the speaker and mirrors right to left.
- **Answer feedback:** the panel that slides up after "Check": right or wrong, why, and "Continue", with sound and haptics. It moves from the demo quiz into the library.
- **Leaderboard:** the gamified table. Rows show rank, avatar, name, and XP, and the current person stands out. It builds on `List`.

Desktop and dashboard parts, each with the press and the candy palette:

- **Table, Pagination, Breadcrumb, and Kbd.**
- **Sidebar:** a side panel on a desktop that becomes a `Sheet` on a phone.
- **Command palette:** search for any action, on Base UI Autocomplete and `Dialog`.
- **Context menu, Menubar, and Navigation menu:** on Base UI, with the look of `Menu`.
- **Toolbar, Preview card, Scroll area, and Meter:** on Base UI.

After v0.8:

- **v0.9:** two theme presets and the theme editor, so the editor has more than one theme to edit.
- **v0.10:** data table, chart, code block, and resizable panels. Each adds a dependency, so each starts with an ADR.

## v0.12 scope

Approved by the founder on 2026-12-09 and released as 0.12.0. It is the last release of new components before v1: after v1 the founder wants to add components rarely, so the set must cover the common cases. It takes every "fits, but later" item from section 6 of the [UI library landscape](ui-library-landscape.md) and the items the first audit found but never decided:

- **Controls:** Autocomplete, Native select, Toggle group, Button group, Copy button, File upload, Color picker, and Poll.
- **Gestures:** Hold button (hold to confirm), Slide to confirm, and Wheel picker.
- **Content:** Typography (Heading, Text, Prose), Aspect ratio, Table of contents, Tree view, and Infinite scroll.
- **Global:** built-in translated strings through `LocaleProvider`, with packs for nine languages. See [ADR-0010](../engineering/decision-records/0010-translate-with-a-locale-provider-and-language-packs.md).
- **For agents:** `components.json`, every component as data.

Trace, shadcn's view of an agent's steps, waits for a chat kit in 1.x.

## v0.13 scope

Approved by the founder on 2026-12-10. It is the "Add before v1" list from the third audit, in section 7 of the [UI library landscape](ui-library-landscape.md):

- **Foundations:** `"use client"` in every client file, so Bloopy works in a Next.js server component; `render` on every part; one `BloopyProvider` for direction, language, feedback, and a CSP nonce; and a loading state on `Button`.
- **Forms and dates:** a character count on `Field`, a Time picker, a date range on `DatePicker`, and a Date field for a known date such as a birthday.
- **Display:** Link, Indicator, Skip link, safe-area utilities, Timeline, Stat, and a points counter for gems and coins.

The card swiper for flashcards and the tags input stay on the "later" list for 1.x.

## v1 scope

These wait for v1 (founder, 2026-12-09):

- An npm package.
- Hosting on Cloudflare with Alchemy and Infisical.
- A custom domain.

## Business model

- **Free (MIT):** components, the reward kit, and one sample block (`lesson-complete`) that shows what blocks are.
- **Free blocks:** one block from each pack, so people see the quality before they pay.
- **Paid:** block packs, such as Onboarding, Paywall and shop, and Streaks and progress. One licence, paid once, unlocks every pack, now and later. Buyers pay through Polar and install with the shadcn CLI from a private registry. See [ADR-0018](../engineering/decision-records/0018-sell-block-packs-through-a-private-registry.md) (founder, 2026-12-20).
- **Not sold:** whole app starters, a subscription, and a Figma kit (founder, 2026-12-20).

Prices and launch dates are recorded in Outlier's Linear. Paid blocks launch after the custom domain, because the registry URL must not change.

## Name

Bloopy. The name suggests the soft "bloop" a chunky button makes and a possible blob mascot. GitHub: `outlier-hq/bloopy`. npm `bloopy` and `bloopy-ui` were free on 2026-12-09. Domains are not registered yet; a domain comes at v1. Until then the site lives at https://outlier-hq.github.io/bloopy.
