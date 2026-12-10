---
title: Architecture decision records
status: draft
owner: Founder
updated: 2026-12-09
---

# Architecture decision records

An architecture decision record (ADR) is a short document about one important decision: its context, the decision, the alternatives, and the consequences. ADRs tell future contributors and AI agents why Bloopy works the way it does.

## When to write an ADR

Write an ADR when a decision:

- Is hard or expensive to reverse.
- Chooses a main technology, provider, or distribution channel.
- Changes what Bloopy ships or where it runs.

Do not write an ADR for a small, reversible decision.

## How to write an ADR

1. Copy an existing ADR in this directory.
2. Name the file `NNNN-short-title.md`. `NNNN` is the next number with four digits.
3. Fill in the field table (Status, Date, Owner, Scope, Replaces, Replaced by, Revisit when) and the sections Context, Decision, Alternatives considered, and Consequences.
4. Set the status to `proposed`. Only the founder sets an ADR to `approved`.
5. Add the ADR to the index below.

Do not change the decision in an approved ADR. Write a new ADR, set the old one to `deprecated`, and link the two.

## Index

| Number | Title | Status | Date |
| --- | --- | --- | --- |
| [ADR-0001](0001-build-on-base-ui-and-tailwind.md) | Build on Base UI and Tailwind CSS v4 | `approved` | 2026-12-09 |
| [ADR-0002](0002-ship-as-a-shadcn-registry.md) | Ship as a shadcn registry first | `approved` | 2026-12-09 |
| [ADR-0003](0003-host-on-github-pages-for-v0-1.md) | Host on GitHub Pages for v0.1 | `approved` | 2026-12-09 |
| [ADR-0004](0004-build-the-calendar-on-react-day-picker.md) | Build the calendar on react-day-picker | `approved` | 2026-12-09 |
| [ADR-0005](0005-build-the-data-table-on-tanstack-table-v9.md) | Build the data table on TanStack Table v9 | `approved` | 2026-12-09 |
| [ADR-0006](0006-build-the-chart-on-recharts.md) | Build the chart on Recharts | `approved` | 2026-12-09 |
| [ADR-0007](0007-highlight-code-with-shiki.md) | Highlight code with Shiki | `approved` | 2026-12-09 |
| [ADR-0008](0008-build-resizable-panels-on-react-resizable-panels.md) | Build resizable panels on react-resizable-panels | `approved` | 2026-12-09 |
| [ADR-0009](0009-test-in-the-browser-with-vitest-and-playwright.md) | Test in the browser with Vitest browser mode and Playwright | `approved` | 2026-12-09 |
| [ADR-0010](0010-translate-with-a-locale-provider-and-language-packs.md) | Translate with a locale provider and language packs | `approved` | 2026-12-09 |
| [ADR-0011](0011-ship-lint-rules-for-apps-that-use-bloopy.md) | Ship lint rules for apps that use Bloopy | `approved` | 2026-12-10 |
| [ADR-0012](0012-let-the-page-scroll-over-a-slider.md) | Let the page scroll over a slider | `proposed` | 2026-12-10 |
| [ADR-0013](0013-follow-emil-kowalski-on-motion.md) | Follow Emil Kowalski's rules on motion | `proposed` | 2026-12-10 |
| [ADR-0014](0014-follow-emil-kowalski-on-depth-and-style.md) | Follow Emil Kowalski's rules on depth, pop-ins, and style | `proposed` | 2026-12-10 |
| [ADR-0015](0015-take-aschild-and-forward-refs-and-drop-button-loading.md) | Take asChild and forward refs on every part, and drop Button loading | `proposed` | 2026-12-10 |
| [ADR-0016](0016-build-on-cmdk-sonner-input-otp-and-motion.md) | Build on cmdk, Sonner, input-otp, and Motion | `proposed` | 2026-12-10 |
| [ADR-0017](0017-follow-emil-kowalski-on-design-docs-and-writing.md) | Follow Emil Kowalski on design docs and writing | `proposed` | 2026-12-10 |

ADR-0001 to ADR-0003 were written on 2026-12-09, after the decisions. They record what the [product brief](../../product/brief.md) and [Distribution](../distribution.md) already say.

## Company decisions that also apply

Outlier records company-wide decisions in its company repository. These apply to Bloopy and need no ADR here:

| Topic | Company decision |
| --- | --- |
| TypeScript tooling | Vite+ (Outlier ADR-0003) |
| Secrets | Infisical is the only secret source (Outlier ADR-0004) |
| Releases | Changesets in every repository (CD-0044) |
| CI runners | GitHub Actions on Blacksmith runners (CD-0039, CD-0054). The `RUNNER` repository variable can select another runner. |
