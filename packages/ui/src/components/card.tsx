"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

/**
 * A raised surface that groups related content. It floats on a soft shadow but does not press. It
 * is a `div`. Pass `render={<a href="/lesson" />}` for a card that is a link.
 */
export const Card = definePart(
  "Card",
  ({ className, render, ...props }: useRender.ComponentProps<"div">) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            // The corner radius is the radius of the controls inside plus the padding, so the corners nest.
            "chunky-static bg-card text-card-foreground flex flex-col gap-4 rounded-[calc(var(--radius-lg)+1.25rem)] border-2 border-transparent p-5",
            className
          ),
        },
        props
      ),
      render,
    })
);

export const CardHeader = definePart(
  "CardHeader",
  ({ className, render, ...props }: useRender.ComponentProps<"div">) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        { className: cn("flex flex-col gap-1", className) },
        props
      ),
      render,
    })
);

export const CardTitle = definePart(
  "CardTitle",
  ({ className, render, ...props }: useRender.ComponentProps<"h3">) =>
    useRender({
      defaultTagName: "h3",
      props: mergeProps<"h3">(
        {
          className: cn(
            "font-display text-xl leading-tight font-semibold text-balance",
            className
          ),
        },
        props
      ),
      render,
    })
);

export const CardDescription = definePart(
  "CardDescription",
  ({ className, render, ...props }: useRender.ComponentProps<"p">) =>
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

export const CardContent = definePart(
  "CardContent",
  ({ className, render, ...props }: useRender.ComponentProps<"div">) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        { className: cn("flex flex-col gap-3", className) },
        props
      ),
      render,
    })
);

export const CardFooter = definePart(
  "CardFooter",
  ({ className, render, ...props }: useRender.ComponentProps<"div">) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        { className: cn("flex items-center gap-3", className) },
        props
      ),
      render,
    })
);
