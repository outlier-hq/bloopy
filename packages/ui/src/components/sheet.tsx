import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/**
 * A bottom sheet. It slides up from the bottom edge, and people swipe it down to close it.
 * It is the default overlay on phones.
 */
export const Sheet = BaseDrawer.Root;

/** Opens the sheet. Use `render={<Button />}` to make it a Bloopy button. */
export const SheetTrigger = BaseDrawer.Trigger;

export type SheetContentProps = WithClassName<
  ComponentProps<typeof BaseDrawer.Popup>
>;

/** The sheet panel, with its backdrop and a grab handle. It keeps clear of the home indicator. */
export const SheetContent = ({
  className,
  children,
  ...props
}: SheetContentProps) => (
  <BaseDrawer.Portal>
    <BaseDrawer.Backdrop className="bg-overlay ease-smooth fixed inset-0 z-50 min-h-dvh opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-(--duration-enter) data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*300ms)] data-starting-style:opacity-0 data-swiping:duration-0" />
    <BaseDrawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
      <BaseDrawer.Popup
        className={cn(
          // The popup reaches 3rem below the screen, so the spring overshoot never shows a gap.
          "border-border bg-popover text-popover-foreground -mb-12 flex max-h-[calc(85dvh+3rem)] w-full max-w-lg flex-col overflow-y-auto overscroll-contain rounded-t-[2rem] border-2 border-b-0 px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px)+3rem)] outline-none",
          "[transform:translateY(var(--drawer-swipe-movement-y))] shadow-[0_-6px_0_0_var(--card-edge)]",
          "ease-spring-soft transition-transform duration-[500ms] data-swiping:select-none",
          "data-starting-style:[transform:translateY(100%)]",
          "data-ending-style:ease-smooth data-ending-style:[transform:translateY(100%)] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*350ms)]",
          className
        )}
        {...props}
      >
        <div
          aria-hidden="true"
          className="bg-border mx-auto mb-4 h-1.5 w-12 shrink-0 rounded-full"
        />
        <BaseDrawer.Content className="flex flex-col gap-4">
          {children}
        </BaseDrawer.Content>
      </BaseDrawer.Popup>
    </BaseDrawer.Viewport>
  </BaseDrawer.Portal>
);

export const SheetTitle = ({
  className,
  ...props
}: WithClassName<ComponentProps<typeof BaseDrawer.Title>>) => (
  <BaseDrawer.Title
    className={cn(
      "font-display text-2xl leading-tight font-semibold",
      className
    )}
    {...props}
  />
);

export const SheetDescription = ({
  className,
  ...props
}: WithClassName<ComponentProps<typeof BaseDrawer.Description>>) => (
  <BaseDrawer.Description
    className={cn("text-muted-foreground text-base font-semibold", className)}
    {...props}
  />
);

/** Closes the sheet. Use `render={<Button />}` to make it a Bloopy button. */
export const SheetClose = BaseDrawer.Close;
