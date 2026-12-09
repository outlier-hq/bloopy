---
title: "ADR-0010: Translate with a locale provider and language packs"
status: proposed
owner: Founder
updated: 2026-12-09
---

# ADR-0010: Translate with a locale provider and language packs

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy: every component that shows or says words, `src/lib/locale.tsx`, `src/locales/`, and the registry |
| Replaces | None |
| Replaced by | None |
| Revisit when | A language needs words that a function of numbers cannot build, or the packs pass 15 languages |

## Context

Bloopy is for a global market, and the [product brief](../../product/brief.md) names Indonesia first. Until v0.12, every component had its own English words: defaults of props such as `clearLabel = "Clear"`, fixed `aria-label`s such as the Close button of `Dialog`, text for screen readers only, such as "More pages" in `Pagination`, live region messages, such as "Your password is visible", and sentences with numbers, such as "3 of 5 lives" and "Rated 4.3 out of 5".

An app in another language had to find each of these and pass a prop. Some words had no prop at all, such as the Close button of `Dialog`, the Dismiss button of `Toast`, and the hidden Close buttons of sheets. Sentences with numbers had no prop either, or took a function only in a few places, such as `getItemLabel` on `Rating`.

Number and date formats had the same problem. `NumberTicker`, `AvatarGroup`, `Chart`, and the `DatePicker` trigger used the browser's language, unless the app passed a `locale` to each one.

## Decision

We will give Bloopy one source of words and one locale:

- **`src/lib/locale.tsx`** exports `LocaleProvider`, `useLocale`, the `Messages` type, and `enMessages`. `LocaleProvider` takes `locale` (a BCP 47 tag) and `messages` (a `DeepPartial<Messages>`). `useLocale()` returns `{ locale, messages }`.
- **`Messages`** groups the words by component: `dialog.close`, `hearts.label`, `hearts.value(lives, max)`, and so on. A word with a number in it is a function, so each language puts the number where it belongs and picks the plural with `Intl.PluralRules`.
- **English is built in.** Without a provider, components use `enMessages`, and the words are the same as before. `locale` is `undefined`, so formats follow the browser, as before.
- **Providers nest and merge.** An inner provider lays its words over the outer one, key by key, and inherits the outer `locale` when it sets none. An app can change one word without a whole pack.
- **Props win.** Each component reads `prop ?? messages.group.key`. No public prop is removed or renamed.
- **`locale` feeds the formats** that used the browser's language: `NumberTicker`, `AvatarGroup`, `Chart` tooltips, the `DatePicker` trigger, the day names of `Calendar`, and the value text of Base UI `Progress`, `Meter`, `Slider`, and `NumberField` (in `Progress`, `XpBar`, `ProgressRing`, `Meter`, `Hearts`, `Slider`, and `NumberStepper`). A `locale` prop on a component still wins.
- **The calendar grid keeps react-day-picker's own `locale`.** The month, the weekdays, and the arrow buttons come from a date-fns locale object, such as `id` from `react-day-picker/locale`, passed to `Calendar` or to `DatePicker` in `calendarProps`. Bloopy does not map a BCP 47 tag to a date-fns locale, because that would put every date-fns locale in the bundle. The name of each day button comes from Bloopy, as before ([ADR-0004](0004-build-the-calendar-on-react-day-picker.md)), and now says "Today" and "selected" in the provider's words.
- **Language packs live in `src/locales/<code>.ts`.** Each is typed as the full `Messages`, so the type checker fails when a pack misses a key. A test also compares the keys of each pack with English at run time. The first packs are Indonesian (`id`), Spanish (`es`), Brazilian Portuguese (`pt-br`), French (`fr`), German (`de`), Japanese (`ja`), Simplified Chinese (`zh-cn`), and Arabic (`ar`). File names are kebab case, because the linter requires it. The `locale` tags stay `pt-BR` and `zh-CN`.
- **Registry.** `locale` is a `registry:lib` item, and every component that imports it gets it as a registry dependency, as with `feedback`. `bloopy.json` includes it. Each pack is its own `registry:lib` item, such as `locale-id`, which lands in `lib/locales/id.ts`. `bloopy.json` leaves the packs out, as it leaves out theme presets, because people add only the languages they ship.
- **A guard test** in `tests/locale.test.tsx` fails when a component gains an English default for a label-like prop, a fixed English `aria-label` or `aria-roledescription`, or English text in a screen-reader-only element.
- **Review.** English was the source. The packs other than English and Indonesian want review by native speakers before v1.

New components add their words to `Messages` and to every pack in the same pull request. The type checker lists each pack that misses them.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| Keep English defaults and props only | No new code | Words without a prop cannot change. Every app repeats the same translations. | It is the problem this ADR solves. |
| An i18n library, such as i18next, FormatJS, or Lingui | Message format, plurals, and tools for translators | A new npm dependency in every app that installs a component, and its own provider that apps may already set up another way | Bloopy needs about 100 short words. `Intl.PluralRules` covers plurals with no dependency. Apps that use a library can fill `messages` from it. |
| ICU message strings, such as `"{count, plural, one {# star} other {# stars}}"` | One string per message, familiar to translators | Needs a parser at run time, or a build step | A plain function does the same with type checks and no parser. |
| Pick the pack from `locale` automatically | One prop instead of two | Every pack in every bundle, or a dynamic import with a loading state | Packs stay opt in, so an app ships only its languages. |
| Use `Intl.DurationFormat` for the countdown | No words to translate for time | It is new, and older browsers on phones lack it | A function in the pack works everywhere. Revisit when support is wide. |

## Consequences

**Positive:**

- One provider translates every word in Bloopy, including words that had no prop.
- Numbers and dates follow the app's language without a `locale` on each component.
- Current apps change nothing. Without a provider, every word and format is the same as before.

**Negative:**

- Every component that has words now imports `locale.tsx`, so a single install brings one more small file.
- Each new word needs a line in every pack. The type checker enforces it, but a translator must still check it.
- The packs use Western digits, as the components do. Apps in Arabic that want Eastern Arabic digits change the words and pass `locale="ar-EG"`.
- Some sentences are built from parts in a fixed order, such as the remove button of a `ComboboxChip`, which screen readers hear as the verb and then the chip's text. That order reads well in the first packs but may not in every language.

**Follow-up:**

- Get native speaker reviews of the Spanish, Brazilian Portuguese, French, German, Japanese, Simplified Chinese, and Arabic packs.
- Move the words of the components added in v0.12 into `Messages` once they merge.
- Decide whether the `lesson-complete` block should take its words from `Messages`. Blocks are example screens that people copy and change, so it keeps its English props for now.
