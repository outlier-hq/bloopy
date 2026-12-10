"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  FlexRender,
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrIncludes,
  filterFn_arrIncludesSome,
  filterFn_equals,
  filterFn_equalsString,
  filterFn_inNumberRange,
  filterFn_includesString,
  filterFn_weakEquals,
  globalFilteringFeature,
  metaHelper,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import type {
  Cell,
  Column,
  ColumnDef,
  Header,
  ReactTable,
  Row,
  RowData,
  TableOptions,
} from "@tanstack/react-table";
import { createContext, forwardRef, use, useId } from "react";
import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { defineGenericPart, definePart } from "../lib/part.tsx";
import type { GenericPartProps } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";
import { useSheetQuery } from "../lib/use-sheet-query.ts";
import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";
import {
  CheckboxGroup,
  CheckboxGroupItem,
  CheckboxGroupLabel,
} from "./checkbox-group.tsx";
import { Checkbox } from "./checkbox.tsx";
import type { CheckboxProps } from "./checkbox.tsx";
import { SearchInput } from "./input-group.tsx";
import type { SearchInputProps } from "./input-group.tsx";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationStatus,
} from "./pagination.tsx";
import type { PaginationProps } from "./pagination.tsx";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.tsx";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "./sheet.tsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table.tsx";
import type { TableProps } from "./table.tsx";

/** What a column can tell the data table parts, in `meta` on its column definition. */
export interface DataTableColumnMeta {
  /**
   * The name of the column in the column menu. Give it when the header is not plain text, such as
   * an icon. Without it, the menu uses a text header, then the column id.
   */
  label?: string;
  /** `end` lines the header and cells up at the end, for a column of numbers. */
  align?: "start" | "end";
}

/**
 * The TanStack Table features that the data table parts use: sorting, filtering (by column and
 * across columns), column visibility, row selection, and pagination, with the sort and filter
 * functions that `auto` picks. Pass it to `useTable` yourself, or let `useDataTable` do it.
 */
export const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  columnVisibilityFeature,
  rowSelectionFeature,
  rowPaginationFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
  filterFns: {
    arrIncludes: filterFn_arrIncludes,
    arrIncludesSome: filterFn_arrIncludesSome,
    equals: filterFn_equals,
    equalsString: filterFn_equalsString,
    inNumberRange: filterFn_inNumberRange,
    includesString: filterFn_includesString,
    weakEquals: filterFn_weakEquals,
  },
  columnMeta: metaHelper<DataTableColumnMeta>(),
});

export type DataTableFeatures = typeof dataTableFeatures;

/** A column of a data table. Its `meta` takes a `label` and an `align`. */
export type DataTableColumnDef<TData extends RowData> = ColumnDef<
  DataTableFeatures,
  TData,
  // oxlint-disable-next-line typescript/no-explicit-any -- Columns hold values of different types, as in TanStack's own `ColumnDef` examples.
  any
>;

/** The table that `useDataTable` returns. Pass it to `DataTable`. */
export type DataTableInstance<TData extends RowData> = ReactTable<
  DataTableFeatures,
  TData
>;

export type DataTableOptions<TData extends RowData> = Omit<
  TableOptions<DataTableFeatures, TData>,
  "features"
>;

const defaultInitialState = { pagination: { pageIndex: 0, pageSize: 10 } };

/**
 * Makes the table that the data table parts read: TanStack Table's `useTable` with
 * `dataTableFeatures`. It shows 10 rows a page, and searches text and numbers. Keep `data` and
 * `columns` stable, in state, a memo, or outside the component, so the table does not redo its
 * work on every render. Give `getRowId` so a selection follows its rows when they move.
 */
export const useDataTable = <TData extends RowData>({
  initialState,
  ...options
}: DataTableOptions<TData>): DataTableInstance<TData> =>
  useTable({
    features: dataTableFeatures,
    globalFilterFn: "includesString",
    initialState: { ...defaultInitialState, ...initialState },
    ...options,
  });

