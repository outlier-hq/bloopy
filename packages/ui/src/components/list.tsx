"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { createContext, use, useMemo, useRef } from "react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { showCutOffText } from "../lib/cut-off-text.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/*
 * Lets a list keep one swipe row open at a time. A row that opens calls `claim` with a function
 * that closes it, and the list closes the row that was open before.
 */
interface ListContextValue {
  claim: (close: () => void) => void;
  release: (close: () => void) => void;
}

const ListContext = createContext<ListContextValue | undefined>(undefined);

const listVariants = {
  /* One raised card, with rows divided by a soft line. */
  grouped:
    "chunky-static border-transparent bg-card text-card-foreground divide-border overflow-hidden rounded-[calc(var(--radius-lg)+0.75rem)] border-2 divide-y-2",
  /* A stack of raised tiles that each shrink a little when pressed, like a list of lessons. */
  separate: "gap-3",
} as const;

export type ListVariant = keyof typeof listVariants;

export type ListProps = useRender.ComponentProps<"ul"> & {
  /**
   * `grouped` puts the rows in one card, divided by lines, as in an inbox or settings.
   * `separate` makes each row its own raised tile, as in a list of lessons.
   */
  variant?: ListVariant;
};

/**
 * A list of chunky rows, such as an inbox, a list of lessons, or settings. Rows can be plain,
 * pressable with `ListItemButton`, or swipeable with `SwipeItem`.
 */
export const List = definePart(
  "List",
  ({ className, variant = "grouped", render, ...props }: ListProps) => {
    const open = useRef<(() => void) | undefined>(undefined);

    const context = useMemo<ListContextValue>(
      () => ({
        claim: (close) => {
          if (open.current !== close) {
            open.current?.();
          }

          open.current = close;
        },
        release: (close) => {
          if (open.current === close) {
            open.current = undefined;
          }
        },
      }),
      []
    );

    const state = useMemo(() => ({ variant }), [variant]);

    // Pass `render={<ol />}` for a list whose order means something, such as a leaderboard.
    const element = useRender({
      defaultTagName: "ul",
      props: mergeProps<"ul">(
        {
          className: cn(
            "group/list flex min-w-0 flex-col",
            listVariants[variant],
            className
          ),
        },
        props
      ),
      render,
      // Sets `data-variant`, which the rows read to style themselves.
      state,
    });

    return <ListContext value={context}>{element}</ListContext>;
  }
);

/* The layout of a row. Shared by `ListItem`, `ListItemButton`, and `SwipeItemContent`. */
export const listRowStyles =
  "flex min-h-16 w-full min-w-0 items-center gap-3 px-4 py-3 text-start";

/* A tile in a `separate` list. */
const tileStyles =
  "group-data-[variant=separate]/list:border-border group-data-[variant=separate]/list:bg-card group-data-[variant=separate]/list:rounded-[calc(var(--radius-lg)+0.5rem)] group-data-[variant=separate]/list:border-2";

export type ListItemProps = useRender.ComponentProps<"li">;

/**
 * One row. Put `ListItemStart`, `ListItemContent`, and `ListItemEnd` in it for a plain row, or a
 * `ListItemButton` for a row that people press.
 */
export const ListItem = definePart(
  "ListItem",
  ({ className, render, ...props }: ListItemProps) =>
    useRender({
      defaultTagName: "li",
      props: mergeProps<"li">(
        {
          className: cn(
            listRowStyles,
            "relative has-[>[data-list-button]]:p-0",
            tileStyles,
            "group-data-[variant=separate]/list:chunky-static group-data-[variant=separate]/list:has-[>[data-list-button]]:border-0 group-data-[variant=separate]/list:has-[>[data-list-button]]:shadow-none",
            className
          ),
        },
        props
      ),
      render,
    })
);

