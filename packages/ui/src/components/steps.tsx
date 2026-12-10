"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

export type StepsProps = Omit<useRender.ComponentProps<"ol">, "children"> & {
  /** The number of steps. */
  count: number;
  /** The current step, counted from 1. */
  step: number;
  /** `segments` is a row of bars that fill up. `dots` is a row of dots where the current one grows. */
  variant?: "segments" | "dots";
  /** A name for each step, for screen readers. Without it, each step is "Step 1 of 4", in the language of the `LocaleProvider`. */
  labels?: string[];
};

/**
 * Progress through a short flow, such as onboarding: step 2 of 4. Each step that is done fills
 * with a spring, and the current step stands out. It renders an `ol`, and the current step has
 * `aria-current="step"`.
 */
export const Steps = definePart(
  "Steps",
  ({
    count,
    step,
    variant = "segments",
    labels,
    className,
    render,
    ...props
  }: StepsProps) => {
    const current = Math.min(Math.max(Math.round(step), 1), count);
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "ol",
      props: mergeProps<"ol">(
        {
          children: (
            <>
              {Array.from({ length: count }, (_, index) => {
                const number = index + 1;
                const done = number < current;
                const isCurrent = number === current;
                let status = "upcoming";

                if (done) {
                  status = "done";
                } else if (isCurrent) {
                  status = "current";
                }

                const name =
                  labels?.[index] ?? messages.steps.step(number, count);

                return (
                  <li
                    key={number}
                    aria-current={isCurrent ? "step" : undefined}
                    data-status={status}
                    className={
                      variant === "segments"
                        ? cn(
                            "bg-border relative h-3 min-w-0 flex-1 overflow-hidden rounded-full",
                            "ease-spring transition-[scale] duration-(--duration-release)",
                            isCurrent && "scale-y-125"
                          )
                        : cn(
                            "size-3 shrink-0 rounded-full",
                            "ease-spring transition-[scale,background-color] duration-(--duration-release)",
                            done || isCurrent
                              ? "bg-primary"
                              : "bg-muted shadow-[inset_0_0_0_2px_var(--input)]",
                            isCurrent && "ring-primary-soft scale-150 ring-2"
                          )
                    }
                  >
                    {variant === "segments" ? (
                      /*
                       * The fill is as wide as the segment, plus 1rem hidden at the start. It slides in
                       * with `translate`. The hidden 1rem keeps a gap from
                       * opening if a theme's curve overshoots. In right-to-left
                       * text it slides in from the right.
                       */
                      <span
                        aria-hidden="true"
                        className={cn(
                          "bg-primary absolute inset-y-0 -start-4 w-[calc(100%+1rem)] rounded-full",
                          "ease-spring-soft transition-[translate] duration-(--duration-fill)",
                          done || isCurrent
                            ? "translate-x-0"
                            : "-translate-x-full rtl:translate-x-full"
                        )}
                      />
                    ) : null}
                    <span className="sr-only">
                      {name}
                      {done ? messages.steps.done : ""}
                    </span>
                  </li>
                );
              })}
            </>
          ),
          className: cn(
            "flex items-center",
            variant === "segments" ? "w-full gap-2" : "gap-3",
            className
          ),
        },
        props
      ),
      render,
    });
  }
);
