# Bloopy

**UI that feels good to press.**

Bloopy is a chunky, bubbly, tactile React component library. It is built on [Base UI](https://base-ui.com) and Tailwind CSS v4. It is made for mobile apps and playful web products, not for formal dashboards.

> Status: early exploration. Nothing is published yet, and every API can change.

## What makes it different

- **Tactile.** Every control has a solid edge and sinks when you press it. Springs, not fades.
- **Mobile first.** Bottom sheets, tab bars, big touch targets, and safe areas are the default.
- **A reward kit.** Streaks, XP bars, level-up toasts, and celebrations are real components.
- **Sound and haptics.** Optional, per component, and off by default.
- **Ready for AI agents.** It ships as a shadcn registry, so agents can install it.

Read the full [product brief](docs/product/brief.md).

## Repository

| Path | Contents |
| --- | --- |
| [`packages/ui`](packages/ui) | `@bloopy/ui`: components and design tokens |
| [`apps/www`](apps/www) | The playground site |
| [`docs`](docs/README.md) | Product and engineering documentation |

## Development

This repository uses [Vite+](https://viteplus.dev) (`vp`) and pnpm.

```sh
vp install          # install dependencies
vp run dev          # start the playground
vp run ready        # format, lint, types, unused code, and tests
vp run build        # build everything
```

## License

[MIT](LICENSE)
