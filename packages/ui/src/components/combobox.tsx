"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { useEffect, useId, useRef } from "react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { showCutOffText } from "../lib/cut-off-text.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { usePress } from "../lib/use-press.ts";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type ComboboxProps<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
> = BaseCombobox.Root.Props<Value, Multiple, Item> & {
  /** Plays a pop when the value changes. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * Picks an option from a long list by typing to filter it, such as a country. Pass `items` and
 * render each one in `ComboboxList`. Pass `multiple` to pick several, shown as chips.
 */
export const Combobox = <
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
>({
  cue = true,
  onValueChange,
  ...props
}: ComboboxProps<Value, Multiple, Item>) => {
  const { play } = useFeedback();

  return (
    <BaseCombobox.Root<Value, Multiple, Item>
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

/* The soft well that `Input` and `SelectTrigger` use, drawn on the group around the input. */
const well = cn(
  "border-input bg-card text-foreground relative flex w-full min-w-0 items-center rounded-lg border-2",
  "shadow-[inset_0_3px_0_0_var(--muted)] transition-[border-color,box-shadow,background-color] duration-150",
  "data-popup-open:border-primary hover:border-[color-mix(in_oklch,var(--input),var(--primary)_35%)]",
  "has-[input:focus]:border-primary has-[input:focus]:shadow-[inset_0_3px_0_0_var(--muted),0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
  "data-invalid:border-destructive data-invalid:bg-destructive-soft",
  "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:hover:border-input data-disabled:cursor-not-allowed"
);

const inputText =
  "placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent text-base font-semibold outline-none placeholder:font-semibold disabled:cursor-not-allowed";

const iconProps = {
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
} as const;

const XIcon = ({ className }: { className?: string }) => (
  <svg {...iconProps} strokeWidth={3.5} className={className}>
    <path d="M7 7l10 10M17 7 7 17" />
  </svg>
);

interface ComboboxTriggerButtonProps {
  label: string;
}

/* The chunky chevron button. It sinks when pressed and flips while the list is open. */
const ComboboxTriggerButton = ({ label }: ComboboxTriggerButtonProps) => {
  const pressProps = usePress(false);

  return (
    <BaseCombobox.Trigger
      aria-label={label}
      className={cn(
        "focus-ring hit-area bg-primary-soft text-primary-ink relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full [-webkit-tap-highlight-color:transparent]",
        "shadow-[0_var(--press-depth-sm)_0_0_color-mix(in_oklch,var(--primary-soft),var(--primary)_30%)]",
        "ease-spring transition-[translate,box-shadow] duration-(--duration-release)",
        "data-pressed:translate-y-(--press-depth-sm) data-pressed:shadow-none data-pressed:duration-(--duration-press) data-pressed:ease-out",
        "data-disabled:bg-border data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:shadow-none"
      )}
      {...pressProps}
    >
      <svg
        {...iconProps}
        strokeWidth={3.5}
        className="ease-spring size-4 transition-[rotate] duration-(--duration-release) in-data-popup-open:rotate-180"
      >
        <path d="m6 9.5 6 6 6-6" />
      </svg>
    </BaseCombobox.Trigger>
  );
};

export type ComboboxInputProps = WithClassName<
  ComponentProps<typeof BaseCombobox.Input>
> & {
  /** Shows a button that clears the value. It appears only when there is a value. */
  showClear?: boolean;
  /** Shows the chevron button that opens the list. */
  showTrigger?: boolean;
  /** The name of the clear button, for screen readers. */
  clearLabel?: string;
  /** The name of the chevron button, for screen readers. */
  triggerLabel?: string;
};

/**
 * The text input that filters the list. It sits in the same soft well as `Input`, with a clear
 * button and a chunky chevron at the end. The text is 16px, so iOS does not zoom in. `className`
 * goes on the well; every other prop goes on the input.
 */
export const ComboboxInput = ({
  className,
  showClear = true,
  showTrigger = true,
  clearLabel,
  triggerLabel,
  ...props
}: ComboboxInputProps) => {
  const { messages } = useLocale();

  return (
    <BaseCombobox.InputGroup className={cn(well, "h-12 gap-2 pe-2", className)}>
      <BaseCombobox.Input className={cn(inputText, "h-full ps-4")} {...props} />
      {showClear && (
        <BaseCombobox.Clear
          aria-label={clearLabel ?? messages.combobox.clear}
          className={cn(
            "focus-ring hit-area text-muted-foreground relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full [-webkit-tap-highlight-color:transparent]",
            "hover:bg-muted hover:text-foreground active:scale-90 active:duration-(--duration-press) active:ease-out",
            "transition-spring data-ending-style:ease-smooth data-ending-style:scale-50 data-ending-style:opacity-0 data-ending-style:duration-(--duration-exit) data-starting-style:scale-50 data-starting-style:opacity-0"
          )}
        >
          <XIcon className="size-4" />
        </BaseCombobox.Clear>
      )}
      {showTrigger && (
        <ComboboxTriggerButton
          label={triggerLabel ?? messages.combobox.showOptions}
        />
      )}
    </BaseCombobox.InputGroup>
  );
};

export type ComboboxContentProps = WithClassName<
  ComponentProps<typeof BaseCombobox.Popup>
> & {
  side?: ComponentProps<typeof BaseCombobox.Positioner>["side"];
  align?: ComponentProps<typeof BaseCombobox.Positioner>["align"];
  sideOffset?: number;
};

/**
 * The popup: a raised card that springs open below the input. It stays a dropdown on phones too,
 * because the on-screen keyboard leaves no room for a sheet. Put `ComboboxEmpty` and
 * `ComboboxList` in it.
 */
export const ComboboxContent = ({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 10,
  ...props
}: ComboboxContentProps) => (
  <BaseCombobox.Portal>
    <BaseCombobox.Positioner
      side={side}
      align={align}
      sideOffset={sideOffset}
      collisionPadding={12}
      className="z-50 outline-none"
    >
      <BaseCombobox.Popup
        className={cn(
          "chunky-static border-border bg-popover text-popover-foreground relative flex w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) flex-col overflow-hidden rounded-xl border-2 outline-none",
          "ease-spring-soft data-ending-style:ease-smooth transition-[scale,opacity] duration-(--duration-enter) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-exit) data-starting-style:scale-90 data-starting-style:opacity-0",
          className
        )}
        {...props}
      />
    </BaseCombobox.Positioner>
  </BaseCombobox.Portal>
);

export type ComboboxListProps = WithClassName<
  ComponentProps<typeof BaseCombobox.List>
>;

/**
 * The scrolling list of options. Pass a function as its child to render each item that matches
 * the typed text.
 */
export const ComboboxList = ({ className, ...props }: ComboboxListProps) => (
  <BaseCombobox.List
    className={cn(
      "flex max-h-[min(22rem,calc(var(--available-height)-1rem))] scroll-py-1.5 flex-col gap-1 overflow-y-auto overscroll-contain p-1.5 outline-none data-empty:p-0",
      className
    )}
    {...props}
  />
);

export type ComboboxItemProps = WithClassName<
  ComponentProps<typeof BaseCombobox.Item>
>;

/** One option: a big touch row. The chosen option gets a tint and a check mark that pops in. */
export const ComboboxItem = ({
  className,
  children,
  ...props
}: ComboboxItemProps) => (
  <BaseCombobox.Item
    className={cn(
      "text-foreground flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-base font-bold outline-none select-none [-webkit-tap-highlight-color:transparent]",
      "transition-[background-color,color,scale] duration-150 active:scale-[0.98]",
      "data-highlighted:bg-muted data-selected:bg-primary-soft data-selected:text-primary-ink",
      "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60",
      className
    )}
    {...props}
  >
    <span className="min-w-0 flex-1">{children}</span>
    <BaseCombobox.ItemIndicator className="bg-primary text-primary-foreground ease-spring flex size-6 shrink-0 items-center justify-center rounded-full shadow-[inset_0_2px_0_0_var(--shine)] transition-[scale] duration-(--duration-release) data-ending-style:scale-0 data-starting-style:scale-0">
      <svg {...iconProps} strokeWidth={4} className="size-3.5">
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
    </BaseCombobox.ItemIndicator>
  </BaseCombobox.Item>
);

export type ComboboxEmptyProps = WithClassName<
  ComponentProps<typeof BaseCombobox.Empty>
>;

/**
 * The message that shows when nothing matches the typed text. Write it kindly, and say what to
 * try next.
 */
export const ComboboxEmpty = ({
  className,
  children,
  ...props
}: ComboboxEmptyProps) => {
  const { messages } = useLocale();

  return (
    <BaseCombobox.Empty
      className={cn(
        "text-muted-foreground px-4 text-center text-base font-bold text-pretty not-empty:py-6",
        className
      )}
      {...props}
    >
      {children === undefined ? messages.combobox.empty : children}
    </BaseCombobox.Empty>
  );
};

export type ComboboxGroupProps = WithClassName<
  ComponentProps<typeof BaseCombobox.Group>
>;

/**
 * Groups related options under a `ComboboxGroupLabel`. Pass the group's `items`, and render them
 * with `ComboboxCollection`.
 */
export const ComboboxGroup = ({ className, ...props }: ComboboxGroupProps) => (
  <BaseCombobox.Group
    className={cn("flex flex-col gap-1", className)}
    {...props}
  />
);

export type ComboboxGroupLabelProps = WithClassName<
  ComponentProps<typeof BaseCombobox.GroupLabel>
>;

export const ComboboxGroupLabel = ({
  className,
  ...props
}: ComboboxGroupLabelProps) => (
  <BaseCombobox.GroupLabel
    className={cn(
      "text-muted-foreground px-3 pt-2 pb-1 text-sm font-extrabold select-none",
      className
    )}
    {...props}
  />
);

/** Renders the matching items of a `ComboboxGroup`. Pass a function as its child. */
export const ComboboxCollection = BaseCombobox.Collection;

export type ComboboxCollectionProps = ComponentProps<
  typeof BaseCombobox.Collection
>;

export type ComboboxSeparatorProps = WithClassName<
  ComponentProps<typeof BaseCombobox.Separator>
>;

export const ComboboxSeparator = ({
  className,
  ...props
}: ComboboxSeparatorProps) => (
  <BaseCombobox.Separator
    className={cn("bg-border mx-2 my-1 h-0.5 rounded-full", className)}
    {...props}
  />
);

/** The chosen value. Pass a function as its child to render chips for a `multiple` combobox. */
export const ComboboxValue = BaseCombobox.Value;

export type ComboboxValueProps = ComponentProps<typeof BaseCombobox.Value>;

/*
 * Pops a chip that someone adds, and leaves the chips of the first value still. The well marks
 * itself ready after its first render, and a chip that mounts inside a ready well pops. A stable
 * ref, so it runs once, when the chip's text mounts.
 */
const popIfAdded = (text: HTMLSpanElement | null) => {
  const chip = text?.parentElement;

  if (chip?.closest("[data-chips-ready]")) {
    chip.dataset.added = "";
  }
};

export type ComboboxChipsProps = WithClassName<
  ComponentProps<typeof BaseCombobox.Chips>
> & {
  /** Shows the chevron button that opens the list. */
  showTrigger?: boolean;
  /** The name of the chevron button, for screen readers. */
  triggerLabel?: string;
};

/**
 * The well of a `multiple` combobox. It holds a `ComboboxChip` for each chosen option and a
 * `ComboboxChipsInput`, and wraps onto more lines as chips are added.
 */
export const ComboboxChips = ({
  className,
  children,
  showTrigger = true,
  triggerLabel,
  ...props
}: ComboboxChipsProps) => {
  const { messages } = useLocale();
  const wellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wellRef.current) {
      wellRef.current.dataset.chipsReady = "";
    }
  }, []);

  return (
    <BaseCombobox.InputGroup
      ref={wellRef}
      className={cn(well, "min-h-12 cursor-text gap-2 py-1.5 ps-1.5 pe-2")}
    >
      <BaseCombobox.Chips
        className={cn(
          "flex min-w-0 flex-1 flex-wrap items-center gap-1.5",
          className
        )}
        {...props}
      >
        {children}
      </BaseCombobox.Chips>
      {showTrigger && (
        <ComboboxTriggerButton
          label={triggerLabel ?? messages.combobox.showOptions}
        />
      )}
    </BaseCombobox.InputGroup>
  );
};

