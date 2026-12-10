"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

export type CheckboxProps = Omit<
  ComponentProps<typeof BaseCheckbox.Root>,
  "className"
> & {
  className?: string;
  /** Plays the toggle sound when the checkbox changes. Needs a FeedbackProvider. */
  cue?: boolean;
};

/** A chunky checkbox. The check mark pops in with a spring. */
export const Checkbox = definePart(
  "Checkbox",
  ({ className, cue = true, onCheckedChange, ...props }: CheckboxProps) => {
    const { play } = useFeedback();
    const pressProps = usePress(false);

    return (
      <BaseCheckbox.Root
        className={cn(
          "chunky focus-ring hit-area border-input bg-card text-primary-foreground relative inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[0.6rem] border-2",
          "[--chunky-shadow:none]",
          "data-checked:bg-primary data-checked:border-transparent",
          "data-indeterminate:bg-primary data-indeterminate:border-transparent",
          "data-disabled:bg-muted data-disabled:cursor-not-allowed data-disabled:opacity-60",
          "data-invalid:border-destructive",
          className
        )}
        onCheckedChange={(checked, details) => {
          if (cue) {
            play(checked ? "toggle-on" : "toggle-off");
          }

          onCheckedChange?.(checked, details);
        }}
        {...mergeProps(pressProps, props)}
      >
        <BaseCheckbox.Indicator
          className="ease-spring flex transition-[scale,opacity] duration-(--duration-release) data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
          render={(indicatorProps, state) => (
            <span {...indicatorProps}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4.5"
                aria-hidden="true"
              >
                {state.indeterminate ? (
                  <path d="M6 12h12" />
                ) : (
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                )}
              </svg>
            </span>
          )}
        />
      </BaseCheckbox.Root>
    );
  }
);
