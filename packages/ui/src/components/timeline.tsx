"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { createContext, use, useMemo } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

const tones = {
  primary: {
    fill: "bg-primary text-primary-foreground [--timeline-edge:var(--primary-edge)]",
    soft: "bg-primary-soft text-primary-ink ring-primary",
    line: "bg-primary",
  },
  neutral: {
    fill: "bg-foreground text-background [--timeline-edge:var(--muted-foreground)]",
    soft: "bg-muted text-foreground ring-foreground",
    line: "bg-foreground",
  },
  success: {
    fill: "bg-success text-success-foreground [--timeline-edge:var(--success-edge)]",
    soft: "bg-success-soft text-success-ink ring-success",
    line: "bg-success",
  },
  warning: {
    fill: "bg-warning text-warning-foreground [--timeline-edge:var(--warning-edge)]",
    soft: "bg-warning-soft text-warning-ink ring-warning",
    line: "bg-warning",
  },
  info: {
    fill: "bg-info text-info-foreground [--timeline-edge:var(--info-edge)]",
    soft: "bg-info-soft text-info-ink ring-info",
    line: "bg-info",
  },
  destructive: {
    fill: "bg-destructive text-destructive-foreground [--timeline-edge:var(--destructive-edge)]",
    soft: "bg-destructive-soft text-destructive-ink ring-destructive",
    line: "bg-destructive",
  },
  xp: {
    fill: "bg-xp text-xp-foreground [--timeline-edge:var(--xp-edge)]",
    soft: "bg-xp-soft text-xp-ink ring-xp",
    line: "bg-xp",
  },
  streak: {
    fill: "bg-streak text-streak-foreground [--timeline-edge:var(--streak-edge)]",
    soft: "bg-streak-soft text-streak-ink ring-streak",
    line: "bg-streak",
  },
} as const;

export type TimelineTone = keyof typeof tones;

/**
 * `done` happened, `current` is happening now, and `upcoming` has not happened yet. Leave it out
 * for an event in a history, where every event is in the past.
 */
export type TimelineState = "done" | "current" | "upcoming";

interface TimelineItemContextValue {
  state: TimelineState | undefined;
  tone: TimelineTone;
}

const TimelineItemContext = createContext<TimelineItemContextValue>({
  state: undefined,
  tone: "primary",
});

const TimelineOrientationContext = createContext<"vertical" | "horizontal">(
  "vertical"
);

export type TimelineProps = useRender.ComponentProps<"ol"> & {
  /** `vertical` runs top to bottom. `horizontal` runs from the start side to the end side. */
  orientation?: "vertical" | "horizontal";
};

/**
 * Dated events in order, such as a learning history or the status of an order. It renders an
 * `ol`. For progress through the screens of a flow, use `Steps`.
 */
export const Timeline = definePart(
  "Timeline",
  ({
    orientation = "vertical",
    className,
    render,
    ...props
  }: TimelineProps) => {
    const element = useRender({
      defaultTagName: "ol",
      props: mergeProps<"ol">(
        {
          className: cn(
            "flex",
            orientation === "vertical" ? "flex-col" : "w-full flex-row",
            className
          ),
        },
        props
      ),
      render,
      state: { orientation },
    });

    return (
      <TimelineOrientationContext value={orientation}>
        {element}
      </TimelineOrientationContext>
    );
  }
);

export type TimelineItemProps = useRender.ComponentProps<"li"> & {
  state?: TimelineState;
  /** The color of the dot and of the line after it. */
  tone?: TimelineTone;
};

/** One event: a `TimelineDot` and a `TimelineContent`. It renders an `li`. */
export const TimelineItem = definePart(
  "TimelineItem",
  ({
    state,
    tone = "primary",
    className,
    render,
    children,
    ...props
  }: TimelineItemProps) => {
    const orientation = use(TimelineOrientationContext);
    const vertical = orientation === "vertical";
    // The line after a dot is in color once the event is over, and gray before.
    const lineDone = state === undefined || state === "done";
    const context = useMemo(() => ({ state, tone }), [state, tone]);

    const element = useRender({
      defaultTagName: "li",
      props: mergeProps<"li">(
        {
          children: (
            <>
              <span
                aria-hidden="true"
                data-slot="timeline-line"
                className={cn(
                  "absolute rounded-full",
                  vertical
                    ? "start-[calc(var(--timeline-dot)/2-2px)] top-[calc(var(--timeline-dot)+0.375rem)] bottom-1.5 w-1"
                    : "start-[calc(var(--timeline-dot)+0.375rem)] end-1.5 top-[calc(var(--timeline-dot)/2-2px)] h-1",
                  lineDone ? tones[tone].line : "bg-border"
                )}
              />
              {children}
            </>
          ),
          className: cn(
            "relative flex min-w-0 gap-3 [--timeline-dot:2rem]",
            "[&:last-child>[data-slot=timeline-line]]:hidden",
            vertical ? "pb-6 last:pb-0" : "flex-1 flex-col pe-3 last:pe-0",
            className
          ),
        },
        props
      ),
      render,
      state: { state },
    });

    return <TimelineItemContext value={context}>{element}</TimelineItemContext>;
  }
);

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
    <path
      d="m3.5 8.5 3 3 6-7"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export type TimelineDotProps = useRender.ComponentProps<"span"> & {
  /** What screen readers hear in the dot. The default follows the item's `state`, such as "Done". */
  label?: string;
};

