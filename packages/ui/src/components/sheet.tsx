"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { createContext, use } from "react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/* Whether the sheet has snap points. Its content scrolls only at the top snap point. */
const SheetSnapContext = createContext(false);

export type SheetProps<Payload = unknown> = BaseDrawer.Root.Props<Payload>;

/**
 * A bottom sheet. It slides up from the bottom edge, and people swipe it down to close it.
 * It is the default overlay on phones. Pass `snapPoints` to stop it at set heights, such as
 * `[0.5, 1]` for half and full height. People drag it up to the next height, and its content
 * scrolls once it reaches `1`.
 */
export const Sheet = <Payload,>(props: SheetProps<Payload>) => (
  <SheetSnapContext value={(props.snapPoints?.length ?? 0) > 0}>
    <BaseDrawer.Root {...props} />
  </SheetSnapContext>
);

/** Opens the sheet. Use `asChild` with a `Button` inside to make it a Bloopy button. */
export const SheetTrigger = definePart(
  "SheetTrigger",
  (props: ComponentProps<typeof BaseDrawer.Trigger>) => (
    <BaseDrawer.Trigger {...props} />
  )
);

export type SheetContentProps = WithClassName<
  ComponentProps<typeof BaseDrawer.Popup>
>;

/**
 * The sheet panel, with its backdrop and a grab handle. It keeps clear of the home indicator.
 * The content scrolls under the handle, so people can always drag the sheet by its top.
 */
export const SheetContent = definePart(
  "SheetContent",
  ({ className, children, ...props }: SheetContentProps) => {
    const snapping = use(SheetSnapContext);

    return (
      <BaseDrawer.Portal>
        {/* The backdrop fades only to 40% while swiping. Below the top snap point the sheet is still
        modal, so the page behind it stays dimmed. Closing fades it out the rest of the way. */}
        <BaseDrawer.Backdrop className="bg-overlay ease-spring-soft fixed inset-0 z-50 min-h-dvh opacity-[calc(1-var(--drawer-swipe-progress)*0.6)] transition-opacity duration-(--duration-sheet) data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*var(--duration-sheet-exit))] data-starting-style:opacity-0 data-swiping:duration-0" />
        <BaseDrawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
          <BaseDrawer.Popup
            className={cn(
              // The popup reaches 3rem below the screen, so a swipe up past the top never shows a gap.
              "group/sheet bg-popover text-popover-foreground -mb-12 flex max-h-[calc(85dvh+3rem)] w-full max-w-lg flex-col rounded-t-2xl pt-3 outline-none",
              // Base UI measures snap points against the whole popup, so take the 3rem back off the
              // snap offset. Without snap points the offset is 0 and max() keeps it at 0.
              "shadow-overlay [transform:translateY(calc(max(0px,var(--drawer-snap-point-offset)_-_3rem)_+_var(--drawer-swipe-movement-y)))]",
              "ease-spring-soft transition-transform duration-(--duration-sheet) data-swiping:select-none",
              "data-starting-style:[transform:translateY(100%)]",
              "data-ending-style:ease-smooth data-ending-style:[transform:translateY(100%)] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*var(--duration-sheet-exit))]",
              className
            )}
            {...props}
          >
            <div
              aria-hidden="true"
              className="flex shrink-0 justify-center pb-3"
            >
              <div className="bg-border h-1.5 w-12 rounded-full" />
            </div>
            <BaseDrawer.Content
              className={cn(
                "flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-5 pt-1 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px)+3rem)]",
                // Below the top snap point, dragging up grows the sheet instead of scrolling it.
                snapping && "group-not-data-expanded/sheet:overflow-y-hidden"
              )}
            >
              {children}
            </BaseDrawer.Content>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    );
  }
);

export const SheetTitle = definePart(
  "SheetTitle",
  ({
    className,
    ...props
  }: WithClassName<ComponentProps<typeof BaseDrawer.Title>>) => (
    <BaseDrawer.Title
      className={cn(
        "font-display text-2xl leading-tight font-semibold text-balance",
        className
      )}
      {...props}
    />
  )
);

export const SheetDescription = definePart(
  "SheetDescription",
  ({
    className,
    ...props
  }: WithClassName<ComponentProps<typeof BaseDrawer.Description>>) => (
    <BaseDrawer.Description
      className={cn(
        "text-muted-foreground text-base font-medium text-pretty",
        className
      )}
      {...props}
    />
  )
);

/** Closes the sheet. Use `asChild` with a `Button` inside to make it a Bloopy button. */
export const SheetClose = definePart(
  "SheetClose",
  (props: ComponentProps<typeof BaseDrawer.Close>) => (
    <BaseDrawer.Close {...props} />
  )
);
