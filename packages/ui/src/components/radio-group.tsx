"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { defineGenericPart, definePart } from "../lib/part.tsx";
import type { GenericPartProps } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

export type RadioGroupProps<Value = string> = Omit<
  BaseRadioGroup.Props<Value>,
  "className"
> & {
  className?: string;
  /** Plays a pop when the choice changes. Needs a FeedbackProvider. */
  cue?: boolean;
};

/** A set of radios where only one can be chosen. Label it with `aria-labelledby` or a fieldset legend. */
export const RadioGroup = defineGenericPart(
  "RadioGroup",
  <Value = string,>({
    className,
    cue = true,
    onValueChange,
    ...props
  }: GenericPartProps<RadioGroupProps<Value>>) => {
    const { play } = useFeedback();

    return (
      <BaseRadioGroup<Value>
        className={cn("flex flex-col gap-3", className)}
        onValueChange={(value, details) => {
          if (cue) {
            play("pop");
          }

          onValueChange?.(value, details);
        }}
        {...props}
      />
    );
  }
);

export type RadioProps = Omit<
  ComponentProps<typeof BaseRadio.Root>,
  "className"
> & {
  className?: string;
};

/** One choice in a RadioGroup. The dot pops in with a spring. */
export const Radio = definePart(
  "Radio",
  ({ className, value, ...props }: RadioProps) => {
    const pressProps = usePress(false);

    return (
      <BaseRadio.Root
        className={cn(
          "chunky focus-ring hit-area border-input bg-card relative inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full border-2",
          "[--chunky-shadow:none]",
          "data-checked:border-primary",
          "data-disabled:bg-muted data-disabled:cursor-not-allowed data-disabled:opacity-60",
          className
        )}
        value={value}
        {...mergeProps(pressProps, props)}
      >
        <BaseRadio.Indicator className="bg-primary ease-spring size-3.5 rounded-full transition-[scale,opacity] duration-(--duration-release) data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0" />
      </BaseRadio.Root>
    );
  }
);
