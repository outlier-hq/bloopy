"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

export type KbdProps = useRender.ComponentProps<"kbd">;

/**
 * One key on a keyboard, such as `Esc` or `K`. It looks like a small raised key.
 * Put a symbol, such as ⌘, next to a hidden name, so screen readers say "Command".
 */
export const Kbd = definePart(
  "Kbd",
  ({ className, render, ...props }: KbdProps) =>
    useRender({
      defaultTagName: "kbd",
      props: mergeProps<"kbd">(
        {
          className: cn(
            "chunky-static bg-card text-muted-foreground inline-flex h-6 min-w-6 shrink-0 items-center justify-center gap-1 rounded-md border-2 border-transparent px-1.5 font-sans text-xs leading-none font-semibold whitespace-nowrap select-none",
            "[&_svg]:size-3.5 [&_svg]:shrink-0",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type KbdGroupProps = useRender.ComponentProps<"kbd">;

/** Keys pressed together, such as Ctrl K. Put a `Kbd` in it for each key. */
export const KbdGroup = definePart(
  "KbdGroup",
  ({ className, render, ...props }: KbdGroupProps) =>
    useRender({
      defaultTagName: "kbd",
      props: mergeProps<"kbd">(
        {
          className: cn(
            "text-muted-foreground inline-flex shrink-0 items-center gap-1 font-sans text-xs font-semibold",
            className
          ),
        },
        props
      ),
      render,
    })
);
