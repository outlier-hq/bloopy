"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { Digits } from "../lib/digits.tsx";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import type { Messages } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { ProgressRing } from "./progress-ring.tsx";
import type { ProgressRingTone } from "./progress-ring.tsx";

const pad = (value: number) => String(value).padStart(2, "0");

/** The time on screen: "0:42", or "1:05:09" from one hour. */
const formatTime = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;

  return hours > 0
    ? `${hours}:${pad(minutes)}:${pad(rest)}`
    : `${minutes}:${pad(rest)}`;
};

/** What screen readers hear: "1 minute 30 seconds left", and "Time's up" at zero. */
const announce = (words: Messages["countdown"], seconds: number) =>
  seconds <= 0
    ? words.timeUp
    : words.timeLeft({
        hours: Math.floor(seconds / 3600),
        minutes: Math.floor((seconds % 3600) / 60),
        seconds: seconds % 60,
      });

const defaultAnnounceAt = [60, 30, 10];

const textSizes = {
  sm: "text-base",
  md: "text-3xl",
  lg: "text-4xl",
} as const;

/** A small stopwatch for the text countdown. */
const Stopwatch = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="size-5 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="13.5" r="7.5" />
    <path d="M10 3h4M12 3v3M12 13.5V10" />
  </svg>
);

interface Change {
  id: number;
  from: number;
  to: number;
}

export type CountdownProps = Omit<
  useRender.ComponentProps<"div">,
  "children"
> & {
  /**
   * Seconds left. The app owns the clock: lower it as time passes, stop lowering it to pause, and
   * raise it to start again. A fraction shows as the next whole second.
   */
  value: number;
  /** The full time in seconds. The ring is full at `max`. */
  max: number;
  /** `ring` drains a ring, for a timed quiz. `text` shows the time in a pill, for a top bar or an offer. */
  variant?: "ring" | "text";
  /** The size of the ring. */
  size?: "sm" | "md" | "lg";
  /** The color while there is time. */
  tone?: ProgressRingTone;
  /** Seconds left when the countdown turns to the warning color. A quarter of `max` by default. */
  warningAt?: number;
  /** The last seconds that play a tick, and that bump the time. Pass 0 for none. */
  tickFrom?: number;
  /** Seconds left when screen readers hear the time. They also hear when the time runs out. */
  announceAt?: number[];
  /** What screen readers hear at each point. By default, "10 seconds left", and "Time's up" at 0. */
  getAnnouncement?: (seconds: number) => string;
  /** A visible label: under the ring, or before the time in the pill. */
  label?: ReactNode;
  /** Plays a tick each second in the last `tickFrom` seconds. Needs a FeedbackProvider. */
  cue?: boolean;
  /** Called once when the time runs out on screen. */
  onComplete?: () => void;
};

interface ClockOptions {
  seconds: number;
  tickFrom: number;
  announceAt: number[];
  getAnnouncement: (seconds: number) => string;
  cue: boolean;
  onComplete?: () => void;
}

/*
 * Follows the whole seconds left. It returns what screen readers last heard and whether the time
 * just ticked, and it plays the tick and calls `onComplete` once per change.
 */
const useClock = ({
  seconds,
  tickFrom,
  announceAt,
  getAnnouncement,
  cue,
  onComplete,
}: ClockOptions) => {
  const { play } = useFeedback();

  // Remember the last whole second, the latest change, and what screen readers last heard.
  const [previous, setPrevious] = useState(seconds);
  const [change, setChange] = useState<Change>();
  const [announcement, setAnnouncement] = useState("");

  if (seconds !== previous) {
    setPrevious(seconds);
    setChange({ from: previous, id: (change?.id ?? 0) + 1, to: seconds });

    if (seconds > previous) {
      // The app started the time again.
      setAnnouncement("");
    } else if (
      seconds === 0 ||
      announceAt.some((point) => previous > point && point >= seconds)
    ) {
      setAnnouncement(getAnnouncement(seconds));
    }
  }

  const handled = useRef(0);

  useEffect(() => {
    if (change === undefined || change.id <= handled.current) {
      return;
    }

    handled.current = change.id;

    if (change.to >= change.from) {
      return;
    }

    if (change.to === 0) {
      onComplete?.();
    } else if (cue && change.to <= tickFrom) {
      play("tick");
    }
  }, [change, cue, onComplete, play, tickFrom]);

  const ticking =
    change !== undefined &&
    change.to < change.from &&
    seconds > 0 &&
    seconds <= tickFrom;

  return { announcement, ticking };
};

