---
title: UI library landscape
status: draft
owner: Founder
updated: 2026-12-09
---

# UI library landscape

This document compares Bloopy v0.1 with other React UI libraries. It covers which components they have, their features, and how complete their docs are. Section 5 is the proposal for v0.2. Section 6 is a second audit, against Bloopy 0.7.0, with a proposal for v0.8.

## Method

- Research date: 2026-12-09.
- Sources: primary sources only. These are each library's `llms.txt`, registry JSON, docs pages, and release notes. The [sources](#sources) section lists them.
- Component lists come from the docs index of each library on that date. A library can have a feature that its index does not name. In that case, the tables show it as missing.
- "Unverified" means that we looked and could not confirm the claim from a primary source.
- Bloopy facts come from this repository: `packages/ui/src/components`, `apps/www/src`, and `packages/ui/CHANGELOG.md`.

Library abbreviations in the tables:

| Code | Library | What it is | Source of the component list |
| --- | --- | --- | --- |
| sh | shadcn/ui | Styled, copy-in components and a registry CLI | [llms.txt][shadcn-llms] |
| BU | Base UI | Unstyled primitives. Bloopy builds on it. | [llms.txt][baseui-llms] |
| RP | Radix Primitives | Unstyled primitives | [docs sidebar][radix-prim] |
| RT | Radix Themes | Styled components on Radix Primitives | [docs sidebar][radix-themes] |
| RAC | React Aria Components | Unstyled, accessibility-first components from Adobe | [llms.txt][rac-llms] |
| Ark | Ark UI | Unstyled components for React, Vue, Svelte, and Solid | [llms.txt][ark-llms] |
| Hero | HeroUI v3 (formerly NextUI) | Styled components on React Aria and Tailwind CSS v4 | [llms.txt][hero-llms] |
| Man | Mantine | A large, styled component and hooks library | [llms.txt][mantine-llms] |
| Ch | Chakra UI v3 | A styled component system | [llms-components.txt][chakra-llms] |
| Ko | Konsta UI | Mobile components with iOS and Material themes | [docs sidebar][konsta] |
| Io | Ionic | Mobile components for hybrid apps | [components index][ionic] |

## 1. Component inventory

### Shared components

Legend: ✓ = has it. ~ = has a close equivalent (the note says which). · = not found. "Count" is the number of the 11 libraries with ✓ or ~.

Classes: **table stakes** = 7 or more libraries. **Common** = 4 to 6. **Rare** = 3 or fewer.

| Component (normalized name) | sh | BU | RP | RT | RAC | Ark | Hero | Man | Ch | Ko | Io | Count | Class | Bloopy |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Button | ✓ | ✓ | · | ✓ | ✓ | · | ✓ | ✓ | ✓ | ✓ | ✓ | 9 | Table stakes | ✓ |
| Text field (input, label, errors) | ✓ | ✓ | ~ Form | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 11 | Table stakes | ✓ |
| Textarea | ✓ | · | · | ✓ | ~ TextField | · | ✓ | ✓ | ✓ | ~ list input | ✓ | 8 | Table stakes | · |
| Checkbox | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 11 | Table stakes | ✓ |
| Radio group | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 11 | Table stakes | ✓ |
| Switch (Toggle in Ko and Io) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 11 | Table stakes | ✓ |
| Slider (Range in Ko and Io) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 11 | Table stakes | ✓ |
| Select (Picker) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | · | ✓ | 10 | Table stakes | · |
| Combobox or autocomplete | ✓ | ✓ | · | · | ✓ | ✓ | ✓ | ✓ | ✓ | · | · | 7 | Table stakes | · |
| Number input or stepper | · | ✓ | · | · | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | · | 7 | Table stakes | · |
| OTP or PIN input | ✓ | ✓ | ✓ | · | · | ✓ | ✓ | ✓ | ✓ | · | ✓ | 8 | Table stakes | · |
| Date picker and calendar | ✓ | · | · | · | ✓ | ✓ | ✓ | ✓ | ✓ | · | ✓ | 7 | Table stakes | · |
| Chip or tag | · | · | · | · | ✓ TagGroup | ~ Tags Input | ✓ | ✓ | ✓ | ✓ | ✓ | 7 | Table stakes | ~ Badge, does not press |
| Toggle button | ✓ | ✓ | ✓ | · | ✓ | ✓ | ✓ | ✓ | · | · | · | 7 | Table stakes | · |
| Toggle group | ✓ | ✓ | ✓ | · | ✓ | ✓ | ✓ | · | · | · | · | 6 | Common | · |
| Segmented control | · | · | · | ✓ | · | ✓ Segment Group | · | ✓ | ✓ | ✓ | ✓ | 6 | Common | · |
| Password input | · | · | ✓ | · | · | ✓ | · | ✓ | ✓ | · | ✓ | 5 | Common | · |
| Search field | · | · | · | · | ✓ | · | ✓ | · | · | ✓ | ✓ | 4 | Common | · |
| File upload | · | · | · | · | ✓ | ✓ | · | ✓ | ✓ | · | · | 4 | Common | · |
| Rating | · | · | · | · | · | ✓ | · | ✓ | ✓ | · | · | 3 | Rare | · |
| Tabs | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | · | ~ Segment view | 10 | Table stakes | ✓ |
| Accordion (Disclosure, Collapsible) | ✓ | ✓ | ✓ | · | ✓ | ✓ | ✓ | ✓ | ✓ | · | ✓ | 9 | Table stakes | · |
| Card | ✓ | · | · | ✓ | · | · | ✓ | ✓ | ✓ | ✓ | ✓ | 7 | Table stakes | ✓ |
| List or list item | ✓ Item | · | · | · | ✓ GridList | ✓ Listbox | ✓ ListBox | ✓ | ✓ | ✓ | ✓ | 8 | Table stakes | · |
| Badge | ✓ | · | · | ✓ | · | · | ✓ | ✓ | ✓ | ✓ | ✓ | 7 | Table stakes | ✓ |
| Avatar | ✓ | ✓ | ✓ | ✓ | · | ✓ | ✓ | ✓ | ✓ | · | ✓ | 9 | Table stakes | ✓ |
| Progress bar | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 11 | Table stakes | ✓ |
| Progress circle | · | · | · | · | · | ✓ | ✓ | ✓ RingProgress | ✓ | · | · | 4 | Common | · |
| Meter | · | ✓ | · | · | ✓ | · | ✓ | · | · | · | · | 3 | Rare | · |
| Spinner or loader | ✓ | · | · | ✓ | · | · | ✓ | ✓ | ✓ | ✓ Preloader | ✓ | 7 | Table stakes | · |
| Skeleton | ✓ | · | · | ✓ | · | · | ✓ | ✓ | ✓ | · | ✓ | 6 | Common | · |
| Empty state | ✓ Empty | · | · | · | · | · | · | ✓ | ✓ | · | · | 3 | Rare | ~ Mascot |
| Inline alert or callout | ✓ | · | · | ✓ Callout | · | · | ✓ | ✓ | ✓ | · | · | 5 | Common | · |
| Dialog (Modal) | ✓ | ✓ | ✓ | ✓ | ✓ Modal | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 11 | Table stakes | ✓ |
| Alert dialog | ✓ | ✓ | ✓ | ✓ | · | · | ✓ | · | · | · | ✓ Alert | 6 | Common | ~ Dialog |
| Sheet or drawer | ✓ | ✓ Drawer | · | · | ✓ Sheet | ✓ | ✓ | ✓ | ✓ | ✓ | ~ Modal | 9 | Table stakes | ✓ |
| Popover | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 11 | Table stakes | ✓ |
| Tooltip | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | · | · | 9 | Table stakes | ✓ |
| Menu (dropdown) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ~ Menu list | · | 10 | Table stakes | · |
| Toast | ✓ | ✓ | ✓ | · | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 10 | Table stakes | ✓ |
| Pagination | ✓ | · | · | · | · | ✓ | ✓ | ✓ | ✓ | · | · | 5 | Common | · |
| Carousel | ✓ | · | · | · | · | ✓ | · | ✓ | ✓ | · | · | 4 | Common | · |
| Steps, stepper, or wizard | · | · | · | · | ✓ Wizard, ProgressList | ✓ | · | ✓ | ✓ | · | · | 4 | Common | · |