// The parts work with rows of any type. TanStack's types are invariant in the row type, so a
// table of `Learner` rows is not a table of `any` rows. The context holds it as one.
// oxlint-disable-next-line typescript/no-explicit-any -- See above.
type AnyDataTable = DataTableInstance<any>;

const DataTableContext = createContext<AnyDataTable | null>(null);

/** The table from the nearest `DataTable`. Use it to build your own part. */
export const useDataTableContext = () => {
  const table = use(DataTableContext);

  if (table === null) {
    throw new Error("Data table parts must be inside a DataTable.");
  }

  return table;
};

export type DataTableProps<TData extends RowData = RowData> =
  useRender.ComponentProps<"div"> & {
    /** The table from `useDataTable`. */
    table: DataTableInstance<TData>;
  };

/**
 * A table that people sort, filter, and select, on TanStack Table. It holds the table for the
 * parts inside it: a `DataTableToolbar`, the `DataTableContent`, and a `DataTableFooter`. On a
 * phone, the toolbar and the footer stack, and the table scrolls sideways inside its card.
 */
export const DataTable = defineGenericPart(
  "DataTable",
  <TData extends RowData>({
    table,
    className,
    render,
    ...props
  }: GenericPartProps<DataTableProps<TData>>) => {
    const element = useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "@container flex w-full min-w-0 flex-col gap-4",
            className
          ),
        },
        props
      ),
      render,
      state: { slot: "data-table" },
    });

    return (
      // SAFETY: The parts only pass rows, columns, and cells back to the table they came from, so
      // the row type never meets another. TanStack's types are invariant in it, so it needs the cast.
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See the SAFETY note above.
      <DataTableContext value={table as AnyDataTable}>
        {element}
      </DataTableContext>
    );
  }
);

/** The row of controls over the table, such as a search and the column menu. It stacks on a phone. */
export const DataTableToolbar = definePart(
  "DataTableToolbar",
  ({ className, render, ...props }: useRender.ComponentProps<"div">) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "flex flex-col gap-3 @xl:flex-row @xl:items-center @xl:[&>[data-slot=input-group]]:max-w-sm",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type DataTableSearchProps = Omit<
  SearchInputProps,
  "value" | "defaultValue" | "onValueChange"
> & {
  /** The id of one column to search. Without it, the search looks in every column of text or numbers. */
  column?: string;
};

/**
 * A search input that filters the rows as people type. It searches every column, or the one in
 * `column`. Name it with an `aria-label` or a `FieldLabel`.
 */
export const DataTableSearch = definePart(
  "DataTableSearch",
  ({
    column: columnId,
    className,
    placeholder,
    ...props
  }: DataTableSearchProps) => {
    const table = useDataTableContext();
    const { messages } = useLocale();

    const column =
      columnId === undefined ? undefined : table.getColumn(columnId);

    const value: unknown =
      column === undefined ? table.state.globalFilter : column.getFilterValue();

    return (
      <SearchInput
        className={cn("@xl:flex-1", className)}
        placeholder={placeholder ?? messages.dataTable.search}
        // TanStack types filter values as `unknown`. This search only writes text.
        // oxlint-disable-next-line anti-slop/no-runtime-typeof -- The value comes from table state, not from input.
        value={typeof value === "string" ? value : ""}
        onValueChange={(next) => {
          if (column === undefined) {
            table.setGlobalFilter(next);
          } else {
            column.setFilterValue(next);
          }
        }}
        {...props}
      />
    );
  }
);

/** The name of a column in the column menu: `meta.label`, a text header, or the column id. */
const columnLabel = <TData extends RowData>(
  column: Column<DataTableFeatures, TData>
) => {
  const { header, meta } = column.columnDef;

  // A header is text or a function that renders it. Only text can name the column.
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- `header` comes from the column definition, not from input.
  return meta?.label ?? (typeof header === "string" ? header : column.id);
};

const ColumnsIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
    <path d="M9.5 4.5v15M14.5 4.5v15" />
  </svg>
);

