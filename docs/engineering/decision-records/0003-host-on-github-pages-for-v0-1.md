---
title: "ADR-0003: Host on GitHub Pages for v0.1"
status: approved
owner: Founder
updated: 2026-12-09
---

# ADR-0003: Host on GitHub Pages for v0.1

| Field | Value |
| --- | --- |
| Status | `approved` by the founder on 2026-12-09. It records a decision in the [product brief](../../product/brief.md) and [Distribution](../distribution.md). |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy |
| Replaces | None |
| Replaced by | None |

## Context

The site serves the docs, the demo app, the shadcn registry, and `llms.txt`. All of it is static files.

Other Outlier apps deploy to Cloudflare with Alchemy and read their deploy secrets from Infisical through a Secret Sync. On 2026-12-09, this repository had no Cloudflare account token in Infisical and no Secret Sync.

This ADR was written on 2026-12-09, after the decision.

## Decision

We will host the site and the registry on GitHub Pages at https://outlier-hq.github.io/bloopy for v0.1. The workflow `deploy-www.yml` deploys it on each push to `main`. This is temporary.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| Cloudflare with Alchemy and Infisical | The same setup as other Outlier apps. A custom domain. | Needs a Cloudflare token in Infisical and a Secret Sync | Deferred. Neither existed on 2026-12-09. |

## Consequences

**Positive:**

- The deploy needs no secrets.
- Nothing to run or pay for.

**Negative:**

- GitHub Pages serves files only. The build copies `index.html` to a folder for each route and to `404.html`, so deep links load.
- Every URL is under `outlier-hq.github.io/bloopy`. A move changes the registry URLs (see [ADR-0002](0002-ship-as-a-shadcn-registry.md)).
- Bloopy deploys differently from other Outlier apps.

**Follow-up:**

- The founder decided on 2026-12-09 to move to Cloudflare and a custom domain at v1, not before.
- To move to Cloudflare: add a Cloudflare token to Infisical, add one Secret Sync for this repository, change `BLOOPY_URL`, and write an ADR that replaces this one.
- Custom domain: at v1. The name is TBD.
