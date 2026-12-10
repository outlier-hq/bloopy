"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { useRender } from "@base-ui/react/use-render";
import { useEffect, useRef, useState } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

export type XpBarProps = Omit<useRender.ComponentProps<"div">, "children"> & {
  /** XP earned in the current level. */
  value: number;
  /** XP needed to finish the current level. */
  max: number;
  /** The current level, shown in a star at the start. */
  level?: number;
  /** Plays the reward cue when XP goes up. Needs a FeedbackProvider. */
  cue?: boolean;
};

interface Gain {
  id: number;
  amount: number;
}

/**
 * An experience bar. When XP goes up, the fill springs forward, a shine sweeps across it, and a
 * "+XP" chip floats up.
 */
export const XpBar = definePart(
  "XpBar",
  ({
    value,
    max,
    level,
    cue = true,
    className,
    render,
    ...props
  }: XpBarProps) => {
    const { play } = useFeedback();
    const { locale, messages } = useLocale();
    const previous = useRef(value);
    const [gain, setGain] = useState<Gain>();

    useEffect(() => {
      const amount = value - previous.current;
      previous.current = value;

      if (amount > 0) {
        setGain((current) => ({ amount, id: (current?.id ?? 0) + 1 }));

        if (cue) {
          play("reward");
        }
      }
    }, [value, cue, play]);

    const clamped = Math.min(Math.max(value, 0), max);
    const filled = max > 0 ? clamped / max : 0;

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: (
            <>
              {level === undefined ? null : (
                <span className="relative flex size-11 shrink-0 items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="absolute inset-0 size-full"
                    aria-hidden="true"
                  >
                    <path
                      d="m12 2.5 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 16.9 6.3 20l1.2-6.4-4.7-4.4 6.4-.8Z"
                      fill="var(--xp)"
                      stroke="var(--xp-edge)"
                      strokeWidth={1.6}
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-display text-xp-foreground relative pt-0.5 text-sm font-semibold">
                    <span className="sr-only">
                      {messages.xpBar.level(level)}
                    </span>
                    <span aria-hidden="true">{level}</span>
                  </span>
                </span>
              )}
              <BaseProgress.Root
                value={clamped}
                max={max}
                aria-label={
                  level === undefined
                    ? messages.xpBar.label
                    : messages.xpBar.levelLabel(level)
                }
                getAriaValueText={() => messages.xpBar.value(clamped, max)}
                locale={locale}
                className="relative flex-1"
              >
                <BaseProgress.Track className="bg-muted relative h-5 w-full overflow-hidden rounded-full rtl:-scale-x-100">
                  {/*
            The fill is as wide as the track, plus 2rem hidden on the left, and slides in with
            `translate`, like the fill of Progress. A right-to-left layout mirrors the track.
          */}
                  <div
                    aria-hidden="true"
                    className="bg-xp ease-spring-soft absolute inset-y-0 -left-8 w-[calc(100%+2rem)] overflow-hidden rounded-full shadow-[inset_0_0_0_2px_var(--xp-ink)] transition-[translate] duration-(--duration-fill)"
                    style={{
                      translate: `calc((100% - 2rem) * ${filled - 1}) 0`,
                    }}
                  >
                    {gain === undefined ? null : (
                      // The shine sweeps across the visible part of the fill only.
                      <span
                        className="absolute inset-y-0 right-0 overflow-hidden"
                        style={{ width: `calc((100% - 2rem) * ${filled})` }}
                      >
                        <span
                          key={gain.id}
                          className="animate-shimmer absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/60 to-transparent motion-reduce:hidden"
                        />
                      </span>
                    )}
                  </div>
                </BaseProgress.Track>
                {/*
          The live region stays in the page, so screen readers announce each change. A region that
          appears together with its text is often not announced. The total makes each message
          different, so a second +10 XP is announced too.
        */}
                <span aria-live="polite" className="sr-only">
                  {gain === undefined
                    ? ""
                    : messages.xpBar.gained(gain.amount, clamped, max)}
                </span>
                {gain === undefined ? null : (
                  <span
                    key={gain.id}
                    aria-hidden="true"
                    // `unicode-bidi: plaintext` keeps "+10 XP" in order on a right-to-left page.
                    className="animate-rise motion-reduce:animate-fade bg-xp text-xp-foreground shadow-raised pointer-events-none absolute end-0 -top-8 rounded-full px-2.5 py-0.5 text-sm font-semibold [unicode-bidi:plaintext]"
                  >
                    {messages.xpBar.gain(gain.amount)}
                  </span>
                )}
              </BaseProgress.Root>
              <span className="text-muted-foreground shrink-0 text-sm font-semibold tabular-nums">
                {clamped}/{max}
              </span>
            </>
          ),
          className: cn("flex w-full items-center gap-3", className),
        },
        props
      ),
      render,
    });
  }
);