Notes:

- RAC's index is for React Aria Components. Adobe's styled React Spectrum S2 has more, such as SegmentedControl and Skeleton ([S2 llms.txt][s2-llms]). The table counts only RAC.
- Konsta's "Stepper" is a number stepper ([Konsta docs][konsta]). Ionic's "Alert" is a dialog, not an inline alert ([Ionic components][ionic]).
- Base UI has Drawer, OTP Field, and Number Field. All three are in its index ([Base UI llms.txt][baseui-llms]). So Bloopy can build them without a new dependency.

### Mobile and gamified components

These are rare in general libraries. They matter for Bloopy because of the brief's gap: reward components and mobile-first defaults.

| Component | Where it appears (primary source) | Bloopy v0.1 |
| --- | --- | --- |
| Bottom tab bar | Konsta [Tabbar][konsta], Ionic [tab-bar][ionic], Animate UI [bottom-navigation][animate-docs] | ✓ Tab bar |
| Top app bar (navbar) | Konsta [Navbar][konsta], Ionic [header and toolbar][ionic] | · |
| Action sheet | Konsta [Action Sheet][konsta], Ionic [action-sheet][ionic] | · |
| Floating action button | Konsta [FAB][konsta], Ionic [fab][ionic] | · |
| Sheet with snap points | Base UI [Drawer][baseui-drawer] ("gesture support, snap points, and indent effects"), React Aria [Sheet][rac-sheet] (snap points and stacking) | ~ Sheet swipes to close, but sets no snap points |
| Swipe actions on a list row | Ionic [item-sliding][ionic-sliding]. React Aria has an [iOS List View example][rac-llms] with swipe gestures, not a component. | · |
| Pull to refresh | Ionic [refresher][ionic-refresher] | · |
| Infinite scroll | Ionic [infinite-scroll][ionic] | · |
| Safe areas | Konsta [Safe Areas][konsta-safe] | ~ The brief requires them. No docs page yet. |
| Touch ripple | Konsta [Touch Ripple][konsta-ripple], Ionic [ripple-effect][ionic], Magic UI [ripple-button][magic-registry] | Not needed. Bloopy uses press depth instead. |
| Haptics | Ionic, through the Capacitor [Haptics API][ionic-haptics] (native only) | ✓ Vibration API, off by default |
| Onboarding, steps, or wizard | RAC [Wizard and ProgressList][rac-llms] (v1.23.0), Ark [Steps][ark-llms], Mantine [Stepper][mantine-llms], Chakra [Steps][chakra-llms], Cult UI [onboarding][cult-onboarding] | · |
| Coach marks (tour) | Ark [Tour][ark-tour], Mantine [Tour][mantine-llms] | · |
| Countdown timer | Ark [Timer][ark-timer], Cult UI [timer][cult-registry] | · |
| Number ticker (rolling number) | Mantine [RollingNumber][mantine-rolling], Magic UI [number-ticker][magic-ticker], Cult UI [rolling-number][cult-rolling], Animate UI [counting-number and sliding-number][animate-docs] | ~ XP bar floats a "+XP" chip |
| Rating | Ark [Rating Group][ark-rating], Mantine [Rating][mantine-llms], Chakra [Rating][chakra-llms], Kokonut UI [helpful-rating][kokonut-registry] | · |
| Hold to confirm, slide to confirm | Kokonut UI [hold-button][kokonut-hold], [slide-to-confirm][kokonut-slide] | · |
| Wheel picker | Kokonut UI [wheel-picker][kokonut-registry], Ionic [picker][ionic] | · |
| Health, mana, and XP bars | 8bitcn [health-bar, mana-bar, xp-bar, enemy-health-display][8bit-registry] | ✓ XP bar. No hearts or lives. |
| Leaderboard | 8bitcn [leaderboard block][8bit-registry] | · |
| Quest log, victory screen, game over | 8bitcn [blocks][8bit-registry] | ~ Celebration |
| Poll and vote | Cult UI [choice-poll, poll-widget, vote-tally][cult-registry] | ~ Choice group |
| Confetti | Magic UI [confetti][magic-registry] | ✓ |

No library we checked has streaks, achievements, a mascot, or synthesized sound. Those stay unique to Bloopy.

### Playful shadcn-style registries

