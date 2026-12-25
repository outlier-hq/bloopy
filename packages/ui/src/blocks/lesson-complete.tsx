"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { Achievement } from "../components/achievement.tsx";
import type { AchievementColor } from "../components/achievement.tsx";
import { Button } from "../components/button.tsx";
import { Card } from "../components/card.tsx";
import { confetti } from "../components/confetti.ts";
import { Mascot } from "../components/mascot.tsx";
import { NumberTicker } from "../components/number-ticker.tsx";
import { StreakCounter } from "../components/streak.tsx";
import { XpBar } from "../components/xp-bar.tsx";
import { cn } from "../lib/cn.ts";

export interface LessonCompleteProps extends Omit<
  ComponentProps<"section">,
  "title"
> {
  /** XP earned in this lesson. */
  xp: number;
  /** The share of right answers, from 0 to 100. */
  accuracy: number;
  /** How long the lesson took, in seconds. */
  seconds: number;
  /** Days in a row, today included. The counter grows from one day less. */
  streak: number;
  /** The level after this lesson, and the XP in it. The bar fills from `value - xp` to `value`. */
  level: { level: number; value: number; max: number };
  /** An achievement this lesson unlocked. */
  achievement?: {
    title: ReactNode;
    description?: ReactNode;
    icon: ReactNode;
    color?: AchievementColor;
  };
  title?: ReactNode;
  description?: ReactNode;
  continueLabel?: ReactNode;
  /** Called when the person presses the continue button. */
  onContinue?: () => void;
}

const tiles = {
  info: {
    frame:
      "border-info bg-info text-info-foreground [--chunky-edge:var(--info-edge)]",
    value: "text-info-ink",
  },
  success: {
    frame:
      "border-success bg-success text-success-foreground [--chunky-edge:var(--success-edge)]",
    value: "text-success-ink",
  },
  xp: {
    frame: "border-xp bg-xp text-xp-foreground [--chunky-edge:var(--xp-edge)]",
    value: "text-xp-ink",
  },
} as const;

const Stat = ({
  label,
  tone,
  children,
}: {
  label: string;
  tone: keyof typeof tiles;
  children: ReactNode;
}) => (
  <div
    className={cn(
      "chunky-static flex min-w-0 flex-col rounded-xl border-2 p-0.5",
      tiles[tone].frame
    )}
  >
    <dt className="truncate px-1 pt-0.5 pb-1 text-center text-sm font-extrabold">
      {label}
    </dt>
    <dd
      className={cn(
        "bg-card font-display flex h-12 items-center justify-center rounded-[calc(var(--radius-xl)-4px)] text-2xl font-semibold tabular-nums",
        tiles[tone].value
      )}
    >
      {children}
    </dd>
  </div>
);

/* Define the format outside the component, so NumberTicker does not rebuild it on each frame. */
const percent = { style: "unit", unit: "percent" } as const;

const clock = (seconds: number) => {
  const whole = Math.max(Math.round(seconds), 0);

  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

const counted = (count: number, unit: string) =>
  `${count} ${unit}${count === 1 ? "" : "s"}`;

const spoken = (seconds: number) => {
  const whole = Math.max(Math.round(seconds), 0);
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;

  return minutes === 0
    ? counted(rest, "second")
    : `${counted(minutes, "minute")} ${counted(rest, "second")}`;
};

/* When each reward lands, in milliseconds after the screen appears. */
const confettiAt = 150;
const xpAt = 700;
const streakAt = 1200;

/**
 * The screen at the end of a lesson. Bloop cheers and confetti bursts. Then the stats count up,
 * the XP bar fills, and the streak grows by a day, one after another. The continue button waits at
 * the bottom, where thumbs reach. It fills the screen and keeps clear of the notch and the home
 * indicator.
 */
export const LessonComplete = ({
  xp,
  accuracy,
  seconds,
  streak,
  level,
  achievement,
  title = "Lesson complete!",
  description = "Nice work. You're getting stronger every day.",
  continueLabel = "Continue",
  onContinue,
  className,
  ...props
}: LessonCompleteProps) => {
  const titleId = useId();
  const art = useRef<HTMLDivElement>(null);
  const [landed, setLanded] = useState({ streak: false, xp: false });

  useEffect(() => {
    const timers = [
      window.setTimeout(() => {
        confetti({ count: 100, from: art.current, spread: 90 });
      }, confettiAt),
      window.setTimeout(() => {
        setLanded((current) => ({ ...current, xp: true }));
      }, xpAt),
      window.setTimeout(() => {
        setLanded((current) => ({ ...current, streak: true }));
      }, streakAt),
    ];

    return () => {
      for (const timer of timers) {
        window.clearTimeout(timer);
      }
    };
  }, []);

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
        className="focus-ring pt-safe-offset-8 flex min-h-0 flex-1 flex-col items-center gap-6 overflow-y-auto px-5 pb-6 focus-visible:-outline-offset-4"
      >
        <div ref={art} className="animate-pop-in motion-reduce:animate-none">
          <Mascot mood="cheer" animated className="size-32" />
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <h1
            id={titleId}
            className="font-display text-primary-ink text-4xl leading-tight font-semibold text-balance"
          >
            {title}
          </h1>
          <p className="text-muted-foreground text-lg font-bold text-pretty">
            {description}
          </p>
        </div>
        <dl className="grid w-full grid-cols-3 gap-3">
          <Stat label="Total XP" tone="xp">
            <NumberTicker from={0} value={xp} />
          </Stat>
          <Stat label="Accuracy" tone="success">
            <NumberTicker from={0} value={accuracy} format={percent} />
          </Stat>
          <Stat label="Time" tone="info">
            <span aria-hidden="true">{clock(seconds)}</span>
            <span className="sr-only">{spoken(seconds)}</span>
          </Stat>
        </dl>
        <Card className="w-full gap-5">
          <XpBar
            level={level.level}
            value={landed.xp ? level.value : Math.max(level.value - xp, 0)}
            max={level.max}
          />
          <div className="flex items-center justify-between gap-3">
            <p className="font-extrabold">Streak</p>
            <StreakCounter
              count={landed.streak ? streak : Math.max(streak - 1, 0)}
              size="sm"
            />
          </div>
        </Card>
        {achievement === undefined ? null : (
          <Card className="w-full">
            <Achievement
              unlocked
              title={achievement.title}
              description={achievement.description}
              icon={achievement.icon}
              color={achievement.color}
            />
          </Card>
        )}
      </div>
      <div className="border-border pb-safe-offset-4 border-t-2 px-5 pt-4">
        <Button block size="lg" onClick={onContinue}>
          {continueLabel}
        </Button>
      </div>
    </section>
  );
};
