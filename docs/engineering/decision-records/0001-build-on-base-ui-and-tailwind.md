---
title: "ADR-0001: Build on Base UI and Tailwind CSS v4"
status: approved
owner: Founder
updated: 2026-12-09
---

# ADR-0001: Build on Base UI and Tailwind CSS v4

| Field | Value |
| --- | --- |
| Status | `approved` by the founder on 2026-12-09. It records a decision in the [product brief](../../product/brief.md). |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy |
| Replaces | None |
| Replaced by | None |

## Context

Bloopy is a styled React component library. Each component needs correct accessible behavior: focus, keyboard support, and ARIA attributes. People copy the components into their own projects through a shadcn registry and then change them, so the styles must be easy to read and edit.

This ADR was written on 2026-12-09, after the decision.

## Decision

We will build every component on a Base UI (`@base-ui/react`) primitive and style it with Tailwind CSS v4 and the tokens in `packages/ui/src/styles.css`. We will not write accessibility primitives ourselves.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| Radix UI | Not recorded | Not recorded | The reason was not recorded when the decision was made. |
| Our own primitives | Full control | Accessibility work for every component | The brief and `AGENTS.md` rule it out. |

## Consequences

**Positive:**

- Base UI gives each component its focus, keyboard, and ARIA behavior.
- The shadcn CLI supports Base UI components, so Bloopy items install like other shadcn items.
- Tokens keep colors, radii, and press depth in one place.

**Negative:**

- A breaking change in Base UI can affect every component.
- People need Tailwind CSS v4. Projects on Tailwind CSS v3 cannot use Bloopy as it is.

**Follow-up:**

- None.
