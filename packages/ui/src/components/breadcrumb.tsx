"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { showCutOffText } from "../lib/cut-off-text.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type BreadcrumbProps = useRender.ComponentProps<"nav">;

/**
 * The trail of pages above the current one, such as Courses › Spanish › Unit 2. It is a `nav`
 * named "Breadcrumb". Put a `BreadcrumbList` in it.
 */
export const Breadcrumb = definePart(
  "Breadcrumb",
  ({ "aria-label": ariaLabel, render, ...props }: BreadcrumbProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "nav",
      props: mergeProps<"nav">(
        { "aria-label": ariaLabel ?? messages.breadcrumb.label },
        props
      ),
      render,
    });
  }
);

export type BreadcrumbListProps = useRender.ComponentProps<"ol">;

/** The ordered list of pages. It wraps onto a second line when the trail is long. */
export const BreadcrumbList = definePart(
  "BreadcrumbList",
  ({ className, render, ...props }: BreadcrumbListProps) =>
    useRender({
      defaultTagName: "ol",
      props: mergeProps<"ol">(
        {
          className: cn(
            "text-muted-foreground flex min-w-0 flex-wrap items-center gap-1 text-sm font-semibold",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type BreadcrumbItemProps = useRender.ComponentProps<"li">;

/** One page in the trail. Put a `BreadcrumbLink` or a `BreadcrumbPage` in it. */
export const BreadcrumbItem = definePart(
  "BreadcrumbItem",
  ({ className, render, ...props }: BreadcrumbItemProps) =>
    useRender({
      defaultTagName: "li",
      props: mergeProps<"li">(
        { className: cn("inline-flex min-w-0 items-center", className) },
        props
      ),
      render,
    })
);

/* A small pill that tints on hover and shrinks a little when pressed. */
const pillStyles = cn(
  "focus-ring hit-area relative inline-flex min-w-0 cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 select-none [-webkit-tap-highlight-color:transparent]",
  "[&_svg]:size-[1.15em] [&_svg]:shrink-0",
  "ease-spring transition-[background-color,color,scale] duration-(--duration-release)",
  "hover:bg-muted hover:text-foreground"
);

export type BreadcrumbLinkProps = useRender.ComponentProps<"a"> & {
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/** A page above the current one. Pass `render={<Link to="..." />}` to use your router's link. */
export const BreadcrumbLink = definePart(
  "BreadcrumbLink",
  ({ className, cue, render, ...props }: BreadcrumbLinkProps) => {
    const pressProps = usePress(cue);

    return useRender({
      defaultTagName: "a",
      props: mergeProps<"a">(
        {
          className: cn(
            pillStyles,
            "data-pressed:scale-[0.96] data-pressed:duration-(--duration-press) data-pressed:ease-out",
            className
          ),
        },
        pressProps,
        props
      ),
      render,
    });
  }
);

export type BreadcrumbPageProps = useRender.ComponentProps<"span">;

/** The current page, at the end of the trail. Screen readers hear it as the current page. */
export const BreadcrumbPage = definePart(
  "BreadcrumbPage",
  ({ className, render, ...props }: BreadcrumbPageProps) =>
    useRender({
      defaultTagName: "span",
      props: mergeProps<"span">(
        {
          "aria-current": "page",
          className: cn(
            "text-foreground min-w-0 truncate px-1.5 font-semibold",
            className
          ),
          onPointerEnter: showCutOffText,
        },
        props
      ),
      render,
    })
);

export type BreadcrumbSeparatorProps = useRender.ComponentProps<"li">;

/**
 * The mark between two pages: a chevron that points the way the trail reads, so it flips right
 * to left. Screen readers skip it.
 */
export const BreadcrumbSeparator = definePart(
  "BreadcrumbSeparator",
  ({ className, children, render, ...props }: BreadcrumbSeparatorProps) =>
    useRender({
      defaultTagName: "li",
      props: mergeProps<"li">(
        {
          "aria-hidden": "true",
          children: children ?? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9.5 6 6 6-6 6" />
            </svg>
          ),
          className: cn(
            "text-border flex items-center [&>svg]:size-4 [&>svg]:rtl:-scale-x-100",
            className
          ),
          role: "presentation",
        },
        props
      ),
      render,
    })
);

export type BreadcrumbEllipsisProps = WithClassName<
  ComponentProps<typeof BaseButton>
> & {
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * Stands in for the middle of a long trail. Make it open a `Menu` of the hidden pages with
 * `<MenuTrigger render={<BreadcrumbEllipsis />} />`.
 */
export const BreadcrumbEllipsis = definePart(
  "BreadcrumbEllipsis",
  ({
    className,
    cue,
    "aria-label": ariaLabel,
    ...props
  }: BreadcrumbEllipsisProps) => {
    const { messages } = useLocale();
    // A menu trigger sets `data-pressed` while its menu is open, so the press uses `data-held`.
    const pressProps = usePress(cue, "held");

    return (
      <BaseButton
        aria-label={ariaLabel ?? messages.breadcrumb.more}
        className={cn(
          pillStyles,
          "data-held:scale-[0.95] data-held:duration-(--duration-press) data-held:ease-out",
          "data-popup-open:bg-primary-soft data-popup-open:text-primary-ink",
          className
        )}
        {...mergeProps(pressProps, props)}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="2.25" />
          <circle cx="12" cy="12" r="2.25" />
          <circle cx="19" cy="12" r="2.25" />
        </svg>
      </BaseButton>
    );
  }
);