export type DataTableColumnToggleProps = Omit<ButtonProps, "children"> & {
  /** The text of the button. */
  children?: ReactNode;
  /** The name of the list of columns. */
  title?: string;
  /**
   * Shows the list in a bottom sheet. By default it is a sheet on phones and a popover everywhere
   * else, as `Menu` is.
   */
  sheet?: boolean;
};

/**
 * A "Columns" button that opens a list of checkboxes, one for each column that people may hide.
 * The last column that shows cannot be hidden. Pass `enableHiding: false` on a column to keep it
 * out of the list.
 */
export const DataTableColumnToggle = definePart(
  "DataTableColumnToggle",
  ({
    children: childrenProp,
    title: titleProp,
    sheet,
    variant = "secondary",
    size = "sm",
    ...props
  }: DataTableColumnToggleProps) => {
    const table = useDataTableContext();
    const { messages } = useLocale();

    const children =
      childrenProp === undefined ? messages.dataTable.columns : childrenProp;

    const title = titleProp ?? messages.dataTable.showColumns;
    const phone = useSheetQuery(sheet === undefined);
    const asSheet = sheet ?? phone;
    const titleId = useId();

    const columns = table
      .getAllLeafColumns()
      .filter((column) => column.getCanHide());

    const shown = columns
      .filter((column) => column.getIsVisible())
      .map((column) => column.id);

    const list = (
      <CheckboxGroup
        // In a sheet, the sheet title names the list. In a popover, the group label does.
        {...(asSheet && { "aria-labelledby": titleId })}
        value={shown}
        onValueChange={(next) => {
          table.setColumnVisibility((old) => ({
            ...old,
            ...Object.fromEntries(
              columns.map((column) => [column.id, next.includes(column.id)])
            ),
          }));
        }}
        className="gap-1"
      >
        {!asSheet && (
          <CheckboxGroupLabel className="text-muted-foreground mb-1 text-sm">
            {title}
          </CheckboxGroupLabel>
        )}
        {columns.map((column) => (
          <CheckboxGroupItem
            key={column.id}
            value={column.id}
            // The table needs one column, so the last one that shows stays.
            disabled={shown.length === 1 && shown[0] === column.id}
            className="min-h-11 w-full rounded-md px-1"
          >
            {columnLabel(column)}
          </CheckboxGroupItem>
        ))}
      </CheckboxGroup>
    );

    const button = (
      <Button variant={variant} size={size} {...props}>
        <ColumnsIcon />
        {children}
      </Button>
    );

    if (asSheet) {
      return (
        <Sheet>
          <SheetTrigger asChild>{button}</SheetTrigger>
          <SheetContent>
            <SheetTitle id={titleId}>{title}</SheetTitle>
            {list}
            {/* Swiping and the backdrop are hard to reach with a screen reader on a touch screen. */}
            <SheetClose className="sr-only">{messages.sheet.close}</SheetClose>
          </SheetContent>
        </Sheet>
      );
    }

    return (
      <Popover>
        <PopoverTrigger asChild>{button}</PopoverTrigger>
        <PopoverContent aria-label={title} align="end" className="min-w-56">
          {list}
        </PopoverContent>
      </Popover>
    );
  }
);

