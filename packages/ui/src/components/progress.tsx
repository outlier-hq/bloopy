"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";

const tones = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  info: "bg-info",
  xp: "bg-xp",
  streak: "bg-streak",
} as const;

export type ProgressTone = keyof typeof tones;

export type ProgressProps = Omit<
  ComponentProps<typeof BaseProgress.Root>,
  "className"
> & {
  className?: string;
  tone?: ProgressTone;
  /** A visible label above the bar. Without it, pass `aria-label`. */
  label?: ReactNode;
  /** Shows the formatted value next to the label. */
  showValue?: boolean;
};

/**
 * A thick candy progress bar. The fill springs forward and has a glossy stripe, like a filled tube.
 */
export const Progress = ({
  className,
  tone = "primary",
  label,
  showValue = false,
  value,
  min = 0,
  max = 100,
  ...props
}: ProgressProps) => {
  const { locale } = useLocale();

  // Without a value, the progress is unknown, and the bar shows full.
  const filled =
    value === null || max <= min
      ? 1
      : Math.min(Math.max((value - min) / (max - min), 0), 1);

  return (
    <BaseProgress.Root
      className={cn("flex w-full flex-col gap-2", className)}
      value={value}
      min={min}
      max={max}
      locale={locale}
      {...props}
    >
      {label === undefined && !showValue ? null : (
        <div className="flex items-center justify-between gap-3 text-sm font-extrabold">
          {label === undefined ? (
            <span />
          ) : (
            <BaseProgress.Label>{label}</BaseProgress.Label>
          )}
          {showValue ? (
            <BaseProgress.Value className="text-muted-foreground tabular-nums" />
          ) : null}
        </div>
      )}
      <BaseProgress.Track className="bg-muted relative h-4 w-full overflow-hidden rounded-full shadow-[inset_0_3px_0_0_color-mix(in_oklch,var(--foreground),transparent_92%)] rtl:-scale-x-100">
        {/*
        The fill is as wide as the track, plus 2rem hidden on the left. It slides in with
        `translate`, which the compositor animates without laying out the page. The hidden 2rem
        covers the spring's overshoot, so no gap opens on the left. In a right-to-left layout the
        track is mirrored, so the fill grows from the right.
      */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-y-0 -left-8 w-[calc(100%+2rem)] rounded-full",
            "ease-spring-soft transition-[translate] duration-(--duration-fill)",
            "after:bg-shine after:absolute after:inset-x-2 after:top-[3px] after:h-1 after:rounded-full after:content-['']",
            tones[tone]
          )}
          style={{ translate: `calc((100% - 2rem) * ${filled - 1}) 0` }}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
};
