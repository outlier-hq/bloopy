import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";
import {
  PopoverTail,
  popoverArrowStyles,
  popoverPopupStyles,
} from "./popover.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/**
 * A peek at what a link leads to, such as a profile or a lesson, when people hover over the link
 * or focus it. Touch screens have no hover, so the link must work on its own.
 */
export const PreviewCard = BasePreviewCard.Root;

export type PreviewCardTriggerProps = WithClassName<
  ComponentProps<typeof BasePreviewCard.Trigger>
>;

/**
 * The link that opens the preview card. It renders an `a` with a thick underline. Pass
 * `render={<Link to="..." />}` to use your router's link.
 */
export const PreviewCardTrigger = definePart(
  "PreviewCardTrigger",
  ({ className, ...props }: PreviewCardTriggerProps) => (
    <BasePreviewCard.Trigger
      className={cn(
        "focus-ring text-primary-ink decoration-primary/40 hover:decoration-primary data-popup-open:decoration-primary rounded-sm font-semibold underline decoration-2 underline-offset-4 transition-[text-decoration-color] duration-(--duration-exit)",
        className
      )}
      {...props}
    />
  )
);

export type PreviewCardContentProps = WithClassName<
  ComponentProps<typeof BasePreviewCard.Popup>
> & {
  side?: ComponentProps<typeof BasePreviewCard.Positioner>["side"];
  align?: ComponentProps<typeof BasePreviewCard.Positioner>["align"];
  sideOffset?: number;
};

/** The card, with a tail. It looks and pops in like a `Popover`. */
export const PreviewCardContent = definePart(
  "PreviewCardContent",
  ({
    className,
    children,
    side = "bottom",
    align = "center",
    sideOffset = 12,
    ...props
  }: PreviewCardContentProps) => (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={12}
        className="z-50"
      >
        <BasePreviewCard.Popup
          className={cn(popoverPopupStyles, "w-72 gap-3", className)}
          {...props}
        >
          {children}
          <BasePreviewCard.Arrow className={popoverArrowStyles}>
            <PopoverTail />
          </BasePreviewCard.Arrow>
        </BasePreviewCard.Popup>
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  )
);