| Registry | Look | Items in the registry index | Table-stakes coverage | Notable items for Bloopy |
| --- | --- | --- | --- | --- |
| RetroUI | Neobrutalism. Its `llms.txt` now calls it "NeoBrutalism (neobrutalism.com), formerly RetroUI" ([source][retro-llms]). | 54 `registry:ui` items ([source][retro-registry]) | High. It mirrors the shadcn set: select, combobox, accordion, input-otp, toggle-group, drawer, empty, skeleton, and more. | A Figma kit and Pro blocks ([source][retro-llms]) |
| 8bitcn | Pixel and retro game | 101 components and 63 blocks ([source][8bit-registry]) | High. It mirrors the shadcn set, with a `radix/` copy of each. | Health, mana, and XP bars, game-progress, dialogue, leaderboard, quest log, save slots, pause menu, victory and game-over screens, audio settings |
| Animate UI | Motion effects | Base UI primitive wrappers, effects, backgrounds, and hundreds of animated icons ([docs][animate-docs], [registry][animate-registry]) | Medium. It wraps Base UI Select, Combobox, Drawer, Sheet, Toggle group, and more. | bottom-navigation, counting-number, sliding-number, ripple-button, questionnaire, animated icons. Has MCP and Skills pages ([llms.txt][animate-llms]). |
| Cult UI | Motion and texture effects | 154 `registry:ui` and 153 `registry:component` items ([source][cult-registry]) | Low | timer, rolling-number, onboarding, dynamic-island, family-drawer, choice-poll, sortable-list |
| Kokonut UI | Motion effects and AI widgets | 133 components and 4 hooks ([source][kokonut-registry]) | Low | hold-button, slide-to-confirm, wheel-picker, amount-pad, card-stack, notification-stack, empty-state, helpful-rating, undo-button |
| Magic UI | Marketing motion effects | 79 `registry:ui` items and 177 examples ([source][magic-registry]) | Low | number-ticker, confetti, animated-circular-progress-bar, animated-list, ripple-button, iphone and android mockups |

What this shows:

- RetroUI and 8bitcn copy the full shadcn set and change the look. Their users get a Select and an Accordion on day one.
- Animate UI, Cult UI, Kokonut UI, and Magic UI are effect collections. They do not try to be complete.
- Bloopy sits between them. It has a deeper reward kit than any of them, but it lacks table stakes such as Select.

## 2. Gaps compared with Bloopy

### Table stakes that Bloopy lacks

| Component | Count | Fits Bloopy? | Why |
| --- | --- | --- | --- |
| Select | 10 | Yes | Every form needs it. Deferred in v0.1. Base UI has it. |
| Menu (dropdown) | 10 | Yes, with care | "More" actions on a card or a profile. On phones, an action sheet is often better. |
| Accordion | 9 | Yes | FAQs, settings, and lesson outlines. The header is a large press target. |
| Textarea | 8 | Yes | Feedback forms and notes. A small addition to Field. |
| OTP input | 8 | Yes | Phone and email sign-in in mobile apps. Base UI has OTP Field. |
| List or list item | 8 | Yes | Settings and leaderboard rows. It is the base for swipe actions later. |
| Number input or stepper | 7 | Yes | Chunky minus and plus buttons are ideal press targets. Base UI has Number Field. |
| Combobox | 7 | Later | Deferred in v0.1. Typing in a filtered list is less common in playful apps. |
| Date picker | 7 | Later | Deferred in v0.1. Large, and few playful flows need it. |
| Chip or tag (pressable) | 7 | Yes | Topic pickers and filters. Bloopy's Badge does not press. |
| Toggle button | 7 | Yes | A pressable on and off state, for example "favorite". |
| Spinner | 7 | Yes | Loading on buttons and screens. |

### Common components that fit Bloopy

| Component | Count | Why it fits |
| --- | --- | --- |
| Segmented control | 6, including both mobile libraries | A mobile pattern that Tabs does not cover well. It presses like a row of buttons. |
| Toggle group | 6 | The base for the segmented control and for multi-select chips |
| Skeleton | 6 | Loading states in content apps |
| Alert dialog | 6 | "Quit the lesson? You will lose your progress." |
| Inline alert | 5 | Tips and warnings inside a screen |
| Progress circle | 4 | Daily goal rings. It fits the reward kit. |
| Steps | 4 | Onboarding and lesson progress |
| Carousel | 4 | Onboarding slides and reward reveals |
| Empty state | 3 | Rare in general libraries, but Bloopy has a mascot that fits it |

### Components that do not fit

These are table stakes or common in general libraries, but they serve dashboards and desktop apps. The brief rules these out.

- Data table and table ([sh][shadcn-llms], [RT][radix-themes], [RAC][rac-llms], [Hero][hero-llms], [Man][mantine-llms], [Ch][chakra-llms], [Ko][konsta])
- Sidebar ([sh][shadcn-llms]), navigation menu and menubar ([sh][shadcn-llms], [BU][baseui-llms], [RP][radix-prim])
- Context menu ([sh][shadcn-llms], [BU][baseui-llms], [RP][radix-prim], [RT][radix-themes]). Right-click is rare on phones.
- Command palette ([sh][shadcn-llms], [Ch][chakra-llms])
- Resizable panels and splitter ([sh][shadcn-llms], [Ark][ark-llms], [Man][mantine-llms], [Ch][chakra-llms])
- Breadcrumb, tree view, color picker, charts, scroll area, hover card, toolbar, and `Kbd`

## 3. Features beyond components

Legend: ✓ = documented. · = not found. "Unverified" = we looked and could not confirm.

