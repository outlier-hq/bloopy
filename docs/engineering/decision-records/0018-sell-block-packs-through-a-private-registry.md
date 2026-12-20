---
title: "ADR-0018: Sell block packs through a private registry"
status: proposed
owner: Founder
updated: 2026-12-20
---

# ADR-0018: Sell block packs through a private registry

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-20 |
| Owner | Founder |
| Scope | Paid blocks: what people buy, how they pay, how the blocks reach them, and the licence. A new private repository, `outlier-hq/bloopy-blocks`. Free blocks and the Blocks page in this repository. |
| Replaces | None |
| Replaced by | None |
| Revisit when | Polar changes its licence key API or fees, a buyer asks for single packs often, or the shadcn CLI changes how it sends registry headers |

## Context

The components are MIT and stay free. The [product brief](../../product/brief.md#business-model) says blocks are the paid part: most blocks are paid, and some are free. The scheme was open.

The founder decided on 2026-12-20:

- Sell **block packs** only, not whole app starters.
- People pay **once**. No subscription.
- Pick the simplest setup that works, for buyers anywhere in the world. Fees and payout delays do not matter.

Facts that shape the decision:

- Bloopy ships as a shadcn registry ([ADR-0002](0002-ship-as-a-shadcn-registry.md)). The shadcn CLI can install from a private registry. A project lists the registry in `components.json` with a URL and headers, and the CLI expands `${VAR}` from the environment, so a buyer keeps the key in `.env.local`. The CLI shows a clear error for 401, 403, and 429 answers ([shadcn docs](https://ui.shadcn.com/docs/registry/authentication)).
- Paid shadcn block kits sell one licence for every block, paid once, from about $149 to $199 for one person (shadcnblocks, Magic UI Pro, Shadcn Studio, Aceternity UI Pro, December 2026).
- A merchant of record sells in its own name, so it collects and pays sales tax and VAT in each country. Without one, Outlier would have to register for tax in many countries.
- Polar is a merchant of record with licence keys built in. Each buyer gets a key in Polar's customer portal and can rotate it there. Polar validates a key through its API. It sells to every country except those under US sanctions, and pays out through Stripe Connect Express.
- Lemon Squeezy closed sign-ups and stops processing payments on 2027-03-31. Paddle and Stripe Managed Payments are merchants of record, but they do not issue licence keys.
- The shadcn CLI sends one set of headers per registry. A buyer with three keys for three packs would need three registries in `components.json`.

## Decision

We will sell one licence, **Bloopy Blocks**, that unlocks every paid block in every pack, now and later. Buyers pay once through Polar and install with the shadcn CLI from a private registry.

- **What people buy.** Blocks come in packs, such as Onboarding, Paywall and shop, and Streaks and progress. One licence opens every pack, including packs added later. Updates are included. The price is set in Polar and recorded in Outlier's Linear, not in this repository.
- **Free blocks.** One block from each pack is free and lives in this repository, in `packages/ui/src/blocks/`, like `lesson-complete`. People see the quality before they pay.
- **Paid source.** Paid blocks live in the private repository `outlier-hq/bloopy-blocks`. It installs Bloopy's components from the public registry, the same way a buyer does, so each paid block is checked against what buyers get.
- **Delivery.** The private repository builds its own registry and serves it from a Cloudflare Worker on its own host, `blocks.<domain>`. A buyer adds one entry to `components.json`:

  ```json
  {
    "registries": {
      "@bloopy-blocks": {
        "url": "https://blocks.<domain>/r/{name}.json",
        "headers": { "Authorization": "Bearer ${BLOOPY_LICENSE_KEY}" }
      }
    }
  }
  ```

  Then `npx shadcn add @bloopy-blocks/<block>` adds the block and every Bloopy component it uses. A paid block links to its components by their full URL in the public registry, so the buyer needs no `@bloopy` entry.
- **Key check.** For each `/r/` request, the Worker reads the bearer key and asks Polar's licence key validation API whether it is a granted key of the Bloopy Blocks product. It caches a valid answer for a short time, so one `shadcn add` with many files asks Polar once. A missing or wrong key gets a 401. The Worker keeps no list of buyers and stores no keys.
- **Previews.** The same Worker serves a public preview page for each paid block, built and minified from the private source. The Blocks page on this site shows the previews in a frame. The page shows only what runs in a browser. The readable source stays behind the key.
- **Buying.** The Blocks page links to a Polar checkout. Polar emails the receipt, and the buyer finds the key in Polar's customer portal.
- **Licence.** Paid blocks have their own short commercial licence in the private repository. One person may use them in any number of projects, for themselves or for clients. They may not resell or share the blocks as a kit, template, or registry. A team licence can come later.
- **Hosting and secrets.** The Worker deploys with Alchemy, like other Outlier apps. It needs no secret for Polar, because Polar's customer portal validation needs no access token. The Polar organization ID and the product's benefit ID are plain settings. The Cloudflare token comes from Infisical (Outlier ADR-0004).

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| Sell each pack on its own | Buyers pay only for what they need | One key per pack. A buyer with three packs needs three registries in `components.json`, and the Worker needs a map of packs to products. | Harder to buy and to build. It can come later, as an add-on to the all-access licence. |
| A subscription | Steady income | The founder chose a one-time payment. A key would stop working when a payment fails. | The founder ruled it out. |
| Sell whole app starters | A higher price for each sale | The founder chose block packs | The founder ruled it out. |
| A zip download, or an invitation to a private GitHub repository | No server to run | People copy files by hand and miss dependencies. A repository invitation needs a GitHub account and a person or bot to send it. | The shadcn CLI already installs a block and its dependencies in one command. |
| Lemon Squeezy | Licence keys and file delivery built in | Closed to new sellers. Stops processing payments on 2027-03-31. | It is shutting down. |
| Paddle or Stripe Managed Payments | Large, proven merchants of record | No licence keys. We would build and store keys ourselves. | Polar gives keys and a customer portal at no extra cost. |
| Stripe alone | Low fees | Stripe is not the merchant of record, so Outlier owes sales tax and VAT in each country. | Too much tax work for a side product. |
| Serve the paid registry from this site | One host | GitHub Pages serves files only and cannot check a key. The source would sit in a public repository. | Paid source must stay private, and something must check the key. |

## Consequences

**Positive:**

- A buyer installs paid blocks the same way as free components, with one `components.json` entry and one environment variable.
- Polar handles payment, tax, receipts, refunds, and keys. Outlier runs only a small Worker.
- The private repository installs Bloopy from the public registry, so it tests the registry the way buyers use it.

**Negative:**

- A key can be shared. The Worker does not limit activations, because a key must work on CI and on each team member's machine. The licence forbids sharing, and a buyer can rotate a leaked key in Polar.
- The Worker depends on Polar's API. If Polar is down, installs fail, except for keys with a cached answer.
- Polar's fees on the free plan are 5% + 50¢ for each sale, plus 1.5% for cards from outside the US and Stripe's payout fees.
- A second repository to keep up. A change to a Bloopy component can break a paid block, so the private repository runs its checks against the public registry on a schedule.
- The registry URL must not change after people install from it, so paid blocks launch only after the custom domain.

**Follow-up:**

- The founder creates the Polar organization, the Bloopy Blocks product with a licence key benefit, and the payout account.
- The founder registers the domain and sets up Cloudflare and Infisical for both repositories.
- Set `BLOOPY_BLOCKS_URL` and `BLOOPY_CHECKOUT_URL` for the site, so the Blocks page shows previews and a Buy link.
