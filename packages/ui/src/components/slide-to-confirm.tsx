"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { createGestureValue } from "../lib/spring.ts";
import { Spinner } from "./spinner.tsx";

/* The gesture numbers. See docs/design/gestures.md. */

/** The slider runs from 0 to 100, in steps of 1, so the thumb follows a finger smoothly. */
const max = 100;

/**
 * How far one arrow key, or one swipe of a screen reader, moves the thumb. A step of 1 would take
 * 100 presses, so keys move a quarter of the track: four presses, or End, confirm.
 */
const keyStep = 25;

const tones = {
  primary:
    "[--slide-fill:var(--primary-soft)] [--slide-ink:var(--primary-ink)] [--slide-thumb:var(--primary)] [--slide-thumb-edge:var(--primary-edge)] [--slide-thumb-ink:var(--primary-foreground)]",
  success:
    "[--slide-fill:var(--success-soft)] [--slide-ink:var(--success-ink)] [--slide-thumb:var(--success)] [--slide-thumb-edge:var(--success-edge)] [--slide-thumb-ink:var(--success-foreground)]",
  info: "[--slide-fill:var(--info-soft)] [--slide-ink:var(--info-ink)] [--slide-thumb:var(--info)] [--slide-thumb-edge:var(--info-edge)] [--slide-thumb-ink:var(--info-foreground)]",
  warning:
    "[--slide-fill:var(--warning-soft)] [--slide-ink:var(--warning-ink)] [--slide-thumb:var(--warning)] [--slide-thumb-edge:var(--warning-edge)] [--slide-thumb-ink:var(--warning-foreground)]",
  destructive:
    "[--slide-fill:var(--destructive-soft)] [--slide-ink:var(--destructive-ink)] [--slide-thumb:var(--destructive)] [--slide-thumb-edge:var(--destructive-edge)] [--slide-thumb-ink:var(--destructive-foreground)]",
} as const;

export type SlideToConfirmTone = keyof typeof tones;

export type SlideToConfirmProps = Omit<
  BaseSlider.Root.Props<number>,
  | "className"
  | "children"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "onValueCommitted"
  | "min"
  | "max"
  | "step"
  | "largeStep"
  | "orientation"
  | "thumbAlignment"
> & {
  className?: string;
  /** The words in the track, such as "Slide to pay". They also name the thumb for screen readers. */
  label: string;
  /** The words in the track when it is done, such as "Paid". */
  doneLabel?: string;
  /** What screen readers hear while `loading`. */
  loadingLabel?: string;
  /** Called once, when the thumb reaches the end. */
  onConfirm?: () => void;
  /**
   * Whether it is done, when you control it. Set it back to `false` to let people slide again,
   * for example after a payment fails. Without it, it stays done after it confirms.
   */
  done?: boolean;
  /** Shows a spinner on the thumb after it confirms, while your app works. */
  loading?: boolean;
  tone?: SlideToConfirmTone;
  /** Plays the success cue when it confirms. Needs a FeedbackProvider. */
  cue?: boolean;
};

const Chevron = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-6 rtl:-scale-x-100"
  >
    <path d="M9 5l7 7-7 7" />
  </svg>
);

const Check = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="animate-pop-in size-6 motion-reduce:animate-none"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/**
 * A chunky thumb that people drag across a track to confirm, such as "Slide to pay". Reaching the
 * end confirms and locks it. Letting go before the end springs the thumb back. It is a Base UI
 * slider, so the arrow keys and End work too, and it mirrors right to left.
 */
