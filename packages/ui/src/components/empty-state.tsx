import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { Mascot } from "./mascot.tsx";
import type { MascotColor, MascotMood } from "./mascot.tsx";

/**
 * The screen for a list or a page with nothing in it yet. It shows Bloop, says what is missing,
 * and offers the next step. Compose it from `EmptyStateArt`, `EmptyStateTitle`,
 * `EmptyStateDescription`, and `EmptyStateActions`.
 */
export const EmptyState = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    className={cn(
      "flex w-full flex-col items-center gap-3 px-6 py-10 text-center",
      className
    )}
    {...props}
  />
);

export type EmptyStateArtProps = ComponentProps<"div"> & {
  /** The mood of the default mascot. Sleepy fits "nothing here yet". Sad fits an error. */
  mood?: MascotMood;
  /** The color of the default mascot. */
  color?: MascotColor;
};

/**
 * The art at the top. It shows a floating Bloop by default. Pass children to replace it with
 * your own picture or icon.
 */
export const EmptyStateArt = ({
  mood = "sleepy",
  color = "grape",
  className,
  children,
  ...props
}: EmptyStateArtProps) => (
  <div
    className={cn("mb-2 flex items-center justify-center", className)}
    {...props}
  >
    {children ?? (
      <Mascot mood={mood} color={color} animated className="size-28" />
    )}
  </div>
);

export const EmptyStateTitle = ({
  className,
  children,
  ...props
}: ComponentProps<"h3">) => (
  <h3
    className={cn(
      "font-display text-2xl leading-tight font-semibold text-balance",
      className
    )}
    {...props}
  >
    {children}
  </h3>
);

export const EmptyStateDescription = ({
  className,
  ...props
}: ComponentProps<"p">) => (
  <p
    className={cn(
      "text-muted-foreground max-w-sm text-base font-semibold text-pretty",
      className
    )}
    {...props}
  />
);

/** Holds the next step, usually one `Button`. On phones the buttons stack and fill the width. */
export const EmptyStateActions = ({
  className,
  ...props
}: ComponentProps<"div">) => (
  <div
    className={cn(
      "mt-3 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center",
      className
    )}
    {...props}
  />
);
