---
title: UI library landscape
status: draft
owner: Founder
updated: 2026-12-09
---

# UI library landscape

This document compares Bloopy v0.1 with other React UI libraries. It covers which components they have, their features, and how complete their docs are. Section 5 is the proposal for v0.2. Section 6 is a second audit, against Bloopy 0.7.0, with a proposal for v0.8. Section 7 is a third audit, against 59 libraries, with a recommendation for v1.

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

## 7. Third audit, for v1

The founder wants v1 to be complete, so that Bloopy adds components rarely after v1. Sections 1 and 6 compared Bloopy with libraries that look like it. This audit is much wider. It covers 59 libraries, and many of them look nothing like Bloopy: headless primitive layers, enterprise design systems, Vue and Svelte libraries, mobile kits, and retro and game kits. It looks hardest at primitives: inputs, overlays, layout, utilities, and hooks.

### Method

- Research date: 2026-12-09, from the primary sources listed under "Third audit" in [sources](#sources).
- We read each library's component index: its `llms.txt`, docs index, registry, or source tree. Some docs sites render only in the browser. For those, we read the GitHub source tree or the site's data files.
- We matched each index against one checklist of 160 items. A library counts once for an item if it has the item or a close equivalent. The count is a lower bound, because we read indexes, not every page.
- Bits UI and Melt UI count as one library. So do Angular CDK and Angular Aria, and 98.css and XP.css.
- Bloopy facts come from `packages/ui/src/index.ts` on `main` (81 component files and one block), plus the v0.12 work in progress: Autocomplete, Native select, Toggle group, Button group, Copy button, File upload, Color picker, Poll, Hold button, Slide to confirm, Wheel picker, Typography (Heading, Text, Prose), Aspect ratio, Table of contents, Tree view, and Infinite scroll.

Library codes:

| Group | Code | Library | Source |
| --- | --- | --- | --- |
| Headless | RP | Radix Primitives | [docs][radix-prim] |
| Headless | BU | Base UI 1.9 | [llms.txt][baseui-llms] |
| Headless | RAC | React Aria Components 1.23 | [llms.txt][rac-llms] |
| Headless | Ark | Ark UI 5.40 and Zag.js | [Ark llms.txt][ark-react-llms], [Zag llms.txt][zag-llms] |
| Headless | HUI | Headless UI 2.2 | [docs][headlessui] |
| Headless | AK | Ariakit 0.4 | [components][ariakit] |
| Headless | Reka | Reka UI 2.12 (Vue) | [llms.txt][reka-llms] |
| Headless | Bits | Bits UI 2.24 and Melt UI (Svelte) | [Bits llms.txt][bits-llms], [Melt docs][melt] |
| Headless | Kob | Kobalte 2.1 (Solid) | [llms.txt][kobalte-llms] |
| Headless | Ng | Angular CDK 22 and Angular Aria | [CDK source][angular-cdk], [Aria guide][angular-aria] |
| Enterprise | MUI | Material UI and the free MUI X parts | [llms.txt][mui-llms], [MUI X llms.txt][muix-llms], [licensing][muix-licensing] |
| Enterprise | AntD | Ant Design 6 | [llms.txt][antd-llms] |
| Enterprise | Flu | Fluent UI React v9 | [Storybook index][fluent-index] |
| Enterprise | Carbon | IBM Carbon | [components][carbon] |
| Enterprise | Atl | Atlassian Design System | [components][atlassian] |
| Enterprise | Pol | Shopify Polaris (web components, and the archived React repo) | [web components][polaris-wc], [React repo][polaris-repo] |
| Enterprise | Pri | GitHub Primer React | [components][primer] |
| Enterprise | S2 | Adobe React Spectrum S2 | [llms.txt][s2-llms] |
| Enterprise | EUI | Elastic EUI | [source][eui-repo] |
| Enterprise | BP | Blueprint | [source][blueprint-repo] |
| Enterprise | Ges | Pinterest Gestalt | [overview][gestalt] |
| Enterprise | Geist | Vercel Geist | [docs][geist] |
| Enterprise | BW | Uber Base Web | [source][baseweb-repo] |
| Enterprise | GOV | GOV.UK Design System | [components][govuk] |
| Enterprise | USWDS | U.S. Web Design System | [components][uswds] |
| Styled | Man | Mantine 9 | [llms.txt][mantine-llms] |
| Styled | Ch | Chakra UI v3 | [llms-components.txt][chakra-llms] |
| Styled | Hero | HeroUI v3 (free and Pro) | [llms.txt][hero-llms] |
| Styled | Park | Park UI | [source][park-repo] |
| Styled | Prime | PrimeReact 11 (and 10) | [llms.txt][prime-llms] |
| Styled | Semi | Semi Design | [source][semi-repo] |
| Styled | Arco | Arco Design React | [source][arco-repo] |
| Styled | TD | TDesign React | [llms.txt][tdesign-llms] |
| Styled | EP | Element Plus (Vue) | [llms.txt][element-llms] |
| Styled | Naive | Naive UI (Vue) | [source][naive-repo] |
| Styled | Nuxt | Nuxt UI 4 (Vue) | [llms.txt][nuxtui-llms] |
| Styled | Vfy | Vuetify (Vue) | [llms.txt][vuetify-llms] |
| Styled | Qsr | Quasar (Vue) | [components][quasar] |
| Styled | Daisy | DaisyUI 5 | [llms.txt][daisy-llms] |
| Styled | Flow | Flowbite and Flowbite React | [Flowbite source][flowbite-repo], [Flowbite React source][flowbite-react-repo] |
| Mobile | Io | Ionic | [components][ionic] |
| Mobile | Ko | Konsta UI | [docs][konsta] |
| Mobile | F7 | Framework7 | [React docs][f7] |
| Mobile | Vant | Vant 4 | [source][vant-repo] |
| Mobile | ADM | Ant Design Mobile | [source][adm-repo] |
| Mobile | Nut | NutUI React | [source][nutui-repo] |
| Mobile | Tam | Tamagui | [UI docs][tamagui] |
| Mobile | Glu | gluestack-ui | [components][gluestack] |
| Mobile | RNP | React Native Paper | [docs][rnp] |
| Mobile | RNR | react-native-reusables | [source][rnr-repo] |
| Mobile | M3 | Material 3 component list | [sitemap][m3-sitemap] |
| Mobile | HIG | Apple Human Interface Guidelines components | [components][hig] |
| Mobile | TG | Telegram UI for mini apps | [source][tgui-repo] |
| Playful | NES | NES.css | [source][nes-repo] |
| Playful | RPGUI | RPGUI | [docs][rpgui] |
| Playful | 8bit | 8bitcn | [registry][8bit-registry] |
| Playful | 98 | 98.css and XP.css | [98.css][css98], [XP.css][cssxp] |
| Playful | WB | Khan Academy Wonder Blocks | [packages][wonder-blocks] |
| Playful | Trophy | Trophy Gamification UI (a shadcn registry) | [source][trophy-ui] |

Sources we could not reach:

- `llms.txt` returned 404 for Radix, Headless UI, Ariakit, Melt UI, Primer, EUI, Park UI, Flowbite, and react-native-reusables. We used each library's docs pages or source tree instead.
- These sites render only in the browser, so we read the source tree or data files instead: Angular CDK docs, EUI, Blueprint, Base Web, Arco, TDesign, Vuetify's component list, Vant, Ant Design Mobile, Material 3, Apple HIG, Wonder Blocks' Storybook, and NES.css.
- `polaris-react.shopify.com` now redirects to shopify.dev. The Polaris React repo is archived.
- `semi.design/llms.txt` returned the site's HTML, not an index.
- Naive UI's English component URL returned 404.
- `flowbite-react.com` returned 429 (rate limited).
- `angular.dev/llms.txt` returned the app's HTML, not text.
- Geist: we found no public npm package. It looks like a docs and reference system (unverified).
- We found no open-source Duolingo-style React kit. Wonder Blocks (Khan Academy) has no game or reward parts. Trophy Gamification UI is the only reward kit we found.

### Components

Legend: ✓ = Bloopy has it. "In progress" = a v0.12 pull request adds it. ~ = a close equivalent (the note says which). · = not found. "Count" = libraries out of 59.

#### Inputs

| Item | Count | Seen in (examples) | Bloopy |
| --- | --- | --- | --- |
| Autocomplete (free text with suggestions) | 34 | BU, RAC, MUI, AntD, Man, HIG | In progress |
| File upload or dropzone | 31 | RAC, Ark, AntD, Man, Vant, TG | In progress |
| Date range picker | 30 | RAC, Ark, MUI (Pro), AntD, Man, Vant | ~ `Calendar` takes `mode="range"`. `DatePicker` is single only. |
| Time picker or time field | 29 | RAC, Reka, MUI, AntD, Man, Io, M3 | · |
| Toggle group | 29 | RP, BU, RAC, Ark, MUI, Man | In progress |
| Button group | 27 | MUI, AntD, Flu, Carbon, Man, M3 | In progress |
| Tags input (free-typed tags) | 26 | RAC, Ark, AntD, Pri, BP, Man, HIG | ~ `Combobox` with chips picks from a list. It does not create tags. |
| Multi-select | 26 | BU, RAC, MUI, AntD, Man, TG | ✓ `Combobox` with `multiple` |
| Color picker | 25 | RAC, Ark, AntD, Man, Ch, HIG | In progress |
| Toggle (pressed button) | 21 | RP, BU, RAC, Ark, MUI, RNP | ✓ `ToggleButton` |
| Typed date field (day, month, year) | 17 | RAC, Ark, Reka, MUI, GOV, USWDS | · |
| Date and time picker | 17 | RAC, MUI, AntD, Atl, Io, Glu | · |
| Search field | 17 | RAC, AntD, Flu, Carbon, Io, WB | ✓ `SearchInput` |
| Range calendar | 17 | RAC, Ark, Reka, MUI, Man, Vant | ✓ `Calendar` with `mode="range"` |
| Native select | 16 | HUI, MUI, Flu, Carbon, GOV, Daisy | In progress |
| Listbox (a list that is not in a popup) | 15 | RAC, Ark, Reka, Flu, S2, Man | ~ `ChoiceGroup`, `List` |
| Cascader (nested select) | 13 | Ark, AntD, Man, Semi, Vant, ADM | · |
| Checkbox card or radio card | 13 | Carbon, S2, EUI, BP, Man, Ch | ~ `ChoiceGroup` for one answer, `ChipGroup` for many |
| Copy button or clipboard | 12 | RAC, Ark, AntD, Carbon, Man, Ch | In progress |
| Color parts (swatch, field, slider, area) | 12 | RAC, Ark, Reka, Kob, S2, Man | In progress, with the color picker |
| Month or year picker | 12 | Ark, Reka, MUI, AntD, Man, Io | · |
| Character count | 10 | GOV, USWDS, AntD, Carbon, Ges, Vant | · |
| Tree select | 10 | AntD, Man, Prime, Semi, EP, ADM | · |
| Editable (inline edit) | 10 | Ark, Reka, AntD, Atl, EUI, BP | · |
| Rich text editor | 9 | EUI, Man, Ch, Hero (Pro), Nuxt, F7 | · |
| Transfer list (two lists) | 9 | MUI, AntD, Ch, Prime, Semi, EP | · |
| Mention input (@) | 8 | RAC, AntD, Man, Prime, Arco, Nuxt | · |
| Floating label | 7 | MUI, Carbon, Prime, Vfy, Daisy, Flow | · |
| Input mask | 6 | BW, USWDS, Man, Prime, Vfy, Qsr | · |
| Password strength | 4 | Ark, Kob, USWDS, Prime | ~ `Meter` next to `PasswordInput` |
| Angle slider or knob | 4 | Ark, Man, Prime, Qsr | · |
| Money input | 4 | Pol, USWDS, Man, Prime | ~ `NumberStepper` with an `Intl` currency format |
| Number keypad (on screen) | 4 | Vant, ADM, Nut, HIG | · |
| Emoji picker | 4 | RAC (example), Man, Hero (Pro), Nuxt | · |
| Signature pad | 3 | Ark, Vant, Nut | · |
| Phone number input | 3 | BW, Man, Flow | · |
| Image cropper | 3 | Ark, Semi, Nut | · |

#### Overlays and feedback

| Item | Count | Seen in (examples) | Bloopy |
| --- | --- | --- | --- |
| Page banner (a message across the top) | 20 | Flu, Carbon, Atl, Pri, GOV, RNP | ~ `Alert` at the top of a page |
| Non-modal dialog or floating panel | 18 | BU, RAC, Ark, MUI, Flu, HIG | ~ `Popover` |
| Indicator (a dot or count on an avatar, icon, or tab) | 16 | MUI, AntD, Flu, S2, Man, Daisy | · `Badge` is a pill on its own. `Avatar` and `TabBarItem` take no indicator. |
| Lightbox or image viewer | 15 | AntD, S2, Man, Semi, F7, Vant | · |
| Loading overlay | 14 | MUI, AntD, Carbon, Man, Io, Vant | ~ `Spinner` on a scrim |
| Hover card | 14 | RP, BU, RAC, Ark, Man, Ch | ✓ `PreviewCard` |
| Notification card (not a toast) | 13 | AntD, Carbon, Atl, Man, Ko, F7 | ~ `Alert`, `Toast` |
| Mobile popup | 13 | Man, TD, Vfy, Io, Vant, M3 | ✓ `Sheet`, `Dialog` |
| Chat messages and a prompt input | 12 | MUI (X Chat), S2 (AI), Semi, TD, Nuxt, F7 | ~ `SpeechBubble` |
| Button loading state | 6 | [MUI][mui-button], [AntD][antd-button], [Man][mantine-button], [Ch][chakra-button], [RAC][rac-button], [Hero][hero-button] | · shadcn puts a `Spinner` in the button, and Base UI documents `focusableWhenDisabled` for it ([shadcn][shadcn-button], [BU][baseui-button]). |
| Result screen (success, error, 404) | 9 | AntD, GOV, Man, Arco, ADM, Nut | ~ `EmptyState`, `Celebration` |
| Popconfirm (confirm in a popover) | 7 | AntD, Prime, Semi, Arco, TD, EP | ~ `Popover` with two buttons |
| Command search (spotlight) | 7 | Bits, BP, Geist, Man, Ch, Nuxt | ✓ `CommandPalette` |
| Toggletip or contextual help | 5 | Carbon, Ch, Flu (InfoLabel), S2 (ContextualHelp), Ges (HelpButton) | ~ `Popover` on an info `IconButton` |
| Bulk action bar | 5 | Man, Ch, Hero (Pro), S2, Pol | ~ `DataTableToolbar` with `DataTableSelectionCount` |
| Top loading bar | 4 | Man (NavigationProgress), Naive, Qsr, Pol | ~ `Progress` |
| Nested drawers | 4 | BU, AntD, BP, Man | ~ `Sheet` is a Base UI Drawer, which nests |
| Error summary (a list of form errors) | 2 | GOV, USWDS | ~ `Form` and `FieldError` |

#### Display

| Item | Count | Seen in (examples) | Bloopy |
| --- | --- | --- | --- |
| Typography (heading, text) | 32 | MUI, AntD, Atl, Man, Io, TG | In progress |
| Tree view | 30 | RAC, Ark, MUI, AntD, HIG, 98 | In progress |
| Tag (a label that can be removed) | 27 | RAC, MUI, AntD, Pri, Man, GOV | ✓ `Badge`, `Chip`, `ComboboxChip` |
| Timeline | 21 | MUI, AntD, Pri, EUI, Man, TG | · `Steps` shows progress dots, not dated events |
| Descriptions (label and value pairs) | 14 | AntD, Carbon, Pol, GOV, Man, Ch | ~ `List` with `ListItemEnd`, `Table` |
| Stat (label, value, change) | 14 | AntD, Atl, EUI, Ges, Man, Daisy | ~ `NumberTicker` in a `Card` |
| Inline code | 12 | AntD, Carbon, Atl, EUI, Man, Ch | In progress, in Prose |
| Text truncation | 12 | AntD, Flu, Pri, EUI, Geist, Man | ~ Tailwind `truncate` and `line-clamp-*` |
| Formatting (number, bytes, relative time) | 12 | RAC, Ark, Pri, EUI, Geist, Man | ~ `Intl` in the browser |
| Highlight (marks a search match) | 8 | Ark, AntD, EUI, Man, Ch, Vant | · |
| Event calendar or scheduler | 8 | MUI, AntD, Man, Semi, EP, Vfy | · |
| Watermark | 8 | AntD, Arco, TD, EP, Vant, ADM | · |
| Read more (spoiler) | 8 | AntD, Geist, GOV, Man, Vant, TG | ~ `Collapsible` |
| Clipboard text (text with a copy button) | 8 | AntD, Carbon, EUI, Geist, Man, Ch | In progress, with the copy button |
| QR code | 7 | Ark, AntD, Man, Ch, TD, Flow | · |
| Gauge | 7 | MUI, AntD, S2, Man, F7, HIG | ~ `Meter`, `ProgressRing` |
| Image gallery | 6 | MUI, AntD, S2, Ges, Daisy, Flow | · |
| Blockquote | 5 | Man, Ch, Naive, Flow, TG | In progress, in Prose |
| Marquee | 5 | Ark, Man, Ch, Naive, Nuxt | · |
| Sparkline | 5 | MUI, Man, Ch, Vfy, 8bit | ~ `ChartLine` |
| Person (avatar, name, and a line of text) | 4 | Flu (Persona), Man (Persona), Nuxt (User), Geist (Entity) | ~ `ListItem` with `Avatar` |
| Masonry | 4 | MUI, AntD, Ges, Flow | · |
| Diff viewer | 2 | EUI, Man | · |

#### Navigation

| Item | Count | Seen in (examples) | Bloopy |
| --- | --- | --- | --- |
| Side navigation | 18 | RAC, AntD, Flu, Carbon, Man, RNP | ✓ `Sidebar` |
| Table of contents (anchor) | 13 | Ark, AntD, Ges, USWDS, Man, Nuxt | In progress |
| Back to top | 11 | AntD, Man, Semi, EP, Qsr, Vant | ~ `Fab` |
| Sticky (affix) | 11 | AntD, Pol, Ges, Man, Qsr, Vant | ~ Tailwind `sticky` |
| Speed dial (a FAB that opens actions) | 10 | MUI, AntD, Prime, Vfy, Io, M3 | ~ `Fab` with `Menu` |
| Page header (title, description, actions) | 9 | Carbon, Atl, Pri, EUI, Ges, Nuxt | ~ `TopAppBar` on phones |
| Bottom navigation (dock) | 6 | MUI, BW, Prime, Vfy, Daisy, Flow | ✓ `TabBar` |
| Skip link | 5 | Carbon, Atl, EUI, GOV, Ch | · |
| A to Z index bar | 4 | F7, Vant, ADM, Nut | · |

#### Mobile

| Item | Count | Seen in (examples) | Bloopy |
| --- | --- | --- | --- |
| Action sheet | 14 | BU, RAC, Io, Ko, Vant, HIG | ✓ `Menu` shows as a sheet on phones |
| Segmented control in a top bar | 10 | Io, Ko, F7, Vant, M3, HIG | ✓ `SegmentedControl` |
| Back button and navigation stack | 10 | BP, BW, GOV, Io, F7, RNP | ~ `TopAppBarStart` holds a back button. The stack is the router's job. |
| Search bar | 9 | Io, Ko, F7, Vant, M3, HIG | ✓ `SearchInput` |
| Wheel picker | 7 | Semi, Io, F7, Vant, ADM, HIG | In progress |
| Pull to refresh | 7 | Vfy, Qsr, Io, F7, Vant, ADM | ✓ |
| Safe-area utilities | 7 | Io, Ko, F7, Vant, ADM, Nut, TG | ~ Bloopy components keep clear of the notch, but Bloopy exports no utility for app screens |
| Collapsing large title | 7 | BW, Man (useHeadroom), Io, Ko, F7, M3 | ~ `TopAppBar` shows an edge on scroll |
| Swipe actions | 6 | Qsr, Io, F7, Vant, ADM, Nut | ✓ |
| Card swiper (a stack to swipe away) | 5 | Daisy, F7, Vant, ADM, Nut | · |
| Icon grid (shortcuts) | 4 | EUI, Vant, ADM, Nut | ~ Tailwind `grid` with buttons |
| Notice bar | 3 | Vant, ADM, Nut | ~ `Alert` |
| Share sheet | 2 | Vant, HIG | · The browser's Web Share API covers it |
| Barrage (flying comments) and coupons | 1 to 2 | Vant, Nut | · |

#### Game and reward

| Item | Count | Seen in | Bloopy |
| --- | --- | --- | --- |
| Window chrome (title bar, frame) | 7 | Geist, Man, Qsr, Daisy, NES, RPGUI, 98 | · |
| Speech balloon | 4 | Qsr, Daisy, Flow, NES | ✓ `SpeechBubble` |
| Pixel icons | 3 | NES, RPGUI, 8bit | · |
| Health, mana, and XP bars | 2 | RPGUI, 8bit | ✓ `Hearts`, `XpBar` |
| Dialogue box | 2 | NES, 8bit | ~ `SpeechBubble` with `Mascot` |
| Leaderboard podium (top three) | 1 | Trophy | ~ `Leaderboard` |
| Streak calendar (a month of streak days) | 1 | Trophy | ~ `StreakWeek` shows one week |
| Points or currency counter | 1 | Trophy (points-badge) | ~ `StreakCounter` shows only the flame |
| Unlock reveal | 1 | Trophy (milestone-unlocked) | ✓ `Achievement`, `Celebration` |
| Quest log, save slots, pause menu, game over | 1 | 8bit (blocks) | ~ `List`, `Progress`, `Dialog`, `Celebration` |
| Reaction picker | 1 | Hero (Pro EmojiReactionButton) | · |
| Inventory grid, spin wheel, scratch card, loot box, level map | 0 | None | · |

What this shows:

- Of the components found in 20 or more libraries, Bloopy and the v0.12 work lack only four: a date range on `DatePicker` (30), a time picker (29), Link (27, in the next table), and a timeline (21). Icon and Image are as common, but Bloopy does not need them (see the next table).
- The long tail below 10 libraries is mostly enterprise data entry (cascader, transfer list, mention, mask) or domain widgets (scheduler, watermark, diff).
- No library has a level map, a spin wheel, a scratch card, or a loot box. The reward kit stays unique to Bloopy. Trophy, the one reward kit we found, has a podium, a streak calendar, and a points badge that Bloopy lacks.

### Primitives, utilities, and hooks

Base UI already gives Bloopy portals, focus traps, dismiss on outside press, roving focus, scroll lock, presence, and the `render` prop, inside each component. Tailwind gives it layout. So most of these are not needed as components.

| Item | Count | Bloopy today | Does Bloopy need it? |
| --- | --- | --- | --- |
| Divider | 36 | ✓ `Separator` | Done. |
| Icon | 30 | · Components size any SVG they hold | No. Any icon set works. The docs should state the rule: decorative icons get `aria-hidden`, and icon-only buttons need a label, which `IconButton` already requires. |
| Link | 27 | · | **Yes.** "Forgot password?" and links in text need a focus ring, an underline, and a router `render`. `buttonStyles` has no link look. |
| Locale provider | 26 | · | **Yes.** It is planned with built-in translated strings. One provider should set locale, direction, and labels. |
| Virtualized list | 26 | · | Not as a component. Base UI, Mantine, and Chakra show TanStack Virtual recipes. Bloopy should do the same for `List`, `Combobox`, and `DataTable`. |
| Image (fallback, lazy) | 24 | ~ `Avatar` falls back | No. `<img loading="lazy">` and the aspect ratio in progress cover it. |
| Portal | 23 | ~ Each overlay uses Base UI's `Portal` part | No. |
| Presence and transitions | 22 | ~ Base UI's `data-starting-style` and `data-ending-style`, with Bloopy's springs | No. |
| Grid | 18 | ~ Tailwind `grid` | No. |
| App shell (header, side, footer) | 17 | ~ `Sidebar`, `TopAppBar`, `TabBar` | No. Blocks show whole screens. |
| Theme provider | 17 | ~ CSS variables, the `.dark` class, and theme presets | No. |
| Config or defaults provider | 16 | ~ `FeedbackProvider`, `DirectionProvider`, `TooltipProvider` | Fold into the locale provider above, so an app wraps one provider, not four. |
| `render` prop (slot, `asChild`) | 15 | ~ Parts on Base UI and `List` take `render`. Fifteen component files built without Base UI do not, such as `Card`, `Badge`, `Alert`, and `Fab`. | **Yes.** A lesson card that is a link needs `render={<a />}`. Every part should take it before the API freezes. |
| Stack or flex | 14 | ~ Tailwind `flex` and `gap-*` | No. |
| Focus trap | 14 | ~ Base UI | No. |
| Label | 14 | ~ `FieldLabel` | No. |
| Visually hidden | 13 | ~ Tailwind `sr-only` | No. |
| Group, wrap, cluster | 12 | ~ Tailwind `flex-wrap` | No. |
| Infinite scroll | 12 | In progress | Done with v0.12. |
| Aspect ratio | 11 | In progress | Done with v0.12. |
| Drag and drop, sortable | 11 | · | Later. It needs a dependency and an ADR. |
| Box | 9 | ~ A `div` with Tailwind classes | No. |
| Show or hide at a breakpoint | 8 | ~ Tailwind `max-sm:hidden` | No. |
| Spacer | 8 | ~ Tailwind `grow` | No. |
| Hotkeys | 8 | ~ `Kbd`, `CommandPalette` | Later, as a small hook. |
| Safe-area utilities | 7 | ~ Inside components only | **Yes.** The brief promises safe areas. App screens need the same `pb-safe` style utilities that the components use. |
| Dismiss on outside press, roving focus | 7 each | ~ Base UI | No. |
| Container | 6 | ~ Tailwind `container`, `max-w-*` | No. |
| CSP provider | 6 | · | **Yes, small.** Base UI's `CSPProvider` adds a `nonce` to the inline styles that `ScrollArea` and `Select` render. Bloopy should re-export it and document it. |
| Collection helpers, focus ring | 6 each | ~ Base UI, the `focus-ring` utility | No. |
| Center | 5 | ~ Tailwind `grid place-items-center` | No. |
| Client only, environment (shadow DOM) | 5 each | · | No. |
| Live region (announcer) | 5 | ~ `Toast` and each component's own live region | No. |
| Section, bleed, inset | 4 | ~ Tailwind margins | No. |
| Scroll lock | 4 | ~ Base UI | No. |
| Download trigger, iframe | 1 to 3 | · | No. |

Hooks:

| Hook | Count | Bloopy today | Does Bloopy need it? |
| --- | --- | --- | --- |
| Breakpoint or media query | 9 and 7 | ~ `useSheetQuery`, for the phone query only | No. Tailwind variants cover layout. Base UI has only an unstable one. |
| `useId` | 8 | ~ React `useId` | No. |
| Element size (resize observer) | 7 | · | No. |
| Timer or interval | 6 | ~ `Countdown` leaves the clock to the app | No. |
| Hotkeys | 6 | · | Later. |
| Locale-aware filter | 6 | ~ Base UI `Combobox.useFilter` | No. Document it on the `Combobox` page. |
| Controllable state | 5 | ~ Internal | No. |
| Clipboard | 4 | In progress inside the copy button | Export the hook that the copy button uses. It costs nothing. |
| Local storage, window size | 4 each | · | No. |
| Debounce, intersection, color scheme, long press, hover | 3 each | ~ `usePress` | No. |
| Disclosure, click outside, reduced motion, focus trap | 2 each | ~ Base UI, and CSS `motion-safe` | No. |

### Features beyond components

| Feature | Libraries with it | Bloopy | Verdict |
| --- | --- | --- | --- |
| Built-in translated strings | Naive (79 locale files), Qsr (75), EP (68), Nuxt (66), Semi (57), Vfy (46), Vant (39), ADM (28), Arco (19), RAC (30+ languages), AntD, MUI, BW, EUI | · Labels such as "Close" and "Show" are in English | Before v1. Already planned. |
| Locale-aware dates, numbers, and calendar systems | RAC, Ark, Reka, Bits (`@internationalized/date`), MUI X, Man | ~ `Calendar` through react-day-picker | Before v1, with the locale provider. |
| Server Components support | Man (FAQ), Ch (page), RAC (`SSRProvider`, Next.js App Router), Nuxt, EP | · No component file has a `"use client"` directive | **Before v1.** A Next.js App Router page that imports a Bloopy component from a server component fails, because the components use hooks. |
| CSP nonce | BU, RAC, Reka, AntD, Man, Nuxt, MUI | · | Before v1. Re-export `CSPProvider` and document it. |
| RTL | RP, BU, MUI, AntD, Flu, S2, Man, Ch, Io, F7 | ✓ | Done. |
| Form library guides | BU, RAC, Ark, AntD, Man, Ch, Nuxt | ✓ React Hook Form and TanStack Form guide | Done. |
| Density or compact mode | MUI, AntD, Flu, Carbon, EUI, S2, BP, Vfy, Qsr | ~ Per-component `size` | Does not fit. Chunky shapes and large touch targets are the product. |
| Virtualization | RAC, MUI X, AntD, S2, EUI, EP, Naive, Vfy, Qsr, Nuxt | · | Later, as a docs recipe. |
| Shadow DOM and iframe support | Ark, MUI, Flu, Man, Ch | · | Does not fit for now. |
| Test utilities | RAC and S2 (testers), Ng (harnesses), Ch and Man (guides) | ~ Tests in the repo | Later, as a guide. |
| iOS and Material modes | Io, F7, Ko, TG | · | Does not fit. Bloopy has one look. |
| Page transitions and a navigation stack | Io, F7 | · | Does not fit. That is the router's job. |
| Keyboard avoidance | Io, BU Drawer | ~ `Sheet` is a Base UI Drawer, which is aware of the virtual keyboard | Done through Base UI. |
| Agent bridge (WebMCP) | Reka, Bits | ~ The site publishes `components.json` for agents | Later. A bridge can build on `components.json`. |
| Unstyled mode | Prime, Man | · | Does not fit. Base UI is the unstyled layer. |
| Theme editor | Semi, Arco, Naive, Prime, sh, Hero, Man | ✓ | Done. |

### shadcn's Trace

Trace is an AI component that shadcn added in October 2026 ([page][shadcn-trace], [changelog][shadcn-changelog]). Its page calls it "the building block for reasoning, tool calls, sources and more". It shows the steps an agent takes, such as calling a tool, running a subagent, or editing a file.

- It is a list of lines. Each line has an icon, a title, an optional description, and a status: running, error, or pending. A running line shimmers, except under reduced motion.
- A line can expand, link out, or open a dialog or sheet. Lines can nest.
- Its parts are `Trace`, `TraceLine`, `TraceIcon`, `TraceTitle`, `TraceDescription`, and `TraceCollapsible` with a trigger and content. It depends only on `Collapsible`.
- The demo uses the AI SDK with Message, Bubble, and Code Block. It is the base of shadcn's AI patterns: chain of thought, plan, reasoning, sources, tool, and task.

Does it fit? Not for v1. Trace serves agent and chat apps, and Bloopy has no chat kit yet. Twelve libraries now have chat parts (see the table above), so an AI tutor kit is a fair 1.x idea: chat messages on `SpeechBubble`, a prompt input on `InputGroup`, and a playful Trace that shows "Bloop is thinking" steps. Trace should come with that kit, not alone.

### Recommendation for v1

Be strict: an item goes before v1 only if a real product would hit it and no Bloopy component covers it.

#### Add before v1

| Item | Type | Reason |
| --- | --- | --- |
| `"use client"` directives | Feature | No Bloopy file has one, so Next.js App Router apps fail when a server component imports Bloopy. |
| Built-in translated strings, in one provider with locale and direction | Feature | Planned. A non-English app cannot change "Close" today. One provider replaces four. |
| `render` on every part | API | 15 component files built without Base UI lack it. A card that is a link needs it, and it is easier to add before the API freezes. |
| Time picker | Component | 29 libraries. A daily reminder time is core to a streak app. Build it on the Wheel picker in a `Sheet` on phones and in a `Popover` on a desktop. |
| Date range on `DatePicker` | Feature | 30 libraries. `Calendar` already has `mode="range"`. Dashboards need range filters. |
| Date field (day, month, year) | Component | 17 libraries. Sign-up asks for a birthday, and a calendar is the wrong tool for that. Build three numeric `Input` fields in a `Fieldset`, as in the GOV.UK date input. |
| Link | Component | 27 libraries. Every form and text has links. Ship it with Typography. |
| Indicator (dot or count) | Component | 16 libraries. Unread counts on a tab and "online" on an avatar. `Badge` cannot sit on another element. |
| Timeline | Component | 21 libraries. Activity feeds, order status, and streak history. `Steps` shows progress, not dated events. |
| Stat | Component | 14 libraries. The stats grid on a profile ("Total XP", "Best streak") and dashboard KPIs. Build it on `NumberTicker`. |
| Button loading state | Feature | 6 libraries have a prop. Every submit button needs one, and Base UI's `focusableWhenDisabled` guidance is easy to get wrong. |
| Character count | Feature | 10 libraries. A bio or a username has a limit. Add it as a `Field` part with a polite live region. |
| Safe-area utilities | Feature | 7 mobile libraries. The brief promises safe areas, and app screens need the same insets the components use. |
| Points counter (generalize `StreakCounter`) | Component | Gamified top bars often show gems or coins next to the streak. `StreakCounter` shows only the flame. |
| `CSPProvider` re-export and docs | Feature | Strict CSP sites break on the inline styles in `ScrollArea` and `Select`. |
| Skip link | Component | 5 libraries. Pages with a `Sidebar` need it for WCAG 2.4.1. It is tiny. |

#### Fits, later (1.x)

| Item | Reason |
| --- | --- |
| Tags input | A `Combobox` example that creates a chip covers most uses. |
| Date and time, month, and year pickers | Examples that compose `DatePicker` and the time picker cover most uses. |
| Card swiper | Flashcards fit the brand, but it needs a gesture design like swipe actions. |
| Level map (lesson path) | No library has one. It is a block, not a component. |
| Leaderboard podium and streak calendar | Small reward kit additions. Only Trophy has them. |
| Chat kit with a playful Trace | An AI tutor. 12 libraries have chat parts. See the Trace section. |
| Drag and drop, sortable | Needs a dependency and an ADR. |
| Rich text editor and mentions | Needs a dependency, such as Tiptap, and an ADR. |
| Lightbox or image viewer | Photo apps need it. Bloopy's first verticals do not. |
| Speed dial | `Fab` with `Menu` covers it. |
| Number keypad | Math quizzes. The native numeric keyboard covers most cases. |
| Reaction picker and emoji picker | Social features. Wait for demand. |
| Toggletip | `Tooltip` does not open on touch. A `Popover` example covers it now. |
| Bulk action bar and top loading bar | Dashboard and route polish. `DataTableToolbar` and `Progress` cover the basics. |
| Collapsing large title | An iOS pattern for `TopAppBar`. |
| Highlight, QR code, inline edit, input mask, phone input | Each is real but rare. QR and phone need data or a dependency. |
| Password strength, error summary, popconfirm | Examples with `Meter`, `Form`, and `Popover`. |
| Virtualization recipe, test guide, hotkeys hook, agent bridge | Docs and helpers, not components. |

#### Does not fit

| Item | Reason |
| --- | --- |
| Box, Stack, Grid, Container, Center, Spacer, Show or hide, Visually hidden | Tailwind covers them. shadcn-style libraries do not wrap them. |
| Portal, focus trap, presence, dismissable layer, roving focus, scroll lock | Base UI handles them inside each component. |
| Theme provider and density mode | CSS variables do theming. A compact mode works against chunky, large targets. |
| iOS and Material modes, navigation stack, page transitions | One look. Routing belongs to the router. |
| Cascader, transfer list, tree select | Enterprise data entry. `Combobox` and the tree view cover the rest. |
| Event calendar, scheduler, Kanban, org chart, JSON viewer, diff viewer, terminal, video player, map | Large domain widgets with their own libraries. |
| Floating label | A Material look. Bloopy puts labels above fields. |
| Watermark, marquee, barrage | Motion noise or a niche need. |
| Signature pad, image cropper, angle slider | Niche. |
| Coupons, address forms, product action bars | Commerce blocks, not components. |
| Window chrome, pixel icons, retro frames | A retro look that is not Bloopy's. |
| Spin wheel, scratch card, loot box | Chance-based rewards. Bloopy's rewards are earned, and loot boxes are regulated in some countries. |
| Icon component, notification center, unstyled mode | Any icon set works. An inbox is an app feature. Base UI is the unstyled layer. |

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

Third audit (section 7):

- `ark-react-llms`: <https://ark-ui.com/llms-react.txt>
- `zag-llms`: <https://zagjs.com/llms.txt>
- `headlessui`: <https://headlessui.com>
- `ariakit`: <https://ariakit.org/components>
- `reka-llms`: <https://reka-ui.com/llms.txt>
- `bits-llms`: <https://bits-ui.com/llms.txt>
- `melt`: <https://www.melt-ui.com/docs/introduction>
- `kobalte-llms`: <https://kobalte.dev/llms.txt>
- `angular-cdk`: <https://github.com/angular/components/tree/main/src/cdk>
- `angular-aria`: <https://angular.dev/guide/aria/overview>
- `mui-llms`: <https://mui.com/material-ui/llms.txt>
- `muix-llms`: <https://mui.com/x/llms.txt>
- `muix-licensing`: <https://mui.com/x/introduction/licensing/>
- `antd-llms`: <https://ant.design/llms.txt>
- `fluent-index`: <https://react.fluentui.dev/index.json>
- `carbon`: <https://carbondesignsystem.com/components/overview/components/>
- `atlassian`: <https://atlassian.design/components>
- `polaris-wc`: <https://shopify.dev/docs/api/app-home/polaris-web-components>
- `polaris-repo`: <https://github.com/Shopify/polaris>
- `primer`: <https://primer.style/product/components/>
- `eui-repo`: <https://github.com/elastic/eui>
- `blueprint-repo`: <https://github.com/palantir/blueprint>
- `gestalt`: <https://gestalt.pinterest.systems/web/overview>
- `geist`: <https://vercel.com/geist/introduction>
- `baseweb-repo`: <https://github.com/uber/baseweb>
- `govuk`: <https://design-system.service.gov.uk/components/>
- `uswds`: <https://designsystem.digital.gov/components/overview/>
- `park-repo`: <https://github.com/chakra-ui/park-ui>
- `prime-llms`: <https://primereact.org/llms.txt>
- `semi-repo`: <https://github.com/DouyinFE/semi-design>
- `arco-repo`: <https://github.com/arco-design/arco-design>
- `tdesign-llms`: <https://static.tdesign.tencent.com/react/llms.txt>
- `element-llms`: <https://element-plus.org/llms.txt>
- `naive-repo`: <https://github.com/tusen-ai/naive-ui>
- `nuxtui-llms`: <https://ui.nuxt.com/llms.txt>
- `vuetify-llms`: <https://vuetifyjs.com/llms.txt>
- `quasar`: <https://quasar.dev/vue-components>
- `daisy-llms`: <https://daisyui.com/llms.txt>
- `flowbite-repo`: <https://github.com/themesberg/flowbite>
- `flowbite-react-repo`: <https://github.com/themesberg/flowbite-react>
- `f7`: <https://framework7.io/react/>
- `vant-repo`: <https://github.com/youzan/vant>
- `adm-repo`: <https://github.com/ant-design/ant-design-mobile>
- `nutui-repo`: <https://github.com/jdf2e/nutui-react>
- `tamagui`: <https://tamagui.dev/ui/intro>
- `gluestack`: <https://gluestack.io/ui/docs/components/all-components>
- `rnp`: <https://oss.callstack.com/react-native-paper/>
- `rnr-repo`: <https://github.com/founded-labs/react-native-reusables>
- `m3-sitemap`: <https://m3.material.io/sitemap.xml>
- `hig`: <https://developer.apple.com/design/human-interface-guidelines/components>
- `tgui-repo`: <https://github.com/Telegram-Mini-Apps/TelegramUI>
- `nes-repo`: <https://github.com/nostalgic-css/NES.css>
- `rpgui`: <https://ronenness.github.io/RPGUI/>
- `css98`: <https://jdan.github.io/98.css/>
- `cssxp`: <https://botoxparty.github.io/XP.css/>
- `wonder-blocks`: <https://github.com/Khan/wonder-blocks>
- `trophy-ui`: <https://github.com/trophyso/ui>
- `shadcn-trace`: <https://ui.shadcn.com/docs/components/trace>
- `shadcn-button`: <https://ui.shadcn.com/docs/components/button>
- `baseui-button`: <https://base-ui.com/react/components/button.md>
- `mui-button`: <https://mui.com/material-ui/react-button/>
- `antd-button`: <https://ant.design/components/button>
- `mantine-button`: <https://mantine.dev/core/button/>
- `chakra-button`: <https://chakra-ui.com/docs/components/button>
- `rac-button`: <https://react-aria.adobe.com/Button>
- `hero-button`: <https://heroui.com/docs/react/components/button>

[ark-react-llms]: https://ark-ui.com/llms-react.txt
[zag-llms]: https://zagjs.com/llms.txt
[headlessui]: https://headlessui.com
[ariakit]: https://ariakit.org/components
[reka-llms]: https://reka-ui.com/llms.txt
[bits-llms]: https://bits-ui.com/llms.txt
[melt]: https://www.melt-ui.com/docs/introduction
[kobalte-llms]: https://kobalte.dev/llms.txt
[angular-cdk]: https://github.com/angular/components/tree/main/src/cdk
[angular-aria]: https://angular.dev/guide/aria/overview
[mui-llms]: https://mui.com/material-ui/llms.txt
[muix-llms]: https://mui.com/x/llms.txt
[muix-licensing]: https://mui.com/x/introduction/licensing/
[antd-llms]: https://ant.design/llms.txt
[fluent-index]: https://react.fluentui.dev/index.json
[carbon]: https://carbondesignsystem.com/components/overview/components/
[atlassian]: https://atlassian.design/components
[polaris-wc]: https://shopify.dev/docs/api/app-home/polaris-web-components
[polaris-repo]: https://github.com/Shopify/polaris
[primer]: https://primer.style/product/components/
[eui-repo]: https://github.com/elastic/eui
[blueprint-repo]: https://github.com/palantir/blueprint
[gestalt]: https://gestalt.pinterest.systems/web/overview
[geist]: https://vercel.com/geist/introduction
[baseweb-repo]: https://github.com/uber/baseweb
[govuk]: https://design-system.service.gov.uk/components/
[uswds]: https://designsystem.digital.gov/components/overview/
[park-repo]: https://github.com/chakra-ui/park-ui
[prime-llms]: https://primereact.org/llms.txt
[semi-repo]: https://github.com/DouyinFE/semi-design
[arco-repo]: https://github.com/arco-design/arco-design
[tdesign-llms]: https://static.tdesign.tencent.com/react/llms.txt
[element-llms]: https://element-plus.org/llms.txt
[naive-repo]: https://github.com/tusen-ai/naive-ui
[nuxtui-llms]: https://ui.nuxt.com/llms.txt
[vuetify-llms]: https://vuetifyjs.com/llms.txt
[quasar]: https://quasar.dev/vue-components
[daisy-llms]: https://daisyui.com/llms.txt
[flowbite-repo]: https://github.com/themesberg/flowbite
[flowbite-react-repo]: https://github.com/themesberg/flowbite-react
[f7]: https://framework7.io/react/
[vant-repo]: https://github.com/youzan/vant
[adm-repo]: https://github.com/ant-design/ant-design-mobile
[nutui-repo]: https://github.com/jdf2e/nutui-react
[tamagui]: https://tamagui.dev/ui/intro
[gluestack]: https://gluestack.io/ui/docs/components/all-components
[rnp]: https://oss.callstack.com/react-native-paper/
[rnr-repo]: https://github.com/founded-labs/react-native-reusables
[m3-sitemap]: https://m3.material.io/sitemap.xml
[hig]: https://developer.apple.com/design/human-interface-guidelines/components
[tgui-repo]: https://github.com/Telegram-Mini-Apps/TelegramUI
[nes-repo]: https://github.com/nostalgic-css/NES.css
[rpgui]: https://ronenness.github.io/RPGUI/
[css98]: https://jdan.github.io/98.css/
[cssxp]: https://botoxparty.github.io/XP.css/
[wonder-blocks]: https://github.com/Khan/wonder-blocks
[trophy-ui]: https://github.com/trophyso/ui
[shadcn-trace]: https://ui.shadcn.com/docs/components/trace
[shadcn-button]: https://ui.shadcn.com/docs/components/button
[baseui-button]: https://base-ui.com/react/components/button.md
[mui-button]: https://mui.com/material-ui/react-button/
[antd-button]: https://ant.design/components/button
[mantine-button]: https://mantine.dev/core/button/
[chakra-button]: https://chakra-ui.com/docs/components/button
[rac-button]: https://react-aria.adobe.com/Button
[hero-button]: https://heroui.com/docs/react/components/button
