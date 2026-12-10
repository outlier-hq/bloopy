"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import {
  forwardPartProps,
  defineGenericPart,
  definePart,
} from "../lib/part.tsx";
import type { GenericPartProps } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";
import { RadioGroup } from "./radio-group.tsx";
import type { RadioGroupProps } from "./radio-group.tsx";

export type ChoiceGroupProps<Value = string> = RadioGroupProps<Value>;

/**
 * A set of big, pressable answer tiles, for quizzes, onboarding questions, and plans.
 * It is a radio group, so arrow keys move between choices.
 */
export const ChoiceGroup = defineGenericPart(
  "ChoiceGroup",
  <Value = string,>({
    className,
    ...props
  }: GenericPartProps<ChoiceGroupProps<Value>>) => (
    <RadioGroup<Value>
      className={cn("grid gap-3", className)}
      {...forwardPartProps(props)}
    />
  )
);

export type ChoiceStatus = "correct" | "incorrect";

export type ChoiceProps = Omit<
  ComponentProps<typeof BaseRadio.Root>,
  "className"
> & {
  className?: string;
  /** Marks the choice after an answer is checked. */
  status?: ChoiceStatus;
  /** A small key or number shown at the start, such as "1" or "A". */
  marker?: ReactNode;
};

/** One answer tile in a ChoiceGroup. */
export const Choice = definePart(
  "Choice",
  ({ className, status, marker, children, value, ...props }: ChoiceProps) => {
    const pressProps = usePress(false);

    return (
      <BaseRadio.Root
        value={value}
        data-status={status}
        className={cn(
          "group/choice chunky focus-ring bg-card text-card-foreground flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border-2 border-transparent px-4 py-3 text-start text-base font-semibold",
          "hover:bg-muted",
          "data-checked:border-primary data-checked:bg-primary-soft data-checked:text-primary-ink",
          "data-[status=correct]:border-success-edge data-[status=correct]:bg-success-soft data-[status=correct]:text-success-ink",
          "data-[status=incorrect]:animate-shake data-[status=incorrect]:border-destructive data-[status=incorrect]:bg-destructive-soft data-[status=incorrect]:text-destructive-ink data-[status=incorrect]:motion-reduce:animate-none",
          "data-disabled:cursor-not-allowed data-disabled:not-data-status:opacity-60",
          className
        )}
        {...mergeProps(pressProps, props)}
      >
        {marker === undefined ? null : (
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-lg border-2 border-current/25 text-sm font-semibold opacity-80"
          >
            {marker}
          </span>
        )}
        <span className="flex-1">{children}</span>
      </BaseRadio.Root>
    );
  }
);
