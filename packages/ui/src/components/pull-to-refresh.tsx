"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { createGestureValue } from "../lib/spring.ts";
import { Button } from "./button.tsx";
import { Spinner } from "./spinner.tsx";

/* The gesture numbers. See docs/design/gestures.md. */

/** How far the finger moves before the pull starts, in pixels. */
const slop = 8;

/** The content never moves further than this, in pixels. */
const ceiling = 160;

/** How quickly the pull slows toward the ceiling. */
const stiffness = 0.6;

/** How far the content moves before a release refreshes, in pixels. */
const threshold = 64;

/** Where the content waits while it refreshes, in pixels. */
const hold = 56;

/** The shortest time the spinner shows, so a fast refresh does not flash, in milliseconds. */
const minimumSpin = 500;

/* The circumference of the indicator's ring (radius 9). */
const ring = 2 * Math.PI * 9;

type Phase = "idle" | "pulling" | "armed" | "refreshing";

interface Gesture {
  x: number;
  y: number;
  active: boolean;
  armed: boolean;
  /** How far the finger had already pulled when the pull began, for content that was still springing back. */
  base: number;
  /** The mouse pointer, or `undefined` for a finger. */
  pointer?: number;
}

/* The finger moves `distance`. The content moves less, and never past the ceiling. */
const damp = (distance: number) =>
  ceiling * (1 - Math.exp((-stiffness * distance) / ceiling));

/* How far the finger moves to pull the content `pull` down: the inverse of `damp`. */
const undamp = (pull: number) =>
  (-ceiling / stiffness) * Math.log(1 - Math.min(pull, ceiling - 1) / ceiling);

export type PullToRefreshProps = useRender.ComponentProps<"div"> & {
  /** Loads new content. The spinner shows until the promise settles. */
  onRefresh: () => Promise<void>;
  /** Stops the pull and hides the Refresh button. */
  disabled?: boolean;
  /** Plays a tick at the threshold and a pop when the refresh is done. Needs a FeedbackProvider. */
  cue?: boolean;
  /** The name of the Refresh button that keyboard and screen reader users get. */
  refreshLabel?: string;
  /** What screen readers announce while it refreshes. */
  refreshingLabel?: string;
  /** What screen readers announce when the refresh is done. */
  doneLabel?: string;
};

/**
 * A scroll area that people pull down from the top to load new content. The content follows the
 * finger, a ring fills to the threshold, and a release springs it to a spinner while `onRefresh`
 * runs. Give it a height, such as `flex-1 min-h-0` in an app shell. Keyboard and screen reader
 * users get a Refresh button at the top, which shows when it has focus.
 */
