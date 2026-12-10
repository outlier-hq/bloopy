"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

export type SkeletonProps = useRender.ComponentProps<"div">;

/**
 * A soft block that stands in for content while it loads. It breathes with opacity only, and it
 * stays still with reduced motion. Size and shape it with classes, such as `h-4 w-32 rounded-full`
 * for a line of text or `size-12 rounded-full` for an avatar.
 *
 * Screen readers skip it. Mark the region that loads with `aria-busy`, and put a `Spinner` or a
 * visually hidden status message in it.
 */
export const Skeleton = definePart(
  "Skeleton",
  ({ className, render, ...props }: SkeletonProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-hidden": true,
          className: cn(
            "animate-breathe rounded-lg bg-[color-mix(in_oklch,var(--muted),var(--foreground)_7%)] motion-reduce:animate-none",
            className
          ),
        },
        props
      ),
      render,
    })
);
