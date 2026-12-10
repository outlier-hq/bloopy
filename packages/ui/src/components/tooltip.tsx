import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

/** Lets tooltips share a delay, so moving between them is quick. Render it once near the root. */
export const TooltipProvider = BaseTooltip.Provider;

/**
 * A short hint on hover or focus. Touch screens have no hover, so never hide anything important
 * in a tooltip.
 */
export const Tooltip = BaseTooltip.Root;

/** The element the tooltip describes. Use `asChild` with an `IconButton` inside for an icon button. */
export const TooltipTrigger = definePart(
  "TooltipTrigger",
  (props: ComponentProps<typeof BaseTooltip.Trigger>) => (
    <BaseTooltip.Trigger {...props} />
  )
);

export type TooltipContentProps = Omit<
  ComponentProps<typeof BaseTooltip.Popup>,
  "className"
> & {
  className?: string;
  side?: ComponentProps<typeof BaseTooltip.Positioner>["side"];
  sideOffset?: number;
};

/** A dark bubble with a tail. It pops in from its trigger. */
export const TooltipContent = definePart(
  "TooltipContent",
  ({
    className,
    children,
    side = "top",
    sideOffset = 10,
    ...props
  }: TooltipContentProps) => (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner
        side={side}
        sideOffset={sideOffset}
        className="z-50"
      >
        <BaseTooltip.Popup
          className={cn(
            "bg-foreground text-background origin-(--transform-origin) rounded-lg px-3 py-2 text-sm font-semibold",
            "ease-spring transition-[scale,opacity] duration-(--duration-tooltip) data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0",
            // Moving from one tooltip to the next shows it at once, without a second pop.
            "data-instant:transition-none",
            className
          )}
          {...props}
        >
          {children}
          <BaseTooltip.Arrow className="data-[side=bottom]:top-[-7px] data-[side=inline-end]:start-[-7px] data-[side=inline-end]:-rotate-90 data-[side=inline-start]:end-[-7px] data-[side=inline-start]:rotate-90 data-[side=left]:right-[-7px] data-[side=left]:rotate-90 data-[side=right]:left-[-7px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-7px] data-[side=top]:rotate-180 rtl:data-[side=inline-end]:rotate-90 rtl:data-[side=inline-start]:-rotate-90">
            <svg
              width="16"
              height="8"
              viewBox="0 0 16 8"
              className="fill-foreground"
              aria-hidden="true"
            >
              <path d="M0 8c3 0 5-6 8-6s5 6 8 6Z" />
            </svg>
          </BaseTooltip.Arrow>
        </BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  )
);
