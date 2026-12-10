"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

const sizes = {
  sm: { dot: "size-1.5", gap: "gap-1" },
  md: { dot: "size-2.5", gap: "gap-1.5" },
  lg: { dot: "size-4", gap: "gap-2" },
} as const;

/* Each dot starts a little after the one before it, so they hop in a wave. */
const delays = [
  "[--animate-delay:0ms]",
  "[--animate-delay:160ms]",
  "[--animate-delay:320ms]",
];

export type SpinnerProps = Omit<
  useRender.ComponentProps<"output">,
  "children"
> & {
  size?: keyof typeof sizes;
  /** What is loading, for screen readers. */
  label?: string;
};

/**
 * Three candy dots that hop in turn while something loads. They take the text color, so set it
 * with a class such as `text-primary-ink`. With reduced motion, the dots stay in place and fade in turn.
 *
 * It renders an `output`, which has the `status` role, so screen readers read the label without
 * moving focus.
 */
export const Spinner = definePart(
  "Spinner",
  ({ className, size = "md", label, render, ...props }: SpinnerProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "output",
      props: mergeProps<"output">(
        {
          children: (
            <>
              {delays.map((delay) => (
                <span
                  key={delay}
                  aria-hidden="true"
                  className={cn(
                    "animate-hop motion-reduce:animate-breathe shrink-0 rounded-full bg-current",
                    sizes[size].dot,
                    delay
                  )}
                />
              ))}
              <span className="sr-only">{label ?? messages.spinner.label}</span>
            </>
          ),
          className: cn("inline-flex items-center", sizes[size].gap, className),
        },
        props
      ),
      render,
    });
  }
);
