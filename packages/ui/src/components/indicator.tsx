"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useState } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import type { Messages } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

const tones = {
  primary: "bg-primary text-primary-foreground",
  neutral: "bg-foreground text-background",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  info: "bg-info text-info-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  xp: "bg-xp text-xp-foreground",
  streak: "bg-streak text-streak-foreground",
} as const;

export type IndicatorTone = keyof typeof tones;

export type IndicatorPlacement =
  | "top-end"
  | "top-start"
  | "bottom-end"
  | "bottom-start";

/*
 * Where the indicator sits. Its center goes on the corner of a box, or, with `round`, on the
 * edge of a circle at 45 degrees (about 15% in from the corner). Sideways moves flip in right to
 * left, as the start and end sides do.
 */
const placements = {
  "top-end": {
    box: "top-0 end-0 -translate-y-1/3 translate-x-1/3 rtl:-translate-x-1/3",
    round:
      "top-[15%] end-[15%] -translate-y-1/2 translate-x-1/2 rtl:-translate-x-1/2",
  },
  "top-start": {
    box: "top-0 start-0 -translate-y-1/3 -translate-x-1/3 rtl:translate-x-1/3",
    round:
      "top-[15%] start-[15%] -translate-y-1/2 -translate-x-1/2 rtl:translate-x-1/2",
  },
  "bottom-end": {
    box: "bottom-0 end-0 translate-y-1/3 translate-x-1/3 rtl:-translate-x-1/3",
    round:
      "bottom-[15%] end-[15%] translate-y-1/2 translate-x-1/2 rtl:-translate-x-1/2",
  },
  "bottom-start": {
    box: "bottom-0 start-0 translate-y-1/3 -translate-x-1/3 rtl:translate-x-1/3",
    round:
      "bottom-[15%] start-[15%] translate-y-1/2 -translate-x-1/2 rtl:translate-x-1/2",
  },
} as const;

export type IndicatorProps = useRender.ComponentProps<"span"> & {
  /** A number to show, such as unread messages. Leave it out for a dot. */
  count?: number;
  /** The highest count to show. A higher count shows as "99+". */
  max?: number;
  /** Shows a count of 0. By default the indicator hides at 0. */
  showZero?: boolean;
  /** Hides the indicator but keeps the element it sits on. */
  visible?: boolean;
  tone?: IndicatorTone;
  /** The corner it sits on. Start and end follow the reading direction. */
  placement?: IndicatorPlacement;
  /**
   * The element is round, such as an `Avatar`. The indicator moves in from the corner, so it
   * sits on the edge of the circle.
   */
  round?: boolean;
  /**
   * What screen readers hear, such as "3 unread" or "Online". The default is "3 new" for a count
   * and "New" for a dot. Pass `null` when the element's own name already says it.
   */
  label?: string | null;
};

/* The text on the indicator, such as "99+", and the name screen readers hear. */
const describe = (
  count: number | undefined,
  max: number,
  locale: string | undefined,
  messages: Messages
) => {
  if (count === undefined) {
    return { name: messages.indicator.dot, text: "" };
  }

  const formatter = new Intl.NumberFormat(locale);

  return count > max
    ? {
        name: messages.indicator.overflow(max),
        text: `${formatter.format(max)}+`,
      }
    : { name: messages.indicator.count(count), text: formatter.format(count) };
};

/**
 * A dot or a count on the corner of another element, such as unread messages on a tab or an icon
 * button, or "online" on an avatar. It wraps the element. It pops when the count changes.
 */
export const Indicator = definePart(
  "Indicator",
  ({
    count,
    max = 99,
    showZero = false,
    visible = true,
    tone = "destructive",
    placement = "top-end",
    round = false,
    label,
    className,
    render,
    children,
    ...props
  }: IndicatorProps) => {
    const { locale, messages } = useLocale();

    // Remember the last count, and whether it changed since the indicator appeared.
    const [previousCount, setPreviousCount] = useState(count);
    const [changed, setChanged] = useState(false);

    if (count !== previousCount) {
      setPreviousCount(count);
      setChanged(true);
    }

    const dot = count === undefined;
    const shown = visible && (dot || count > 0 || showZero);
    const { name, text } = describe(count, max, locale, messages);
    const spoken = label === undefined ? name : label;

    return useRender({
      defaultTagName: "span",
      props: mergeProps<"span">(
        {
          className: cn(
            "relative inline-flex shrink-0 align-middle",
            className
          ),
          children: (
            <>
              {children}
              {shown ? (
                <>
                  <span
                    // A new key restarts the pop each time the count changes.
                    key={changed ? `count-${count}` : "count"}
                    aria-hidden="true"
                    data-slot="indicator"
                    className={cn(
                      "pointer-events-none absolute z-10 flex items-center justify-center rounded-full font-semibold tabular-nums",
                      "ring-2 ring-[var(--indicator-ring,var(--background))]",
                      dot
                        ? "size-3"
                        : "h-5 min-w-5 px-1.5 text-xs leading-none",
                      placements[placement][round ? "round" : "box"],
                      tones[tone],
                      // Still when it first appears, so a screen with a count on it does not pop on each visit.
                      changed && "animate-bump motion-reduce:animate-none"
                    )}
                  >
                    {text}
                  </span>
                  {spoken === null ? null : (
                    <span className="sr-only">{spoken}</span>
                  )}
                </>
              ) : null}
            </>
          ),
        },
        props
      ),
      render,
    });
  }
);
