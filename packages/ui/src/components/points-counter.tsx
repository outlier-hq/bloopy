"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useState } from "react";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { NumberTicker } from "./number-ticker.tsx";

const tones = {
  primary: "text-primary-ink",
  neutral: "text-muted-foreground",
  success: "text-success-ink",
  warning: "text-warning-ink",
  info: "text-info-ink",
  destructive: "text-destructive-ink",
  xp: "text-xp-ink",
  streak: "text-streak-ink",
} as const;

export type PointsCounterTone = keyof typeof tones;

const colors = {
  grape: "text-grape-ink",
  bubblegum: "text-bubblegum-ink",
  tangerine: "text-tangerine-ink",
  lemon: "text-lemon-ink",
  mint: "text-mint-ink",
  sky: "text-sky-ink",
} as const;

export type PointsCounterColor = keyof typeof colors;

const sizes = {
  sm: { icon: "[&_svg]:size-6", text: "text-xl" },
  md: { icon: "[&_svg]:size-9", text: "text-3xl" },
  lg: { icon: "[&_svg]:size-14", text: "text-5xl" },
} as const;

export type PointsCounterProps = Omit<
  useRender.ComponentProps<"output">,
  "children"
> & {
  /** The amount, such as gems or coins. When it changes, it counts to the new amount. */
  value: number;
  /** The icon of the currency, such as a gem. Screen readers skip it. */
  icon: ReactNode;
  /**
   * What screen readers hear, such as "120 gems". Write it for the current `value`. The default
   * is "120 points", in the language of the `LocaleProvider`.
   */
  label?: string;
  /** The semantic color of the number. Leave it out for the text color around it. */
  tone?: PointsCounterTone;
  /** A palette color for the number, to match the icon. It wins over `tone`. */
  color?: PointsCounterColor;
  size?: "sm" | "md" | "lg";
  /** Plays a tick while it counts. Needs a `FeedbackProvider`. */
  cue?: boolean;
  /** The locale for the number format. The default is the locale of the `LocaleProvider`. */
  locale?: string;
};

/**
 * An icon and an amount for the top bar of a game, such as gems, coins, or energy, next to the
 * `StreakCounter`. When the amount changes, the icon pops and the number counts to it. It stays
 * still when it first appears.
 */
export const PointsCounter = definePart(
  "PointsCounter",
  ({
    value,
    icon,
    label,
    tone,
    color,
    size = "md",
    cue = true,
    locale: localeProp,
    className,
    render,
    ...props
  }: PointsCounterProps) => {
    const { locale: providerLocale, messages } = useLocale();
    const locale = localeProp ?? providerLocale;

    // Remember the last value, and whether it changed since the counter appeared.
    const [previousValue, setPreviousValue] = useState(value);
    const [changed, setChanged] = useState(false);

    if (value !== previousValue) {
      setPreviousValue(value);
      setChanged(true);
    }

    const name =
      label ??
      messages.pointsCounter.label(
        value,
        new Intl.NumberFormat(locale).format(value)
      );

    return useRender({
      defaultTagName: "output",
      props: mergeProps<"output">(
        {
          "aria-label": name,
          children: (
            <>
              <span
                // A new key restarts the pop each time the value changes.
                key={changed ? `icon-${value}` : "icon"}
                aria-hidden="true"
                className={cn(
                  "flex shrink-0",
                  sizes[size].icon,
                  changed && "animate-bump motion-reduce:animate-none"
                )}
              >
                {icon}
              </span>
              <span aria-hidden="true" className="inline-flex">
                <NumberTicker
                  value={value}
                  locale={locale}
                  cue={cue}
                  className={cn(
                    "font-display leading-none font-semibold",
                    sizes[size].text
                  )}
                />
              </span>
            </>
          ),
          className: cn(
            "inline-flex items-center gap-1.5",
            color === undefined
              ? tone !== undefined && tones[tone]
              : colors[color],
            className
          ),
        },
        props
      ),
      render,
    });
  }
);
