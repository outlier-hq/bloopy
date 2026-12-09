import { createContext, use } from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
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
    surface:
      "bg-destructive-soft border-destructive-edge/35 [--chunky-edge:color-mix(in_oklch,var(--destructive-edge)_35%,transparent)]",
    title: "text-destructive-ink",
  },
  info: {
    bubble: "bg-info text-info-foreground",
    color: "sky",
    icon: <path d="M12 11v6m0-10h.01" />,
    mood: "happy",
    surface:
      "bg-info-soft border-info-edge/35 [--chunky-edge:color-mix(in_oklch,var(--info-edge)_35%,transparent)]",
    title: "text-info-ink",
  },
  success: {
    bubble: "bg-success text-success-foreground",
    color: "mint",
    icon: <path d="m6 12.5 4 4L18 8" />,
    mood: "cheer",
    surface:
      "bg-success-soft border-success-edge/35 [--chunky-edge:color-mix(in_oklch,var(--success-edge)_35%,transparent)]",
    title: "text-success-ink",
  },
  warning: {
    bubble: "bg-warning text-warning-foreground",
    color: "tangerine",
    icon: <path d="M12 7v6m0 4h.01" />,
    mood: "wow",
    surface:
      "bg-warning-soft border-warning-edge/45 [--chunky-edge:color-mix(in_oklch,var(--warning-edge)_45%,transparent)]",
    title: "text-warning-ink",
  },
};

const AlertContext = createContext<AlertTone>("info");

export type AlertProps = ComponentProps<"div"> & {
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
export const Alert = ({ className, tone = "info", ...props }: AlertProps) => (
  <AlertContext value={tone}>
    <div
      data-tone={tone}
      className={cn(
        "chunky-static text-foreground flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-3 rounded-[calc(var(--radius-lg)+0.75rem)] border-2 p-4",
        tones[tone].surface,
        className
      )}
      {...props}
    />
  </AlertContext>
);

export type AlertIconProps = ComponentProps<"span">;

/**
 * A round candy bubble with an icon in the tone's color. It shows an icon that fits the tone by
 * default. Pass an `svg` as children to use your own. Screen readers skip it.
 */
export const AlertIcon = ({
  className,
  children,
  ...props
}: AlertIconProps) => {
  const tone = use(AlertContext);

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-10 shrink-0 items-center justify-center self-start rounded-full shadow-[inset_0_2px_0_0_var(--shine)] [&_svg]:size-5",
        tones[tone].bubble,
        className
      )}
      {...props}
    >
      {children ?? (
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
      )}
    </span>
  );
};

export type AlertMascotProps = MascotProps;

/**
 * Bloop, in a mood and a color that fit the tone: sad for destructive, wow for a warning, a cheer for
 * success. Pass `mood` and `color` to change them. It is decoration unless you pass `label`.
 */
export const AlertMascot = ({
  className,
  mood,
  color,
  ...props
}: AlertMascotProps) => {
  const tone = use(AlertContext);

  return (
    <Mascot
      mood={mood ?? tones[tone].mood}
      color={color ?? tones[tone].color}
      className={cn("size-14 shrink-0 self-start", className)}
      {...props}
    />
  );
};

export type AlertContentProps = ComponentProps<"div">;

/** Holds the title and the description. It takes the space left in the row. */
export const AlertContent = ({ className, ...props }: AlertContentProps) => (
  <div
    className={cn(
      "flex min-w-[min(12rem,100%)] flex-1 flex-col gap-0.5",
      className
    )}
    {...props}
  />
);

export type AlertTitleProps = ComponentProps<"p">;

/** The short headline, in the tone's ink. */
export const AlertTitle = ({ className, ...props }: AlertTitleProps) => {
  const tone = use(AlertContext);

  return (
    <p
      className={cn(
        "font-display text-lg leading-tight font-semibold text-balance",
        tones[tone].title,
        className
      )}
      {...props}
    />
  );
};

export type AlertDescriptionProps = ComponentProps<"p">;

/** One or two sentences: what happened and what to do next. */
export const AlertDescription = ({
  className,
  ...props
}: AlertDescriptionProps) => (
  <p
    className={cn("text-sm font-semibold text-pretty", className)}
    {...props}
  />
);

export type AlertActionProps = ComponentProps<"div">;

/**
 * Holds one or two small buttons, such as "Retry". It sits at the end of the row, and wraps
 * under the text when the alert is narrow.
 */
export const AlertAction = ({ className, ...props }: AlertActionProps) => (
  <div
    className={cn("ms-auto flex shrink-0 items-center gap-2", className)}
    {...props}
  />
);
