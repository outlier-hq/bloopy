import { Progress as BaseProgress } from "@base-ui/react/progress";
import { useEffect, useRef, useState } from "react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";

export type XpBarProps = Omit<ComponentProps<"div">, "children"> & {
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
export const XpBar = ({
  value,
  max,
  level,
  cue = true,
  className,
  ...props
}: XpBarProps) => {
  const { play } = useFeedback();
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

  return (
    <div className={cn("flex w-full items-center gap-3", className)} {...props}>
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
            <span className="sr-only">Level </span>
            {level}
          </span>
        </span>
      )}
      <BaseProgress.Root
        value={clamped}
        max={max}
        aria-label={
          level === undefined ? "Experience" : `Level ${level} experience`
        }
        getAriaValueText={() => `${clamped} of ${max} XP`}
        className="relative flex-1"
      >
        <BaseProgress.Track className="bg-muted relative h-5 w-full overflow-hidden rounded-full shadow-[inset_0_3px_0_0_color-mix(in_oklch,var(--foreground),transparent_92%)]">
          <BaseProgress.Indicator className="bg-xp ease-spring-soft after:bg-shine relative block h-full overflow-hidden rounded-full shadow-[inset_0_-3px_0_0_var(--xp-edge)] transition-[width] duration-700 after:absolute after:inset-x-2 after:top-[3px] after:h-1.5 after:rounded-full after:content-['']">
            {gain === undefined ? null : (
              <span
                key={gain.id}
                aria-hidden="true"
                className="animate-shimmer absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/60 to-transparent motion-reduce:hidden"
              />
            )}
          </BaseProgress.Indicator>
        </BaseProgress.Track>
        {gain === undefined ? null : (
          <span
            key={gain.id}
            aria-live="polite"
            className="animate-rise motion-reduce:animate-fade bg-xp text-xp-foreground pointer-events-none absolute -top-8 right-0 rounded-full px-2.5 py-0.5 text-sm font-extrabold shadow-[0_3px_0_0_var(--xp-edge)]"
          >
            +{gain.amount} XP
          </span>
        )}
      </BaseProgress.Root>
      <span className="text-muted-foreground shrink-0 text-sm font-extrabold tabular-nums">
        {clamped}/{max}
      </span>
    </div>
  );
};
