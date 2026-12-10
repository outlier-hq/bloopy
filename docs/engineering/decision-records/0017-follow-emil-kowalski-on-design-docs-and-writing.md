---
title: "ADR-0017: Follow Emil Kowalski on design docs and writing"
status: proposed
owner: Founder
updated: 2026-12-10
---

# ADR-0017: Follow Emil Kowalski on design docs and writing

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-10 |
| Owner | Founder |
| Scope | `DESIGN.md`, the new `design/` folder, `apps/www/scripts/build-llms.ts`, the site's "Not for" sections, the `bloopy` agent skill, the lint test that reads the nested corners, `README.md`, and the Writing section of `AGENTS.md` |
| Replaces | "Keep one `DESIGN.md`. The build reads it." and the plain-English Writing rules in `AGENTS.md` |
| Replaced by | None |
| Revisit when | The founder decides after trying the stack, or agents start missing rules that now live in a topic file |

## Context

This is the last of four ADRs that ask one question: what if Bloopy follows Emil Kowalski's design skills everywhere they disagree with Bloopy? [ADR-0013](0013-follow-emil-kowalski-on-motion.md) covers motion, [ADR-0014](0014-follow-emil-kowalski-on-depth-and-style.md) the look, and [ADR-0015](0015-take-aschild-and-forward-refs-and-drop-button-loading.md) and [ADR-0016](0016-build-on-cmdk-sonner-input-otp-and-motion.md) the API and the libraries. This one covers the last two rows of the table in `AGENTS.md`:

| Topic | The skills say | Bloopy did |
| --- | --- | --- |
| Docs | A system bigger than one token file and five components gets a root file under 100 lines, as an index, and one topic file each under 150 lines (`emil-design-system-docs`). | One `DESIGN.md` of 431 lines. The build read its "Pick the right component" table. |
| Writing | Strip the habits of generated text, then put a voice back in: opinions, varied rhythm, "I" or "we" where it fits (`emil-unslop-writing`). | Plain English, short sentences, active voice, the same term for the same thing. |

The skills' reason for small files is attention. An agent that loads 431 lines to pick a button color reads every motion and language rule too, and the rules it needs get less of its attention. Small files let it load only the topic in front of it.

## Decision

We will follow the skills on docs and writing.

- **Docs.** `DESIGN.md` stays at the root, because the skill, `llms.txt`, and people already link it. It shrinks to 42 lines: what Bloopy is, ten rules for every screen, and a table that says which topic file to read for which task. The rules move, unchanged, to 13 files in `design/`: `install`, `components`, `choosing`, `buttons`, `color`, `shape`, `type`, `motion`, `rewards`, `touch`, `languages`, `accessibility`, and `writing`. The longest, `components.md`, is 124 lines. Each opens with a line that says why the topic matters.
- **The build.** `build-llms.ts` reads the "Pick the right component" table from `design/components.md`. It reads the topic files in the order `DESIGN.md` links them, lists each one in `llms.txt`, and puts all of them in `llms-full.txt` after `DESIGN.md`. It fails when a file in `design/` has no link from `DESIGN.md`, so a new topic can't go missing. The site's "Not for" sections and the nested-corners lint test read the topic files too.
- **Writing.** The Writing section of `AGENTS.md` follows `emil-unslop-writing`: plain words, no filler, no em dashes, sentence case, no decorative emoji or puffery, varied rhythm, and "we" for the team with an opinion where a reader wants one. Rules for agents stay exact: a number or a never/always, and a reason. `design/writing.md` gives apps the same guidance for the words on their screens. `README.md` and the topic file intros are rewritten in this voice.

## Alternatives considered

- **Keep one `DESIGN.md`.** It is one fetch for an agent and one place to search. But it is three times the length the skill allows, and every task loads all of it.
- **Put the topic files in `docs/design/`.** That folder holds the reasons behind the rules (foundations, gestures), written for contributors. Mixing rules for apps into it would blur who each file is for. `design/` sits next to `DESIGN.md`, so the pair reads as one thing.
- **Generate the topic files from one source.** It keeps one file to edit but adds a build step to the docs, and an agent reading GitHub would still see generated files.

## Consequences

Good:

- An agent loads the rules for its task, not all of them. The ten rules in `DESIGN.md` are the ones that cause most drift, so they stay in every load.
- Each file is short enough to read in full, by people too.
- The build checks that every topic file is linked.

Bad:

- An agent that fetches only `DESIGN.md` from GitHub, as older copies of the `bloopy` skill tell it to, misses the topic files. The skill now names them, and `llms.txt` lists them, but old installs of the skill stay old until people update.
- A search for a rule now spans 14 files.
- A personal voice is harder to keep the same across many authors than plain rules. Reviews have to catch drift in tone, not only in facts.
- Only `README.md`, `DESIGN.md`, and `design/` are rewritten in the new voice. The component docs pages and the guides on the site still use the plain style. Rewriting them is follow-up work.
- The [product brief](../../product/brief.md) still says Bloopy ships "`DESIGN.md`" for agents. That stays true, but the brief does not mention `design/`. The founder owns the brief, so this ADR leaves it alone.
