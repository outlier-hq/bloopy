import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/** A bubble of extra content next to its trigger, such as a word hint or a stat breakdown. */
export const Popover = BasePopover.Root;

/** Opens the popover. Use `asChild` with a `Button` inside to make it a Bloopy button. */
export const PopoverTrigger = definePart(
  "PopoverTrigger",
  (props: ComponentProps<typeof BasePopover.Trigger>) => (
    <BasePopover.Trigger {...props} />
  )
);

/** The classes of the popover bubble, for a popup built on Base UI Popover, such as coach marks. */
export const popoverPopupStyles = cn(
  "chunky-static bg-popover text-popover-foreground flex max-w-[min(20rem,calc(100vw-2rem))] origin-(--transform-origin) flex-col gap-2 rounded-xl border-2 border-transparent p-4 outline-none [--chunky-shadow:var(--elevation-overlay)]",
  "ease-spring transition-[scale,opacity] duration-(--duration-popup) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-ending-style:ease-out data-starting-style:scale-95 data-starting-style:opacity-0"
);

/**
 * The classes that place a bubble's tail on the side of its anchor. Use them on the `Arrow` part of
 * another Base UI popup, such as a preview card.
 */
export const popoverArrowStyles =
  "data-[side=bottom]:top-[-11px] data-[side=inline-end]:start-[-15px] data-[side=inline-end]:-rotate-90 data-[side=inline-start]:end-[-15px] data-[side=inline-start]:rotate-90 data-[side=left]:right-[-15px] data-[side=left]:rotate-90 data-[side=right]:left-[-15px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-11px] data-[side=top]:rotate-180 rtl:data-[side=inline-end]:rotate-90 rtl:data-[side=inline-start]:-rotate-90";

/** The shape of the tail, in the colors of the bubble. Put it in an `Arrow` part. */
export const PopoverTail = definePart("PopoverTail", () => (
  <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true">
    <path d="M0 12c4 0 7-9 11-9s7 9 11 9Z" className="fill-popover" />
    <path
      d="M0 12c4 0 7-9 11-9s7 9 11 9"
      fill="none"
      strokeWidth={2}
      className="stroke-border"
    />
  </svg>
));

/** The tail of a popover bubble. It points at the anchor from whichever side the bubble is on. */
export const PopoverArrow = definePart("PopoverArrow", () => (
  <BasePopover.Arrow className={popoverArrowStyles}>
    <PopoverTail />
  </BasePopover.Arrow>
));

export type PopoverContentProps = WithClassName<
  ComponentProps<typeof BasePopover.Popup>
> & {
  side?: ComponentProps<typeof BasePopover.Positioner>["side"];
  align?: ComponentProps<typeof BasePopover.Positioner>["align"];
  sideOffset?: number;
};

/** A raised card bubble with a tail. It pops in from its trigger. */
export const PopoverContent = definePart(
  "PopoverContent",
  ({
    className,
    children,
    side = "bottom",
    align = "center",
    sideOffset = 12,
    ...props
  }: PopoverContentProps) => (
    <BasePopover.Portal>
      <BasePopover.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <BasePopover.Popup
          className={cn(popoverPopupStyles, className)}
          {...props}
        >
          {children}
          <PopoverArrow />
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
);

export const PopoverTitle = definePart(
  "PopoverTitle",
  ({
    className,
    ...props
  }: WithClassName<ComponentProps<typeof BasePopover.Title>>) => (
    <BasePopover.Title
      className={cn("text-base font-semibold text-balance", className)}
      {...props}
    />
  )
);

export const PopoverDescription = definePart(
  "PopoverDescription",
  ({
    className,
    ...props
  }: WithClassName<ComponentProps<typeof BasePopover.Description>>) => (
    <BasePopover.Description
      className={cn(
        "text-muted-foreground text-sm font-medium text-pretty",
        className
      )}
      {...props}
    />
  )
);

export const PopoverClose = definePart(
  "PopoverClose",
  (props: ComponentProps<typeof BasePopover.Close>) => (
    <BasePopover.Close {...props} />
  )
);
