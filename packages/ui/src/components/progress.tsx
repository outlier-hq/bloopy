import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";

const tones = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  info: "bg-info",
  xp: "bg-xp",
  streak: "bg-streak",
} as const;

export type ProgressTone = keyof typeof tones;

export type ProgressProps = Omit<
  ComponentProps<typeof BaseProgress.Root>,
  "className"
> & {
  className?: string;
  tone?: ProgressTone;
  /** A visible label above the bar. Without it, pass `aria-label`. */
  label?: ReactNode;
  /** Shows the formatted value next to the label. */
  showValue?: boolean;
};

/**
 * A thick candy progress bar. The fill springs forward and has a glossy stripe, like a filled tube.
 */
export const Progress = ({
  className,
  tone = "primary",
  label,
  showValue = false,
  ...props
}: ProgressProps) => (
  <BaseProgress.Root
    className={cn("flex w-full flex-col gap-2", className)}
    {...props}
  >
    {label === undefined && !showValue ? null : (
      <div className="flex items-center justify-between gap-3 text-sm font-extrabold">
        {label === undefined ? (
          <span />
        ) : (
          <BaseProgress.Label>{label}</BaseProgress.Label>
        )}
        {showValue ? (
          <BaseProgress.Value className="text-muted-foreground" />
        ) : null}
      </div>
    )}
    <BaseProgress.Track className="bg-muted h-4 w-full overflow-hidden rounded-full shadow-[inset_0_3px_0_0_color-mix(in_oklch,var(--foreground),transparent_92%)]">
      <BaseProgress.Indicator
        className={cn(
          "ease-spring-soft relative block h-full rounded-full transition-[width] duration-700",
          "after:bg-shine after:absolute after:inset-x-2 after:top-[3px] after:h-1 after:rounded-full after:content-['']",
          tones[tone]
        )}
      />
    </BaseProgress.Track>
  </BaseProgress.Root>
);
