"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { createContext, use } from "react";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";
import { Mascot } from "./mascot.tsx";
import type { MascotColor, MascotMood, MascotProps } from "./mascot.tsx";

export type AlertTone = "info" | "success" | "warning" | "destructive";

const tones: Record<
  AlertTone,
  {
    surface: string;
    title: string;
    bubble: string;
    icon: ReactNode;
    mood: MascotMood;
    color: MascotColor;
  }
> = {
  destructive: {
    bubble: "bg-destructive text-destructive-foreground",
    color: "grape",
    icon: <path d="M7.5 7.5l9 9M16.5 7.5l-9 9" />,
    mood: "sad",
    surface: "bg-destructive-soft border-destructive-edge/35",
    title: "text-destructive-ink",
  },
  info: {
    bubble: "bg-info text-info-foreground",
    color: "sky",
    icon: <path d="M12 11v6m0-10h.01" />,
    mood: "happy",
    surface: "bg-info-soft border-info-edge/35",
    title: "text-info-ink",
  },
  success: {
    bubble: "bg-success text-success-foreground",
    color: "mint",
    icon: <path d="m6 12.5 4 4L18 8" />,
    mood: "cheer",
    surface: "bg-success-soft border-success-edge/35",
    title: "text-success-ink",
  },
  warning: {
    bubble: "bg-warning text-warning-foreground",
    color: "tangerine",
    icon: <path d="M12 7v6m0 4h.01" />,
    mood: "wow",
    surface: "bg-warning-soft border-warning-edge/45",
    title: "text-warning-ink",
  },
};

const AlertContext = createContext<AlertTone>("info");

export type AlertProps = useRender.ComponentProps<"div"> & {
  /** The color, and so what the alert means. */
  tone?: AlertTone;
};

/**
 * A message inside a screen, such as "You are offline" or "No hearts left". Compose it from
 * `AlertIcon` or `AlertMascot`, `AlertContent` with `AlertTitle` and `AlertDescription`, and
 * `AlertAction`.
 *
 * It has no role, so screen readers read it in place. When it appears in response to something,
 * such as the connection dropping, pass `role="status"`, or `role="alert"` when people must act
 * at once.
 */
export const Alert = definePart(
  "Alert",
  ({ className, tone = "info", render, ...props }: AlertProps) => {
    const element = useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "chunky-static text-foreground flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-3 rounded-[calc(var(--radius-lg)+0.75rem)] border-2 p-4",
            tones[tone].surface,
            className
          ),
        },
        props
      ),
      render,
      // Sets `data-tone`.
      state: { tone },
    });

    return <AlertContext value={tone}>{element}</AlertContext>;
  }
);

export type AlertIconProps = useRender.ComponentProps<"span">;

/**
 * A round candy bubble with an icon in the tone's color. It shows an icon that fits the tone by
 * default. Pass an `svg` as children to use your own. Screen readers skip it.
 */
export const AlertIcon = definePart(
  "AlertIcon",
  ({ className, children, render, ...props }: AlertIconProps) => {
    const tone = use(AlertContext);

    return useRender({
      defaultTagName: "span",
      props: mergeProps<"span">(
        {
          "aria-hidden": true,
          children: children ?? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {tones[tone].icon}
            </svg>
          ),
          className: cn(
            "flex size-10 shrink-0 items-center justify-center self-start rounded-full [&_svg]:size-5",
            tones[tone].bubble,
            className
          ),
        },
        props
      ),
      render,
    });
  }
);

export type AlertMascotProps = MascotProps;

/**
 * Bloop, in a mood and a color that fit the tone: sad for destructive, wow for a warning, a cheer for
 * success. Pass `mood` and `color` to change them. It is decoration unless you pass `label`.
 */
export const AlertMascot = definePart(
  "AlertMascot",
  ({ className, mood, color, ...props }: AlertMascotProps) => {
    const tone = use(AlertContext);

    return (
      <Mascot
        mood={mood ?? tones[tone].mood}
        color={color ?? tones[tone].color}
        className={cn("size-14 shrink-0 self-start", className)}
        {...props}
      />
    );
  }
);

export type AlertContentProps = useRender.ComponentProps<"div">;

/** Holds the title and the description. It takes the space left in the row. */
export const AlertContent = definePart(
  "AlertContent",
  ({ className, render, ...props }: AlertContentProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "flex min-w-[min(12rem,100%)] flex-1 flex-col gap-0.5",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type AlertTitleProps = useRender.ComponentProps<"p">;

/** The short headline, in the tone's ink. */
export const AlertTitle = definePart(
  "AlertTitle",
  ({ className, render, ...props }: AlertTitleProps) => {
    const tone = use(AlertContext);

    return useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "font-display text-lg leading-tight font-semibold text-balance",
            tones[tone].title,
            className
          ),
        },
        props
      ),
      render,
    });
  }
);

export type AlertDescriptionProps = useRender.ComponentProps<"p">;

/** One or two sentences: what happened and what to do next. */
export const AlertDescription = definePart(
  "AlertDescription",
  ({ className, render, ...props }: AlertDescriptionProps) =>
    useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        { className: cn("text-sm font-medium text-pretty", className) },
        props
      ),
      render,
    })
);

export type AlertActionProps = useRender.ComponentProps<"div">;

/**
 * Holds one or two small buttons, such as "Retry". It sits at the end of the row, and wraps
 * under the text when the alert is narrow.
 */
export const AlertAction = definePart(
  "AlertAction",
  ({ className, render, ...props }: AlertActionProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn("ms-auto flex shrink-0 items-center gap-2", className),
        },
        props
      ),
      render,
    })
);
