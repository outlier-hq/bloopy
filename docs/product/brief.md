---
title: Product brief
status: draft
owner: Outlier
updated: 2026-12-09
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

- Mobile apps and playful consumer web products.
- Not formal dashboards or admin tools.

## The gap

Research on 2026-12-09 found many playful shadcn-style libraries, each with a look: neobrutalism (RetroUI, BoldKit), pixel (8bitcn), claymorphism (1st Pouf), paper (Looseleaf), and motion effects (Animate UI, Cult UI, Kokonut UI). No complete library was found that has:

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
| Distribution | A shadcn registry. An npm package is Not yet decided. |
| AI agents | The shadcn MCP server, `llms.txt`, and a style rules file so agents keep the style. |

## Business model

- **Free (MIT):** components and the reward kit.
- **Paid, later:** app screens and templates, for example onboarding flows, paywalls, streak and progress screens, and mobile web app starters.
- **Not sold:** a Figma kit.

Prices and launch dates: TBD.

## Name

Bloopy. The name suggests the soft "bloop" a chunky button makes and a possible blob mascot. GitHub: `outlier-hq/bloopy`. npm `bloopy` and `bloopy-ui` were free on 2026-12-09. Domains are not registered yet.
