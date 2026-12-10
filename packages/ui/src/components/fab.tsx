import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";
import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";

export type FabProps = Omit<
  ButtonProps,
  "size" | "block" | "children" | "aria-label"
> & {
  /** The icon, such as a plus. */
  icon: ReactNode;
} & (
    | {
        /** A short label next to the icon, such as "New lesson". */
        children: ReactNode;
        "aria-label"?: string;
      }
    | {
        children?: undefined;
        /** The accessible name of a round button with only an icon. */
        "aria-label": string;
      }
  );

/**
 * The floating action button: one big round button for the main action of a screen. It floats
 * over the content at the bottom end of the screen and keeps clear of the home indicator. Set
 * `--fab-offset` to lift it above a `TabBar`, or pass `className="absolute"` to float it inside a positioned box instead of the screen.
 */
export const Fab = definePart(
  "Fab",
  ({ className, icon, children, variant = "primary", ...props }: FabProps) => (
    <Button
      variant={variant}
      size="lg"
      className={cn(
        "fixed end-4 bottom-[calc(1rem+var(--fab-offset,0px)+env(safe-area-inset-bottom,0px))] z-30 h-16 rounded-full [&_svg]:size-7",
        // It pops in when it appears. `backwards` lets the press scale it again afterwards.
        "motion-safe:animate-[pop-in_var(--duration-enter)_var(--spring)_backwards]",
        children === undefined ? "w-16 px-0" : "ps-5 pe-6",
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </Button>
  )
);