/* A row that people press: a button or a link. */
const pressableRowStyles = cn(
  listRowStyles,
  "focus-ring relative cursor-pointer select-none [-webkit-tap-highlight-color:transparent] focus-visible:-outline-offset-3 [&_*]:[-webkit-user-drag:none]",
  // Grouped: a dense row, so it only tints. It does not scale when pressed.
  "group-data-[variant=grouped]/list:hover:bg-muted group-data-[variant=grouped]/list:data-pressed:bg-muted",
  "group-data-[variant=grouped]/list:transition-[background-color] group-data-[variant=grouped]/list:duration-(--duration-release) group-data-[variant=grouped]/list:ease-out",
  // Separate: a chunky tile that presses in.
  tileStyles,
  "group-data-[variant=separate]/list:chunky group-data-[variant=separate]/list:hover:bg-[color-mix(in_oklch,var(--card),var(--muted)_60%)]",
  "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60"
);

export type ListItemButtonProps = WithClassName<
  ComponentProps<typeof BaseButton>
> & {
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * Makes the whole row a button. In a `grouped` list it is a dense row, so it only tints. In a
 * `separate` list it is a chunky tile that shrinks a little when pressed. For a row that goes to another
 * page, use `ListItemLink`.
 */
export const ListItemButton = definePart(
  "ListItemButton",
  ({ className, cue, ...props }: ListItemButtonProps) => {
    const pressProps = usePress(cue);

    return (
      <BaseButton
        data-list-button=""
        className={cn(pressableRowStyles, className)}
        {...mergeProps(pressProps, props)}
      />
    );
  }
);

const rowState = { listButton: true };

export type ListItemLinkProps = useRender.ComponentProps<"a"> & {
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * Makes the whole row a link, with the same press as `ListItemButton`. Pass
 * `render={<Link to="..." />}` to use your router's link.
 */
export const ListItemLink = definePart(
  "ListItemLink",
  ({ className, cue, render, ...props }: ListItemLinkProps) => {
    const pressProps = usePress(cue);

    return useRender({
      defaultTagName: "a",
      props: mergeProps<"a">(
        { className: cn(pressableRowStyles, className) },
        pressProps,
        props
      ),
      render,
      // Sets `data-list-button`, which tells the row around it to drop its own padding.
      state: rowState,
    });
  }
);

export type ListItemStartProps = useRender.ComponentProps<"div">;

/** Something at the start of the row, such as an `Avatar` or an icon in a soft bubble. */
export const ListItemStart = definePart(
  "ListItemStart",
  ({ className, render, ...props }: ListItemStartProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "flex shrink-0 items-center justify-center [&>svg]:size-6",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type ListItemContentProps = useRender.ComponentProps<"div">;

/** Holds the title and the description. It takes the space left in the row. */
export const ListItemContent = definePart(
  "ListItemContent",
  ({ className, render, ...props }: ListItemContentProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        { className: cn("flex min-w-0 flex-1 flex-col gap-0.5", className) },
        props
      ),
      render,
    })
);

export type ListItemTitleProps = useRender.ComponentProps<"p">;

/** The main line of the row. */
export const ListItemTitle = definePart(
  "ListItemTitle",
  ({ className, render, ...props }: ListItemTitleProps) =>
    useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "truncate text-base leading-snug font-semibold",
            className
          ),
          onPointerEnter: showCutOffText,
        },
        props
      ),
      render,
    })
);

export type ListItemDescriptionProps = useRender.ComponentProps<"p">;

/** A second, muted line, such as a preview or a count. */
export const ListItemDescription = definePart(
  "ListItemDescription",
  ({ className, render, ...props }: ListItemDescriptionProps) =>
    useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "text-muted-foreground line-clamp-2 text-sm font-medium text-pretty",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type ListItemEndProps = useRender.ComponentProps<"div">;

/** Something at the end of the row, such as a `Badge`, a time, or a chevron. */
export const ListItemEnd = definePart(
  "ListItemEnd",
  ({ className, render, ...props }: ListItemEndProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "text-muted-foreground flex shrink-0 items-center gap-2 text-sm font-semibold [&>svg]:size-5",
            className
          ),
        },
        props
      ),
      render,
    })
);

/** The list a row is in, for swipe rows. */
export const useList = () => use(ListContext);
