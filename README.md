<p align="center">
  <img src="apps/www/public/favicon.svg" width="88" alt="" />
</p>

<h1 align="center">Bloopy</h1>

<p align="center"><strong>UI that feels good to press.</strong></p>

<p align="center">
  <a href="https://outlier-hq.github.io/bloopy">Website</a> ·
  <a href="https://outlier-hq.github.io/bloopy/docs/getting-started">Docs</a> ·
  <a href="https://outlier-hq.github.io/bloopy/demo">Demo app</a> ·
  <a href="DESIGN.md">Style rules</a>
</p>

Bloopy is a React component library for apps that should feel a bit like a game. It has the usual parts, and then the ones you'd otherwise build yourself: streaks, XP bars, achievements, confetti, and a blob named Bloop who cheers people on. We build it on [Base UI](https://base-ui.com) and Tailwind CSS v4, and ship it as a [shadcn](https://ui.shadcn.com) registry, so the code ends up in your repo and you can change any of it.

![The Bloopy landing page: a big headline, "UI that feels good to press", next to a press-me button and the mascot Bloop](docs/assets/hero.png)

## Why Bloopy

- **A press you can feel.** Every button, tile, and toggle floats on a soft shadow and shrinks a little when you touch it. It's quick, and it doesn't wobble. Touch, mouse, and keyboard all get the same press.
- **A reward kit.** XP bars, streaks, achievements, level-up celebrations, and confetti are components you install. We think rewards are where most gamified apps go wrong, so each one comes with rules for when to use it.
- **Made for thumbs.** Large targets, bottom sheets, a tab bar, and safe areas by default.
- **Right to left.** Every component mirrors for Arabic, Hebrew, Persian, and Urdu.
- **Your people's language.** A `LocaleProvider` and language packs for Indonesian, Spanish, Brazilian Portuguese, French, German, Japanese, Simplified Chinese, and Arabic translate every word that components show or say, and format numbers and dates.
- **Sound and haptics, if you want them.** Small synthesized sounds and short vibrations. They're off until the person turns them on, because a surprise sound on a train is nobody's idea of fun.
- **Easy for AI agents.** A shadcn registry with a `@bloopy` namespace, an [`llms.txt`](https://outlier-hq.github.io/bloopy/llms.txt), a [`components.json`](https://outlier-hq.github.io/bloopy/components.json) with every prop and example, style rules in [`DESIGN.md`](DESIGN.md) and one short file per topic in [`design/`](design), an agent skill (`npx skills add outlier-hq/bloopy`), and lint rules that tell an agent how to fix a mistake.

<p align="center">
  <img src="docs/assets/demo.gif" width="320" alt="The demo quiz app: a lesson with a right answer, a wrong answer that shakes, and a celebration with confetti" />
</p>

![Bloopy components in dark mode: answer tiles, a checkbox, a slider, progress, tabs, avatars, badges, medals, buttons, and three mascots](docs/assets/components-dark.png)

## Install

You need a React 19 app with Tailwind CSS v4. Set up shadcn if you have not yet:

```sh
npx shadcn@latest init
```

Add all of Bloopy: the theme, the fonts, the feedback provider, and every component.

```sh
npx shadcn@latest add https://outlier-hq.github.io/bloopy/r/bloopy.json -o
```

Or add one component and what it needs:

```sh
npx shadcn@latest add https://outlier-hq.github.io/bloopy/r/xp-bar.json
```

Then use it:

```tsx
import { Button } from "@/components/ui/button";
import { XpBar } from "@/components/ui/xp-bar";

export const Lesson = () => (
  <>
    <XpBar value={40} max={100} level={3} />
    <Button block>Continue</Button>
  </>
);
```

To change the look, add one of five theme presets (Blueberry, Lagoon, Licorice, Sorbet, or Toffee), or tune one in the [theme editor](https://outlier-hq.github.io/bloopy/themes):

```sh
npx shadcn@latest add https://outlier-hq.github.io/bloopy/r/theme-lagoon.json
```

Wrap your app once in `BloopyProvider`, from the `provider` item, to set the language, the reading direction, and sound and haptics:

```tsx
import { BloopyProvider } from "@/components/ui/provider";
import { idMessages } from "@/lib/locales/id";

export const App = () => (
  <BloopyProvider locale="id" messages={idMessages} sound haptics>
    {/* your app */}
  </BloopyProvider>
);
```

Read the [getting started guide](https://outlier-hq.github.io/bloopy/docs/getting-started) for sound, haptics, and theming.

## Components

| Group | Components |
| --- | --- |
| Controls | Button, IconButton, Button group, Copy button, Toggle button, Toggle group, Field and Input, Character count, Textarea, Input group (password and search), Form, Fieldset, OTP field, Select, Native select, Combobox, Autocomplete, Date picker, Date field, Time picker, Calendar, Checkbox, Checkbox group, Radio group, Switch, Slider, Number stepper, Segmented control, Chip, Choice group, Rating, File upload, Color picker, Poll |
| Layout and display | Card, Typography (heading, text, and prose), Link, Aspect ratio, List, Carousel, Accordion, Collapsible, Tree view, Separator, Empty state, Alert, Speech bubble, Code block (highlighted by Shiki), Badge, Indicator, Avatar, Avatar group, Progress, Skeleton, Spinner, Steps, Timeline, Stat, Countdown, Tabs, Tab bar, Top app bar, Floating action button |
| Gestures | Swipe actions, Pull to refresh, Infinite scroll, Hold button, Slide to confirm, Wheel picker |
| Overlays | Dialog, Alert dialog, Sheet (with snap points), Toast, Tooltip, Popover, Coach marks, Menu (a sheet on phones) |
| Reward kit | XP bar, Progress ring, Streak, Points counter, Hearts, Answer feedback, Leaderboard, Number ticker, Achievement, Celebration, Confetti, Mascot |
| Desktop | Sidebar (a sheet on phones), Skip link, Command palette, Navigation menu, Menubar, Context menu, Breadcrumb, Table of contents, Kbd, Table, Data table, Pagination (compact on phones), Toolbar, Preview card, Scroll area, Resizable panels, Meter, Chart (on Recharts) |
| Blocks | Lesson complete: a whole screen built from the components above |
| Utilities | Direction provider, for right-to-left layouts; Locale provider and language packs, for translated words; Bloopy provider, one provider for direction, language, sound, and the CSP nonce |

## Repository

| Path | Contents |
| --- | --- |
| [`packages/ui`](packages/ui) | The components, the design tokens, and the registry manifest |
| [`apps/www`](apps/www) | The website, the docs, the demo app, and the registry build |
| [`docs`](docs/README.md) | Product, design, and engineering decisions |
| [`DESIGN.md`](DESIGN.md) | The rules for every screen, and an index of the topic files |
| [`design`](design) | Style rules for agents and contributors, one file per topic |
| [`skills/bloopy`](skills/bloopy/SKILL.md) | The agent skill for people who build with Bloopy |

## Development

This repository uses [Vite+](https://viteplus.dev) (`vp`) and pnpm.

```sh
vp install          # install dependencies
vp run dev          # start the site at http://localhost:5173
vp run ready        # format, lint, types, unused code, and tests
vp run build        # build everything
```

To add a component, follow [Add a component](docs/engineering/adding-a-component.md).

## Project

| | |
| --- | --- |
| Owner | Outlier |
| Hosting | GitHub Pages. Each push to `main` deploys the site and the registry. See [Releases and deploys](docs/engineering/releases.md). |
| Releases | Changesets. Each release of `@bloopy/ui` gets a tag and a [GitHub Release](https://github.com/outlier-hq/bloopy/releases). |
| Issues | [GitHub Issues](https://github.com/outlier-hq/bloopy/issues) for bug reports and proposals. Outlier plans internal work in Linear. |
| Personal data | None. The site has no accounts, forms, or analytics. |

## License

[MIT](LICENSE). Made by Outlier.
