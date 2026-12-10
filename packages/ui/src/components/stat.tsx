"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

const iconTones = {
  primary: "bg-primary-soft text-primary-ink",
  neutral: "bg-muted text-muted-foreground",
  success: "bg-success-soft text-success-ink",
  warning: "bg-warning-soft text-warning-ink",
  info: "bg-info-soft text-info-ink",
  destructive: "bg-destructive-soft text-destructive-ink",
  xp: "bg-xp-soft text-xp-ink",
  streak: "bg-streak-soft text-streak-ink",
} as const;

export type StatTone = keyof typeof iconTones;

export type StatGroupProps = useRender.ComponentProps<"div">;

/**
 * A grid of stats, such as the stats on a profile. Each stat is at least 9rem wide, so they sit
 * in a row on a wide screen and wrap on a phone.
 */
export const StatGroup = definePart(
  "StatGroup",
  ({ className, render, ...props }: StatGroupProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "grid grid-cols-[repeat(auto-fit,minmax(min(9rem,100%),1fr))] gap-3",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type StatProps = useRender.ComponentProps<"div"> & {
  /** An icon in a round tint at the start, such as a flame or a bolt. */
  icon?: ReactNode;
  /** The color of the icon's tint. */
  tone?: StatTone;
  /** `card` is a raised tile with a soft shadow. `plain` has no frame, for a stat inside your own card. */
  variant?: "card" | "plain";
};

/**
 * One number with a label, such as "Total XP: 1,240". It holds a `StatLabel`, a `StatValue`, and
 * an optional `StatChange`, in a `dl`, so screen readers read each label with its value.
 */
export const Stat = definePart(
  "Stat",
  ({
    icon,
    tone = "primary",
    variant = "card",
    className,
    render,
    children,
    ...props
  }: StatProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: (
            <>
              {icon === undefined ? null : (
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full [&_svg]:size-6",
                    iconTones[tone]
                  )}
                >
                  {icon}
                </span>
              )}
              {/* At least 7rem wide, so in a narrow tile the text wraps under the icon. */}
              <dl className="flex min-w-28 flex-1 flex-col">{children}</dl>
            </>
          ),
          className: cn(
            "flex min-w-0 flex-wrap content-start items-center gap-x-3 gap-y-2",
            variant === "card" &&
              "bg-card text-card-foreground chunky-static rounded-2xl border-2 border-transparent px-4 py-3",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type StatLabelProps = useRender.ComponentProps<"dt">;

/** What the number counts, such as "Total XP". It renders a `dt`. */
export const StatLabel = definePart(
  "StatLabel",
  ({ className, render, ...props }: StatLabelProps) =>
    useRender({
      defaultTagName: "dt",
      props: mergeProps<"dt">(
        {
          className: cn(
            "text-muted-foreground order-2 text-sm font-semibold text-pretty",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type StatValueProps = useRender.ComponentProps<"dd">;

/**
 * The number, in the big display font. It renders a `dd`. Put a `NumberTicker` inside to count up
 * to it.
 */
export const StatValue = definePart(
  "StatValue",
  ({ className, render, ...props }: StatValueProps) =>
    useRender({
      defaultTagName: "dd",
      props: mergeProps<"dd">(
        {
          className: cn(
            "font-display order-1 text-2xl leading-tight font-semibold tabular-nums",
            className
          ),
        },
        props
      ),
      render,
    })
);

const Arrow = ({ trend }: { trend: "up" | "down" }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 shrink-0">
    <path
      d={
        trend === "up"
          ? "M8 13V3.5M3.5 8 8 3.5 12.5 8"
          : "M8 3v9.5M3.5 8 8 12.5 12.5 8"
      }
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export type StatChangeProps = useRender.ComponentProps<"dd"> & {
  /** Which way the number went. It sets the arrow and the word screen readers hear first. */
  trend: "up" | "down";
  /**
   * The color. By default up is `success` and down is `destructive`. Pass the other one when
   * less is better, such as mistakes.
   */
  tone?: "success" | "destructive" | "neutral";
  /** What screen readers hear before the change. The default is "Up" or "Down". */
  trendLabel?: string;
};

/**
 * How the number changed, such as "+12% this week", with an arrow. It renders a `dd`. Screen
 * readers hear "Up" or "Down" first, since they do not see the arrow or the color.
 */
export const StatChange = definePart(
  "StatChange",
  ({
    trend,
    tone,
    trendLabel,
    className,
    render,
    children,
    ...props
  }: StatChangeProps) => {
    const { messages } = useLocale();
    const color = tone ?? (trend === "up" ? "success" : "destructive");

    return useRender({
      defaultTagName: "dd",
      props: mergeProps<"dd">(
        {
          children: (
            <>
              <Arrow trend={trend} />
              <span className="sr-only">
                {trendLabel ?? messages.stat[trend]}{" "}
              </span>
              {children}
            </>
          ),
          className: cn(
            "order-3 mt-0.5 inline-flex items-center gap-1 text-sm font-semibold tabular-nums",
            color === "success" && "text-success-ink",
            color === "destructive" && "text-destructive-ink",
            color === "neutral" && "text-muted-foreground",
            className
          ),
        },
        props
      ),
      render,
      state: { trend },
    });
  }
);
