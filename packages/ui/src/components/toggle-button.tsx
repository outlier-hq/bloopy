"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { usePress } from "../lib/use-press.ts";
import { buttonStyles } from "./button.tsx";
import type { ButtonSize } from "./button.tsx";

const tones = {
  primary:
    "aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:[--chunky-edge:var(--primary-edge)] aria-pressed:hover:bg-[color-mix(in_oklch,var(--primary),white_8%)]",
  success:
    "aria-pressed:bg-success aria-pressed:text-success-foreground aria-pressed:[--chunky-edge:var(--success-edge)] aria-pressed:hover:bg-[color-mix(in_oklch,var(--success),white_10%)]",
  warning:
    "aria-pressed:bg-warning aria-pressed:text-warning-foreground aria-pressed:[--chunky-edge:var(--warning-edge)] aria-pressed:hover:bg-[color-mix(in_oklch,var(--warning),white_10%)]",
  info: "aria-pressed:bg-info aria-pressed:text-info-foreground aria-pressed:[--chunky-edge:var(--info-edge)] aria-pressed:hover:bg-[color-mix(in_oklch,var(--info),white_10%)]",
  destructive:
    "aria-pressed:bg-destructive aria-pressed:text-destructive-foreground aria-pressed:[--chunky-edge:var(--destructive-edge)] aria-pressed:hover:bg-[color-mix(in_oklch,var(--destructive),white_8%)]",
} as const;

export type ToggleButtonTone = keyof typeof tones;

export type ToggleButtonProps = Omit<BaseToggle.Props, "className"> & {
  className?: string;
  /** The fill when the button is on. Off, it is a white `secondary` button. */
  tone?: ToggleButtonTone;
  /** The same sizes as `Button`. Use `icon`, `icon-sm`, or `icon-lg` for an icon alone. */
  size?: ButtonSize;
  /** Plays the toggle sound when the button changes. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * A chunky button that stays on or off, such as "Favorite" or "Follow". Off, it is white. On, it
 * fills with its tone, and an outline icon inside it fills in, so the state does not rely on color
 * alone. Give an icon-only toggle an `aria-label` that does not change, such as "Favorite": screen
 * readers announce on and off themselves.
 */
export const ToggleButton = ({
  className,
  tone = "primary",
  size = "md",
  cue = true,
  onPressedChange,
  ...props
}: ToggleButtonProps) => {
  const { play } = useFeedback();
  const pressProps = usePress(false);

  return (
    <BaseToggle
      className={cn(
        buttonStyles({ size, variant: "secondary" }),
        "aria-pressed:border-transparent aria-pressed:[&_svg]:fill-current",
        "[&_svg]:transition-[fill] [&_svg]:duration-150",
        tones[tone],
        className
      )}
      onPressedChange={(pressed, details) => {
        if (cue) {
          play(pressed ? "toggle-on" : "toggle-off");
        }

        onPressedChange?.(pressed, details);
      }}
      // Base UI marks an on toggle with `data-pressed`, which `chunky` reads as "held down".
      // Drop it, so the button presses only while held. `aria-pressed` styles the on state.
      render={(buttonProps) => (
        <button type="button" {...buttonProps} data-pressed={undefined} />
      )}
      {...mergeProps(pressProps, props)}
    />
  );
};
