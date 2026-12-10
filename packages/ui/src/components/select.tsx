"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Select as BaseSelect } from "@base-ui/react/select";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { showCutOffText } from "../lib/cut-off-text.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { usePress } from "../lib/use-press.ts";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type SelectProps<
  Value,
  Multiple extends boolean | undefined = false,
> = BaseSelect.Root.Props<Value, Multiple> & {
  /** Plays a pop when the value changes. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * Picks one option from a list in a popup. Pass `items` so the trigger shows the label of the
 * chosen value, not the raw value.
 */
export const Select = <Value, Multiple extends boolean | undefined = false>({
  cue = true,
  onValueChange,
  ...props
}: SelectProps<Value, Multiple>) => {
  const { play } = useFeedback();

  return (
    <BaseSelect.Root<Value, Multiple>
      onValueChange={(value, details) => {
        if (cue) {
          play("pop");
        }

        onValueChange?.(value, details);
      }}
      {...props}
    />
  );
};

export type SelectLabelProps = WithClassName<
  ComponentProps<typeof BaseSelect.Label>
>;

/** A visible label for a select outside a `Field`. Inside a `Field`, use `FieldLabel`. */
export const SelectLabel = ({ className, ...props }: SelectLabelProps) => (
  <BaseSelect.Label
    className={cn(
      "data-disabled:text-muted-foreground text-base font-extrabold",
      className
    )}
    {...props}
  />
);

export type SelectTriggerProps = WithClassName<
  ComponentProps<typeof BaseSelect.Trigger>
>;

/**
 * The button that opens the select. It sits in the same soft well as `Input`, with a chunky
 * chevron that sinks when pressed and flips while the list is open.
 */
export const SelectTrigger = ({
  className,
  children,
  ...props
}: SelectTriggerProps) => {
  const pressProps = usePress(false);

  return (
    <BaseSelect.Trigger
      className={cn(
        "group/select border-input bg-card text-foreground flex h-12 w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-lg border-2 ps-4 pe-2 text-start text-base font-semibold select-none",
        "shadow-[inset_0_3px_0_0_var(--muted)] transition-[border-color,box-shadow,background-color] duration-150 [-webkit-tap-highlight-color:transparent]",
        "data-popup-open:border-primary hover:border-[color-mix(in_oklch,var(--input),var(--primary)_35%)]",
        "focus-visible:border-primary outline-none focus-visible:shadow-[inset_0_3px_0_0_var(--muted),0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
        "data-invalid:border-destructive data-invalid:bg-destructive-soft",
        "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:hover:border-input data-disabled:cursor-not-allowed",
        className
      )}
      {...mergeProps(pressProps, props)}
    >
      {children}
      <BaseSelect.Icon
        className={cn(
          "bg-primary-soft text-primary-ink flex size-8 shrink-0 items-center justify-center rounded-full",
          "shadow-[0_var(--press-depth-sm)_0_0_color-mix(in_oklch,var(--primary-soft),var(--primary)_30%)]",
          "ease-spring transition-[translate,box-shadow] duration-(--duration-release)",
          "group-data-pressed/select:translate-y-(--press-depth-sm) group-data-pressed/select:shadow-none group-data-pressed/select:duration-(--duration-press) group-data-pressed/select:ease-out",
          "group-data-disabled/select:bg-border group-data-disabled/select:text-muted-foreground group-data-disabled/select:shadow-none"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ease-spring size-4 transition-[rotate] duration-(--duration-release) group-data-popup-open/select:rotate-180"
          aria-hidden="true"
        >
          <path d="m6 9.5 6 6 6-6" />
        </svg>
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
};

export type SelectValueProps = WithClassName<
  ComponentProps<typeof BaseSelect.Value>
>;

/** The chosen option's label in the trigger. Pass `placeholder` for the empty state. */
export const SelectValue = ({ className, ...props }: SelectValueProps) => (
  <BaseSelect.Value
    className={cn(
      "data-placeholder:text-muted-foreground min-w-0 flex-1 truncate",
      className
    )}
    onPointerEnter={showCutOffText}
    {...props}
  />
);

const scrollArrow =
  "bg-popover text-muted-foreground absolute inset-x-0 z-10 flex h-8 cursor-default items-center justify-center [&_svg]:size-4";

export type SelectContentProps = WithClassName<
  ComponentProps<typeof BaseSelect.Popup>
> & {
  side?: ComponentProps<typeof BaseSelect.Positioner>["side"];
  align?: ComponentProps<typeof BaseSelect.Positioner>["align"];
  sideOffset?: number;
  /**
   * Lays the list over the trigger so the chosen option lines up with the value, like a native
   * select on a desktop. Off by default, so the list drops below the trigger on every device.
   */
  alignItemWithTrigger?: boolean;
};

/** The popup: a raised card of options that springs open from the trigger. */
export const SelectContent = ({
  className,
  children,
  side = "bottom",
  align = "start",
  sideOffset = 10,
  alignItemWithTrigger = false,
  ...props
}: SelectContentProps) => (
  <BaseSelect.Portal>
    <BaseSelect.Positioner
      side={side}
      align={align}
      sideOffset={sideOffset}
      alignItemWithTrigger={alignItemWithTrigger}
      collisionPadding={12}
      className="z-50 outline-none select-none"
    >
      <BaseSelect.Popup
        className={cn(
          "chunky-static border-border bg-popover text-popover-foreground relative flex max-w-(--available-width) min-w-(--anchor-width) origin-(--transform-origin) flex-col overflow-hidden rounded-xl border-2 outline-none",
          "ease-spring-soft data-ending-style:ease-smooth transition-[scale,opacity] duration-(--duration-enter) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-exit) data-starting-style:scale-90 data-starting-style:opacity-0",
          className
        )}
        {...props}
      >
        <BaseSelect.ScrollUpArrow className={cn(scrollArrow, "top-0")}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 14.5 6-6 6 6" />
          </svg>
        </BaseSelect.ScrollUpArrow>
        <BaseSelect.List className="flex max-h-[min(22rem,calc(var(--available-height)-1rem))] scroll-py-8 flex-col gap-1 overflow-y-auto overscroll-contain p-1.5">
          {children}
        </BaseSelect.List>
        <BaseSelect.ScrollDownArrow className={cn(scrollArrow, "bottom-0")}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9.5 6 6 6-6" />
          </svg>
        </BaseSelect.ScrollDownArrow>
      </BaseSelect.Popup>
    </BaseSelect.Positioner>
  </BaseSelect.Portal>
);

export type SelectItemProps = WithClassName<
  ComponentProps<typeof BaseSelect.Item>
>;

/** One option: a big touch row. The chosen option gets a tint and a check mark that pops in. */
export const SelectItem = ({
  className,
  children,
  ...props
}: SelectItemProps) => (
  <BaseSelect.Item
    className={cn(
      "text-foreground flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-base font-bold outline-none select-none [-webkit-tap-highlight-color:transparent]",
      "transition-[background-color,color,scale] duration-150 active:scale-[0.98]",
      "data-highlighted:bg-muted data-selected:bg-primary-soft data-selected:text-primary-ink",
      "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60",
      className
    )}
    {...props}
  >
    <BaseSelect.ItemText className="min-w-0 flex-1">
      {children}
    </BaseSelect.ItemText>
    <BaseSelect.ItemIndicator className="bg-primary text-primary-foreground ease-spring flex size-6 shrink-0 items-center justify-center rounded-full shadow-[inset_0_2px_0_0_var(--shine)] transition-[scale] duration-(--duration-release) data-ending-style:scale-0 data-starting-style:scale-0">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-3.5"
        aria-hidden="true"
      >
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
    </BaseSelect.ItemIndicator>
  </BaseSelect.Item>
);

export type SelectGroupProps = WithClassName<
  ComponentProps<typeof BaseSelect.Group>
>;

/** Groups related options under a `SelectGroupLabel`. */
export const SelectGroup = ({ className, ...props }: SelectGroupProps) => (
  <BaseSelect.Group
    className={cn("flex flex-col gap-1", className)}
    {...props}
  />
);

export type SelectGroupLabelProps = WithClassName<
  ComponentProps<typeof BaseSelect.GroupLabel>
>;

export const SelectGroupLabel = ({
  className,
  ...props
}: SelectGroupLabelProps) => (
  <BaseSelect.GroupLabel
    className={cn(
      "text-muted-foreground px-3 pt-2 pb-1 text-sm font-extrabold",
      className
    )}
    {...props}
  />
);

export type SelectSeparatorProps = WithClassName<
  ComponentProps<typeof BaseSelect.Separator>
>;

export const SelectSeparator = ({
  className,
  ...props
}: SelectSeparatorProps) => (
  <BaseSelect.Separator
    className={cn("bg-border mx-2 my-1 h-0.5 rounded-full", className)}
    {...props}
  />
);
