"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { useEffect, useId, useRef, useState } from "react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { buttonStyles } from "./button.tsx";
import type { ButtonStyleOptions } from "./button.tsx";

/* The gesture numbers. See docs/design/gestures.md. */

/**
 * How long people hold, in milliseconds. Three times the 500ms that phones wait for a long press,
 * so a tap or a long press never confirms by mistake, and short enough that the fill moves
 * steadily and people do not wonder if it works.
 */
const defaultDuration = 1500;

/** Ticks while holding, spread evenly: at a quarter, a half, and three quarters. */
const ticks = 3;

/*
 * The fill is the label color over the face, faint enough that the label keeps its contrast on
 * it. A ghost button has no face, so its fill is the soft primary tint.
 */
const fills = {
  default: "[--hold-fill:color-mix(in_oklch,currentColor,transparent_80%)]",
  ghost: "[--hold-fill:var(--primary-soft)]",
};

export type HoldButtonProps = Omit<
  ComponentProps<typeof BaseButton>,
  "className"
> &
  Omit<ButtonStyleOptions, "size"> & {
    className?: string;
    /** The size. The icon sizes are left out, because a hold button needs a label. */
    size?: "sm" | "md" | "lg";
    /** Called once, when people have held the button for the whole `duration`. */
    onConfirm?: () => void;
    /** How long people hold, in milliseconds. */
    duration?: number;
    /**
     * Whether the button is done, when you control it. Set it back to `false` to let people hold
     * again, for example after an error. Without it, the button stays done after it confirms.
     */
    done?: boolean;
    /** The description that screen readers read after the name. Translate it with the app. */
    holdLabel?: string;
    /** Plays ticks while holding and the success cue when done. Needs a FeedbackProvider. */
    cue?: boolean;
  };

const Check = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="animate-pop-in motion-reduce:animate-none"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/**
 * A button that people press and hold to confirm, for actions that are hard to undo, such as
 * "Hold to delete". A fill sweeps across while they hold. Letting go early springs it back.
 * Space and Enter hold it too. It looks and presses like `Button`.
 */
export const HoldButton = definePart(
  "HoldButton",
  ({
    className,
    variant = "primary",
    size = "md",
    block,
    duration = defaultDuration,
    onConfirm,
    done: doneProp,
    holdLabel: holdLabelProp,
    cue = true,
    disabled,
    children,
    "aria-describedby": describedBy,
    onBlur,
    onContextMenu,
    onKeyDown,
    onKeyUp,
    onPointerCancel,
    onPointerDown,
    onPointerLeave,
    onPointerUp,
    ...props
  }: HoldButtonProps) => {
    const { play } = useFeedback();
    const { messages } = useLocale();
    const holdLabel = holdLabelProp ?? messages.holdButton.hold;
    const [holding, setHolding] = useState(false);
    const [confirmed, setConfirmed] = useState(false);
    const done = doneProp ?? confirmed;
    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
    // The key that holds the button, so only its release lets go.
    const heldKey = useRef<string | null>(null);
    const onConfirmRef = useRef(onConfirm);
    const hintId = useId();

    useEffect(() => {
      onConfirmRef.current = onConfirm;
    }, [onConfirm]);

    const clearTimers = () => {
      for (const timer of timers.current) {
        clearTimeout(timer);
      }

      timers.current = [];
    };

    useEffect(
      () => () => {
        for (const timer of timers.current) {
          clearTimeout(timer);
        }
      },
      []
    );

    const start = () => {
      if (disabled === true || done || holding) {
        return false;
      }

      setHolding(true);

      for (let tick = 1; tick <= ticks; tick += 1) {
        timers.current.push(
          setTimeout(
            () => {
              if (cue) {
                play("tick");
              }
            },
            (duration * tick) / (ticks + 1)
          )
        );
      }

      timers.current.push(
        setTimeout(() => {
          timers.current = [];
          heldKey.current = null;
          setHolding(false);
          setConfirmed(true);

          if (cue) {
            play("success");
          }

          onConfirmRef.current?.();
        }, duration)
      );

      return true;
    };

    // Letting go early, or a cancelled pointer, springs the fill back.
    const stop = () => {
      heldKey.current = null;

      if (holding) {
        clearTimers();
        setHolding(false);
      }
    };

    return (
      <BaseButton
        className={cn(
          buttonStyles({ block, size, variant }),
          "group/hold isolate [-webkit-touch-callout:none]",
          variant === "ghost" ? fills.ghost : fills.default,
          done && "cursor-default",
          className
        )}
        disabled={disabled}
        data-holding={holding ? "" : undefined}
        data-pressed={holding ? "" : undefined}
        data-done={done ? "" : undefined}
        aria-describedby={
          [describedBy, done || disabled === true ? undefined : hintId]
            .filter(Boolean)
            .join(" ") || undefined
        }
        onPointerDown={(event) => {
          if (event.button === 0) {
            start();
          }

          onPointerDown?.(event);
        }}
        onPointerUp={(event) => {
          stop();
          onPointerUp?.(event);
        }}
        // A finger that starts a scroll cancels the pointer, so the hold ends.
        onPointerCancel={(event) => {
          stop();
          onPointerCancel?.(event);
        }}
        onPointerLeave={(event) => {
          stop();
          onPointerLeave?.(event);
        }}
        onKeyDown={(event) => {
          if (
            (event.key === " " || event.key === "Enter") &&
            !event.repeat &&
            heldKey.current === null &&
            start()
          ) {
            heldKey.current = event.key;
          } else if (event.key === "Escape" && holding) {
            event.stopPropagation();
            stop();
          }

          onKeyDown?.(event);
        }}
        onKeyUp={(event) => {
          if (event.key === heldKey.current) {
            stop();
          }

          onKeyUp?.(event);
        }}
        onBlur={(event) => {
          stop();
          onBlur?.(event);
        }}
        // A long press on a phone opens the context menu. The hold is not one.
        onContextMenu={(event) => {
          event.preventDefault();
          onContextMenu?.(event);
        }}
        {...props}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] group-data-disabled/hold:hidden"
        >
          {/* While holding, the fill sweeps at a steady speed for the whole duration, even with
          reduced motion, because it shows the progress. Letting go springs it back. */}
          <span
            className={cn(
              "absolute inset-0 origin-left scale-x-0 bg-(--hold-fill) rtl:origin-right",
              "ease-spring-soft transition-[scale] duration-(--duration-release)",
              "group-data-holding/hold:scale-x-100 group-data-holding/hold:ease-linear",
              "group-data-done/hold:scale-x-100"
            )}
            style={
              holding ? { transitionDuration: `${duration}ms` } : undefined
            }
          />
        </span>
        {done && <Check />}
        {children}
        <span id={hintId} hidden>
          {holdLabel}
        </span>
      </BaseButton>
    );
  }
);
