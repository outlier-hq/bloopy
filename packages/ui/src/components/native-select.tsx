"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";

export type NativeSelectProps = Omit<
  ComponentProps<"select">,
  "multiple" | "size"
> & {
  /** Classes for the wrapper around the select and its chevron. */
  className?: string;
  /** Classes for the `select` element itself. */
  selectClassName?: string;
  /** Plays a pop when the value changes. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * The browser's own `select`, in the same soft well as `SelectTrigger`, with a chunky chevron.
 * Phones open their own picker: a wheel on iOS and a sheet on Android. Inside a `Field`, it takes
 * the field's name, label, and validation. Put `NativeSelectOption`s in it, and group them with
 * `NativeSelectOptGroup`.
 */
export const NativeSelect = ({
  className,
  selectClassName,
  cue = true,
  onChange,
  disabled,
  ...props
}: NativeSelectProps) => {
  const { play } = useFeedback();

  return (
    <div
      data-slot="native-select"
      className={cn(
        "group/native-select text-foreground relative w-full min-w-0",
        className
      )}
    >
      <BaseField.Control
        disabled={disabled}
        render={
          <select
            className={cn(
              "border-input bg-card text-foreground h-12 w-full min-w-0 cursor-pointer appearance-none truncate rounded-lg border-2 ps-4 pe-12 text-base font-semibold",
              "shadow-[inset_0_3px_0_0_var(--muted)] transition-[border-color,box-shadow,background-color] duration-150 [-webkit-tap-highlight-color:transparent]",
              "hover:border-[color-mix(in_oklch,var(--input),var(--primary)_35%)]",
              "focus-visible:border-primary outline-none focus-visible:shadow-[inset_0_3px_0_0_var(--muted),0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
              // An empty first option, such as "Pick a language", reads as a placeholder.
              "has-[option[value='']:checked]:text-muted-foreground",
              "data-invalid:border-destructive data-invalid:bg-destructive-soft",
              "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:hover:border-input data-disabled:cursor-not-allowed",
              selectClassName
            )}
            onChange={(event) => {
              if (cue) {
                play("pop");
              }

              onChange?.(event);
            }}
            {...props}
          />
        }
      />
      <span
        aria-hidden="true"
        className={cn(
          "bg-primary-soft text-primary-ink pointer-events-none absolute end-2 top-2 flex size-8 items-center justify-center rounded-full",
          "shadow-[0_var(--press-depth-sm)_0_0_color-mix(in_oklch,var(--primary-soft),var(--primary)_30%)]",
          "ease-spring transition-[translate,box-shadow] duration-(--duration-release)",
          // The chevron sinks while a pointer holds the select down.
          "group-has-[select:active]/native-select:duration-(--duration-press) group-has-[select:active]/native-select:ease-out group-has-[select:active:not(:disabled)]/native-select:translate-y-(--press-depth-sm) group-has-[select:active:not(:disabled)]/native-select:shadow-none",
          "group-has-[select:disabled]/native-select:bg-border group-has-[select:disabled]/native-select:text-muted-foreground group-has-[select:disabled]/native-select:shadow-none"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="m6 9.5 6 6 6-6" />
        </svg>
      </span>
    </div>
  );
};

export type NativeSelectOptionProps = useRender.ComponentProps<"option">;

/**
 * One option. An option with `value=""` first in the list works as a placeholder, such as
 * "Pick a language". Add `disabled` to it so people cannot pick it again.
 */
export const NativeSelectOption = ({
  className,
  render,
  ...props
}: NativeSelectOptionProps) =>
  useRender({
    defaultTagName: "option",
    props: mergeProps<"option">(
      { className: cn("bg-popover text-popover-foreground", className) },
      props
    ),
    render,
  });

export type NativeSelectOptGroupProps = useRender.ComponentProps<"optgroup">;

/** A group of options under a heading, such as a continent. Name it with `label`. */
export const NativeSelectOptGroup = ({
  className,
  render,
  ...props
}: NativeSelectOptGroupProps) =>
  useRender({
    defaultTagName: "optgroup",
    props: mergeProps<"optgroup">(
      { className: cn("bg-popover text-popover-foreground", className) },
      props
    ),
    render,
  });
