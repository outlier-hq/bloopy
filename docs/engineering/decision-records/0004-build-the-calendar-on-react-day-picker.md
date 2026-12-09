---
title: "ADR-0004: Build the calendar on react-day-picker"
status: approved
owner: Founder
updated: 2026-12-09
---

# ADR-0004: Build the calendar on react-day-picker

| Field | Value |
| --- | --- |
| Status | `approved` |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy: `Calendar` and `DatePicker` |
| Replaces | None |
| Replaced by | None |
| Revisit when | Base UI ships a public calendar or date picker primitive |

## Context

The v0.5 scope adds a date picker. A date picker needs a calendar: a grid of days that people move through with the arrow keys, Page Up and Page Down, and Home and End, with names that screen readers read, such as "Today, Wednesday, December 9th, 2026, selected". It must also follow right-to-left text and other languages.

[ADR-0001](0001-build-on-base-ui-and-tailwind.md) says Bloopy builds on Base UI and does not write accessibility primitives itself. On 2026-12-09, Base UI (`@base-ui/react` 1.9.0) had no public calendar. Its package holds only an internal date adapter (`internals/temporal`) and optional `date-fns` peer dependencies for it.

Facts about react-day-picker, checked on npm and in its release notes on 2026-12-09:

- The latest stable version is 10.0.2. Version 10 removed the APIs that version 9 deprecated. It also added a second package name, `@daypicker/react`, which re-exports `react-day-picker`.
- It depends on `date-fns` and `@date-fns/tz` itself, so apps do not install them. Its only peer dependency is React.
- It renders a `grid` with `gridcell`s and implements the keyboard model of the WAI-ARIA date picker pattern. It flips the arrow keys when `dir="rtl"`.
- It takes `classNames` and `components` overrides, so Bloopy can style every part with Tailwind classes and tokens, and swap the day and month buttons for pressable ones.
- shadcn/ui builds its Calendar on it, so people who already use a shadcn calendar have it installed.

## Decision

We will build `Calendar` on react-day-picker 10 (the `react-day-picker` package name), and build `DatePicker` from `Calendar`, Base UI `Popover`, `Sheet`, and Base UI `Field`. Bloopy styles DayPicker with its `classNames` and `components` props. It does not load DayPicker's stylesheet. `Calendar` passes the direction from `useDirection()` to DayPicker's `dir` prop.

The registry build adds `react-day-picker` to the `dependencies` of the `calendar` item, because `calendar.tsx` imports it. The `date-picker` item gets it through its `calendar` registry dependency.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| React Aria `Calendar` and `DatePicker` | Strong accessibility. A date field with typed segments. International calendars. | A second primitive library next to Base UI, with its own render props, state hooks, and `@internationalized/date` values in place of `Date` | It splits Bloopy across two primitive systems and makes the shadcn items heavier. |
| Native `<input type="date">` | No dependency. The phone's own picker. | Its popup cannot be styled, looks different in each browser, and cannot press or pop. Desktop Safari support came late. | It cannot look or feel like Bloopy. |
| Our own grid | Full control | Grid focus, keyboard, ARIA, locales, and right to left to write and maintain | [ADR-0001](0001-build-on-base-ui-and-tailwind.md) and `AGENTS.md` rule it out. |
| `@daypicker/react` | The package name that version 10 prefers | It only re-exports `react-day-picker`. shadcn and most apps still use `react-day-picker`. | Two names for one package would install it twice in some apps. Switch when shadcn does. |
| Wait for Base UI | One primitive library | No date on a public calendar | v0.5 needs a date picker now. |

## Consequences

**Positive:**

- The calendar gets a tested keyboard model, screen reader names, locales, and right-to-left support without Bloopy code for them.
- People who install the `calendar` or `date-picker` item get one more npm package, the one shadcn's calendar uses.

**Negative:**

- Bloopy has a second source of primitives. A breaking change in DayPicker can change `Calendar`.
- DayPicker brings `date-fns` and `@date-fns/tz` into the app bundle.
- The calendar month and weekdays use DayPicker's `locale` (a `date-fns` locale object), while the `DatePicker` trigger formats with `Intl.DateTimeFormat` and a `locale` string. People who translate both pass both.

**Follow-up:**

- When Base UI ships a public calendar, write an ADR that compares it with this one.
- Watch for shadcn to move to `@daypicker/react`, and follow it.
