"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";
import { separatorStyles } from "./separator.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type ToolbarProps = WithClassName<
  ComponentProps<typeof BaseToolbar.Root>
>;

/**
 * A raised bar of tools, such as Bold, Italic, and Undo above an editor. Tab reaches it once, and
 * the arrow keys move between its tools in the reading direction. Name it with `aria-label`.
 */
export const Toolbar = definePart(
  "Toolbar",
  ({ className, ...props }: ToolbarProps) => (
    <BaseToolbar.Root
      className={cn(
        // The corner radius is the radius of the tools inside plus the padding, so the corners nest.
        "chunky-static bg-card text-card-foreground flex w-fit max-w-full items-center gap-1 rounded-[calc(var(--radius-lg)+0.375rem)] border-2 border-transparent p-1.5",
        // On a narrow screen the bar scrolls sideways instead of wrapping. The padding leaves room
        // for the focus ring, and the arrow keys scroll the focused tool into view.
        "[scrollbar-width:none] overflow-x-auto overscroll-x-contain",
        "data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
);

/*
 * A tool sits flat in the bar and shrinks a little while held. `usePress` marks it with `data-held`,
 * because Base UI Toggle already uses `data-pressed` to mean "on".
 */
const toolStyles = cn(
  "focus-ring relative inline-flex h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-2.5 text-base font-semibold whitespace-nowrap select-none focus-visible:outline-offset-0",
  "[-webkit-tap-highlight-color:transparent] [&_svg]:size-5 [&_svg]:shrink-0",
  "ease-spring transition-[background-color,color,scale] duration-(--duration-release)",
  "not-data-disabled:hover:bg-muted data-held:scale-[0.96] data-held:duration-(--duration-press) data-held:ease-out",
  "aria-pressed:bg-primary-soft aria-pressed:text-primary-ink not-data-disabled:aria-pressed:hover:bg-[color-mix(in_oklch,var(--primary-soft),var(--primary)_8%)]",
  "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60"
);

export type ToolbarButtonProps = WithClassName<
  ComponentProps<typeof BaseToolbar.Button>
> & {
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * A tool that runs an action. Give a tool with only an icon an `aria-label`. Pass
 * `render={<MenuTrigger />}` to open a menu from the bar.
 */
export const ToolbarButton = definePart(
  "ToolbarButton",
  ({ className, cue, ...props }: ToolbarButtonProps) => {
    const pressProps = usePress(cue, "held");

    return (
      <BaseToolbar.Button
        className={cn(toolStyles, className)}
        {...mergeProps(pressProps, props)}
      />
    );
  }
);

export type ToolbarToggleProps = WithClassName<
  Omit<ComponentProps<typeof BaseToggle>, "render">
> & {
  /** Keeps the tool focusable when it is disabled, so people can still find it. */
  focusableWhenDisabled?: boolean;
  /** Plays the toggle sound when the tool turns on or off. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * A tool that stays on or off, such as Bold. On, it fills with the soft primary tint. Put it in a
 * `ToolbarToggleGroup` with a `value` to make one of a set, such as text alignment.
 */
export const ToolbarToggle = definePart(
  "ToolbarToggle",
  ({
    className,
    cue = true,
    disabled,
    focusableWhenDisabled,
    onPressedChange,
    ...props
  }: ToolbarToggleProps) => {
    const { play } = useFeedback();
    const pressProps = usePress(false, "held");

    return (
      <BaseToolbar.Button
        className={cn(toolStyles, className)}
        disabled={disabled}
        focusableWhenDisabled={focusableWhenDisabled}
        render={
          <BaseToggle
            {...props}
            onPressedChange={(pressed, details) => {
              if (cue) {
                play(pressed ? "toggle-on" : "toggle-off");
              }

              onPressedChange?.(pressed, details);
            }}
          />
        }
        {...pressProps}
      />
    );
  }
);

export type ToolbarToggleGroupProps = WithClassName<
  ComponentProps<typeof BaseToggleGroup>
>;

/**
 * A set of `ToolbarToggle`s. One stays on at a time, unless you pass `multiple`. Name it with
 * `aria-label`, such as "Alignment".
 */
export const ToolbarToggleGroup = definePart(
  "ToolbarToggleGroup",
  ({ className, ...props }: ToolbarToggleGroupProps) => (
    <BaseToggleGroup
      className={cn(
        "flex items-center gap-1 data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
);

export type ToolbarGroupProps = WithClassName<
  ComponentProps<typeof BaseToolbar.Group>
>;

/** Groups related tools, so you can disable them together. */
export const ToolbarGroup = definePart(
  "ToolbarGroup",
  ({ className, ...props }: ToolbarGroupProps) => (
    <BaseToolbar.Group
      className={cn(
        "flex items-center gap-1 data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
);

export type ToolbarSeparatorProps = WithClassName<
  ComponentProps<typeof BaseToolbar.Separator>
>;

/** A short round line between groups of tools. It runs across the bar. */
export const ToolbarSeparator = definePart(
  "ToolbarSeparator",
  ({ className, ...props }: ToolbarSeparatorProps) => (
    <BaseToolbar.Separator
      className={cn(
        separatorStyles,
        "mx-0.5 data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:w-6 data-[orientation=vertical]:h-6 data-[orientation=vertical]:self-center",
        className
      )}
      {...props}
    />
  )
);