export const SlideToConfirm = definePart(
  "SlideToConfirm",
  ({
    className,
    label,
    doneLabel = label,
    loadingLabel: loadingLabelProp,
    onConfirm,
    done: doneProp,
    loading = false,
    tone = "primary",
    cue = true,
    disabled,
    ...props
  }: SlideToConfirmProps) => {
    const { play } = useFeedback();
    const { messages } = useLocale();
    const loadingLabel = loadingLabelProp ?? messages.slideToConfirm.loading;
    const [confirmed, setConfirmed] = useState(false);
    const done = doneProp ?? confirmed;
    const [position, setPosition] = useState(0);
    const value = done ? max : position;
    const control = useRef<HTMLDivElement>(null);
    // Where the thumb starts. After that, the spring below sets `--slide`, not React.
    const initial = useRef(value / max);
    // Whether the thumb follows a finger. Otherwise a new value springs.
    const following = useRef(false);

    // How far along the thumb is, from 0 to 1, also while it springs back.
    const slide = useMemo(
      () =>
        createGestureValue(initial.current, (next) => {
          control.current?.style.setProperty("--slide", String(next));
        }),
      []
    );

    useLayoutEffect(() => {
      if (following.current) {
        slide.follow(value / max);
      } else {
        slide.springTo(value / max);
      }
    }, [slide, value]);

    useEffect(
      () => () => {
        slide.stop();
      },
      [slide]
    );

    const confirm = () => {
      // While done, the thumb shows at the end whatever its position. Back at 0, a controlled
      // slider that turns back to not done springs to the start.
      setPosition(0);
      setConfirmed(true);

      if (cue) {
        play("success");
      }

      onConfirm?.();
    };

    let valueText = `${value}%`;

    if (done) {
      valueText = loading ? loadingLabel : doneLabel;
    }

    return (
      <BaseSlider.Root<number>
        className={cn(
          "group/slide bg-muted relative h-16 w-full rounded-full p-1.5 select-none",
          "shadow-[inset_0_0_0_2px_var(--input)]",
          // The thumb is 3.5rem wide. The fill and the thumb move by the space left beside it.
          "[--slide-thumb-w:3.5rem]",
          tones[tone],
          // Disabled, it turns gray like a disabled Button, and its words keep their contrast.
          "data-disabled:[--slide-thumb-edge:var(--input)] data-disabled:[--slide-thumb-ink:var(--muted-foreground)] data-disabled:[--slide-thumb:var(--border)]",
          className
        )}
        value={value}
        min={0}
        max={max}
        step={1}
        largeStep={keyStep}
        thumbAlignment="edge"
        disabled={disabled}
        data-done={done ? "" : undefined}
        aria-busy={loading || undefined}
        onValueChange={(next, details) => {
          if (done || disabled === true) {
            return;
          }

          let target = next;
          following.current = details.reason === "drag";

          const keyed =
            details.reason === "keyboard" || details.reason === "input-change";

          if (keyed && Math.abs(next - value) < keyStep) {
            target = Math.min(
              max,
              Math.max(0, value + Math.sign(next - value) * keyStep)
            );
          }

          setPosition(target);

          if (target >= max) {
            confirm();
          }
        }}
        onValueCommitted={(_next, details) => {
          // A drag that ends before the end goes back. Keys and screen readers leave the thumb
          // where it is.
          following.current = false;

          if (!done && details.reason === "drag") {
            setPosition(0);
          }
        }}
        {...props}
      >
        {/* Only the thumb takes a pointer, so pressing the track does not jump the thumb to the end. */}
        {/* A spring moves `--slide` after a drag. See `createGestureValue`. */}
        <BaseSlider.Control
          ref={control}
          className="@container pointer-events-none relative h-full w-full"
          // React passes custom properties through. `fromEntries` types them as plain style keys.
          style={Object.fromEntries([["--slide", String(initial.current)]])}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden rounded-full"
          >
            {/* The fill is as wide as the track, and slides in from the start so its round end stays
            behind the thumb. Only `translate` moves, so nothing is laid out again. */}
            <span
              className={cn(
                "absolute inset-0 rounded-full bg-(--slide-fill)",
                "[translate:calc((var(--slide)-1)*(100%-var(--slide-thumb-w)))_0] rtl:[translate:calc((1-var(--slide))*(100%-var(--slide-thumb-w)))_0]"
              )}
            />
            <span
              className={cn(
                "absolute inset-0 flex items-center justify-center ps-(--slide-thumb-w) pe-4 text-center font-semibold",
                "text-muted-foreground group-data-done/slide:ps-4 group-data-done/slide:pe-(--slide-thumb-w) group-data-done/slide:text-(--slide-ink)",
                // The words fade out over the first 40% of the track.
                "opacity-[max(0,calc(1-var(--slide)*2.5))] group-data-done/slide:opacity-100",
                "ease-smooth transition-opacity duration-(--duration-release) group-data-dragging/slide:transition-none"
              )}
            >
              <span className="truncate">{done ? doneLabel : label}</span>
            </span>
          </span>
          <BaseSlider.Thumb
            aria-label={label}
            getAriaValueText={() => valueText}
            className={cn(
              "pointer-events-auto flex h-12 w-(--slide-thumb-w) cursor-grab touch-pan-y items-center justify-center rounded-full",
              "bg-(--slide-thumb) text-(--slide-thumb-ink)",
              // It floats on a soft shadow, and follows the finger 1:1 while dragged.
              "shadow-raised",
              "data-dragging:cursor-grabbing",
              "[--slide-x:calc((100cqw-100%)*var(--slide))] rtl:[--slide-x:calc((100%-100cqw)*var(--slide))]",
              "has-focus-visible:outline-ring has-focus-visible:outline-3 has-focus-visible:outline-offset-3",
              "group-data-disabled/slide:cursor-not-allowed group-data-done/slide:cursor-default"
            )}
            // Base UI places the thumb with `inset-inline-start`. Moving it with `translate` instead
            // keeps the way back free of layout.
            style={{
              insetInlineStart: 0,
              translate: "var(--slide-x) -50%",
            }}
          >
            {done && loading && <Spinner size="sm" aria-hidden="true" />}
            {done && !loading && <Check />}
            {!done && <Chevron />}
          </BaseSlider.Thumb>
        </BaseSlider.Control>
      </BaseSlider.Root>
    );
  }
);