const SortIcon = ({ direction }: { direction: false | "asc" | "desc" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-4.5 shrink-0"
  >
    <path
      d="m7.5 9.5 4.5-4.5 4.5 4.5"
      className={cn(
        "transition-opacity duration-(--duration-release)",
        direction === "desc" && "opacity-25",
        direction === false && "opacity-40"
      )}
    />
    <path
      d="m7.5 14.5 4.5 4.5 4.5-4.5"
      className={cn(
        "transition-opacity duration-(--duration-release)",
        direction === "asc" && "opacity-25",
        direction === false && "opacity-40"
      )}
    />
  </svg>
);

export type DataTableSortButtonProps<TData extends RowData = RowData> = Omit<
  useRender.ComponentProps<"button">,
  "type"
> & {
  /** The column that the button sorts. */
  column: Column<DataTableFeatures, TData>;
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * The button in a sortable column header. Each press sorts one way, then the other, then turns
 * the sort off. Text sorts A to Z first, and numbers largest first. Shift and a press sort by more
 * than one column. `DataTableHead` adds it for you, and
 * sets `aria-sort` on the header cell so screen readers read the order.
 */
export const DataTableSortButton = defineGenericPart(
  "DataTableSortButton",
  <TData extends RowData>({
    column,
    className,
    children,
    cue,
    onClick,
    render,
    ...props
  }: GenericPartProps<DataTableSortButtonProps<TData>>) => {
    const pressProps = usePress(cue);
    const direction = column.getIsSorted();
    const toggle = column.getToggleSortingHandler();

    return useRender({
      defaultTagName: "button",
      props: mergeProps<"button">(
        {
          children: (
            <>
              {children}
              <SortIcon direction={direction} />
            </>
          ),
          className: cn(
            "focus-ring hit-area relative -mx-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md px-2 font-semibold whitespace-nowrap select-none [-webkit-tap-highlight-color:transparent]",
            "hover:bg-card hover:text-foreground data-sorted:text-foreground",
            "transition-[background-color,color] duration-(--duration-release) ease-out",
            className
          ),
          type: "button",
        },
        pressProps,
        props,
        {
          onClick: (event) => {
            onClick?.(event);
            toggle?.(event);
          },
        }
      ),
      render,
      // Sets `data-sorted` to `asc` or `desc`.
      state: { sorted: direction === false ? undefined : direction },
    });
  }
);

const sortNames = { asc: "ascending", desc: "descending" } as const;

const alignStyles = (align: DataTableColumnMeta["align"]) =>
  align === "end" ? "text-end" : undefined;

export type DataTableHeadProps<TData extends RowData = RowData> =
  useRender.ComponentProps<"th"> & {
    /** The header from `table.getHeaderGroups()`. */
    header: Header<DataTableFeatures, TData>;
  };

/**
 * One column header. A column that sorts gets a `DataTableSortButton`, and `aria-sort` when it is
 * sorted. `DataTableContent` renders it for you. Use it in your own header row.
 */
export const DataTableHead = defineGenericPart(
  "DataTableHead",
  <TData extends RowData>({
    header,
    className,
    ...props
  }: GenericPartProps<DataTableHeadProps<TData>>) => {
    const { column } = header;
    const sorted = column.getIsSorted();

    const content = header.isPlaceholder ? null : (
      <FlexRender header={header} />
    );

    return (
      <TableHead
        colSpan={header.colSpan}
        aria-sort={sorted === false ? undefined : sortNames[sorted]}
        className={cn(alignStyles(column.columnDef.meta?.align), className)}
        {...props}
      >
        {column.getCanSort() && !header.isPlaceholder ? (
          <DataTableSortButton column={column}>{content}</DataTableSortButton>
        ) : (
          content
        )}
      </TableHead>
    );
  }
);

export type DataTableCellProps<TData extends RowData = RowData> =
  useRender.ComponentProps<"td"> & {
    /** The cell from `row.getVisibleCells()`. */
    cell: Cell<DataTableFeatures, TData>;
  };

/** One cell. `DataTableContent` renders it for you. Use it in your own rows. */
export const DataTableCell = defineGenericPart(
  "DataTableCell",
  <TData extends RowData>({
    cell,
    className,
    ...props
  }: GenericPartProps<DataTableCellProps<TData>>) => (
    <TableCell
      className={cn(alignStyles(cell.column.columnDef.meta?.align), className)}
      {...props}
    >
      <FlexRender cell={cell} />
    </TableCell>
  )
);

export type DataTableContentProps = TableProps & {
  /** What the table shows when no row matches, such as after a search. */
  empty?: ReactNode;
};

/**
 * The table: a `Table` with a header row and the rows of the current page. A selected row takes
 * a primary tint. Name it with an `aria-label` or a `TableCaption` child.
 */
export const DataTableContent = definePart(
  "DataTableContent",
  ({ empty: emptyProp, children, ...props }: DataTableContentProps) => {
    const table = useDataTableContext();
    const { messages } = useLocale();

    const empty =
      emptyProp === undefined ? messages.dataTable.empty : emptyProp;

    const { rows } = table.getRowModel();

    return (
      <Table {...props}>
        {children}
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => (
                <DataTableHead key={header.id} header={header} />
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={table.getVisibleLeafColumns().length}
                className="text-muted-foreground h-28 text-center"
              >
                {empty}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow
                key={row.id}
                data-selected={row.getIsSelected() ? "" : undefined}
                className="transition-colors duration-(--duration-release) data-selected:bg-[color-mix(in_oklch,var(--primary-soft),var(--primary)_16%)]"
              >
                {row.getVisibleCells().map((cell) => (
                  <DataTableCell key={cell.id} cell={cell} />
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    );
  }
);

export type DataTableSelectAllProps = Omit<
  CheckboxProps,
  "checked" | "defaultChecked" | "indeterminate" | "onCheckedChange"
>;

/**
 * The checkbox in the header of a selection column. It selects or clears every row on the page,
 * and shows a dash when only some are selected.
 */
export const DataTableSelectAll = definePart(
  "DataTableSelectAll",
  ({ "aria-label": ariaLabel, ...props }: DataTableSelectAllProps) => {
    const table = useDataTableContext();
    const { messages } = useLocale();
    const all = table.getIsAllPageRowsSelected();

    return (
      <Checkbox
        aria-label={ariaLabel ?? messages.dataTable.selectAll}
        checked={all}
        indeterminate={!all && table.getIsSomePageRowsSelected()}
        onCheckedChange={(checked) => {
          table.toggleAllPageRowsSelected(checked);
        }}
        {...props}
      />
    );
  }
);

export type DataTableSelectRowProps<TData extends RowData = RowData> = Omit<
  CheckboxProps,
  "checked" | "defaultChecked" | "onCheckedChange"
> & {
  /** The row that the checkbox selects. */
  row: Row<DataTableFeatures, TData>;
};

/**
 * The checkbox in a row of a selection column. Shift and a click select every row between this one
 * and the one before. Give it an `aria-label` that names the row, such as "Select Ada".
 */
export const DataTableSelectRow = defineGenericPart(
  "DataTableSelectRow",
  <TData extends RowData>({
    row,
    "aria-label": ariaLabel,
    ...props
  }: GenericPartProps<DataTableSelectRowProps<TData>>) => {
    const { messages } = useLocale();

    return (
      <Checkbox
        aria-label={ariaLabel ?? messages.dataTable.selectRow}
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(checked, details) => {
          // TanStack's handler reads the checked value and the Shift key from the event.
          row.getToggleSelectedHandler()({
            shiftKey:
              details.event instanceof MouseEvent && details.event.shiftKey,
            target: { checked },
          });
        }}
        {...props}
      />
    );
  }
);

export type DataTableSelectionCountProps = Omit<
  useRender.ComponentProps<"p">,
  "children"
> & {
  /** The words, from the number of selected rows and the number of rows that match. */
  children?: (selected: number, total: number) => ReactNode;
};

/** "2 of 40 rows selected". Screen readers read it again when it changes. */
export const DataTableSelectionCount = definePart(
  "DataTableSelectionCount",
  ({ className, children, render, ...props }: DataTableSelectionCountProps) => {
    const table = useDataTableContext();
    const { messages } = useLocale();
    const count = children ?? messages.dataTable.selected;

    return useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          "aria-live": "polite",
          children: (
            <>
              {count(
                table.getFilteredSelectedRowModel().rows.length,
                table.getFilteredRowModel().rows.length
              )}
            </>
          ),
          className: cn(
            "text-muted-foreground shrink-0 text-sm font-semibold tabular-nums",
            className
          ),
        },
        props
      ),
      render,
    });
  }
);

/** The row under the table, for the selection count and the pagination. It stacks on a phone. */
export const DataTableFooter = definePart(
  "DataTableFooter",
  ({ className, render, ...props }: useRender.ComponentProps<"div">) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "flex flex-col items-center gap-3 @xl:flex-row @xl:justify-between",
            className
          ),
        },
        props
      ),
      render,
    })
);