export type ComboboxChipProps = WithClassName<
  ComponentProps<typeof BaseCombobox.Chip>
> & {
  /**
   * The verb of the remove button. Screen readers hear it with the chip's text, for example
   * "Remove Japan".
   */
  removeLabel?: string;
};

/**
 * One chosen option in a `multiple` combobox. It pops in when someone adds it, and has a button that
 * removes it.
 */
export const ComboboxChip = ({
  className,
  children,
  removeLabel,
  ...props
}: ComboboxChipProps) => {
  const { messages } = useLocale();
  const removeId = useId();
  const textId = useId();

  return (
    <BaseCombobox.Chip
      className={cn(
        "focus-ring bg-primary-soft text-primary-ink flex h-8 max-w-full min-w-0 items-center gap-1 rounded-full ps-3 pe-1 text-sm font-extrabold select-none",
        "data-added:animate-pop-in motion-reduce:animate-none",
        className
      )}
      {...props}
    >
      <span
        ref={popIfAdded}
        id={textId}
        className="min-w-0 truncate"
        onPointerEnter={showCutOffText}
      >
        {children}
      </span>
      <BaseCombobox.ChipRemove
        id={removeId}
        aria-label={removeLabel ?? messages.combobox.remove}
        aria-labelledby={`${removeId} ${textId}`}
        className="focus-ring hit-area transition-spring relative flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full [-webkit-tap-highlight-color:transparent] hover:bg-[color-mix(in_oklch,var(--primary-soft),var(--primary)_25%)] active:scale-90 active:duration-(--duration-press) active:ease-out"
      >
        <XIcon className="size-3.5" />
      </BaseCombobox.ChipRemove>
    </BaseCombobox.Chip>
  );
};

export type ComboboxChipsInputProps = WithClassName<
  ComponentProps<typeof BaseCombobox.Input>
>;

/** The text input inside `ComboboxChips`. It takes the room the chips leave. */
export const ComboboxChipsInput = ({
  className,
  ...props
}: ComboboxChipsInputProps) => (
  <BaseCombobox.Input
    className={cn(inputText, "h-8 min-w-20 ps-2.5", className)}
    {...props}
  />
);
