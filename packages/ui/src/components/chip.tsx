"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { defineGenericPart } from "../lib/part.tsx";
import type { GenericPartProps } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

export type ChipGroupProps<Value extends string = string> = Omit<
  BaseToggleGroup.Props<Value>,
  "className"
> & {
  className?: string;
};

/**
 * A wrapping row of chips where people pick as many as they like, such as topics to learn.
 * Label it with `aria-label` or `aria-labelledby`.
 */
export const ChipGroup = defineGenericPart(
  "ChipGroup",
  <Value extends string = string>({
    className,
    multiple = true,
    ...props
  }: GenericPartProps<ChipGroupProps<Value>>) => (
    <BaseToggleGroup<Value>
      multiple={multiple}
      className={cn(
        "flex flex-wrap gap-x-2 gap-y-3 data-disabled:opacity-60",
        className
      )}
      {...props}
    />
  )
);

export type ChipProps<Value extends string = string> = Omit<
  BaseToggle.Props<Value>,
  "className"
> & {
  className?: string;
  /** Shows a plus that turns into a check mark when the chip is on. */
  indicator?: boolean;
  /** Plays the toggle sound when the chip changes. Needs a FeedbackProvider. */
  cue?: boolean;
  children?: ReactNode;
};

const iconProps = {
  "aria-hidden": true,
  className:
    "ease-spring absolute inset-0 size-full transition-[scale,opacity] duration-(--duration-release)",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: 3.5,
  viewBox: "0 0 24 24",
} as const;

/**
 * A pill that people press to pick it, such as a topic. It shrinks a little when pressed. When it is on, it
 * turns the primary tint and its plus turns into a check mark, so the state does not rely on
 * color alone. Put chips in a `ChipGroup`, or use one alone with `pressed` and `onPressedChange`.
 */
export const Chip = defineGenericPart(
  "Chip",
  <Value extends string = string>({
    className,
    indicator = true,
    cue = true,
    onPressedChange,
    children,
    ...props
  }: GenericPartProps<ChipProps<Value>>) => {
    const { play } = useFeedback();
    const pressProps = usePress(false);

    return (
      <BaseToggle<Value>
        className={cn(
          "group/chip chunky focus-ring relative inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 px-4 text-base font-semibold whitespace-nowrap select-none",
          "border-border bg-card text-foreground [-webkit-tap-highlight-color:transparent] [&_svg]:size-5 [&_svg]:shrink-0",
          "hover:bg-muted",
          "aria-pressed:border-primary aria-pressed:bg-primary-soft aria-pressed:text-primary-ink aria-pressed:hover:bg-[color-mix(in_oklch,var(--primary-soft),var(--primary)_8%)]",
          "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:border-transparent",
          indicator && "ps-3",
          className
        )}
        onPressedChange={(pressed, details) => {
          if (cue) {
            play(pressed ? "toggle-on" : "toggle-off");
          }

          onPressedChange?.(pressed, details);
        }}
        // Base UI marks an on toggle with `data-pressed`, which `chunky` reads as "held down".
        // Drop it, so the chip presses only while held. `aria-pressed` styles the on state.
        render={(buttonProps) => (
          <button type="button" {...buttonProps} data-pressed={undefined} />
        )}
        {...mergeProps(pressProps, props)}
      >
        {indicator ? (
          <span aria-hidden="true" className="relative size-5 shrink-0">
            <svg
              {...iconProps}
              className={cn(
                iconProps.className,
                "group-aria-pressed/chip:scale-95 group-aria-pressed/chip:opacity-0"
              )}
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            <svg
              {...iconProps}
              className={cn(
                iconProps.className,
                "scale-95 opacity-0 group-aria-pressed/chip:scale-100 group-aria-pressed/chip:opacity-100"
              )}
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
        ) : null}
        {children}
      </BaseToggle>
    );
  }
);