/** A page button, from 0, or a gap. */
type PageItem = { page: number } | { gap: "start" | "end" };

const toPage = (page: number): PageItem => ({ page });

/** The pages to show: the first, the last, and the ones next to the current page, with gaps. */
const pageItems = (current: number, total: number): PageItem[] => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => toPage(index));
  }

  const start = Math.max(1, Math.min(current - 1, total - 5));
  const end = Math.min(total - 2, Math.max(current + 1, 4));

  const middle = Array.from(
    { length: end - start + 1 },
    (_, index) => start + index
  );

  return [
    toPage(0),
    ...(start > 1 ? [{ gap: "start" } as const] : []),
    ...middle.map(toPage),
    ...(end < total - 2 ? [{ gap: "end" } as const] : []),
    toPage(total - 1),
  ];
};

/**
 * The page controls are buttons, not links. `Pagination` gives a dimmed link `role="link"`. A
 * dimmed button keeps its own role, and stays focusable with `aria-disabled`.
 */
/* A page button. The `role` of a pagination link does not belong on a real button. */
const PageButton = forwardRef<HTMLButtonElement, HTMLAttributes<HTMLElement>>(
  ({ role: _linkRole, ...props }, ref) => (
    <button {...props} ref={ref} type="button" />
  )
);

