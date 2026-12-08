import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

export type ButtonProps = Omit<
  ComponentProps<typeof BaseButton>,
  "className"
> & {
  className?: string;
};

/**
 * The chunky button. It sits on a solid bottom edge and sinks into it when pressed.
 * Draft: the first component, used to prove the package, tokens, and playground work together.
 */
export const Button = ({ className, ...props }: ButtonProps) => (
  <BaseButton
    className={cn(
      "rounded-chunk inline-flex h-12 cursor-pointer items-center justify-center gap-2 px-6 select-none",
      "bg-primary text-primary-foreground font-extrabold",
      "shadow-[0_var(--bloopy-press-depth)_0_0_var(--color-primary-edge)]",
      "transition-[translate,box-shadow] duration-100 ease-out",
      "active:translate-y-(--bloopy-press-depth) active:shadow-none",
      "focus-visible:outline-primary/40 focus-visible:outline-4 focus-visible:outline-offset-2",
      "data-disabled:cursor-not-allowed data-disabled:opacity-50",
      className
    )}
    {...props}
  />
);
