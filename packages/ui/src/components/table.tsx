import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

export type TableProps = ComponentProps<"table"> & {
  /** Classes for the card around the table, such as a `max-h-96` to scroll a long table. */
  containerClassName?: string;
};

/**
 * A table in a raised, rounded card. When the table is wider than its card, as on a phone, it
 * scrolls sideways inside the card, and the page stays still. Numbers line up in columns.
 */
export const Table = ({
  className,
  containerClassName,
  ...props
}: TableProps) => (
  <div
    className={cn(
      "chunky-static border-border bg-card text-card-foreground relative w-full overflow-auto overscroll-x-contain rounded-xl border-2",
      containerClassName
    )}
  >
    <table
      className={cn(
        "w-full caption-bottom border-collapse text-base tabular-nums",
        className
      )}
      {...props}
    />
  </div>
);

/** The header rows. It renders a `thead` on a muted band. */
export const TableHeader = ({
  className,
  ...props
}: ComponentProps<"thead">) => (
  <thead className={cn("bg-muted [&_tr]:border-b-2", className)} {...props} />
);

/** The body rows. It renders a `tbody`. */
export const TableBody = ({ className, ...props }: ComponentProps<"tbody">) => (
  <tbody className={cn("[&_tr:last-child]:border-b-0", className)} {...props} />
);

/** The totals at the bottom. It renders a `tfoot` on a muted band. */
export const TableFooter = ({
  className,
  ...props
}: ComponentProps<"tfoot">) => (
  <tfoot
    className={cn(
      "bg-muted border-border border-t-2 font-extrabold [&_tr]:border-b-0",
      className
    )}
    {...props}
  />
);

/** One row. It renders a `tr` with a line under it. */
export const TableRow = ({ className, ...props }: ComponentProps<"tr">) => (
  <tr className={cn("border-border border-b-2", className)} {...props} />
);

/** A column or row header. It renders a `th`. Add `text-end` to a column of numbers. */
export const TableHead = ({ className, ...props }: ComponentProps<"th">) => (
  <th
    className={cn(
      "text-muted-foreground h-12 px-4 text-start align-middle text-sm font-extrabold whitespace-nowrap",
      className
    )}
    {...props}
  />
);

/** One cell. It renders a `td`. Add `text-end` to a column of numbers. */
export const TableCell = ({ className, ...props }: ComponentProps<"td">) => (
  <td
    className={cn("px-4 py-3 align-middle font-semibold", className)}
    {...props}
  />
);

/** What the table shows, under it. Screen readers read it as the name of the table. */
export const TableCaption = ({
  className,
  ...props
}: ComponentProps<"caption">) => (
  <caption
    className={cn(
      "text-muted-foreground border-border border-t-2 px-4 py-3 text-start text-sm font-semibold text-pretty",
      className
    )}
    {...props}
  />
);