PageButton.displayName = "PageButton";

/**
 * Previous, the page numbers, and Next, wired to the table. It is a `Pagination` with buttons. On
 * a phone it shows "Page 2 of 9" in place of the page numbers.
 */
export const DataTablePagination = definePart(
  "DataTablePagination",
  ({ className, ...props }: PaginationProps) => {
    const table = useDataTableContext();
    const { messages } = useLocale();
    const { pageIndex } = table.state.pagination;
    const pageCount = Math.max(1, table.getPageCount());
    const canPrevious = table.getCanPreviousPage();
    const canNext = table.getCanNextPage();

    return (
      <Pagination className={cn("@xl:justify-end", className)} {...props}>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              asChild
              disabled={!canPrevious}
              onClick={() => {
                if (canPrevious) {
                  table.previousPage();
                }
              }}
            >
              <PageButton />
            </PaginationPrevious>
          </PaginationItem>
          {pageItems(pageIndex, pageCount).map((item) =>
            "page" in item ? (
              <PaginationItem key={item.page}>
                <PaginationLink
                  asChild
                  aria-label={messages.pagination.page(item.page + 1)}
                  active={item.page === pageIndex}
                  onClick={() => {
                    table.setPageIndex(item.page);
                  }}
                >
                  <PageButton>{item.page + 1}</PageButton>
                </PaginationLink>
              </PaginationItem>
            ) : (
              <PaginationItem key={item.gap}>
                <PaginationEllipsis />
              </PaginationItem>
            )
          )}
          <PaginationStatus page={pageIndex + 1} total={pageCount} />
          <PaginationItem>
            <PaginationNext
              asChild
              disabled={!canNext}
              onClick={() => {
                if (canNext) {
                  table.nextPage();
                }
              }}
            >
              <PageButton />
            </PaginationNext>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  }
);
