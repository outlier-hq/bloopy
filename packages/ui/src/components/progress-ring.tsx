"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import { useEffect, useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { Digits } from "../lib/digits.tsx";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

const tones = {
  primary: { fill: "stroke-primary", outline: "stroke-primary-ink" },
  success: { fill: "stroke-success", outline: "stroke-success-ink" },
  warning: { fill: "stroke-warning", outline: "stroke-warning-ink" },
  info: { fill: "stroke-info", outline: "stroke-info-ink" },
  xp: { fill: "stroke-xp", outline: "stroke-xp-ink" },
  streak: { fill: "stroke-streak", outline: "stroke-streak-ink" },
} as const;

export type ProgressRingTone = keyof typeof tones;

const sizes = {
  sm: { ring: "size-16", text: "text-sm" },
  md: { ring: "size-32", text: "text-2xl" },
  lg: { ring: "size-44", text: "text-3xl" },
} as const;

/*
 * The ring lives in a 100 by 100 box. A 2-unit outline in the ink color runs around the fill, so
 * a bright fill still stands out (3:1) from the track. The fill path goes 1.1 times around, so a curve that overshoots a full ring draws
 * over the start instead of opening a gap there. `pathLength` makes one turn 100 units.
 */
const center = 50;
const radius = 40;
const stroke = 12;
const outline = 2;
const turn = 100;
const fillPath = `M50 ${center - radius} A${radius} ${radius} 0 0 1 50 ${center + radius} A${radius} ${radius} 0 0 1 50 ${center - radius} A${radius} ${radius} 0 0 1 ${50 + radius * Math.sin(Math.PI / 5)} ${center - radius * Math.cos(Math.PI / 5)}`;

export type ProgressRingProps = Omit<
  ComponentProps<typeof BaseProgress.Root>,
  "className" | "children" | "value"
> & {
  className?: string;
  /** The progress toward the goal, from `min` to `max`. */
  value: number;
  tone?: ProgressRingTone;
  size?: keyof typeof sizes;
  /** A visible label under the ring. Without it, pass `aria-label`. */
  label?: ReactNode;
  /** Content in the middle of the ring, such as an icon or "12/20 XP". Screen readers skip it. */
  children?: ReactNode;
  /** Plays the success cue when the ring fills. Needs a FeedbackProvider. */
  cue?: boolean;
  /** Announced to screen readers when the ring fills. */
  completeLabel?: string;
};

/**
 * A chunky ring for a daily goal. The fill springs around the ring when the value changes. When
 * the ring fills while it is on screen, the middle bumps, the success cue plays, and screen
 * readers hear `completeLabel`.
 */
export const ProgressRing = definePart(
  "ProgressRing",
  ({
    className,
    value,
    min = 0,
    max = 100,
    tone = "primary",
    size = "md",
    label,
    children,
    cue = true,
    completeLabel: completeLabelProp,
    getAriaValueText,
    locale,
    ...props
  }: ProgressRingProps) => {
    const { play } = useFeedback();
    const { locale: providerLocale, messages } = useLocale();
    const completeLabel = completeLabelProp ?? messages.progressRing.complete;

    const filled =
      max <= min ? 1 : Math.min(Math.max((value - min) / (max - min), 0), 1);

    const complete = filled === 1;

    // Count the times the ring filled since it appeared. A ring that starts full stays still.
    const [wasComplete, setWasComplete] = useState(complete);
    const [completions, setCompletions] = useState(0);

    if (complete !== wasComplete) {
      setWasComplete(complete);

      if (complete) {
        setCompletions(completions + 1);
      }
    }

    const played = useRef(0);

    useEffect(() => {
      if (completions > played.current) {
        played.current = completions;

        if (cue) {
          play("success");
        }
      }
    }, [completions, cue, play]);

    const celebrate = complete && completions > 0;

    const arc = {
      // The empty ring hides the fill, so no round cap shows as a dot at the top.
      className: cn(
        "ease-spring-soft transition-[stroke-dashoffset,opacity] duration-(--duration-fill)",
        filled === 0 && "opacity-0"
      ),
      d: fillPath,
      fill: "none",
      pathLength: turn * 1.1,
      strokeDasharray: `${turn} ${turn * 10}`,
      strokeLinecap: "round",
      strokeWidth: stroke,
      style: { strokeDashoffset: turn - turn * filled },
    } as const;

    return (
      <>
        <BaseProgress.Root
          className={cn(
            "inline-flex shrink-0 flex-col items-center gap-2",
            className
          )}
          value={value}
          min={min}
          max={max}
          getAriaValueText={
            getAriaValueText ??
            ((_formatted, current) =>
              messages.progressRing.value(current ?? 0, max))
          }
          locale={locale ?? providerLocale}
          {...props}
        >
          <span className={cn("relative", sizes[size].ring)}>
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="size-full overflow-visible"
            >
              <circle
                cx={50}
                cy={center}
                r={radius}
                fill="none"
                strokeWidth={stroke}
                className="stroke-border"
              />
              <path
                {...arc}
                strokeWidth={stroke + outline * 2}
                className={cn(arc.className, tones[tone].outline)}
              />
              <path {...arc} className={cn(arc.className, tones[tone].fill)} />
            </svg>
            {children === undefined ? null : (
              <span
                key={completions}
                className={cn(
                  "font-display text-foreground absolute inset-0 flex items-center justify-center leading-none font-semibold tabular-nums",
                  sizes[size].text,
                  celebrate && "animate-bump motion-reduce:animate-none"
                )}
              >
                <Digits>{children}</Digits>
              </span>
            )}
          </span>
          {label === undefined ? null : (
            <BaseProgress.Label className="text-sm font-semibold">
              {label}
            </BaseProgress.Label>
          )}
        </BaseProgress.Root>
        {/*
        The live region stays in the page and outside the progress bar, so screen readers
        announce it. They skip what is inside a progress bar.
      */}
        <span aria-live="polite" className="sr-only">
          {celebrate ? completeLabel : ""}
        </span>
      </>
    );
  }
);