export const PullToRefresh = definePart(
  "PullToRefresh",
  ({
    className,
    onRefresh,
    disabled = false,
    cue = true,
    refreshLabel: refreshLabelProp,
    refreshingLabel: refreshingLabelProp,
    doneLabel: doneLabelProp,
    children,
    render,
    ...props
  }: PullToRefreshProps) => {
    const { play } = useFeedback();
    const { messages } = useLocale();
    const refreshLabel = refreshLabelProp ?? messages.pullToRefresh.refresh;

    const refreshingLabel =
      refreshingLabelProp ?? messages.pullToRefresh.refreshing;

    const doneLabel = doneLabelProp ?? messages.pullToRefresh.done;
    const [phase, setPhase] = useState<Phase>("idle");
    const [message, setMessage] = useState("");
    const phaseRef = useRef<Phase>("idle");
    const root = useRef<HTMLDivElement>(null);
    const scroller = useRef<HTMLDivElement>(null);
    const indicator = useRef<HTMLDivElement>(null);
    const content = useRef<HTMLDivElement>(null);
    const gesture = useRef<Gesture | undefined>(undefined);
    const swallowClick = useRef(false);
    const timer = useRef(0);

    /*
     * How far down the content is, also while it springs. It writes to the indicator and the
     * content, not the root, so a move does not restyle the whole list.
     */
    const position = useMemo(
      () =>
        createGestureValue(0, (pull) => {
          indicator.current?.style.setProperty("--pull", `${pull}px`);
          indicator.current?.style.setProperty(
            "--pull-progress",
            `${Math.min(1, pull / threshold)}`
          );

          if (content.current) {
            content.current.style.translate = `0 ${pull}px`;
          }
        }),
      []
    );

    useEffect(
      () => () => {
        window.clearTimeout(timer.current);
        position.stop();
      },
      [position]
    );

    const changePhase = useCallback((next: Phase) => {
      phaseRef.current = next;
      setPhase(next);
    }, []);

    /*
     * Moves the content. `animate` springs it there with the speed of the finger; otherwise it
     * follows the finger.
     */
    const setPull = useCallback(
      (pull: number, animate: boolean) => {
        root.current?.toggleAttribute("data-pulling", !animate);

        if (animate) {
          position.springTo(pull);
        } else {
          position.follow(pull);
        }
      },
      [position]
    );

    const refresh = useCallback(() => {
      if (phaseRef.current === "refreshing") {
        return;
      }

      changePhase("refreshing");
      setMessage(refreshingLabel);
      setPull(hold, true);

      const started = performance.now();

      // The spinner shows for at least `minimumSpin`, then the content goes back.
      const settle = (succeeded: boolean) => {
        timer.current = window.setTimeout(
          () => {
            if (succeeded && cue) {
              play("pop");
            }

            setMessage(succeeded ? doneLabel : "");
            changePhase("idle");
            setPull(0, true);
          },
          Math.max(0, minimumSpin - (performance.now() - started))
        );
      };

      // A rejected refresh only ends the pull. The app shows its own error.
      const run = async () => {
        try {
          await onRefresh();
          settle(true);
        } catch {
          settle(false);
        }
      };

      void run();
    }, [
      changePhase,
      cue,
      doneLabel,
      onRefresh,
      play,
      refreshingLabel,
      setPull,
    ]);

    const start = useCallback(
      (x: number, y: number, pointer?: number) => {
        const element = scroller.current;

        if (
          disabled ||
          phaseRef.current === "refreshing" ||
          !element ||
          element.scrollTop > 0
        ) {
          gesture.current = undefined;

          return;
        }

        gesture.current = {
          active: false,
          armed: false,
          base: 0,
          pointer,
          x,
          y,
        };
      },
      [disabled]
    );

    /* Returns whether the pull owns this move, so the caller can stop the browser from scrolling. */
    const move = useCallback(
      (x: number, y: number) => {
        const { current } = gesture;

        if (!current) {
          return false;
        }

        const dx = x - current.x;
        const dy = y - current.y;

        if (!current.active) {
          // A move up, or a mostly sideways move, is not a pull.
          if (dy <= 0 || Math.abs(dx) >= dy) {
            if (Math.hypot(dx, dy) >= slop) {
              gesture.current = undefined;
            }

            return false;
          }

          if (dy < slop) {
            // Already ours: at the top, a move down can only overscroll.
            return true;
          }

          current.active = true;
          // Catch content that is still springing back, so it does not jump to the top.
          current.base = undamp(Math.max(0, position.get()));
          changePhase("pulling");
        }

        const pull = damp(current.base + Math.max(0, dy - slop));
        setPull(pull, false);

        const armed = pull >= threshold;

        if (armed !== current.armed) {
          current.armed = armed;
          changePhase(armed ? "armed" : "pulling");

          if (armed && cue) {
            play("tick");
          }
        }

        return true;
      },
      [changePhase, cue, play, position, setPull]
    );

    const end = useCallback(
      (cancelled: boolean) => {
        const { current } = gesture;
        gesture.current = undefined;

        if (current?.active !== true) {
          return;
        }

        swallowClick.current = true;

        if (!cancelled && current.armed) {
          refresh();
        } else {
          changePhase("idle");
          setPull(0, true);
        }
      },
      [changePhase, refresh, setPull]
    );

    // Touch events, not pointer events: only a touch listener can stop the browser from scrolling.
    useEffect(() => {
      const element = scroller.current;

      const onTouchStart = (event: TouchEvent) => {
        const [touch] = event.touches;

        if (event.touches.length > 1 || touch === undefined) {
          end(true);

          return;
        }

        start(touch.clientX, touch.clientY);
      };

      const onTouchMove = (event: TouchEvent) => {
        const [touch] = event.touches;

        if (
          gesture.current?.pointer === undefined &&
          touch !== undefined &&
          move(touch.clientX, touch.clientY) &&
          event.cancelable
        ) {
          event.preventDefault();
        }
      };

      const onTouchEnd = () => {
        end(false);
      };

      const onTouchCancel = () => {
        end(true);
      };

      element?.addEventListener("touchstart", onTouchStart, { passive: true });
      element?.addEventListener("touchmove", onTouchMove, { passive: false });
      element?.addEventListener("touchend", onTouchEnd);
      element?.addEventListener("touchcancel", onTouchCancel);

      return () => {
        element?.removeEventListener("touchstart", onTouchStart);
        element?.removeEventListener("touchmove", onTouchMove);
        element?.removeEventListener("touchend", onTouchEnd);
        element?.removeEventListener("touchcancel", onTouchCancel);
      };
    }, [end, move, start]);

    // A mouse can pull too, so the gesture works on a desktop.
    const mouseHandlers = {
      onClickCapture: (event: MouseEvent<HTMLDivElement>) => {
        if (swallowClick.current) {
          swallowClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }
      },
      onPointerCancel: (event: PointerEvent<HTMLDivElement>) => {
        if (gesture.current?.pointer === event.pointerId) {
          end(true);
        }
      },
      onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
        swallowClick.current = false;

        if (event.pointerType === "mouse" && event.button === 0) {
          start(event.clientX, event.clientY, event.pointerId);
        }
      },
      onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
        const { current } = gesture;

        if (current?.pointer !== event.pointerId) {
          return;
        }

        const wasActive = current.active;

        if (
          move(event.clientX, event.clientY) &&
          !wasActive &&
          gesture.current?.active === true
        ) {
          event.currentTarget.setPointerCapture(event.pointerId);
        }
      },
      onPointerUp: (event: PointerEvent<HTMLDivElement>) => {
        if (gesture.current?.pointer === event.pointerId) {
          end(false);
        }
      },
    };

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: (
            <>
              {disabled ? null : (
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={phase === "refreshing"}
                  className="sr-only focus:not-sr-only focus:absolute focus:start-1/2 focus:top-3 focus:z-30 focus:-translate-x-1/2 rtl:focus:translate-x-1/2"
                  onClick={() => {
                    refresh();
                  }}
                >
                  {refreshLabel}
                </Button>
              )}

              {/* The indicator. Screen readers hear the live region below instead. */}
              <div
                ref={indicator}
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center [--pull-progress:0] [--pull:0px]",
                  "translate-y-[calc(var(--pull)-3.25rem)] opacity-(--pull-progress) motion-reduce:translate-y-3",
                  "group-data-[phase=refreshing]/pull:opacity-100"
                )}
              >
                <div
                  className={cn(
                    "chunky-static bg-card text-primary-ink flex size-11 items-center justify-center rounded-full border-2 border-transparent",
                    "ease-spring transition-[scale] duration-(--duration-release) group-data-[phase=armed]/pull:scale-110"
                  )}
                >
                  {phase === "refreshing" ? (
                    <Spinner size="sm" />
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-7"
                    >
                      <circle cx="12" cy="12" r="9" className="stroke-border" />
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        strokeDasharray={ring}
                        className="origin-center -rotate-90 [stroke-dashoffset:calc(56.549*(1-var(--pull-progress)))]"
                      />
                      <path
                        d="M12 8v8m-3.5-3.5L12 16l3.5-3.5"
                        strokeWidth={2.5}
                        className="ease-spring origin-center transition-[rotate] duration-(--duration-release) group-data-[phase=armed]/pull:rotate-180"
                      />
                    </svg>
                  )}
                </div>
              </div>

              <div
                ref={scroller}
                aria-busy={phase === "refreshing"}
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- A scroller must take focus, or Safari does not let the keyboard scroll it (axe `scrollable-region-focusable`).
                tabIndex={0}
                className="focus-ring min-h-0 flex-1 overflow-y-auto overscroll-y-contain group-data-pulling/pull:select-none focus-visible:-outline-offset-4"
                {...mouseHandlers}
              >
                <div
                  ref={content}
                  // A spring moves the content after a pull. See `createGestureValue`.
                  className="motion-reduce:translate-none!"
                >
                  {children}
                </div>
              </div>

              <div aria-live="polite" className="sr-only">
                {message}
              </div>
            </>
          ),
          className: cn(
            "group/pull relative isolate flex min-h-0 flex-col overflow-hidden",
            className
          ),
        },
        props
      ),
      ref: root,
      render,
      state: { phase },
    });
  }
);
