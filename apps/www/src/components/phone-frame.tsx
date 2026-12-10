import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/* oxlint-disable shadcn/no-arbitrary-values -- The frame draws a phone around the demos. Its sizes are the device, not app UI. */

/**
 * A phone-shaped frame for the demo app. Below the `sm` breakpoint it can drop the frame, so the
 * app fills a real phone screen.
 */
export const PhoneFrame = ({
  children,
  className,
  bare = false,
}: {
  children: ReactNode;
  className?: string;
  /** Drops the frame on small screens. */
  bare?: boolean;
}) => (
  <div
    className={cn(
      "relative mx-auto w-full max-w-[390px] shrink-0",
      bare
        ? "sm:border-foreground h-[calc(100dvh-4rem)] sm:h-[780px] sm:rounded-[3rem] sm:border-[10px] sm:shadow-[0_10px_0_0_var(--border)]"
        : "border-foreground h-[720px] rounded-[3rem] border-[10px] shadow-[0_10px_0_0_var(--border)]",
      className
    )}
  >
    <div
      className={cn(
        "h-full overflow-hidden",
        bare ? "sm:rounded-[2.4rem]" : "rounded-[2.4rem]"
      )}
    >
      {children}
    </div>
  </div>
);
