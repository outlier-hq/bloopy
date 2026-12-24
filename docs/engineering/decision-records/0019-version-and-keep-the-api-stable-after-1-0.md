---
title: "ADR-0019: Version and keep the API stable after 1.0"
status: proposed
owner: Founder
updated: 2026-12-24
---

# ADR-0019: Version and keep the API stable after 1.0

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-24 |
| Owner | Founder |
| Scope | Every release from 1.0.0 on: the npm package, the shadcn registry, the changelog, and the release runbook |
| Replaces | None |
| Replaced by | None |
| Revisit when | The founder wants more than one major release a year, the shadcn CLI gains versions for registry items, or people ask for fixes on an older major |

## Context

Bloopy allows breaking changes in 0.x. Release 0.14.0, for example, renamed `type` to `tone` on `toast()` in a minor release. After 1.0, people need rules they can trust.

Bloopy ships two ways, and they need different rules:

- **The npm package** (`@bloopy/ui` today; the final name is open, see [Distribution](../distribution.md)). People import components and do not change them. A new version changes their app when they update the package.
- **The shadcn registry** ([ADR-0002](0002-ship-as-a-shadcn-registry.md)). People copy the source into their app and often change it. A new version changes nothing until they add the item again. Then it can overwrite their changes.

Facts that shape the decision:

- Both channels build from the same source in `packages/ui`. They share one version number.
- The registry serves the code on `main`, released or not ([Releases and deploys](../releases.md)). A breaking change reaches the registry on merge, before its release.
- Changesets writes `packages/ui/CHANGELOG.md`. It sorts entries under "Major Changes", "Minor Changes", and "Patch Changes" by the bump in each changeset.
- People style Bloopy through more than props: tokens and CSS variables in `src/styles.css`, utilities such as `chunky`, and `data-*` attributes such as `data-pressed`. Many of those attributes come from Base UI.
- `LocaleProvider` takes `DeepPartial<Messages>` ([ADR-0010](0010-translate-with-a-locale-provider-and-language-packs.md)). An app that passes some keys gets English for the rest. An app that types its own full pack as `Messages` gets a type error when a key is added.
- Tests already guard parts of the API: prop names (`tests/api.test.ts`), a `render` prop on every part (`tests/render.test.tsx`), a registry item for every component (`tests/registry.test.ts`), the same keys in every language pack (`tests/locale.test.tsx`), and contrast in every theme (`tests/themes.test.ts`). No test guards the list of exports, CSS variables, or `data-*` attributes.
- The founder wants to add components rarely after 1.0 ([product brief](../../product/brief.md)). So most releases after 1.0 are fixes and polish.

## Decision