/** The time as digits. In the last seconds it bumps each second. */
const Time = ({ seconds, ticking }: { seconds: number; ticking: boolean }) => (
  <span
    key={ticking ? seconds : undefined}
    className={cn(
      "font-display inline-block leading-none font-semibold tabular-nums",
      ticking && "animate-bump motion-reduce:animate-none"
    )}
  >
    <span aria-hidden="true">
      <Digits>{formatTime(seconds)}</Digits>
    </span>
    <span className="sr-only">{formatTime(seconds)}</span>
  </span>
);

/**
 * A timer for a timed quiz or a limited offer, as a ring that drains or as text. It turns to the
 * warning color as time runs out, and can tick in the last seconds. The app owns the clock: pass
 * the seconds left as `value`. Screen readers hear the time at `announceAt`, not every second.
 */
export const Countdown = definePart(
  "Countdown",
  ({
    value,
    max,
    variant = "ring",
    size = "md",
    tone = "primary",
    warningAt,
    tickFrom = 5,
    announceAt = defaultAnnounceAt,
    getAnnouncement: getAnnouncementProp,
    label,
    cue = true,
    onComplete,
    className,
    "aria-label": ariaLabel,
    render,
    ...props
  }: CountdownProps) => {
    const labelId = useId();
    const seconds = Math.max(Math.ceil(value), 0);
    const { messages } = useLocale();

    const getAnnouncement =
      getAnnouncementProp ??
      ((left: number) => announce(messages.countdown, left));

    const { announcement, ticking } = useClock({
      announceAt,
      cue,
      getAnnouncement,
      onComplete,
      seconds,
      tickFrom,
    });

    const warning = seconds <= (warningAt ?? Math.ceil(max / 4));
    const named = ariaLabel === undefined && label !== undefined;
    const time = <Time seconds={seconds} ticking={ticking} />;

    const labelPart =
      label === undefined ? null : (
        <span
          id={labelId}
          className={variant === "text" ? "text-sm" : "text-sm font-semibold"}
        >
          {label}
        </span>
      );

    const timer = useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-label": ariaLabel,
          "aria-labelledby": named ? labelId : undefined,
          children:
            variant === "text" ? (
              <>
                <Stopwatch />
                {labelPart}
                {time}
              </>
            ) : (
              <>
                <span className="relative">
                  {/* The ring only draws the time. The timer reads it as text. */}
                  <ProgressRing
                    aria-hidden="true"
                    value={Math.max(value, 0)}
                    max={max}
                    size={size}
                    tone={warning ? "warning" : tone}
                    cue={false}
                    completeLabel=""
                  />
                  <span
                    className={cn(
                      "absolute inset-0 flex items-center justify-center pb-[4%]",
                      warning ? "text-warning-ink" : "text-foreground",
                      textSizes[size]
                    )}
                  >
                    {time}
                  </span>
                </span>
                {labelPart}
              </>
            ),
          className: cn(
            variant === "text"
              ? "bg-muted text-foreground data-warning:bg-warning-soft data-warning:text-warning-ink inline-flex h-10 shrink-0 items-center gap-2 rounded-full ps-3 pe-4 text-lg font-semibold transition-colors duration-(--duration-release)"
              : "inline-flex shrink-0 flex-col items-center gap-2",
            className
          ),
          role: "timer",
        },
        props
      ),
      render,
      // Sets `data-warning` when time runs low.
      state: { warning },
    });

    return (
      <>
        {timer}
        {/*
        A timer is not live, so screen readers do not hear every second. This polite region, outside
        the timer, says the time at the set points.
      */}
        <span aria-live="polite" className="sr-only">
          {announcement}
        </span>
      </>
    );
  }
);