| Feature | Libraries with it (primary source) | Bloopy v0.1 |
| --- | --- | --- |
| Theme tokens as CSS variables | sh ([theming][shadcn-theming]), Man ([CSS variables][mantine-llms]), Ch ([theming][chakra-root]), Ko ([theme variants][konsta-theme]) | ✓ OKLCH role tokens |
| Visual theme editor | sh ([shadcn/create][shadcn-theming]: "preview colors, radius, fonts, and icons, then generate a preset"), Hero ([Theme Builder][hero-root-llms], added in v3.0.0-beta.4), Man ([colors generator][mantine-colors]). Radix Themes: unverified. | · |
| Dark mode | sh ([dark mode][shadcn-llms]), Man ([color schemes][mantine-llms]), Ch ([color mode][chakra-llms]) | ✓ |
| iOS and Material looks | Ko ([theme variants][konsta-theme]) | · Not a goal |
| RTL | sh ([RTL docs and Direction][shadcn-llms]), BU ([Direction Provider][baseui-llms]), RP ([direction provider][radix-prim]), RAC ([RTL in date fields][rac-llms]), Man ([RTL][mantine-rtl]). Ark and Ch have locale providers ([Ark][ark-llms], [Ch][chakra-llms]); their RTL support is unverified. | · |
| Built-in translated strings | RAC: "localized strings for 30+ languages" ([framework setup][rac-frameworks]) | · |
| Animation guide | BU ([animation handbook][baseui-animation]), Ch ([Animation][chakra-llms]), Man ([Transition][mantine-llms]) | ✓ in [design foundations](../design/foundations.md), not on the site |
| Reduced motion | Not compared across libraries | ✓ in [design foundations](../design/foundations.md) |
| Form library guides | sh ([React Hook Form, TanStack Form, Formisch][shadcn-llms]), BU ([Forms handbook][baseui-llms]), RAC ([Forms][rac-llms]), Man ([@mantine/form][mantine-llms]) | · |
| Server Components notes | Ch ([Server Components][chakra-llms]), Man ([FAQ][mantine-llms]) | · |
| Registry CLI | sh ([CLI and registry][shadcn-llms]). Item types include `registry:block`, `registry:theme`, `registry:font`, `registry:base`, and `registry:style` ([registry-item.json][shadcn-regitem]). All six playful registries install with the shadcn CLI. | ✓ Registry with a theme and per-component items |
| Blocks | sh ([blocks][shadcn-blocks]), 8bitcn (63 blocks, [registry][8bit-registry]), RetroUI (Pro blocks, [llms.txt][retro-llms]) | · The brief plans paid blocks later |
| MCP server | sh ([MCP][shadcn-mcp]), RAC ([`@react-aria/mcp`][rac-ai]), Ark ([MCP][ark-llms]), Hero ([MCP][hero-root-llms]), Ch ([MCP][chakra-mcp]), Animate UI ([MCP][animate-llms]) | ~ The shadcn MCP server can search Bloopy's registry |
| Agent skills | sh ([Skills][shadcn-skills]), RAC ([Agent Skills][rac-ai]), Hero ([Agent Skills][hero-root-llms]), Ch ([skills][chakra-skills]), Animate UI ([Skills][animate-llms]) | · |
| `llms.txt` | sh, BU, RAC, Ark, Hero, Man, Ch, RetroUI, 8bitcn, Animate UI, Magic UI (sources above). Radix returned 404 for `/llms.txt` on 2026-12-09. | ✓ |
| `DESIGN.md` for agents | Hero ([default theme DESIGN.md][hero-llms]) | ✓ |
| Figma kit | Ch (official kit, [docs][chakra-root]), sh (community kits only, [Figma][shadcn-figma]), RetroUI ([llms.txt][retro-llms]). Others: unverified. | · The brief says Bloopy will not sell one |
| Test utilities and guides | RAC ([testing][rac-testing]), Ch ([testing][chakra-testing]), Man ([Jest and Vitest guides][mantine-llms]) | ~ Tests in the repo, no guide for users |
| Icons | sh (icon library choice in [create][shadcn-theming]), Animate UI (animated icons, [registry][animate-registry]), Io and Ko (icon components) | · Demos use inline SVG |
| Haptics | Io (native, [Capacitor Haptics][ionic-haptics]) | ✓ Web Vibration API |
| Sound | Not found in any library checked | ✓ Synthesized with Web Audio |
| More than one framework | Ark (React, Vue, Svelte, Solid, [llms.txt][ark-llms]), Hero (React and React Native, [llms.txt][hero-root-llms]) | · React only. React Native is deferred. |

## 4. Docs completeness

### What the best component pages include

We read the Select page of each library. We picked Select because every library has it and it is complex.

Legend: ✓ = on the page or site. ~ = partly. · = not found. n/a = does not apply.

| Docs item | sh | BU | RP | RAC | Ark | Hero | Man | Ch | Bloopy |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Live preview | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Code tab or source | ✓ | ✓ Tailwind and CSS Modules | ✓ | ✓ CSS and Tailwind | ✓ | ✓ | ✓ | ✓ | ✓ |
| Copy button | ✓ Copy page | unverified | unverified | unverified | unverified | unverified | unverified | unverified | ✓ Code only |
| Install command per component | ✓ CLI and manual | n/a one package | n/a | n/a | n/a | n/a | ~ package and import | n/a | ✓ |
| Usage guidelines | · | ✓ | · | · | · | ✓ Related components | · | · | ✓ "Use it well" |
| Anatomy | ~ Composition | ✓ | ✓ | · | ✓ | ✓ | · | ✓ | · |
| API or props reference | ~ links to Base UI | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ Props tab | ✓ | · |
| Data attributes and CSS variables | · | ✓ | ✓ | unverified | unverified | ✓ Styling reference | ✓ Styles API | unverified | · |
| Keyboard interactions | · | · on page (in the [accessibility guide][baseui-a11y]) | ✓ table | unverified | ✓ Keyboard Support | ~ one bullet | · | unverified | ~ one note on Button |
| Accessibility notes | · | ~ labeling example | ✓ | unverified | ✓ | ✓ | ~ | unverified | ~ some notes |
| Many examples | ✓ 7 | ✓ | unverified | ✓ | ✓ 13 | ✓ 17 | ✓ 30+ sections | ✓ | ~ 1 or 2 demos |
| Controlled and uncontrolled | · | ~ in props | ~ in props | ~ | ✓ | ✓ | ✓ | unverified | · |
| RTL example | ✓ | · | · | · | · | · | · | · | · |
| Open in v0 or a sandbox | ✓ Open in v0 | unverified | unverified | · | unverified | unverified | unverified | unverified | · |
| Site search | ✓ | unverified | unverified | ✓ | unverified | unverified | unverified | unverified | · |
| Dark mode toggle on the site | unverified | unverified | unverified | unverified | unverified | unverified | unverified | unverified | ✓ |
| Changelog on the site | ✓ | ✓ | unverified | ✓ | ✓ | ✓ | ✓ | unverified | · Only `CHANGELOG.md` in the repo |
| Versioned docs | · | · | · | · | · | · | ✓ `v7.` and `v8.` sites | unverified | · |
| `llms.txt` | ✓ | ✓ | · (404) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Markdown for each page | ✓ `.md` | ✓ `.md` | · | ✓ `.md` | ✓ | ✓ `.mdx` | ✓ `/llms/*.md` | ~ one file per topic (`llms-*.txt`) | · |
| MCP server | ✓ | unverified | · | ✓ | ✓ | ✓ | unverified | ✓ | ~ through shadcn |

