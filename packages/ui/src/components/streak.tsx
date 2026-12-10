"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useState } from "react";

import { cn } from "../lib/cn.ts";
import { Digits } from "../lib/digits.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

export type FlameProps = useRender.ComponentProps<"svg"> & {
  /** A lit flame is candy orange. An unlit flame is gray. */
  lit?: boolean;
};

/** The streak flame: a soft, round flame with a lemon core. */
export const Flame = definePart(
  "Flame",
  ({ lit = true, className, render, ...props }: FlameProps) =>
    useRender({
      defaultTagName: "svg",
      props: mergeProps<"svg">(
        {
          viewBox: "0 0 32 32",
          "aria-hidden": true,
          className: cn("size-8", className),
          children: (
            <>
              <path
                d="M16 3c1 4.5 4.6 6.6 6.9 9.7 2.1 2.8 3.1 5.3 3.1 8C26 26.4 21.5 30 16 30S6 26.4 6 20.7c0-3.4 1.6-6.2 3.8-8.3.6 2.2 1.8 3.5 3.2 4 .2-5.2 1-9.6 3-13.4Z"
                fill={lit ? "var(--streak)" : "var(--muted)"}
                stroke={lit ? "var(--streak-edge)" : "var(--border)"}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <path
                d="M16 16c2.8 2 4.6 3.9 4.6 6.4 0 2.8-2.1 4.6-4.6 4.6s-4.6-1.8-4.6-4.6c0-2.5 1.8-4.4 4.6-6.4Z"
                fill={lit ? "var(--lemon)" : "var(--card)"}
              />
              <ellipse
                cx="11.5"
                cy="13"
                rx="1.6"
                ry="3"
                transform="rotate(25 11.5 13)"
                fill="white"
                opacity={lit ? 0.55 : 0.35}
              />
            </>
          ),
        },
        props
      ),
      render,
    })
);

export type StreakCounterProps = useRender.ComponentProps<"output"> & {
  /** Days in a row. */
  count: number;
  /** Whether today's goal is done. A streak that still needs today shows a gray flame. */
  active?: boolean;
  size?: "sm" | "md" | "lg";
};

const counterSizes = {
  lg: { flame: "size-14", text: "text-5xl" },
  md: { flame: "size-9", text: "text-3xl" },
  sm: { flame: "size-6", text: "text-xl" },
} as const;

/**
 * A flame and a day count. When the count changes, the flame wiggles and the number bumps. It
 * stays still when it first appears, so a screen with a streak on it does not wiggle on each visit.
 */
export const StreakCounter = definePart(
  "StreakCounter",
  ({
    count,
    active = true,
    size = "md",
    className,
    render,
    ...props
  }: StreakCounterProps) => {
    // Remember the last count, and whether it has changed since the counter appeared.
    const [previousCount, setPreviousCount] = useState(count);
    const [changed, setChanged] = useState(false);

    if (count !== previousCount) {
      setPreviousCount(count);
      setChanged(true);
    }

    const { messages } = useLocale();

    return useRender({
      defaultTagName: "output",
      props: mergeProps<"output">(
        {
          "aria-label": messages.streak.counter(count, active),
          className: cn("inline-flex items-center gap-1.5", className),
          children: (
            <>
              <Flame
                key={`flame-${count}`}
                lit={active}
                className={cn(
                  counterSizes[size].flame,
                  changed && "animate-wiggle motion-reduce:animate-none"
                )}
              />
              <span
                key={`count-${count}`}
                aria-hidden="true"
                className={cn(
                  "font-display leading-none font-semibold tabular-nums",
                  changed && "animate-bump motion-reduce:animate-none",
                  active ? "text-streak-ink" : "text-muted-foreground",
                  counterSizes[size].text
                )}
              >
                <Digits>{count}</Digits>
              </span>
            </>
          ),
        },
        props
      ),
      render,
    });
  }
);

export type StreakWeekProps = useRender.ComponentProps<"ol"> & {
  /** One entry per day, oldest first. `true` means the goal was met that day. */
  days: { label: string; done: boolean }[];
  /** The index of today in `days`. */
  today?: number;
};

/** A week of days. Each day with the goal met gets a lit flame. */
export const StreakWeek = definePart(
  "StreakWeek",
  ({ days, today, className, render, ...props }: StreakWeekProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "ol",
      props: mergeProps<"ol">(
        {
          // A grid of equal columns, so seven days fit a narrow phone. The gap leaves room for today's ring.
          className: cn("grid w-full grid-cols-7 gap-2", className),
          children: (
            <>
              {days.map((day, index) => (
                <li
                  key={day.label}
                  className="flex min-w-0 flex-col items-center gap-1.5"
                >
                  <span
                    className={cn(
                      "text-muted-foreground text-xs font-semibold",
                      index === today && "text-streak-ink"
                    )}
                  >
                    {day.label}
                  </span>
                  <span
                    className={cn(
                      "bg-muted flex aspect-square w-full max-w-10 items-center justify-center rounded-full",
                      day.done && "bg-streak-soft",
                      index === today &&
                        "ring-streak ring-offset-card ring-3 ring-offset-2"
                    )}
                  >
                    <Flame lit={day.done} className="size-6" />
                    <span className="sr-only">
                      {day.done
                        ? messages.streak.goalMet
                        : messages.streak.goalNotMet}
                    </span>
                  </span>
                </li>
              ))}
            </>
          ),
        },
        props
      ),
      render,
    });
  }
);
