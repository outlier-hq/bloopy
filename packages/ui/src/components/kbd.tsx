import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

export type KbdProps = ComponentProps<"kbd">;

/**
 * One key on a keyboard, such as `Esc` or `K`. It looks like a small chunky key on a solid edge.
 * Put a symbol, such as ⌘, next to a hidden name, so screen readers say "Command".
 */
export const Kbd = ({ className, ...props }: KbdProps) => (
  <kbd
    className={cn(
      "chunky-static border-border bg-card text-muted-foreground inline-flex h-6 min-w-6 shrink-0 items-center justify-center gap-1 rounded-md border-2 px-1.5 font-sans text-xs leading-none font-extrabold whitespace-nowrap select-none [--chunky-depth:var(--press-depth-sm)]",
      "[&_svg]:size-3.5 [&_svg]:shrink-0",
      className
    )}
    {...props}
  />
);

export type KbdGroupProps = ComponentProps<"kbd">;

/** Keys pressed together, such as Ctrl K. Put a `Kbd` in it for each key. */
export const KbdGroup = ({ className, ...props }: KbdGroupProps) => (
  <kbd
    className={cn(
      "text-muted-foreground inline-flex shrink-0 items-center gap-1 font-sans text-xs font-extrabold",
      className
    )}
    {...props}
  />
);
