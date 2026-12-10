"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "../lib/cn.ts";
import { Digits, writeDigits } from "../lib/digits.tsx";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";

export type NumberTickerProps = Omit<
  useRender.ComponentProps<"span">,
  "children"
> & {
  /** The number to show. When it changes, the ticker counts to it. */
  value: number;
  /**
   * The number to count from when the ticker first appears. By default it starts at `value`, so
   * it only counts when `value` changes. Pass `0` to count up as soon as it appears.
   */
  from?: number;
  /** How long one count takes, in milliseconds. */
  duration?: number;
  /**
   * The locale for `Intl.NumberFormat`, for example `"de-DE"`. The default is the `locale` of the
   * `LocaleProvider`, and then the browser's.
   */
  locale?: string;
  /**
   * Options for `Intl.NumberFormat`, for example `{ style: "percent" }`. Define the object outside
   * the component, so the formatter is not rebuilt on each frame.
   */
  format?: Intl.NumberFormatOptions;
  /**
   * Plays a quick tick while it counts, like coins dropping into a jar. It plays when `value`
   * changes, not when the ticker first appears. Needs a FeedbackProvider.
   */
  cue?: boolean;
};

/* The shortest gap between two ticks, so a fast count sounds like a ratchet and not a buzz. */
const tickGap = 70;

/* A fast start and a soft landing. The bump at the end adds the spring. */
const easeOut = (progress: number) =>
  progress >= 1 ? 1 : 1 - 2 ** (-10 * progress);

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

const subscribeToReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);

  return () => {
    query.removeEventListener("change", onChange);
  };
};

const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;

const getServerReducedMotion = () => false;

/**
 * A number that counts up or down to its value, then bumps. Use it for XP, coins, gems, and
 * streak days. Screen readers read only the final value, never the numbers in between.
 */
export const NumberTicker = ({
  value,
  from,
  duration = 900,
  locale: localeProp,
  format,
  cue = true,
  className,
  render,
  ...props
}: NumberTickerProps) => {
  const { play } = useFeedback();
  const { locale: providerLocale } = useLocale();
  const locale = localeProp ?? providerLocale;

  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    getServerReducedMotion
  );

  const jump = reducedMotion || duration <= 0;
  const [shown, setShown] = useState(from ?? value);
  const [landings, setLandings] = useState(0);
  const current = useRef(from ?? value);
  const previous = useRef<number>(undefined);
  // React renders the number at rest. While it counts, each frame writes into `live` instead of
  // rendering, and hides `settled`.
  const settled = useRef<HTMLSpanElement>(null);
  const live = useRef<HTMLSpanElement>(null);

  const formatter = useMemo(
    () => new Intl.NumberFormat(locale, format),
    [locale, format]
  );

  // A new settled number mounts when a count lands. It shows the final number, so empty the live
  // one in the same commit, before the browser paints.
  const settledRef = useCallback((element: HTMLSpanElement | null) => {
    settled.current = element;

    if (element) {
      live.current?.replaceChildren();
    }
  }, []);

  useEffect(() => {
    const start = current.current;

    // A change after the first render, and not the first count. Strict mode runs effects twice.
    const withCue =
      cue && previous.current !== undefined && previous.current !== value;

    previous.current = value;
    let frame = 0;

    const showLive = (text: string | undefined) => {
      if (!(settled.current && live.current)) {
        return;
      }

      settled.current.style.visibility = text === undefined ? "" : "hidden";

      if (text === undefined) {
        live.current.replaceChildren();
      } else {
        writeDigits(live.current, text);
      }
    };

    if (jump || start === value) {
      // Nothing to count. Keep the state in step with the value for when motion comes back.
      current.current = value;
      showLive(undefined);
      frame = requestAnimationFrame(() => {
        setShown(value);
      });

      if (withCue) {
        play("tick");
      }
    } else {
      const whole = Number.isInteger(start) && Number.isInteger(value);
      let startTime: number | undefined;
      let lastTick = Number.NEGATIVE_INFINITY;
      let lastShown = start;

      const step = (time: number) => {
        startTime ??= time;
        const progress = Math.min((time - startTime) / duration, 1);
        const raw = start + (value - start) * easeOut(progress);
        const next = whole ? Math.round(raw) : raw;
        current.current = raw;

        if (next !== lastShown || progress === 0) {
          showLive(formatter.format(next));
        }

        if (withCue && next !== lastShown && time - lastTick >= tickGap) {
          play("tick");
          lastTick = time;
        }

        lastShown = next;

        if (progress < 1) {
          frame = requestAnimationFrame(step);
        } else {
          current.current = value;
          setShown(value);
          setLandings((count) => count + 1);
        }
      };

      frame = requestAnimationFrame(step);
    }

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [value, duration, jump, cue, play, formatter]);

  const text = formatter.format(jump ? value : shown);
  const final = formatter.format(value);
  // Reserve the width of the wider number, so the text around it does not jump while it counts.
  // The live number shares the grid cell, so a wider number between the two widens it too.
  const widest = text.length > final.length ? text : final;

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        children: (
          <>
            <span
              aria-hidden="true"
              className="invisible col-start-1 row-start-1"
            >
              <Digits>{widest}</Digits>
            </span>
            <span
              key={landings}
              ref={settledRef}
              aria-hidden="true"
              className={cn(
                "col-start-1 row-start-1",
                landings > 0 && "motion-safe:animate-bump"
              )}
            >
              <Digits>{text}</Digits>
            </span>
            <span
              ref={live}
              aria-hidden="true"
              className="col-start-1 row-start-1"
            />
            <span className="sr-only">{final}</span>
          </>
        ),
        className: cn("relative inline-grid tabular-nums", className),
      },
      props
    ),
    render,
  });
};
