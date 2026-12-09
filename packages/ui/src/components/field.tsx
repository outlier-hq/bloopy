import { Field as BaseField } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type FieldProps = WithClassName<ComponentProps<typeof BaseField.Root>>;

/** Groups a label, a control, a description, and an error message, and connects them for screen readers. */
export const Field = ({ className, ...props }: FieldProps) => (
  <BaseField.Root className={cn("flex flex-col gap-2", className)} {...props} />
);

export type FieldLabelProps = WithClassName<
  ComponentProps<typeof BaseField.Label>
>;

export const FieldLabel = ({ className, ...props }: FieldLabelProps) => (
  <BaseField.Label
    className={cn(
      "data-disabled:text-muted-foreground text-base font-extrabold",
      className
    )}
    {...props}
  />
);

export type FieldDescriptionProps = WithClassName<
  ComponentProps<typeof BaseField.Description>
>;

export const FieldDescription = ({
  className,
  ...props
}: FieldDescriptionProps) => (
  <BaseField.Description
    className={cn("text-muted-foreground text-sm font-semibold", className)}
    {...props}
  />
);

export type FieldErrorProps = WithClassName<
  ComponentProps<typeof BaseField.Error>
>;

/** Shows a validation message. It shakes in so the person notices it. */
export const FieldError = ({ className, ...props }: FieldErrorProps) => (
  <BaseField.Error
    className={cn(
      "animate-shake text-destructive-ink flex items-center gap-1.5 text-sm font-bold motion-reduce:animate-none",
      className
    )}
    {...props}
  />
);

export type InputProps = WithClassName<ComponentProps<typeof BaseInput>>;

/**
 * A text input. It sits in a soft well, the opposite of a raised button, so people can tell
 * what to type in and what to press. The text is 16px, so iOS does not zoom in on focus.
 */
export const Input = ({ className, ...props }: InputProps) => (
  <BaseInput
    className={cn(
      "border-input bg-card text-foreground h-12 w-full min-w-0 rounded-lg border-2 px-4 text-base font-semibold",
      "shadow-[inset_0_3px_0_0_var(--muted)] transition-[border-color,box-shadow,background-color] duration-150",
      "placeholder:text-muted-foreground placeholder:font-semibold",
      "focus:border-primary outline-none focus:shadow-[inset_0_3px_0_0_var(--muted),0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
      "data-invalid:border-destructive data-invalid:bg-destructive-soft data-invalid:focus:shadow-[inset_0_3px_0_0_var(--muted),0_0_0_4px_color-mix(in_oklch,var(--destructive),transparent_60%)]",
      "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:cursor-not-allowed",
      className
    )}
    {...props}
  />
);

export type TextareaProps = WithClassName<ComponentProps<"textarea">>;

/**
 * A text box for longer answers, in the same soft well as `Input`. It grows with its text up to
 * a limit, in browsers that support `field-sizing`. Elsewhere, people can drag it taller.
 */
export const Textarea = ({ className, rows = 3, ...props }: TextareaProps) => (
  <BaseField.Control
    render={
      <textarea
        rows={rows}
        className={cn(
          "border-input bg-card text-foreground block max-h-80 min-h-28 w-full min-w-0 resize-y rounded-lg border-2 px-4 py-3 text-base leading-snug font-semibold",
          "field-sizing-content supports-[field-sizing:content]:resize-none",
          "shadow-[inset_0_3px_0_0_var(--muted)] transition-[border-color,box-shadow,background-color] duration-150",
          "placeholder:text-muted-foreground placeholder:font-semibold",
          "focus:border-primary outline-none focus:shadow-[inset_0_3px_0_0_var(--muted),0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
          "data-invalid:border-destructive data-invalid:bg-destructive-soft data-invalid:focus:shadow-[inset_0_3px_0_0_var(--muted),0_0_0_4px_color-mix(in_oklch,var(--destructive),transparent_60%)]",
          "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:cursor-not-allowed",
          className
        )}
        {...props}
      />
    }
  />
);
