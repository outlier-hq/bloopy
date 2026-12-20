"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { Button } from "../components/button.tsx";
import { Card } from "../components/card.tsx";
import { confetti } from "../components/confetti.ts";
import { StreakCounter, StreakWeek } from "../components/streak.tsx";
import type { StreakWeekProps } from "../components/streak.tsx";
import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";

export interface StreakMilestoneProps extends Omit<
  ComponentProps<"section">,
  "title"
> {
  /** Days in a row, today included. The counter grows from one day less. */
  streak: number;
  /** This week, oldest day first. Today should be done. */
  week: StreakWeekProps["days"];
  /** The index of today in `week`. */
  today: number;
  /** The title. The default says the number of days. */
  title?: ReactNode;
  description?: ReactNode;
  continueLabel?: ReactNode;
  shareLabel?: ReactNode;
  /** Called when the person presses the continue button. */
  onContinue?: () => void;
  /** Called when the person presses Share. Leave it out to hide the button. */
  onShare?: () => void;
}

/* When the streak grows, in milliseconds after the screen appears. */
const growAt = 600;

/* Confetti draws on a canvas, which cannot read CSS variables, so read the flame colors first. */
const flameColors = () => {
  const style = getComputedStyle(document.documentElement);

  const colors = ["--streak", "--lemon", "--bubblegum"].flatMap((name) => {
    const value = style.getPropertyValue(name).trim();

    return value === "" ? [] : [value];
  });

  // Without the tokens, let confetti use its own palette.
  return colors.length > 0 ? colors : undefined;
};

/**
 * The screen for a streak milestone, such as 7, 30, or 100 days in a row. The big flame grows by
 * a day, confetti bursts, and the week shows each day the goal was met. It fills the screen and
 * keeps clear of the notch and the home indicator.
 */
export const StreakMilestone = ({
  streak,
  week,
  today,
  title,
  description = "You showed up every day. Keep the flame going tomorrow.",
  continueLabel = "Continue",
  shareLabel = "Share",
  onContinue,
  onShare,
  className,
  ...props
}: StreakMilestoneProps) => {
  const titleId = useId();
  const art = useRef<HTMLDivElement>(null);
  const [grown, setGrown] = useState(false);
  const { play } = useFeedback();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setGrown(true);
      play("reward");
      confetti({
        colors: flameColors(),
        count: 90,
        from: art.current,
        spread: 80,
      });
    }, growAt);

    return () => {
      window.clearTimeout(timer);
    };
  }, [play]);

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "bg-background text-foreground flex h-dvh w-full flex-col",
        className
      )}
      {...props}
    >
      <div
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- A scroller must take focus, or Safari does not let the keyboard scroll it (axe `scrollable-region-focusable`).
        tabIndex={0}
        className="focus-ring pt-safe-offset-10 flex min-h-0 flex-1 flex-col items-center gap-6 overflow-y-auto px-5 pb-6 focus-visible:-outline-offset-4"
      >
        <div
          ref={art}
          className="animate-pop-in bg-streak-soft flex size-44 items-center justify-center rounded-full motion-reduce:animate-none"
        >
          <StreakCounter
            count={grown ? streak : Math.max(streak - 1, 0)}
            size="lg"
          />
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <h1
            id={titleId}
            className="font-display text-streak-ink text-4xl leading-tight font-semibold text-balance"
          >
            {title ?? `${streak} day streak!`}
          </h1>
          <p className="text-muted-foreground text-lg font-bold text-pretty">
            {description}
          </p>
        </div>
        <Card className="w-full">
          <StreakWeek days={week} today={today} />
        </Card>
      </div>
      <div className="border-border pb-safe-offset-4 flex flex-col gap-3 border-t-2 px-5 pt-4">
        <Button block size="lg" onClick={onContinue}>
          {continueLabel}
        </Button>
        {onShare === undefined ? null : (
          <Button block size="lg" variant="secondary" onClick={onShare}>
            {shareLabel}
          </Button>
        )}
      </div>
    </section>
  );
};
