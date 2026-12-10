"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

const variants = {
  primary:
    "bg-primary text-primary-foreground hover:bg-[color-mix(in_oklch,var(--primary),white_8%)]",
  secondary: "bg-secondary text-secondary-foreground hover:bg-muted",
  soft: "bg-primary-soft text-primary-ink hover:bg-[color-mix(in_oklch,var(--primary-soft),var(--primary)_8%)]",
  success:
    "bg-success text-success-foreground hover:bg-[color-mix(in_oklch,var(--success),white_10%)]",
  warning:
    "bg-warning text-warning-foreground hover:bg-[color-mix(in_oklch,var(--warning),white_10%)]",
  info: "bg-info text-info-foreground hover:bg-[color-mix(in_oklch,var(--info),white_10%)]",
  destructive:
    "bg-destructive text-destructive-foreground hover:bg-[color-mix(in_oklch,var(--destructive),white_8%)]",
  ghost: "text-primary-ink [--chunky-shadow:none] hover:bg-primary-soft",
} as const;

const sizes = {
  sm: "h-10 gap-1.5 rounded-md px-4 text-sm",
  md: "h-12 gap-2 rounded-lg px-6 text-base",
  lg: "h-14 gap-2.5 rounded-xl px-8 text-lg",
  "icon-sm": "size-10 rounded-full text-sm",
  icon: "size-12 rounded-full text-base",
  "icon-lg": "size-14 rounded-full text-lg",
} as const;

export type ButtonVariant = keyof typeof variants;

export type ButtonSize = keyof typeof sizes;

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Stretches the button to the full width of its container. */
  block?: boolean;
}

/** The classes of a Bloopy button. Use them to style an element that is not a `Button`. */
export const buttonStyles = ({
  variant = "primary",
  size = "md",
  block,
}: ButtonStyleOptions = {}) =>
  cn(
    "chunky focus-ring hit-area relative inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none",
    "[-webkit-tap-highlight-color:transparent] [&_svg]:size-[1.25em] [&_svg]:shrink-0",
    "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:border-transparent",
    variants[variant],
    sizes[size],
    // A block button may shrink, so two of them can share a row, as in a DialogFooter.
    block === true && "w-full min-w-0 shrink"
  );

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, "className"> &
  ButtonStyleOptions & {
    className?: string;
    /** The feedback cue to play on press. Pass `false` for none. */
    cue?: FeedbackCue | false;
  };

/**
 * The chunky button. It floats on a soft layered shadow and shrinks a little when pressed. The
 * press and the release share one quick ease-out.
 */
export const Button = definePart(
  "Button",
  ({ className, variant, size, block, cue, ...props }: ButtonProps) => {
    const pressProps = usePress(cue);

    return (
      <BaseButton
        className={cn(buttonStyles({ block, size, variant }), className)}
        {...mergeProps(pressProps, props)}
      />
    );
  }
);

export type IconButtonProps = Omit<
  ButtonProps,
  "size" | "block" | "aria-label"
> & {
  /** The accessible name. An icon alone does not tell screen reader users what the button does. */
  "aria-label": string;
  size?: "sm" | "md" | "lg";
};

const iconSizes = { lg: "icon-lg", md: "icon", sm: "icon-sm" } as const;

/** A round button that holds only an icon. */
export const IconButton = definePart(
  "IconButton",
  ({ size = "md", ...props }: IconButtonProps) => (
    <Button size={iconSizes[size]} {...props} />
  )
);
