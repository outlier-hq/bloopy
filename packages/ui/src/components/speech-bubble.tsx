"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

export type SpeechBubbleSide = "start" | "end" | "bottom";

export type SpeechBubbleTone = "neutral" | "primary";

const tones: Record<SpeechBubbleTone, string> = {
  neutral:
    "bg-card text-card-foreground [--bubble:var(--card)] [--bubble-edge:var(--border)]",
  primary:
    "bg-primary-soft text-primary-ink [--bubble:var(--primary-soft)] [--bubble-edge:color-mix(in_oklch,var(--primary-soft),var(--primary)_35%)]",
};

/*
 * The tail is drawn for a speaker at the start, then mirrored. The fill covers the bubble's border
 * where the two meet, and the stroke carries the border around the tail.
 */
const tails: Record<
  SpeechBubbleSide,
  { className: string; viewBox: string; fill: string; stroke: string }
> = {
  bottom: {
    className: "start-6 -bottom-3 h-3.5 w-5 rtl:-scale-x-100",
    fill: "M19 0 L19 3 C12 4.5 6.5 8 2.5 13 C1.5 8 2.5 4.5 5 3 L5 0 Z",
    stroke: "M19 3 C12 4.5 6.5 8 2.5 13 C1.5 8 2.5 4.5 5 3",
    viewBox: "0 0 20 14",
  },
  end: {
    className: "-end-3 bottom-3 h-5 w-3.5 -scale-x-100 rtl:scale-x-100",
    fill: "M14 1 L11 1 C9.5 8 6 13.5 1 17.5 C6 18.5 9.5 17.5 11 15 L14 15 Z",
    stroke: "M11 1 C9.5 8 6 13.5 1 17.5 C6 18.5 9.5 17.5 11 15",
    viewBox: "0 0 14 20",
  },
  start: {
    className: "-start-3 bottom-3 h-5 w-3.5 rtl:-scale-x-100",
    fill: "M14 1 L11 1 C9.5 8 6 13.5 1 17.5 C6 18.5 9.5 17.5 11 15 L14 15 Z",
    stroke: "M11 1 C9.5 8 6 13.5 1 17.5 C6 18.5 9.5 17.5 11 15",
    viewBox: "0 0 14 20",
  },
};

export type SpeechBubbleProps = useRender.ComponentProps<"div"> & {
  /**
   * Where the speaker is, so the tail points at them. `start` and `end` are logical sides: they
   * swap in a right-to-left layout. `bottom` is for a speaker under the bubble.
   */
  side?: SpeechBubbleSide;
  /** `neutral` is a white card. `primary` is a soft grape tint, for a tip or a hint. */
  tone?: SpeechBubbleTone;
};

/**
 * What Bloop, or a tutor, says: a round bubble with a tail that points at the speaker. Put it
 * next to a `Mascot` or an `Avatar`. It is a plain `div`, so screen readers read its text in place.
 */
export const SpeechBubble = definePart(
  "SpeechBubble",
  ({
    side = "start",
    tone = "neutral",
    className,
    children,
    render,
    ...props
  }: SpeechBubbleProps) => {
    const tail = tails[side];

    const content = (
      <>
        {children}
        <svg
          aria-hidden="true"
          viewBox={tail.viewBox}
          className={cn(
            "pointer-events-none absolute overflow-visible",
            tail.className
          )}
        >
          <path d={tail.fill} fill="var(--bubble)" />
          <path
            d={tail.stroke}
            fill="none"
            stroke="var(--bubble-edge)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </>
    );

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: content,
          className: cn(
            "chunky-static font-display relative w-fit max-w-full min-w-0 rounded-xl border-2 border-(--bubble-edge) px-4 py-3 text-lg leading-snug font-medium text-pretty",
            tones[tone],
            className
          ),
        },
        props
      ),
      render,
      // Sets `data-side`.
      state: { side },
    });
  }
);
