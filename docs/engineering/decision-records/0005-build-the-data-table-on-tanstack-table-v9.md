---
title: "ADR-0005: Build the data table on TanStack Table v9"
status: proposed
owner: Founder
updated: 2026-12-09
---

# ADR-0005: Build the data table on TanStack Table v9

| Field | Value |
| --- | --- |
| Status | `proposed` |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy: `DataTable` and its parts |
| Replaces | None |
| Replaced by | None |
| Revisit when | Base UI ships a data grid, or TanStack Table ships a new major version |

## Context

The v0.10 scope adds a data table: a table that people sort, search, select, and page through, and whose columns they hide. The [UI library landscape](../../product/ui-library-landscape.md#desktop-and-dashboard-parts) marks it as a part that needs a table engine, so it needs an ADR first, as the calendar did with [ADR-0004](0004-build-the-calendar-on-react-day-picker.md).

Bloopy already has `Table` (a native `table` in a card) and `Pagination`. They show data, but they do not hold state. A data table needs that state and the work on it: the sort order of each column, the search text, which rows are selected, which columns show, and the current page. It also needs the row models that follow from the state: sorted, then filtered, then cut into pages.

[ADR-0001](0001-build-on-base-ui-and-tailwind.md) says Bloopy builds on Base UI. On 2026-12-09, Base UI (`@base-ui/react` 1.9.0) had no table or data grid.

Facts about TanStack Table, checked on npm, in its release notes and packaged docs, and on the shadcn/ui site on 2026-12-09:

- `@tanstack/react-table` latest is 9.3.1, published on 2026-10-12. Version 9.0.0 came out on 2026-08-04, after 80 betas. The last version 8 release is 8.21.3, from 2025-04-14.
- It is headless: it holds state and row models, and renders no markup. Bloopy keeps its own `Table`, `Checkbox`, `SearchInput`, and `Pagination`.
- It is MIT licensed. Version 9 depends on `@tanstack/table-core` 9.3.1 and `@tanstack/react-store` ^0.11.2, which brings `@tanstack/store` and `use-sync-external-store`. Its only peer dependency is React 18 or newer.
- Version 9 changed the API. `useTable` replaces `useReactTable`. Each feature (sorting, filtering, selection, and so on) and each row model is registered in a `tableFeatures({...})` object, so a bundle holds only the features a table uses. Version 8 bundled every feature. State lives in TanStack Store atoms. Column pinning uses logical `start` and `end` in place of `left` and `right`. Shift-click range selection is built in. `@tanstack/react-table/legacy` has a `useLegacyTable` bridge for v8 code.
- Version 9 types `columnDef.meta` per table, through a `columnMeta` slot in `tableFeatures`. Version 8 needed global declaration merging.
- Version 9 ships Agent Skills in the package (`skills/`), versioned with the library.
- shadcn/ui's data table guide uses version 9: `useTable` and a `tableFeatures({...})` object, with `DataTableColumnHeader`, `DataTablePagination`, and `DataTableViewOptions` parts. Material React Table 3.2.1 still pins `@tanstack/react-table` 8.20.6.
- In the Bloopy site build, the data table chunk (TanStack Table with the six features, TanStack Store, and the Bloopy parts) is 62 kB, 18.4 kB gzipped.

## Decision

We will build the data table on TanStack Table v9 (`@tanstack/react-table` ^9.3.1), and keep Bloopy's own markup.

- `data-table.tsx` exports `dataTableFeatures`: sorting, column and global filtering, column visibility, row selection, and pagination, with their row models, the sort and filter functions that `auto` picks, and a typed `columnMeta` (`label` and `align`).
- `useDataTable(options)` is `useTable` with those features, 10 rows a page, and a text search over text and number columns. It returns the TanStack table, so every TanStack option and method still works.
- The parts read the table from `DataTable` through context and are composable, in the shadcn style: `DataTableToolbar`, `DataTableSearch`, `DataTableColumnToggle`, `DataTableContent`, `DataTableHead`, `DataTableCell`, `DataTableSortButton`, `DataTableSelectAll`, `DataTableSelectRow`, `DataTableFooter`, `DataTableSelectionCount`, and `DataTablePagination`. They build on `Table`, `Checkbox`, `CheckboxGroup`, `SearchInput`, `Pagination`, `Popover`, and `Sheet`.
- Bloopy writes the accessibility that TanStack leaves to the app: `aria-sort` on the sorted header, a button in each sortable header, named checkboxes, a live selection count, and focusable dimmed page buttons.

The registry build adds `@tanstack/react-table` to the `dependencies` of the `data-table` item, because `data-table.tsx` imports it. `Table` and `Pagination` stay free of it.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| TanStack Table v8 (8.21.3) | The version in most tutorials and in Material React Table | No release since 2025-04-14. Every feature is in the bundle. Physical `left` and `right` pinning. `meta` types need global declaration merging. | v9 is the maintained line, and shadcn's guide uses it. Starting on v8 means a migration soon after v1. |
| Our own hooks on `Table` | No dependency | Sorting, filtering, selection ranges, pagination resets, and server modes to write and maintain | The row models are the hard part, and TanStack has them tested. |
| AG Grid (`ag-grid-react` 36.3.0) | A full data grid: virtual rows, editing, and grouping | It renders its own DOM and themes, so Bloopy cannot press or pop it. `ag-grid-community` is about 22 MB unpacked. Some features need a paid Enterprise license. | It cannot look or feel like Bloopy. |
| Material React Table 3.2.1 or Mantine React Table 1.3.4 | Ready-made tables on TanStack Table | They need MUI and Emotion, or Mantine 6. They pin TanStack Table v8. | They bring another design system. |
| React Aria `Table` (`react-aria-components` 1.23.0) | Strong accessibility, with sorting and selection | No filtering or pagination engine. A second primitive library next to Base UI, as in ADR-0004. | It splits Bloopy across two primitive systems and still needs the state work. |

## Consequences

**Positive:**

- Sorting, filtering, selection with Shift ranges, column visibility, and pagination come from a tested engine. Server-side data works through TanStack's `manual*` options.
- People can reach any TanStack feature that the parts do not cover, because `useDataTable` returns the TanStack table.
- Only the `data-table` item adds the dependency. People who need a static table install `table`.

**Negative:**

- Bloopy has a third source of behavior, after Base UI and react-day-picker. A breaking change in TanStack Table can change `DataTable`.
- v9 is new. Many guides, Stack Overflow answers, and AI training data show v8 code, which does not run on v9 without changes. The docs page shows v9 code, and the package ships its own skills.
- People who copied shadcn's older v8 data table have v8 in their app. Installing the `data-table` item moves them to v9.
- The data table adds about 18 kB gzipped to the pages that use it.
- A feature outside `dataTableFeatures`, such as column pinning, needs a table made with `useTable` and its own features. The parts are typed for `dataTableFeatures`.

**Follow-up:**

- Compare our parts with shadcn's v9 parts as both change, so people who know one can read the other. shadcn's pagination has a rows-per-page select, which ours does not have yet.
- When Base UI ships a data grid, write an ADR that compares it with this one.
- Consider a rows-per-page select and column filters (faceted, with a `Combobox`) when people ask for them.