From 1.0.0 on, Bloopy follows [Semantic Versioning](https://semver.org/). One version number covers the npm package and the registry. The rules below say what the public API is, what a breaking change is in each channel, how long a deprecated name stays, and how the changelog marks both.

### The public API

These are public. A change to them follows the rules in this ADR.

| Area | What is public |
| --- | --- |
| Exports | Every name that the package entry (`src/index.ts`) exports: components, parts, hooks, helpers, and types. Also `@bloopy/ui/styles.css` and `@bloopy/ui/oxlint`. |
| Props | The name, type, default, and meaning of each prop on each part, and the arguments of each callback, such as `onValueChange`. |
| Parts | The parts of a compound component and how they nest, as its anatomy in the docs shows. |
| Tokens and CSS variables | The name and meaning of each CSS variable in `:root`, `.dark`, and `@theme inline` in `src/styles.css`, such as `--grape`, `--primary`, `--press-depth`, and `--spring`. So also the Tailwind classes they make, such as `bg-grape-soft`. |
| Utilities and animations | Each `@utility`, such as `chunky`, `focus-ring`, `hit-area`, and `p-safe`, each `animate-*` name, and the `dark` variant. |
| `data-*` attributes | Each `data-*` attribute that a part sets, and its values. This includes attributes that come from Base UI, such as `data-pressed` and `data-starting-style`, because people style with them. |
| Messages | Each key of `Messages`, and the arguments of each message that is a function, such as `hearts.value(lives, max)`. |
| Registry items | The name, type, and target path of each registry item, and what `bloopy.json` installs. |
| Lint rules | The name of each rule and config in `@bloopy/ui/oxlint`. |
| Peer dependencies | The lowest supported version of React, and the major versions of Tailwind CSS and Base UI that Bloopy needs. |

These are not public. They can change in any release:

- The DOM structure inside a part, its class names, and its Tailwind classes.
- The values of tokens: a color, a radius, a duration, a press depth. A new value must keep the token's meaning. `--destructive` stays red, and `--press-depth` stays a length.
- The English words in `enMessages` and the words in the language packs. A better translation is a fix.
- Files in `src/lib/` that `src/index.ts` does not export, and the `@bloopy/ui/registry` export, which only the site build uses.
- Blocks. A block is an example screen that people copy and change ([Distribution](../distribution.md)).
- Sounds, haptics, and motion curves, within the rules in `DESIGN.md`.
- The docs data: `llms.txt`, `llms-full.txt`, and the site's `components.json`.

### What a breaking change is in the npm package

A change is breaking when code that worked with the last version fails to build, fails to type check, or does something different, without a change by the person who uses Bloopy. A breaking change needs a major release.

| Change | Bump |
| --- | --- |
| Remove or rename an export, a part, a prop, a prop value, a callback argument, a CSS variable, a utility, an `animate-*` name, a `data-*` attribute or one of its values, a `Messages` key, a lint rule, or a registry item | Major |
| Narrow a prop's type, make an optional prop required, or change a prop's default | Major |
| Change the arguments of a message function | Major |
| Change the nesting of parts, so an anatomy that worked no longer works | Major |
| Raise the lowest supported React version, or need a new major version of Tailwind CSS or Base UI | Major |
| Make a lint rule in a config fail where it only warned | Major |
| Remove a deprecated name at the end of its deprecation window | Major |
| Add a component, a part, an optional prop, a prop value, a token, a utility, a `data-*` attribute, a `Messages` key, or a lint rule that warns | Minor |
| Deprecate a name | Minor |
| Fix a bug, including an accessibility bug, even when someone may rely on the old behavior | Patch |
| Change a token value, the look, or the motion, within the token's meaning | Patch, or minor for a large change |
| Fix the words in a language pack | Patch |

Three cases need care:

- **A new `Messages` key** is minor. A component falls back to the English word, so a partial pack still works. An app that types its own full pack as `Messages` gets a type error. That type error is the signal to translate the new key. The changelog entry names each new key.
- **A new prop value** is minor, even though it can break a `switch` in an app that handles every value. The changelog entry names each new value.
- **A Base UI attribute** that Base UI renames or removes stays in Bloopy. Bloopy sets the old attribute itself until its next major release.

### How long a deprecated name stays

Bloopy does not remove a public name in the release that replaces it. It deprecates the name first.

1. **Deprecate it in a minor release.** The old name keeps working and does the same as the new one. A prop maps to the new prop. A CSS variable becomes an alias, such as `--old: var(--new)`. A part sets the old `data-*` attribute as well as the new one. A `Messages` key falls back to the new key.
2. **Mark it.** A TypeScript name gets a JSDoc `@deprecated` tag with the new name and the release that removes it, so editors strike it through. A CSS variable, a `data-*` attribute, or a `Messages` key gets a comment with the same text. The docs page lists the deprecated name and its replacement.
3. **Keep it for at least six months, and until the next major release.** The major release after that window removes it. So a name deprecated in 1.4.0 in March can go in 2.0.0 in September, but not in a 2.0.0 in May.

Bloopy has no warnings in the console for deprecated names. TypeScript shows the `@deprecated` tag, and the changelog lists every name.

Only the newest major version gets fixes. The deprecation window gives people time to move before the old major stops getting fixes.

### What a breaking change is in the registry

People who copy the source own it. A new version does not change their app until they add an item again. So "breaking" in the registry means: adding the newest version of an item, as the docs say, would break an app that worked with the version they copied.

Every breaking change in the npm package is also breaking in the registry, because the copied components have the same props, parts, and attributes. The registry has more breaking changes of its own. Each needs a major release:

- An item is renamed or removed, so `npx shadcn add @bloopy/<name>` fails.
- An item writes its files to another path, such as from `lib/` to `hooks/`, so imports in the app break.
- An item needs a new major version of an npm package.
- An item needs a CSS variable that `theme.json` does not have in the version the app installed, and the item cannot fall back to an older variable.

#### The registry follows releases

After 1.0, the registry serves the newest release, not `main`. Then the registry and the changelog always agree. The registry also serves each major version at its own path:

| Path | Serves |
| --- | --- |
| `<site>/r/v1/{name}.json` | The newest 1.x release |
| `<site>/r/v2/{name}.json` | The newest 2.x release, once it exists |
| `<site>/r/{name}.json` | The newest release of the newest major version |

The docs and the README tell people to put the path with the major version in their `@bloopy` namespace, such as `"@bloopy": "<site>/r/v1/{name}.json"`. Then a new major version never reaches them by surprise. They move to it when they change `v1` to `v2`. The path for an older major stays online after it stops getting fixes, so its install commands keep working.

#### Each copied file names its version

The registry build adds a comment to each file it ships, after `"use client"` when the file has one:

```tsx
// Bloopy 1.4.0 · @bloopy/button · https://<site>/docs/button
```

People then know which version they copied, and which changelog entries they have not seen.

#### How to update a component you changed

The docs explain these steps on the installation page:

1. Find the version in the comment at the top of the file. Read the changelog from that version to the newest. Each entry names the components it changes.
2. See what changed: `npx shadcn add @bloopy/<name> --dry-run --diff`. The shadcn CLI shows the difference between your file and the newest version, and writes nothing.
3. Commit your work. Then add the newest version with `npx shadcn add @bloopy/<name> --overwrite`.
4. Read the diff in git. Keep the new code, and bring back the changes that you made. Commit.

To make updates easy, change copied files as little as you can. Style a part with `className`, swap its element with `render`, change words with `LocaleProvider`, and change colors with a theme. Wrap a component in your own component instead of editing it. Then `--overwrite` replaces the file and you lose nothing.

### How the changelog marks breaking changes and deprecations

Each changeset picks its bump from the tables above, so Changesets puts breaking changes under "Major Changes". Each entry also says what kind of change it is in its first word, because a reader may see only one entry, such as in the RSS feed:

- **A breaking change** starts with `**Breaking:**`. It names what changed, the new name or behavior, and how to move. A removal links to the release that deprecated the name.
- **A deprecation** starts with `**Deprecated:**`. It names the old name, the new name, and the earliest major release that removes it.
- **Other entries** have no label.

```md
---
"@bloopy/ui": minor
---

**Deprecated:** `Poll` takes `onValueChange` instead of `onVote`. `onVote` still works, and goes in 2.0.0 at the earliest.
```

```md
---
"@bloopy/ui": major
---

**Breaking:** `Poll` no longer takes `onVote`, which was deprecated in 1.4.0. Use `onValueChange`.
```

Each entry names every component, part, token, attribute, `Messages` key, and registry item that it changes, in backticks, so people can search the changelog for the items they copied.

Each major release also gets a migration guide on the site, at `/docs/migrate/v2` and so on. It lists every breaking change, grouped by component, with the steps to move, for both the npm package and the registry. A major release first ships as a pre-release, such as `2.0.0-next.0`, with the npm tag `next`, so people can try it before it becomes `latest`.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| Keep the 0.x rule: breaking changes in any minor release | No extra work | People cannot update without reading every entry. They pin old versions and stop updating. | 1.0 exists to give people stable rules. |
| Separate version numbers for the npm package and the registry | Each channel can move at its own pace | Two changelogs for one source. A fix ships under two numbers. | The source is the same, so the version is the same. |
| A version for each component, as some design systems do | People update one component at a time | Many versions to track. Changesets and the release workflow version one package. | Too much for a library that adds components rarely. The comment in each copied file gives most of the benefit. |
| Treat changes to the look as breaking | People never see a change they did not ask for | Bloopy could not fix a color, a radius, or a spring without a major release | The look is part of what Bloopy improves. The changelog names every change to the look. |
| A deprecation window of one major release, with no time limit | Simple | Two quick major releases could remove a name weeks after its deprecation | A time limit protects people who update rarely. |
| A deprecation window of 12 months | More time for people who update rarely | Old names pile up, and the founder wants a small API | Six months covers people who update twice a year, and the removal still waits for the next major release. |
| Console warnings in development for deprecated names | People see them without TypeScript | More code in every component, and noise in tests | TypeScript strikes through deprecated names, and the changelog lists them. |
| Keep serving the registry from `main` after 1.0 | No change to the deploy | A breaking change reaches people before its release and before its migration guide | The registry should match a released version. |
| One registry path for every major version | No change to the build | A new major version reaches everyone on their next `shadcn add` | People should choose when to move to a new major version. |
| Fixes for the previous major version for a time | People can stay on an old major version longer | Every fix ships twice. Outlier is a small team. | The deprecation window gives time to move. The founder can change this. |

## Consequences

**Positive:**

- People can update a minor or patch release without reading every changelog entry.
- People who copy the source can see what changed, keep their changes, and choose when to move to a new major version.
- The changelog shows each breaking change and deprecation in its first word.
- Contributors have one table that says which bump a change needs.

**Negative:**

- Breaking changes wait. A bad name stays for at least six months after its replacement ships.
- Each deprecation keeps two names working, which adds code and tests until the next major release.
- The deploy must build one registry for each major version from release tags, instead of one registry from `main`.
- A fix merged to `main` reaches the registry only with its release, not on merge.
- An app that types its own full pack as `Messages` gets a type error in a minor release that adds a key.

**Follow-up:**

- Change the deploy to build the registry from the newest release tag of each major version, at `/r/v1/` and so on. Decide whether the docs pages follow the release too, so they never show a prop that the registry does not have yet. Update [Releases and deploys](../releases.md) and [Distribution](../distribution.md).
- Add the version comment to each file in `apps/www/scripts/build-registry.ts`.
- Add tests that record the public API, so a removal fails CI until someone adds a major changeset: the exports of `src/index.ts`, the CSS variables and utilities in `src/styles.css`, the keys of `Messages`, and the registry item names.
- Add a check that a `major` changeset starts with `**Breaking:**`, and that an entry with `**Deprecated:**` names a removal version.
- Add "Update a component you changed" to the installation page, and point the `@bloopy` namespace in the docs at `/r/v1/`.
- Write the migration guide page for the first major release after 1.0.
- Add the versioning rules to `docs/engineering/adding-a-component.md` and the review checklist.
