---
title: "ADR-0002: Ship as a shadcn registry first"
status: approved
owner: Founder
updated: 2026-12-09
---

# ADR-0002: Ship as a shadcn registry first

| Field | Value |
| --- | --- |
| Status | `approved` by the founder on 2026-12-09. It records the founder decision of 2026-12-09 in [Distribution](../distribution.md). |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy |
| Replaces | None |
| Replaced by | None |

## Context

Bloopy is a style library. People take its components and change them to fit their product. AI coding agents also install components, through the shadcn CLI and the shadcn MCP server.

This ADR was written on 2026-12-09, after the decision.

## Decision

We will ship Bloopy as a shadcn registry, served by the site at `<site>/r/<name>.json`. In v0.1, `@bloopy/ui` stays a private package. An npm package comes later, and the registry stays the main channel.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| npm package only | Versioned installs and updates | People get compiled code that is hard to change | People need the source of a style library that they will change. |
| npm package and registry in v0.1 | Both channels from the start | More release work before the first version | Deferred. The founder decided on 2026-12-09 that npm comes after v0.1. |

## Consequences

**Positive:**

- People own the code that they install and can change it.
- Agents can install single components with one command.

**Negative:**

- People do not get updates automatically. They add an item again to update it.
- The registry URL is the site URL. A new host or domain breaks install commands that use the old URL. See [ADR-0003](0003-host-on-github-pages-for-v0-1.md).

**Follow-up:**

- npm package name and timing: TBD.