/**
 * The round marker of an event. Put an icon inside, or leave it empty: an event that is done gets
 * a check. It tells screen readers the state of the event.
 */
export const TimelineDot = definePart(
  "TimelineDot",
  ({ label, className, render, children, ...props }: TimelineDotProps) => {
    const { state, tone } = use(TimelineItemContext);
    const { messages } = useLocale();

    const name =
      label ?? (state === undefined ? undefined : messages.timeline[state]);

    let glyph = children;

    if (glyph === undefined) {
      if (state === "done") {
        glyph = <Check />;
      } else if (state !== "upcoming") {
        glyph = <span className="size-2.5 rounded-full bg-current" />;
      }
    }

    return useRender({
      defaultTagName: "span",
      props: mergeProps<"span">(
        {
          children: (
            <>
              <span
                aria-hidden="true"
                className="flex items-center justify-center"
              >
                {glyph}
              </span>
              {name === undefined ? null : (
                <span className="sr-only">{name}</span>
              )}
            </>
          ),
          className: cn(
            "relative z-10 flex size-(--timeline-dot) shrink-0 items-center justify-center rounded-full text-sm font-semibold [&_svg]:size-4",
            state === "current" &&
              cn(
                "ring-3 ring-offset-2 ring-offset-[var(--timeline-ring,var(--background))]",
                tones[tone].soft
              ),
            state === "upcoming" &&
              "bg-muted text-muted-foreground shadow-[inset_0_0_0_2px_var(--input)]",
            (state === undefined || state === "done") &&
              cn("shadow-raised", tones[tone].fill),
            className
          ),
        },
        props
      ),
      render,
    });
  }
);

export type TimelineContentProps = useRender.ComponentProps<"div">;

/** The text of an event: a `TimelineTime`, a `TimelineTitle`, and a `TimelineDescription`. */
export const TimelineContent = definePart(
  "TimelineContent",
  ({ className, render, ...props }: TimelineContentProps) => {
    const { state } = use(TimelineItemContext);
    const vertical = use(TimelineOrientationContext) === "vertical";

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "flex min-w-0 flex-col gap-0.5",
            vertical && "min-h-(--timeline-dot) flex-1 justify-center pt-1",
            state === "upcoming" && "text-muted-foreground",
            className
          ),
        },
        props
      ),
      render,
    });
  }
);

export type TimelineTimeProps = useRender.ComponentProps<"time">;

/**
 * The date or time of an event. It renders a `time`. Pass `dateTime` in a machine format, such as
 * `"2026-12-09"`, and the text people read as children.
 */
export const TimelineTime = definePart(
  "TimelineTime",
  ({ className, render, ...props }: TimelineTimeProps) =>
    useRender({
      defaultTagName: "time",
      props: mergeProps<"time">(
        {
          className: cn(
            "text-muted-foreground text-xs font-semibold tabular-nums",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type TimelineTitleProps = useRender.ComponentProps<"p">;

/** The name of an event. It is a `p`. Pass `render={<h3 />}` when events are sections of a page. */
export const TimelineTitle = definePart(
  "TimelineTitle",
  ({ className, render, ...props }: TimelineTitleProps) =>
    useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "font-display leading-snug font-semibold text-balance",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type TimelineDescriptionProps = useRender.ComponentProps<"p">;

/** More about an event, in quiet text. */
export const TimelineDescription = definePart(
  "TimelineDescription",
  ({ className, render, ...props }: TimelineDescriptionProps) =>
    useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "text-muted-foreground text-sm font-medium text-pretty",
            className
          ),
        },
        props
      ),
      render,
    })
);
