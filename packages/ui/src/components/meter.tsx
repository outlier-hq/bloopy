"use client";

import { Meter as BaseMeter } from "@base-ui/react/meter";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";

const tones = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  info: "bg-info",
  destructive: "bg-destructive",
  xp: "bg-xp",
  streak: "bg-streak",
} as const;

export type MeterTone = keyof typeof tones;

export type MeterProps = Omit<
  ComponentProps<typeof BaseMeter.Root>,
  "className" | "children"
> & {
  className?: string;
  tone?: MeterTone;
  /** A visible label above the bar. Without it, pass `aria-label`. */
  label?: ReactNode;
  /**
   * Shows the value next to the label. Pass a function to word it yourself, such as
   * `(_, value) => \`${value} of 5 GB\``.
   */
  showValue?: boolean | ((formattedValue: string, value: number) => ReactNode);
};

/**
 * A thick bar for a value in a known range, such as storage used or a daily limit. It looks like
 * `Progress`, but it measures an amount instead of showing progress through a task, so its fill
 * glides into place without the spring.
 */
export const Meter = ({
  className,
  tone = "primary",
  label,
  showValue = false,
  value,
  min = 0,
  max = 100,
  ...props
}: MeterProps) => {
  const { locale } = useLocale();

  const filled =
    max <= min ? 1 : Math.min(Math.max((value - min) / (max - min), 0), 1);

  return (
    <BaseMeter.Root
      className={cn("flex w-full flex-col gap-2", className)}
      value={value}
      min={min}
      max={max}
      locale={locale}
      {...props}
    >
      {label === undefined && showValue === false ? null : (
        <div className="flex items-center justify-between gap-3 text-sm font-extrabold">
          {label === undefined ? (
            <span />
          ) : (
            <BaseMeter.Label>{label}</BaseMeter.Label>
          )}
          {showValue === false ? null : (
            <BaseMeter.Value className="text-muted-foreground tabular-nums">
              {showValue === true ? null : showValue}
            </BaseMeter.Value>
          )}
        </div>
      )}
      <BaseMeter.Track className="bg-muted relative h-4 w-full overflow-hidden rounded-full shadow-[inset_0_3px_0_0_color-mix(in_oklch,var(--foreground),transparent_92%)] rtl:-scale-x-100">
        {/*
        As in `Progress`, the fill is as wide as the track and slides in with `translate`, which
        does not lay out the page. The track is mirrored in a right-to-left layout, so the fill
        grows from the right.
      */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 rounded-full",
            "ease-smooth transition-[translate] duration-(--duration-fill)",
            "after:bg-shine after:absolute after:inset-x-2 after:top-[3px] after:h-1 after:rounded-full after:content-['']",
            tones[tone]
          )}
          style={{ translate: `${(filled - 1) * 100}% 0` }}
        />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
};
