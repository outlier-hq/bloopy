"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/** A window over the page that needs attention. On phones, prefer a Sheet. */
export const Dialog = BaseDialog.Root;

/** Opens the dialog. Use `asChild` with a `Button` inside to make it a Bloopy button. */
export const DialogTrigger = definePart(
  "DialogTrigger",
  (props: ComponentProps<typeof BaseDialog.Trigger>) => (
    <BaseDialog.Trigger {...props} />
  )
);

export type DialogContentProps = WithClassName<
  ComponentProps<typeof BaseDialog.Popup>
> & {
  /** Shows a round close button in the corner. */
  showClose?: boolean;
};

/** The dialog card, with its backdrop. It pops in with a spring. */
export const DialogContent = definePart(
  "DialogContent",
  ({ className, children, showClose = true, ...props }: DialogContentProps) => {
    const { messages } = useLocale();

    return (
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="bg-overlay ease-spring fixed inset-0 z-50 backdrop-blur-[2px] transition-opacity duration-(--duration-enter) data-ending-style:opacity-0 data-ending-style:duration-(--duration-exit) data-starting-style:opacity-0" />
        <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <BaseDialog.Popup
            className={cn(
              // The corner radius is the radius of the buttons inside plus the padding, so the corners nest.
              "chunky-static bg-popover text-popover-foreground relative flex w-full max-w-md flex-col gap-4 rounded-[calc(var(--radius-lg)+1.5rem)] border-2 border-transparent p-6 outline-none [--chunky-shadow:var(--elevation-overlay)]",
              "ease-spring transition-[scale,opacity] duration-(--duration-enter)",
              "data-starting-style:scale-[0.96] data-starting-style:opacity-0",
              "data-ending-style:scale-[0.96] data-ending-style:opacity-0 data-ending-style:duration-(--duration-exit)",
              className
            )}
            {...props}
          >
            {children}
            {showClose ? (
              <BaseDialog.Close
                aria-label={messages.dialog.close}
                className="focus-ring hit-area text-muted-foreground hover:bg-muted absolute end-4 top-4 flex size-10 cursor-pointer items-center justify-center rounded-full transition-[background-color,scale] active:scale-[0.96]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  className="size-5"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </BaseDialog.Close>
            ) : null}
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    );
  }
);

export const DialogTitle = definePart(
  "DialogTitle",
  ({
    className,
    ...props
  }: WithClassName<ComponentProps<typeof BaseDialog.Title>>) => (
    <BaseDialog.Title
      className={cn(
        "font-display pe-10 text-2xl leading-tight font-semibold text-balance",
        className
      )}
      {...props}
    />
  )
);

export const DialogDescription = definePart(
  "DialogDescription",
  ({
    className,
    ...props
  }: WithClassName<ComponentProps<typeof BaseDialog.Description>>) => (
    <BaseDialog.Description
      className={cn(
        "text-muted-foreground text-base font-medium text-pretty",
        className
      )}
      {...props}
    />
  )
);

export const DialogFooter = definePart(
  "DialogFooter",
  ({ className, render, ...props }: useRender.ComponentProps<"div">) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end",
            className
          ),
        },
        props
      ),
      render,
    })
);

/** Closes the dialog. Use `asChild` with a `Button` inside to make it a Bloopy button. */
export const DialogClose = definePart(
  "DialogClose",
  (props: ComponentProps<typeof BaseDialog.Close>) => (
    <BaseDialog.Close {...props} />
  )
);
