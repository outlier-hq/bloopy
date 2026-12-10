"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

export type TableProps = useRender.ComponentProps<"table"> & {
  /** Classes for the card around the table, such as a `max-h-96` to scroll a long table. */
  containerClassName?: string;
};

/**
 * A table in a raised, rounded card. When the table is wider than its card, as on a phone, it
 * scrolls sideways inside the card, and the page stays still. Numbers line up in columns.
 * `render` and the other props go to the `table`, not to the card.
 */
export const Table = definePart(
  "Table",
  ({ className, containerClassName, render, ...props }: TableProps) => {
    const table = useRender({
      defaultTagName: "table",
      props: mergeProps<"table">(
        {
          className: cn(
            "w-full caption-bottom border-collapse text-base tabular-nums",
            className
          ),
        },
        props
      ),
      render,
    });

    return (
      <div
        className={cn(
          "chunky-static bg-card text-card-foreground relative w-full overflow-auto overscroll-x-contain rounded-xl border-2 border-transparent",
          containerClassName
        )}
      >
        {table}
      </div>
    );
  }
);

/** The header rows. It renders a `thead` on a muted band. */
export const TableHeader = definePart(
  "TableHeader",
  ({ className, render, ...props }: useRender.ComponentProps<"thead">) =>
    useRender({
      defaultTagName: "thead",
      props: mergeProps<"thead">(
        { className: cn("bg-muted [&_tr]:border-b-2", className) },
        props
      ),
      render,
    })
);

/** The body rows. It renders a `tbody`. */
export const TableBody = definePart(
  "TableBody",
  ({ className, render, ...props }: useRender.ComponentProps<"tbody">) =>
    useRender({
      defaultTagName: "tbody",
      props: mergeProps<"tbody">(
        { className: cn("[&_tr:last-child]:border-b-0", className) },
        props
      ),
      render,
    })
);

/** The totals at the bottom. It renders a `tfoot` on a muted band. */
export const TableFooter = definePart(
  "TableFooter",
  ({ className, render, ...props }: useRender.ComponentProps<"tfoot">) =>
    useRender({
      defaultTagName: "tfoot",
      props: mergeProps<"tfoot">(
        {
          className: cn(
            "bg-muted border-border border-t-2 font-semibold [&_tr]:border-b-0",
            className
          ),
        },
        props
      ),
      render,
    })
);

/** One row. It renders a `tr` with a line under it. */
export const TableRow = definePart(
  "TableRow",
  ({ className, render, ...props }: useRender.ComponentProps<"tr">) =>
    useRender({
      defaultTagName: "tr",
      props: mergeProps<"tr">(
        { className: cn("border-border border-b-2", className) },
        props
      ),
      render,
    })
);

/** A column or row header. It renders a `th`. Add `text-end` to a column of numbers. */
export const TableHead = definePart(
  "TableHead",
  ({ className, render, ...props }: useRender.ComponentProps<"th">) =>
    useRender({
      defaultTagName: "th",
      props: mergeProps<"th">(
        {
          className: cn(
            "text-muted-foreground h-12 px-4 text-start align-middle text-sm font-semibold whitespace-nowrap",
            className
          ),
        },
        props
      ),
      render,
    })
);

/** One cell. It renders a `td`. Add `text-end` to a column of numbers. */
export const TableCell = definePart(
  "TableCell",
  ({ className, render, ...props }: useRender.ComponentProps<"td">) =>
    useRender({
      defaultTagName: "td",
      props: mergeProps<"td">(
        { className: cn("px-4 py-3 align-middle font-medium", className) },
        props
      ),
      render,
    })
);

/** What the table shows, under it. Screen readers read it as the name of the table. */
export const TableCaption = definePart(
  "TableCaption",
  ({ className, render, ...props }: useRender.ComponentProps<"caption">) =>
    useRender({
      defaultTagName: "caption",
      props: mergeProps<"caption">(
        {
          className: cn(
            "text-muted-foreground border-border border-t-2 px-4 py-3 text-start text-sm font-medium text-pretty",
            className
          ),
        },
        props
      ),
      render,
    })
);
