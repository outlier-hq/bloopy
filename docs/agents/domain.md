---
title: Domain docs
status: draft
owner: Founder
updated: 2026-12-11
---

# Domain docs

How agents read and write Bloopy's domain documentation. Bloopy has one bounded context: a React component library.

## Before you explore, read these

- **`GLOSSARY.md`** at the repository root: the domain vocabulary. It does not exist yet.
- **[docs/product/brief.md](../product/brief.md)**: positioning, style, audience, and scope.
- **[docs/design/foundations.md](../design/foundations.md)**: the decisions behind the shape language, color, motion, and type.
- **[docs/engineering/decision-records/](../engineering/decision-records/README.md)**: read the ADRs that touch the area you work in.

If a file does not exist, continue without it. Do not flag that it is missing, and do not suggest that someone create it. The `domain-modeling` skill creates `GLOSSARY.md` when a term is settled.

## Use the glossary's terms

When your output names a domain concept, such as in an issue title, a proposal, or a test name, use the term that `GLOSSARY.md` or the docs above define. For example, a component, a block, and a registry item are different things. Do not switch to a synonym.

If the concept you need has no term yet, either you are making up language the project does not use (think again), or there is a real gap (raise it for `domain-modeling`).

## Flag ADR conflicts

If your output contradicts an ADR, say so. Do not override it in silence:

> _Contradicts ADR-0001 (build on Base UI and Tailwind CSS v4), but worth reopening because…_

## ADR format

Bloopy ADRs live in `docs/engineering/decision-records/`, not in `docs/adr/`. They do not use the short format of the `domain-modeling` skill. Follow the steps in [the ADR README](../engineering/decision-records/README.md):

- Name the file `NNNN-short-title.md`, with the next four-digit number.
- Fill in the front matter, the field table, and the sections Context, Decision, Alternatives considered, and Consequences.
- Set the status to `proposed`. Only the founder sets `approved`.
- Add the ADR to the index in the README.
- To change an approved decision, write a new ADR, set the old one to `deprecated`, and link the two.
