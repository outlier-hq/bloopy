import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type ScrollAreaProps = WithClassName<
  ComponentProps<typeof BaseScrollArea.Root>
> & {
  /** Classes for the box that scrolls, such as padding around the content. */
  viewportClassName?: string;
};

const Scrollbar = ({
  orientation,
}: {
  orientation: "vertical" | "horizontal";
}) => (
  <BaseScrollArea.Scrollbar
    orientation={orientation}
    className={cn(
      // A round track with a chunky thumb. It shows while the pointer is over the area or while
      // it scrolls, as a native overlay scrollbar does, and fades without moving.
      "bg-muted flex rounded-full p-0.5 opacity-0 transition-opacity duration-(--duration-exit) select-none",
      "data-hovering:opacity-100 data-hovering:duration-(--duration-enter) data-scrolling:opacity-100 data-scrolling:duration-0",
      "data-[orientation=horizontal]:m-1 data-[orientation=horizontal]:h-3 data-[orientation=vertical]:m-1 data-[orientation=vertical]:w-3",
      // A scrollbar that has faded out does not catch the pointer.
      "pointer-events-none data-hovering:pointer-events-auto data-scrolling:pointer-events-auto"
    )}
  >
    <BaseScrollArea.Thumb className="bg-input hover:bg-muted-foreground active:bg-primary w-full rounded-full transition-[background-color] duration-(--duration-exit) data-[orientation=horizontal]:h-full" />
  </BaseScrollArea.Scrollbar>
);

/**
 * A box that scrolls its content with round, chunky scrollbars that show on hover and while
 * scrolling. Give it a height, such as `h-72`, or a width for sideways content. On touch screens
 * it scrolls as the browser does.
 */
export const ScrollArea = definePart(
  "ScrollArea",
  ({ className, viewportClassName, children, ...props }: ScrollAreaProps) => (
    <BaseScrollArea.Root
      className={cn("relative flex min-h-0 min-w-0 overflow-hidden", className)}
      {...props}
    >
      <BaseScrollArea.Viewport
        className={cn(
          "focus-ring h-full w-full flex-1 overscroll-contain rounded-[inherit] focus-visible:-outline-offset-3",
          viewportClassName
        )}
      >
        <BaseScrollArea.Content>{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <Scrollbar orientation="vertical" />
      <Scrollbar orientation="horizontal" />
      <BaseScrollArea.Corner />
    </BaseScrollArea.Root>
  )
);
