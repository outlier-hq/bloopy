"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { usePress } from "../lib/use-press.ts";
import { Spinner } from "./spinner.tsx";

const variants = {
  primary:
    "bg-primary text-primary-foreground [--chunky-edge:var(--primary-edge)] hover:bg-[color-mix(in_oklch,var(--primary),white_8%)]",
  secondary:
    "bg-secondary text-secondary-foreground border-2 border-border [--chunky-edge:var(--secondary-edge)] hover:bg-muted",
  soft: "bg-primary-soft text-primary-ink [--chunky-edge:color-mix(in_oklch,var(--primary-soft),var(--primary)_30%)] [--chunky-shine:transparent] hover:bg-[color-mix(in_oklch,var(--primary-soft),var(--primary)_8%)]",
  success:
    "bg-success text-success-foreground [--chunky-edge:var(--success-edge)] hover:bg-[color-mix(in_oklch,var(--success),white_10%)]",
  warning:
    "bg-warning text-warning-foreground [--chunky-edge:var(--warning-edge)] hover:bg-[color-mix(in_oklch,var(--warning),white_10%)]",
  info: "bg-info text-info-foreground [--chunky-edge:var(--info-edge)] hover:bg-[color-mix(in_oklch,var(--info),white_10%)]",
  destructive:
    "bg-destructive text-destructive-foreground [--chunky-edge:var(--destructive-edge)] hover:bg-[color-mix(in_oklch,var(--destructive),white_8%)]",
  ghost:
    "text-primary-ink [--chunky-depth:0px] [--chunky-edge:transparent] [--chunky-shine:transparent] hover:bg-primary-soft",
} as const;

const sizes = {
  sm: "h-10 gap-1.5 rounded-md px-4 text-sm [--chunky-depth:var(--press-depth-sm)]",
  md: "h-12 gap-2 rounded-lg px-6 text-base",
  lg: "h-14 gap-2.5 rounded-xl px-8 text-lg [--chunky-depth:var(--press-depth-lg)]",
  "icon-sm":
    "size-10 rounded-full text-sm [--chunky-depth:var(--press-depth-sm)]",
  icon: "size-12 rounded-full text-base",
  "icon-lg":
    "size-14 rounded-full text-lg [--chunky-depth:var(--press-depth-lg)]",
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
    "chunky focus-ring hit-area relative inline-flex shrink-0 cursor-pointer items-center justify-center font-extrabold whitespace-nowrap select-none",
    "[-webkit-tap-highlight-color:transparent] [&_svg]:size-[1.25em] [&_svg]:shrink-0",
    // A loading button is disabled, but it keeps its color, so it does not look broken.
    "data-disabled:not-data-loading:bg-muted data-disabled:not-data-loading:text-muted-foreground data-disabled:not-data-loading:cursor-not-allowed data-disabled:not-data-loading:border-transparent data-disabled:not-data-loading:[--chunky-edge:var(--border)] data-disabled:not-data-loading:[--chunky-shine:transparent] data-loading:cursor-progress",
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
    /**
     * Shows a spinner in place of the content while your app works, such as while a form sends.
     * The button keeps its width and its focus, sets `aria-busy`, and ignores presses.
     */
    loading?: boolean;
    /** What screen readers hear while `loading`. The default is "Loading", in the language of the `LocaleProvider`. */
    loadingLabel?: string;
  };

/* Smaller buttons get smaller dots, so the spinner fits inside a round icon button. */
const spinnerSizes: Record<ButtonSize, "sm" | "md"> = {
  icon: "sm",
  "icon-lg": "md",
  "icon-sm": "sm",
  lg: "md",
  md: "md",
  sm: "sm",
};

/**
 * The chunky button. It stands on a solid edge and shrinks a little when pressed. The
 * press and the release share one quick ease-out.
 */
export const Button = ({
  className,
  variant,
  size = "md",
  block,
  cue,
  loading = false,
  loadingLabel,
  disabled,
  focusableWhenDisabled,
  children,
  ...props
}: ButtonProps) => {
  const pressProps = usePress(loading ? false : cue);
  const { messages } = useLocale();

  return (
    <BaseButton
      className={cn(buttonStyles({ block, size, variant }), className)}
      aria-busy={loading || undefined}
      data-loading={loading ? "" : undefined}
      // A loading button stays in the tab order and keeps focus, so keyboard users do not lose
      // their place. Base UI ignores presses on it.
      disabled={disabled === true || loading}
      focusableWhenDisabled={focusableWhenDisabled ?? (loading || undefined)}
      {...mergeProps(pressProps, props)}
    >
      {loading ? (
        <>
          {/* The content stays, but clear, so the button keeps its width and its name. */}
          <span className="inline-flex items-center gap-[inherit] opacity-0">
            {children}
          </span>
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner
              size={spinnerSizes[size]}
              label={loadingLabel ?? messages.button.loading}
            />
          </span>
        </>
      ) : (
        children
      )}
    </BaseButton>
  );
};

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
export const IconButton = ({ size = "md", ...props }: IconButtonProps) => (
  <Button size={iconSizes[size]} {...props} />
);
