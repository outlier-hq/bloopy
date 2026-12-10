"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Meter as BaseMeter } from "@base-ui/react/meter";
import { useRender } from "@base-ui/react/use-render";
import { useEffect, useRef, useState } from "react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { Digits } from "../lib/digits.tsx";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

export type HeartProps = useRender.ComponentProps<"svg"> & {
  /** A full heart is candy red. An empty heart is gray. */
  filled?: boolean;
};

/** The heart icon: a plump heart with a round tip and a shine on one side. */
export const Heart = definePart(
  "Heart",
  ({ filled = true, className, render, ...props }: HeartProps) =>
    useRender({
      defaultTagName: "svg",
      props: mergeProps<"svg">(
        {
          "aria-hidden": "true",
          children: (
            <>
              <path
                d="M16 28c-1 0-1.9-.5-3.2-1.5C7.4 22.3 3 18.2 3 12.4 3 8.2 6.2 5 10.2 5c2.5 0 4.5 1.3 5.8 3.2C17.3 6.3 19.3 5 21.8 5 25.8 5 29 8.2 29 12.4c0 5.8-4.4 9.9-9.8 14.1-1.3 1-2.2 1.5-3.2 1.5Z"
                fill={filled ? "var(--heart)" : "var(--muted)"}
                stroke={filled ? "var(--heart-edge)" : "var(--input)"}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              {filled ? (
                <ellipse
                  cx="9.6"
                  cy="11"
                  rx="2.4"
                  ry="3.4"
                  transform="rotate(40 9.6 11)"
                  fill="white"
                  opacity={0.5}
                />
              ) : null}
            </>
          ),
          className: cn("size-8", className),
          viewBox: "0 0 32 32",
        },
        props
      ),
      render,
    })
);

const sizes = {
  sm: { heart: "size-6", text: "text-xl" },
  md: { heart: "size-8", text: "text-3xl" },
} as const;

interface Change {
  id: number;
  from: number;
  to: number;
}

type Size = keyof typeof sizes;

/** A full heart that swells, floats up, and fades over a heart that was just lost. */
const LostHeart = ({ size }: { size: Size }) => (
  <Heart
    className={cn(
      "animate-pop-out pointer-events-none absolute inset-0 motion-reduce:hidden",
      sizes[size].heart
    )}
  />
);

interface PartProps {
  lives: number;
  max: number;
  size: Size;
  change?: Change;
}

/** One heart and the count. */
const CompactHearts = ({ lives, size, change }: PartProps) => {
  const lost = change !== undefined && change.to < change.from;
  const gained = change !== undefined && change.to > change.from;

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="relative inline-flex">
        <Heart
          key={`heart-${change?.id ?? 0}`}
          filled={lives > 0}
          className={cn(
            sizes[size].heart,
            lost && "animate-shake motion-reduce:animate-none",
            gained && "animate-pop-in motion-reduce:animate-none"
          )}
        />
        {lost ? <LostHeart key={`lost-${change.id}`} size={size} /> : null}
      </span>
      <span
        key={change?.id}
        className={cn(
          "font-display leading-none font-semibold tabular-nums",
          lives > 0 ? "text-heart-ink" : "text-muted-foreground",
          change !== undefined && "animate-bump motion-reduce:animate-none",
          sizes[size].text
        )}
      >
        <Digits>{lives}</Digits>
      </span>
    </span>
  );
};

/** One heart per life. */
const RowHearts = ({ lives, max, size, change }: PartProps) => {
  const from = change?.from ?? lives;
  const lost = from > lives;

  return (
    <span
      key={change?.id}
      className={cn(
        "inline-flex flex-wrap items-center gap-1",
        lost && "animate-shake motion-reduce:animate-none"
      )}
    >
      {Array.from({ length: max }, (_, index) => (
        <span key={index} className="relative inline-flex">
          <Heart
            filled={index < lives}
            className={cn(
              sizes[size].heart,
              index >= from &&
                index < lives &&
                "animate-pop-in motion-reduce:animate-none"
            )}
          />
          {index >= lives && index < from ? <LostHeart size={size} /> : null}
        </span>
      ))}
    </span>
  );
};

export type HeartsProps = Omit<
  ComponentProps<typeof BaseMeter.Root>,
  "className" | "children" | "value" | "min" | "max"
> & {
  className?: string;
  /** Lives left. */
  value: number;
  /** Lives when full. */
  max?: number;
  /** `row` shows one heart per life. `compact` shows one heart and the count, for a top bar. */
  variant?: "row" | "compact";
  size?: Size;
  /** Plays the error cue when a life is lost. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * Lives, as hearts. When a life is lost, its heart pops off and the row shakes. A life that comes
 * back pops in. Hearts stay still when they first appear.
 */
export const Hearts = definePart(
  "Hearts",
  ({
    className,
    value,
    max = 5,
    variant = "row",
    size = "md",
    cue = true,
    "aria-label": ariaLabel,
    getAriaValueText,
    locale,
    ...props
  }: HeartsProps) => {
    const { play } = useFeedback();
    const { locale: providerLocale, messages } = useLocale();
    const lives = Math.min(Math.max(Math.round(value), 0), max);

    const valueText =
      getAriaValueText ??
      ((_formatted, current) => messages.hearts.value(current, max));

    // Remember the last count, and the latest change since the hearts appeared.
    const [previous, setPrevious] = useState(lives);
    const [change, setChange] = useState<Change>();

    if (lives !== previous) {
      setPrevious(lives);
      setChange({ from: previous, id: (change?.id ?? 0) + 1, to: lives });
    }

    const played = useRef(0);

    useEffect(() => {
      if (change !== undefined && change.id > played.current) {
        played.current = change.id;

        if (cue && change.to < change.from) {
          play("error");
        }
      }
    }, [change, cue, play]);

    const Part = variant === "compact" ? CompactHearts : RowHearts;

    return (
      <>
        <BaseMeter.Root
          value={lives}
          min={0}
          max={max}
          aria-label={ariaLabel ?? messages.hearts.label}
          getAriaValueText={valueText}
          locale={locale ?? providerLocale}
          className={cn("inline-flex items-center", className)}
          {...props}
        >
          <Part lives={lives} max={max} size={size} change={change} />
        </BaseMeter.Root>
        {/*
        The live region stays in the page and outside the meter, so screen readers announce each
        change. They skip what is inside a meter.
      */}
        <span aria-live="polite" className="sr-only">
          {change === undefined ? "" : valueText(String(lives), lives)}
        </span>
      </>
    );
  }
);