Sources for this table: [sh Select][shadcn-select], [BU Select][baseui-select], [RP Select][radix-select], [RAC Select][rac-select], [Ark Select][ark-select], [Hero Select][hero-select], [Man Select][mantine-select], [Ch Select][chakra-select], and each library's `llms.txt`. Mantine's versioned sites are [v7][mantine-v7] and [v8][mantine-v8].

### Bloopy's docs score

We score Bloopy on the 21 items in the table above, plus 5 items from section 3: `DESIGN.md`, sound and haptics notes, agent skills, form library guides, and test guides. Count ✓ as 1 and ~ as 0.5.

| Result | Items |
| --- | --- |
| ✓ (8) | Live preview, code tab, copy button, install command, usage guidelines, dark mode toggle, `llms.txt`, and `DESIGN.md` (rare: only HeroUI also has one) |
| ~ (5) | Examples, keyboard notes, accessibility notes, MCP, and per-component sound and haptics notes |
| · (13) | Anatomy, props reference, data attributes and CSS variables, controlled and uncontrolled, RTL, open in a sandbox, search, changelog on the site, versioned docs, markdown for each page, agent skills, form library guides, and test guides |

Score: **10.5 of 26**, or about 40%. The strong parts are the ones that help someone copy and paste: preview, code, copy, and install. The weak parts are reference: props, keyboard, and anatomy. Radix, Base UI, Ark, and HeroUI all have those.

## 5. Proposal for v0.2

Each item ties to the brief: tactile press everywhere, the reward kit, mobile-first defaults, and sound and haptics.

### Must

Keep this list to one release. Each item wraps a Base UI part that already exists, so there are no new dependencies.

| Item | Type | Reason |
| --- | --- | --- |
| Select | Component | Table stakes in 10 of 11 libraries. It was deferred in v0.1. Forms in Bloopy apps cannot ship without it. |
| Segmented control (on Base UI Toggle Group) | Component | Both mobile libraries have one. It is a row of pressable buttons, so it shows off the press. |
| Number stepper (on Base UI Number Field) | Component | Table stakes. Big minus and plus buttons are ideal press targets, with a sound cue for each step. |
| Accordion | Component | Table stakes in 9 of 11 libraries. Chunky headers press and spring open. |
| Textarea | Component | Table stakes. A small addition to Field. |
| Empty state (with Bloop) | Component | Rare elsewhere. The mascot makes it a Bloopy strength at low cost. |
| Number ticker | Reward kit | Found in 4 libraries, but none tie it to rewards. It counts up XP, coins, and streaks with a spring and a cue. |
| Sheet snap points | Feature | Base UI Drawer supports them. Half-height bottom sheets are a core mobile pattern. |
| Props table on each component page | Docs | The biggest gap compared with Radix, Base UI, Ark, and HeroUI |
| Keyboard and accessibility section on each page | Docs | Radix and Ark show the bar. Bloopy has only scattered notes. |
| Markdown for each docs page, linked from `llms.txt` | Docs | shadcn, Base UI, React Aria, Ark, Mantine, and HeroUI all do it. It helps agents, which the brief names. |

### Should

| Item | Type | Reason |
| --- | --- | --- |
| OTP field | Component | Table stakes, and common in mobile sign-in. Base UI has OTP Field. |
| Pressable chip and toggle button | Component | Table stakes. Topic pickers and "favorite" need a pressable state that Badge cannot give. |
| Menu, shown as a sheet on phones | Component | Table stakes. A phone-first menu would set Bloopy apart. |
| Alert dialog | Component | "Quit the lesson?" is a core gamified moment. |
| Skeleton and spinner | Component | Table stakes for loading states. |
| Progress ring | Reward kit | Daily goal rings. Found in 4 libraries. |
| Hearts (lives) | Reward kit | Seen only in 8bitcn's health bar. It fits the gamified brief. |
| Steps (onboarding progress) | Component | Found in RAC, Ark, Mantine, and Chakra. It prepares for the paid onboarding blocks in the brief. |
| One free block, such as a lesson-complete screen | Feature | Shows `registry:block` before paid blocks ship |
| RTL through Base UI's Direction Provider | Feature | Market is global. Five libraries document RTL. |
| Search, and a changelog page on the site | Docs | Expected on every mature docs site |
| Anatomy for compound components | Docs | Card, Dialog, Sheet, and Field have many parts |

### Later

| Item | Type | Reason |
| --- | --- | --- |
| Swipe actions and pull to refresh | Component | Only Ionic has them. Each needs a gesture design and a List first. |
| Combobox and date picker | Component | Table stakes, but rare in playful flows. Still deferred. |
| Carousel, coach marks (tour), countdown timer, and rating | Component | Useful for onboarding and quizzes, but rare |
| Action sheet, top app bar, and floating action button | Component | Mobile patterns from Konsta and Ionic. Wait for user demand. |
| Visual theme editor for the candy palette | Feature | shadcn, HeroUI, and Mantine have one. The value is low while there is one theme. |
| Agent skills and an MCP listing | Feature | Five libraries ship skills. Do it after the per-page markdown. |

v0.5 shipped swipe actions, pull to refresh, combobox, and the date picker. v0.6 shipped the top app bar, the floating action button, the action sheet, agent skills, and the MCP listing. v0.7 takes the carousel, coach marks, countdown, and rating. See the scope sections in the [product brief](brief.md).

Not planned: data table, sidebar, navigation menu, menubar, context menu, command palette, resizable panels, tree view, charts, a Figma kit, versioned docs, and "open in a sandbox". They serve dashboards, the brief rules them out, or the founder dropped them (versioned docs and the sandbox, 2026-12-09).

The founder lifted the dashboard rule on 2026-12-09. Section 6 brings the dashboard and desktop parts back into scope. A Figma kit, versioned docs, and "open in a sandbox" stay dropped.

## 6. Second audit, for v0.8

After v0.7, the "Later" list held only the theme editor. Sections 1 to 5 compared Bloopy v0.1 with eleven libraries. This section compares Bloopy 0.7.0 with the libraries closest to it: the ones built on Base UI and the shadcn registry, plus Supabase's registry of blocks.

### Method

