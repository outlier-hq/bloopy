"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Select as BaseSelect } from "@base-ui/react/select";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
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
export const SelectLabel = definePart(
  "SelectLabel",
  ({ className, ...props }: SelectLabelProps) => (
    <BaseSelect.Label
      className={cn(
        "data-disabled:text-muted-foreground text-base font-semibold",
        className
      )}
      {...props}
    />
  )
);

export type SelectTriggerProps = WithClassName<
  ComponentProps<typeof BaseSelect.Trigger>
>;

/**
 * The button that opens the select. It sits in the same soft well as `Input`, with a chunky
 * chevron that shrinks a little when pressed and flips while the list is open.
 */
export const SelectTrigger = definePart(
  "SelectTrigger",
  ({ className, children, ...props }: SelectTriggerProps) => {
    const pressProps = usePress(false);

    return (
      <BaseSelect.Trigger
        className={cn(
          "group/select border-input bg-card text-foreground flex h-12 w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-lg border-2 ps-4 pe-2 text-start text-base font-medium select-none",
          "transition-[border-color,box-shadow,background-color] duration-150 [-webkit-tap-highlight-color:transparent]",
          "data-popup-open:border-primary hover:border-[color-mix(in_oklch,var(--input),var(--primary)_35%)]",
          "focus-visible:border-primary outline-none focus-visible:shadow-[0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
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
            "ease-spring transition-[scale] duration-(--duration-press)",
            "group-data-pressed/select:scale-[0.96]",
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
  }
);

export type SelectValueProps = WithClassName<
  ComponentProps<typeof BaseSelect.Value>
>;

/** The chosen option's label in the trigger. Pass `placeholder` for the empty state. */
export const SelectValue = definePart(
  "SelectValue",
  ({ className, ...props }: SelectValueProps) => (
    <BaseSelect.Value
      className={cn(
        "data-placeholder:text-muted-foreground min-w-0 flex-1 truncate",
        className
      )}
      {...props}
    />
  )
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

/** The popup: a raised card of options that grows open from the trigger. */
export const SelectContent = definePart(
  "SelectContent",
  ({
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
            "chunky-static bg-popover text-popover-foreground relative flex max-w-(--available-width) min-w-(--anchor-width) origin-(--transform-origin) flex-col overflow-hidden rounded-xl border-2 border-transparent outline-none [--chunky-shadow:var(--elevation-overlay)]",
            "ease-spring transition-[scale,opacity] duration-(--duration-popup) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-ending-style:ease-out data-starting-style:scale-95 data-starting-style:opacity-0",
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
  )
);

export type SelectItemProps = WithClassName<
  ComponentProps<typeof BaseSelect.Item>
>;

/** One option: a big touch row. The chosen option gets a tint and a check mark that pops in. */
export const SelectItem = definePart(
  "SelectItem",
  ({ className, children, ...props }: SelectItemProps) => (
    <BaseSelect.Item
      className={cn(
        "text-foreground flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-base font-semibold outline-none select-none [-webkit-tap-highlight-color:transparent]",
        "data-highlighted:bg-muted data-selected:bg-primary-soft data-selected:text-primary-ink",
        "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60",
        className
      )}
      {...props}
    >
      <BaseSelect.ItemText className="min-w-0 flex-1">
        {children}
      </BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="bg-primary text-primary-foreground ease-spring flex size-6 shrink-0 items-center justify-center rounded-full transition-[scale,opacity] duration-(--duration-release) data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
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
  )
);

export type SelectGroupProps = WithClassName<
  ComponentProps<typeof BaseSelect.Group>
>;

/** Groups related options under a `SelectGroupLabel`. */
export const SelectGroup = definePart(
  "SelectGroup",
  ({ className, ...props }: SelectGroupProps) => (
    <BaseSelect.Group
      className={cn("flex flex-col gap-1", className)}
      {...props}
    />
  )
);

export type SelectGroupLabelProps = WithClassName<
  ComponentProps<typeof BaseSelect.GroupLabel>
>;

export const SelectGroupLabel = definePart(
  "SelectGroupLabel",
  ({ className, ...props }: SelectGroupLabelProps) => (
    <BaseSelect.GroupLabel
      className={cn(
        "text-muted-foreground px-3 pt-2 pb-1 text-sm font-semibold",
        className
      )}
      {...props}
    />
  )
);

export type SelectSeparatorProps = WithClassName<
  ComponentProps<typeof BaseSelect.Separator>
>;

export const SelectSeparator = definePart(
  "SelectSeparator",
  ({ className, ...props }: SelectSeparatorProps) => (
    <BaseSelect.Separator
      className={cn("bg-border mx-2 my-1 h-0.5 rounded-full", className)}
      {...props}
    />
  )
);
