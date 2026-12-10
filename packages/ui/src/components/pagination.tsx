"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";
import { buttonStyles } from "./button.tsx";

export type PaginationProps = useRender.ComponentProps<"nav">;

/**
 * Moves through the pages of a long list, such as a table of results. It renders a `nav`. When it
 * is narrower than 32rem, as on a phone, it hides the page links and shows `PaginationStatus`
 * ("Page 2 of 9") between Previous and Next.
 */
export const Pagination = definePart(
  "Pagination",
  ({
    className,
    "aria-label": ariaLabel,
    render,
    ...props
  }: PaginationProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "nav",
      props: mergeProps<"nav">(
        {
          "aria-label": ariaLabel ?? messages.pagination.label,
          className: cn("@container flex w-full justify-center", className),
        },
        props
      ),
      render,
    });
  }
);

/** The row of items. It renders a `ul`. */
export const PaginationContent = definePart(
  "PaginationContent",
  ({ className, render, ...props }: useRender.ComponentProps<"ul">) =>
    useRender({
      defaultTagName: "ul",
      props: mergeProps<"ul">(
        {
          className: cn(
            // In the compact form, hide the items that hold a page link or an ellipsis.
            "flex items-center gap-2 @max-lg:[&>li:has([data-page])]:hidden",
            className
          ),
        },
        props
      ),
      render,
    })
);

/** One item of the row. It renders an `li`. */
export const PaginationItem = definePart(
  "PaginationItem",
  ({ render, ...props }: useRender.ComponentProps<"li">) =>
    useRender({ defaultTagName: "li", props, render })
);

export type PaginationLinkProps = useRender.ComponentProps<"a"> & {
  /** Marks the current page. It fills the link and sets `aria-current="page"`. */
  active?: boolean;
  /** Turns the link off, such as Previous on the first page. It drops the `href`. */
  disabled?: boolean;
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

interface LinkBaseProps extends PaginationLinkProps {
  /** `page` links hide in the compact form. `step` links (Previous and Next) stay. */
  kind: "page" | "step";
}

const LinkBase = ({
  className,
  kind,
  active = false,
  disabled = false,
  cue,
  render,
  href,
  ...props
}: LinkBaseProps) => {
  const pressProps = usePress(cue);

  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": active ? "page" : undefined,
        "aria-disabled": disabled ? true : undefined,
        className: cn(
          buttonStyles({ variant: active ? "primary" : "secondary" }),
          "min-w-12 rounded-full px-3 tabular-nums",
          className
        ),
        href: disabled ? undefined : href,
        // A link with no `href` is not a link to screen readers. Keep its role, so they read it as
        // a dimmed link.
        role: disabled ? "link" : undefined,
      },
      pressProps,
      props
    ),
    render,
    // Sets `data-disabled`, which the button styles read, and `data-page`, which the compact form
    // reads to hide page links.
    state: { disabled, page: kind === "page" },
  });
};

/**
 * A link to one page. It looks and presses like a round button. Pass `render={<Link to="..." />}`
 * to use your router's link.
 */
export const PaginationLink = definePart(
  "PaginationLink",
  (props: PaginationLinkProps) => <LinkBase kind="page" {...props} />
);

const Arrow = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    // The arrow points toward the start or the end, so it mirrors in a right-to-left layout.
    className={cn("rtl:-scale-x-100", className)}
  >
    <path
      d="M15 5.5 8.5 12l6.5 6.5"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export type PaginationArrowProps = Omit<PaginationLinkProps, "active"> & {
  /** The text next to the arrow. It shows when there is room, and screen readers always read it. */
  children?: ReactNode;
};

// Round with only the arrow, and a pill with the text once there is room for it.
const arrowStyles = "px-0 @2xl:px-5";

const ArrowLabel = ({ children }: { children: ReactNode }) => (
  <span className="sr-only @2xl:not-sr-only">{children}</span>
);

/** The link to the page before. The arrow points toward the start. */
export const PaginationPrevious = definePart(
  "PaginationPrevious",
  ({ className, children, ...props }: PaginationArrowProps) => {
    const { messages } = useLocale();

    return (
      <LinkBase kind="step" className={cn(arrowStyles, className)} {...props}>
        <Arrow />
        <ArrowLabel>
          {children === undefined ? messages.pagination.previous : children}
        </ArrowLabel>
      </LinkBase>
    );
  }
);

/** The link to the page after. The arrow points toward the end. */
export const PaginationNext = definePart(
  "PaginationNext",
  ({ className, children, ...props }: PaginationArrowProps) => {
    const { messages } = useLocale();

    return (
      <LinkBase kind="step" className={cn(arrowStyles, className)} {...props}>
        <ArrowLabel>
          {children === undefined ? messages.pagination.next : children}
        </ArrowLabel>
        <Arrow className="-scale-x-100 rtl:scale-x-100" />
      </LinkBase>
    );
  }
);

/** Stands for the pages that the row skips. Screen readers read "More pages". */
export const PaginationEllipsis = definePart(
  "PaginationEllipsis",
  ({ className, render, ...props }: useRender.ComponentProps<"span">) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "span",
      props: mergeProps<"span">(
        {
          children: (
            <>
              <span aria-hidden="true">…</span>
              <span className="sr-only">{messages.pagination.more}</span>
            </>
          ),
          className: cn(
            "text-muted-foreground flex size-12 items-center justify-center text-lg font-semibold",
            className
          ),
        },
        props
      ),
      render,
      // Sets `data-page`, so the compact form hides the ellipsis with the page links.
      state: { page: true },
    });
  }
);

export type PaginationStatusProps = useRender.ComponentProps<"li"> & {
  /** The current page, from 1. */
  page: number;
  /** The number of pages. */
  total: number;
};

/**
 * "Page 2 of 9", for the compact form. It shows only when the pagination is narrower than 32rem.
 * Pass `children` to word it another way.
 */
export const PaginationStatus = definePart(
  "PaginationStatus",
  ({
    className,
    page,
    total,
    children,
    render,
    ...props
  }: PaginationStatusProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "li",
      props: mergeProps<"li">(
        {
          children: children ?? messages.pagination.status(page, total),
          className: cn(
            "text-muted-foreground px-2 text-base font-semibold whitespace-nowrap tabular-nums @lg:hidden",
            className
          ),
        },
        props
      ),
      render,
    });
  }
);