- Research date: 2026-12-09, from the primary sources listed under "Second audit" in [sources](#sources).
- shadcn's `llms.txt` was out of date on that day. It omits the chat components, Questionnaire, Code Block, and Trace. The table uses the live [components index][shadcn-components] instead.
- Bloopy facts come from `packages/ui/src/index.ts` at 0.7.0: 53 component files and one block.

Library codes:

| Code | Library | What it is |
| --- | --- | --- |
| sh | shadcn/ui | 66 components. Base UI is its default since July 2026 ([changelog][shadcn-changelog]). |
| BU | Base UI | 37 unstyled components ([llms.txt][baseui-llms]) |
| Ku | Kumo | Cloudflare's library on Base UI: 46 components, charts, and 3 blocks ([llms.txt][kumo-llms]) |
| coss | coss ui | Cal.com's library on Base UI: 55 components and 531 "particles" ([llms.txt][coss-llms]) |
| Supa | Supabase Library | 19 shadcn-compatible blocks for auth, storage, realtime, and chat ([index][supa-ui]) |

### What they all have and Bloopy lacks

Legend: ✓ = has it. ~ = close equivalent. · = not found.

| Item | sh | BU | Ku | coss | Supa | Fits Bloopy? | Why |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Inline alert (callout, banner) | ✓ Alert | · | ✓ Banner | ✓ Alert | · | Yes | "You are offline", "No hearts left", tips in a lesson. Section 2 named it as a fit for v0.2, but no release took it. |
| Input group (start and end slots, password, search) | ✓ | ✓ parts | ✓ InputGroup, Sensitive Input | ✓ | · | Yes | Sign-in needs a password field with "show". Search needs an icon and a clear button. Password and search were also common in section 1. |
| Collapsible | ✓ | ✓ | ✓ | ✓ | · | Yes | "Show more" on a tip or a lesson outline. Accordion is for a set of sections, not one. |
| Separator | ✓ | ✓ | · | ✓ | · | Yes | Bloopy uses it inside `Menu` but does not export it. |
| Form and fieldset | ~ Field | ✓ | · | ✓ | · | Yes | Sign-up and settings forms that submit, validate, and show server errors. Pairs with the form library guide, a docs gap since section 4. |
| Checkbox group | · | ✓ | · | ✓ | · | Yes | "Select all" and a group label. Small, on Base UI. |
| Avatar group (stack) | · | · | · | · | ✓ Realtime avatar stack | Yes | "3 friends are learning this." Social proof is a core gamified pattern. |
| Chat message and bubble | ✓ Message, Bubble, Attachment | · | · | ✓ Chat, Composer | ✓ Realtime chat | Yes, as a speech bubble | shadcn added chat components in June 2026 ([changelog][shadcn-chat]). Bloopy's take: the mascot speaks, and a tutor explains an answer. Not a full chat app. |
| Multi-step question flow | ✓ Questionnaire | · | · | · | · | Yes, as answer feedback | Bloopy's demo quiz builds the "Check, then Correct or Wrong, then Continue" panel in the site (`apps/www/src/demo-app/lesson.tsx`), not in the library. It is the most gamified screen part, and nobody can install it. |
| Table | ✓ | · | ✓ | ✓ | · | Yes, two ways | A plain `Table` for desktop screens, and a `Leaderboard`, the gamified table: rank, avatar, name, XP, and the current person highlighted. 8bitcn has a leaderboard block (section 1). |
| More than one theme | ✓ presets Luma, Sera, Rhea, and `shadcn create` ([changelog][shadcn-changelog]) | · | ✓ `data-theme` and a theme generator ([colors][kumo-colors]) | · | · | Yes | The theme editor was low value because Bloopy has one theme. With two or three presets, the editor has something to edit. |
| Free blocks | ✓ | · | ✓ 3 | ✓ 531 particles | ✓ 19 | Some | Every library here gives blocks away. The founder plans to sell most blocks and give some away. The scheme is not decided (2026-12-09). |

### Desktop and dashboard parts

Sections 2 and 5 ruled these out, because the brief said "not dashboards or admin tools". On 2026-12-09 the founder lifted that rule: Bloopy stays mobile first, and desktop and dashboard parts are welcome in the same playful style. So they are now in scope.

| Item | sh | BU | Ku | coss | Needs a dependency? |
| --- | --- | --- | --- | --- | --- |
| Table | ✓ | · | ✓ | ✓ | No |
| Pagination | ✓ | · | ✓ | ✓ | No |
| Breadcrumb | ✓ | · | ✓ | ✓ | No |
| Kbd | ✓ | · | · | ✓ | No |
| Sidebar | ✓ | · | ✓ | ✓ | No |
| Command palette | ✓ | · | ✓ | ✓ | No. coss builds it on Base UI Autocomplete and Dialog. |
| Context menu | ✓ | ✓ | · | ✓ | No |
| Menubar | ✓ | ✓ | · | · | No |
| Navigation menu | ✓ | ✓ | · | · | No |
| Toolbar | · | ✓ | ✓ | ✓ | No |
| Preview card (hover card) | ✓ | ✓ | · | ✓ | No |
| Scroll area | ✓ | ✓ | · | ✓ | No |
| Meter | · | ✓ | ✓ | ✓ | No |
| Data table (sorting, filters, column visibility) | ✓ | · | · | · | Yes: a table engine, such as TanStack Table |
| Chart | ✓ | · | ✓ | · | Yes: a chart library. shadcn uses Recharts. |
| Code block | ✓ | · | ✓ | · | Yes: a highlighter, such as Shiki |
| Resizable panels | ✓ | · | · | · | Yes: a panel library |

Parts with no dependency go in v0.8. Parts that add a dependency each need an ADR first, as the calendar did with [ADR-0004](../engineering/decision-records/0004-build-the-calendar-on-react-day-picker.md), so they wait for v0.10.

Fits, but later:

| Item | Seen in | Why later |
| --- | --- | --- |
| Autocomplete | BU, Ku, coss | `Combobox` covers most cases. |
| Native select | sh | A native picker on phones. Wait for demand. |
| File upload (dropzone) | Supa, and four libraries in section 1 | A profile photo. Wait for demand. |
| Copy text | Ku Clipboard Text, coss `useCopyToClipboard` | An invite code. Small, wait for demand. |
| Infinite scroll | Supa infinite query, Ionic | A feed. Needs a pattern for loading, not a component. |
| Button group | sh, Ku, coss Group | `SegmentedControl` covers choices. |
| Machine-readable component registry | Ku ([registry][kumo-registry]) | Props, variants, and examples as JSON for agents. Bloopy already has Markdown per page and an agent skill. |
| Trace, table of contents, tree view, typography, and aspect ratio | sh, Ku | Niche. Wait for demand. |

### Proposal for v0.8

Fill the gaps that every Base UI library shares, promote the lesson patterns from the demo into the library, and add the desktop parts that need no dependency. No item adds a dependency.

| Item | Type | Builds on |
| --- | --- | --- |
| Alert | Component | Tokens, optional `Mascot` |
| Input group, with a password field and a search field | Component | Base UI Input and its InputGroup parts |
| Collapsible and Separator | Component | Base UI Collapsible and Separator |
| Form, Fieldset, and Checkbox group, plus a forms guide (React Hook Form and TanStack Form) | Component and docs | Base UI Form, Fieldset, and Checkbox Group |
| Avatar group | Component | `Avatar` |
| Speech bubble | Component | Tokens, `Mascot` |
| Answer feedback | Component | Moved from the demo quiz, with sound and haptics through `useFeedback` |
| Leaderboard | Component | `List`, `Avatar`, `NumberTicker` |
| Table, Pagination, Breadcrumb, and Kbd | Component | Tokens, `buttonStyles` |
| Sidebar | Component | `Sheet` on phones, so it slides in from the start side |
| Command palette | Component | Base UI Autocomplete and `Dialog` |
| Context menu, Menubar, and Navigation menu | Component | Base UI, with the look of `Menu` |
| Toolbar, Preview card, Scroll area, and Meter | Component | Base UI |

After v0.8:

- **v0.9:** two theme presets as `registry:theme` items, and the theme editor that switches and tunes them. New palettes are design work that the founder should see first, so they get their own release.
- **v0.10:** data table, chart, code block, and resizable panels. Each adds a dependency, so each starts with an ADR.

## Sources

Component indexes:

- `shadcn-llms`: <https://ui.shadcn.com/llms.txt>
- `baseui-llms`: <https://base-ui.com/llms.txt>
- `radix-prim`: <https://www.radix-ui.com/primitives/docs/overview/introduction>
- `radix-themes`: <https://www.radix-ui.com/themes/docs/overview/getting-started>
- `rac-llms`: <https://react-aria.adobe.com/llms.txt>
- `s2-llms`: <https://react-spectrum.adobe.com/llms.txt>
- `ark-llms`: <https://ark-ui.com/llms.txt>
- `hero-root-llms`: <https://www.heroui.com/llms.txt>
- `hero-llms`: <https://heroui.com/react/llms.txt>
- `mantine-llms`: <https://mantine.dev/llms.txt>
- `chakra-root`: <https://chakra-ui.com/llms-full.txt>
- `chakra-llms`: <https://chakra-ui.com/llms-components.txt>
- `konsta`: <https://konstaui.com/react>
- `ionic`: <https://ionicframework.com/docs/components>

Playful registries:

- `retro-registry`: <https://www.retroui.dev/r/registry.json>
- `retro-llms`: <https://www.retroui.dev/llms.txt>
- `8bit-registry`: <https://www.8bitcn.com/r/registry.json>
- `animate-registry`: <https://animate-ui.com/r/registry.json>
- `animate-docs`: <https://animate-ui.com/docs>
- `animate-llms`: <https://animate-ui.com/llms.txt>
- `cult-registry`: <https://www.cult-ui.com/r/registry.json>
- `kokonut-registry`: <https://kokonutui.com/r/registry.json>
- `magic-registry`: <https://magicui.design/r/registry.json>

Component pages:

- `shadcn-select`: <https://ui.shadcn.com/docs/components/select>
- `baseui-select`: <https://base-ui.com/react/components/select.md>
- `baseui-drawer`: <https://base-ui.com/react/components/drawer.md>
- `radix-select`: <https://www.radix-ui.com/primitives/docs/components/select>
- `rac-select`: <https://react-aria.adobe.com/Select.md>
- `rac-sheet`: <https://react-aria.adobe.com/Sheet>
- `ark-select`: <https://ark-ui.com/llms.txt/components/select>
- `ark-tour`: <https://ark-ui.com/docs/components/tour>
- `ark-timer`: <https://ark-ui.com/docs/components/timer>
- `ark-rating`: <https://ark-ui.com/docs/components/rating-group>
- `hero-select`: <https://heroui.com/docs/react/components/select.mdx>
- `mantine-select`: <https://mantine.dev/core/select/>
- `mantine-rolling`: <https://mantine.dev/core/rolling-number/>
- `chakra-select`: <https://chakra-ui.com/docs/components/select>
- `konsta-safe`: <https://konstaui.com/react/safe-areas>
- `konsta-ripple`: <https://konstaui.com/react/touch-ripple>
- `konsta-theme`: <https://konstaui.com/react/theme-variants>
- `ionic-sliding`: <https://ionicframework.com/docs/api/item-sliding>
- `ionic-refresher`: <https://ionicframework.com/docs/api/refresher>
- `ionic-haptics`: <https://ionicframework.com/docs/native/haptics>
- `magic-ticker`: <https://magicui.design/docs/components/number-ticker>
- `cult-onboarding`: <https://www.cult-ui.com/docs/components/onboarding>
- `cult-rolling`: <https://www.cult-ui.com/docs/components/rolling-number>
- `kokonut-hold`: <https://kokonutui.com/docs/components/hold-button>
- `kokonut-slide`: <https://kokonutui.com/docs/components/slide-to-confirm>

Features and guides:

- `shadcn-theming`: <https://ui.shadcn.com/docs/theming>
- `shadcn-regitem`: <https://ui.shadcn.com/docs/registry/registry-item-json>
- `shadcn-mcp`: <https://ui.shadcn.com/docs/mcp>
- `shadcn-skills`: <https://ui.shadcn.com/docs/skills>
- `shadcn-figma`: <https://ui.shadcn.com/docs/figma>
- `shadcn-blocks`: <https://ui.shadcn.com/blocks>
- `baseui-animation`: <https://base-ui.com/react/handbook/animation>
- `baseui-a11y`: <https://base-ui.com/react/overview/accessibility.md>
- `rac-ai`: <https://react-aria.adobe.com/ai.md>
- `rac-frameworks`: <https://react-aria.adobe.com/frameworks.md>
- `rac-testing`: <https://react-aria.adobe.com/testing>
- `mantine-rtl`: <https://mantine.dev/styles/rtl/>
- `mantine-colors`: <https://mantine.dev/colors-generator/>
- `mantine-v7`: <https://v7.mantine.dev>
- `mantine-v8`: <https://v8.mantine.dev>
- `chakra-mcp`: <https://chakra-ui.com/docs/get-started/ai/mcp-server>
- `chakra-skills`: <https://chakra-ui.com/docs/get-started/ai/skills>
- `chakra-testing`: <https://chakra-ui.com/docs/components/concepts/testing>

[shadcn-llms]: https://ui.shadcn.com/llms.txt
[baseui-llms]: https://base-ui.com/llms.txt
[radix-prim]: https://www.radix-ui.com/primitives/docs/overview/introduction
[radix-themes]: https://www.radix-ui.com/themes/docs/overview/getting-started
[rac-llms]: https://react-aria.adobe.com/llms.txt
[s2-llms]: https://react-spectrum.adobe.com/llms.txt
[ark-llms]: https://ark-ui.com/llms.txt
[hero-root-llms]: https://www.heroui.com/llms.txt
[hero-llms]: https://heroui.com/react/llms.txt
[mantine-llms]: https://mantine.dev/llms.txt
[chakra-root]: https://chakra-ui.com/llms-full.txt
[chakra-llms]: https://chakra-ui.com/llms-components.txt
[konsta]: https://konstaui.com/react
[ionic]: https://ionicframework.com/docs/components
[retro-registry]: https://www.retroui.dev/r/registry.json
[retro-llms]: https://www.retroui.dev/llms.txt
[8bit-registry]: https://www.8bitcn.com/r/registry.json
[animate-registry]: https://animate-ui.com/r/registry.json
[animate-docs]: https://animate-ui.com/docs
[animate-llms]: https://animate-ui.com/llms.txt
[cult-registry]: https://www.cult-ui.com/r/registry.json
[kokonut-registry]: https://kokonutui.com/r/registry.json
[magic-registry]: https://magicui.design/r/registry.json
[shadcn-select]: https://ui.shadcn.com/docs/components/select
[baseui-select]: https://base-ui.com/react/components/select.md
[baseui-drawer]: https://base-ui.com/react/components/drawer.md
[radix-select]: https://www.radix-ui.com/primitives/docs/components/select
[rac-select]: https://react-aria.adobe.com/Select.md
[rac-sheet]: https://react-aria.adobe.com/Sheet
[ark-select]: https://ark-ui.com/llms.txt/components/select
[ark-tour]: https://ark-ui.com/docs/components/tour
[ark-timer]: https://ark-ui.com/docs/components/timer
[ark-rating]: https://ark-ui.com/docs/components/rating-group
[hero-select]: https://heroui.com/docs/react/components/select.mdx
[mantine-select]: https://mantine.dev/core/select/
[mantine-rolling]: https://mantine.dev/core/rolling-number/
[chakra-select]: https://chakra-ui.com/docs/components/select
[konsta-safe]: https://konstaui.com/react/safe-areas
[konsta-ripple]: https://konstaui.com/react/touch-ripple
[konsta-theme]: https://konstaui.com/react/theme-variants
[ionic-sliding]: https://ionicframework.com/docs/api/item-sliding
[ionic-refresher]: https://ionicframework.com/docs/api/refresher
[ionic-haptics]: https://ionicframework.com/docs/native/haptics
[magic-ticker]: https://magicui.design/docs/components/number-ticker
[cult-onboarding]: https://www.cult-ui.com/docs/components/onboarding
[cult-rolling]: https://www.cult-ui.com/docs/components/rolling-number
[kokonut-hold]: https://kokonutui.com/docs/components/hold-button
[kokonut-slide]: https://kokonutui.com/docs/components/slide-to-confirm
[shadcn-theming]: https://ui.shadcn.com/docs/theming
[shadcn-regitem]: https://ui.shadcn.com/docs/registry/registry-item-json
[shadcn-mcp]: https://ui.shadcn.com/docs/mcp
[shadcn-skills]: https://ui.shadcn.com/docs/skills
[shadcn-figma]: https://ui.shadcn.com/docs/figma
[shadcn-blocks]: https://ui.shadcn.com/blocks
[baseui-animation]: https://base-ui.com/react/handbook/animation
[baseui-a11y]: https://base-ui.com/react/overview/accessibility.md
[rac-ai]: https://react-aria.adobe.com/ai.md
[rac-frameworks]: https://react-aria.adobe.com/frameworks.md
[rac-testing]: https://react-aria.adobe.com/testing
[mantine-rtl]: https://mantine.dev/styles/rtl/
[mantine-colors]: https://mantine.dev/colors-generator/
[mantine-v7]: https://v7.mantine.dev
[mantine-v8]: https://v8.mantine.dev
[chakra-mcp]: https://chakra-ui.com/docs/get-started/ai/mcp-server
[chakra-skills]: https://chakra-ui.com/docs/get-started/ai/skills
[chakra-testing]: https://chakra-ui.com/docs/components/concepts/testing

Second audit (section 6):

- `shadcn-components`: <https://ui.shadcn.com/docs/components>
- `shadcn-changelog`: <https://ui.shadcn.com/docs/changelog>
- `shadcn-chat`: <https://ui.shadcn.com/docs/changelog/2026-06-chat-components>
- `kumo-llms`: <https://kumo-ui.com/llms.txt>
- `kumo-colors`: <https://kumo-ui.com/colors.md>
- `kumo-registry`: <https://kumo-ui.com/registry.md>
- `coss-llms`: <https://coss.com/ui/llms.txt>
- `supa-ui`: <https://supabase.com/ui>

[shadcn-components]: https://ui.shadcn.com/docs/components
[shadcn-changelog]: https://ui.shadcn.com/docs/changelog
[shadcn-chat]: https://ui.shadcn.com/docs/changelog/2026-06-chat-components
[kumo-llms]: https://kumo-ui.com/llms.txt
[kumo-colors]: https://kumo-ui.com/colors.md
[kumo-registry]: https://kumo-ui.com/registry.md
[coss-llms]: https://coss.com/ui/llms.txt
[supa-ui]: https://supabase.com/ui
