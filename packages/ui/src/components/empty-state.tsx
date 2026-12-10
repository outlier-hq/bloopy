"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";
import { Mascot } from "./mascot.tsx";
import type { MascotColor, MascotMood } from "./mascot.tsx";

/**
 * The screen for a list or a page with nothing in it yet. It shows Bloop, says what is missing,
 * and offers the next step. Compose it from `EmptyStateArt`, `EmptyStateTitle`,
 * `EmptyStateDescription`, and `EmptyStateActions`.
 */
export const EmptyState = definePart(
  "EmptyState",
  ({ className, render, ...props }: useRender.ComponentProps<"div">) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "flex w-full flex-col items-center gap-3 px-6 py-10 text-center",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type EmptyStateArtProps = useRender.ComponentProps<"div"> & {
  /** The mood of the default mascot. Sleepy fits "nothing here yet". Sad fits an error. */
  mood?: MascotMood;
  /** The color of the default mascot. */
  color?: MascotColor;
};

/**
 * The art at the top. It shows a floating Bloop by default. Pass children to replace it with
 * your own picture or icon.
 */
export const EmptyStateArt = definePart(
  "EmptyStateArt",
  ({
    mood = "sleepy",
    color = "grape",
    className,
    children,
    render,
    ...props
  }: EmptyStateArtProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: children ?? (
            <Mascot mood={mood} color={color} animated className="size-28" />
          ),
          className: cn("mb-2 flex items-center justify-center", className),
        },
        props
      ),
      render,
    })
);

export const EmptyStateTitle = definePart(
  "EmptyStateTitle",
  ({ className, render, ...props }: useRender.ComponentProps<"h3">) =>
    useRender({
      defaultTagName: "h3",
      props: mergeProps<"h3">(
        {
          className: cn(
            "font-display text-2xl leading-tight font-semibold text-balance",
            className
          ),
        },
        props
      ),
      render,
    })
);

export const EmptyStateDescription = definePart(
  "EmptyStateDescription",
  ({ className, render, ...props }: useRender.ComponentProps<"p">) =>
    useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "text-muted-foreground max-w-sm text-base font-medium text-pretty",
            className
          ),
        },
        props
      ),
      render,
    })
);

/** Holds the next step, usually one `Button`. On phones the buttons stack and fill the width. */
export const EmptyStateActions = definePart(
  "EmptyStateActions",
  ({ className, render, ...props }: useRender.ComponentProps<"div">) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "mt-3 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center",
            className
          ),
        },
        props
      ),
      render,
    })
);
