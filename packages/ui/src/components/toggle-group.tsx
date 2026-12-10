"use client";

import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { createContext, use, useMemo } from "react";

import { cn } from "../lib/cn.ts";
import { defineGenericPart } from "../lib/part.tsx";
import type { GenericPartProps } from "../lib/part.tsx";
import type { ButtonSize } from "./button.tsx";
import { ToggleButton } from "./toggle-button.tsx";
import type { ToggleButtonProps, ToggleButtonTone } from "./toggle-button.tsx";

interface ToggleGroupContextValue {
  size: ButtonSize;
  tone: ToggleButtonTone;
  cue: boolean;
}

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
  cue: true,
  size: "md",
  tone: "primary",
});

export type ToggleGroupProps<Value extends string = string> = Omit<
  BaseToggleGroup.Props<Value>,
  "className"
> & {
  className?: string;
  /** The size of every item. Use `icon`, `icon-sm`, or `icon-lg` when the items hold only icons. */
  size?: ButtonSize;
  /** The fill of the items that are on. */
  tone?: ToggleButtonTone;
  /** Plays the toggle sound when an item turns on or off. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * A row of chunky toggle buttons for options that each turn on or off, such as Bold, Italic, and
 * Underline, or the filters of a list. One item stays on at a time; pass `multiple` to let any
 * number stay on. Tab reaches the group once, and the arrow keys move between its items. Name it
 * with `aria-label` or `aria-labelledby`.
 */
export const ToggleGroup = defineGenericPart(
  "ToggleGroup",
  <Value extends string = string>({
    className,
    size = "md",
    tone = "primary",
    cue = true,
    ...props
  }: GenericPartProps<ToggleGroupProps<Value>>) => {
    const context = useMemo(() => ({ cue, size, tone }), [cue, size, tone]);

    return (
      <ToggleGroupContext value={context}>
        <BaseToggleGroup<Value>
          className={cn(
            "flex flex-wrap items-center gap-x-2 gap-y-3",
            "data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap data-[orientation=vertical]:items-stretch",
            "data-disabled:opacity-60",
            className
          )}
          {...props}
        />
      </ToggleGroupContext>
    );
  }
);

export type ToggleGroupItemProps<Value extends string = string> = Omit<
  ToggleButtonProps,
  "value" | "pressed" | "defaultPressed" | "tone"
> & {
  /** The value this item adds to the group's value while it is on. */
  value: Value;
  /** The size of this item. It is the group's size by default. */
  size?: ButtonSize;
};

/**
 * One option of a `ToggleGroup`. It presses like a `ToggleButton`: white when off, filled with the
 * group's tone when on, and an outline icon in it fills in. Give an item that holds only an icon
 * an `aria-label` that does not change, such as "Bold".
 */
export const ToggleGroupItem = defineGenericPart(
  "ToggleGroupItem",
  <Value extends string = string>({
    size,
    cue,
    className,
    ...props
  }: GenericPartProps<ToggleGroupItemProps<Value>>) => {
    const group = use(ToggleGroupContext);

    return (
      <ToggleButton
        size={size ?? group.size}
        tone={group.tone}
        cue={cue ?? group.cue}
        className={cn(
          "in-data-[orientation=vertical]:justify-start",
          className
        )}
        {...props}
      />
    );
  }
);
