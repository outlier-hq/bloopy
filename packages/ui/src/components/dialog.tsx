"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/** A window over the page that needs attention. On phones, prefer a Sheet. */
export const Dialog = BaseDialog.Root;

/** Opens the dialog. Use `render={<Button />}` to make it a Bloopy button. */
export const DialogTrigger = BaseDialog.Trigger;

export type DialogContentProps = WithClassName<
  ComponentProps<typeof BaseDialog.Popup>
> & {
  /** Shows a round close button in the corner. */
  showClose?: boolean;
};

/** The dialog card, with its backdrop. It pops in with a spring. */
export const DialogContent = ({
  className,
  children,
  showClose = true,
  ...props
}: DialogContentProps) => {
  const { messages } = useLocale();

  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="bg-overlay ease-smooth fixed inset-0 z-50 backdrop-blur-[2px] transition-opacity duration-(--duration-enter) data-ending-style:opacity-0 data-ending-style:duration-(--duration-exit) data-starting-style:opacity-0" />
      <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <BaseDialog.Popup
          className={cn(
            // The corner radius is the radius of the buttons inside plus the padding, so the corners nest.
            "chunky-static border-border bg-popover text-popover-foreground relative flex w-full max-w-md flex-col gap-4 rounded-[calc(var(--radius-lg)+1.5rem)] border-2 p-6 outline-none [--chunky-depth:var(--press-depth-lg)]",
            "ease-spring-soft transition-[scale,opacity] duration-(--duration-enter)",
            "data-starting-style:scale-90 data-starting-style:opacity-0",
            "data-ending-style:ease-smooth data-ending-style:scale-90 data-ending-style:opacity-0 data-ending-style:duration-(--duration-exit)",
            className
          )}
          {...props}
        >
          {children}
          {showClose ? (
            <BaseDialog.Close
              aria-label={messages.dialog.close}
              className="focus-ring hit-area text-muted-foreground hover:bg-muted transition-spring absolute end-4 top-4 flex size-10 cursor-pointer items-center justify-center rounded-full active:scale-90 active:duration-(--duration-press) active:ease-out"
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
};

export const DialogTitle = ({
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
);

export const DialogDescription = ({
  className,
  ...props
}: WithClassName<ComponentProps<typeof BaseDialog.Description>>) => (
  <BaseDialog.Description
    className={cn(
      "text-muted-foreground text-base font-semibold text-pretty",
      className
    )}
    {...props}
  />
);

export const DialogFooter = ({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) =>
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
  });

/** Closes the dialog. Use `render={<Button />}` to make it a Bloopy button. */
export const DialogClose = BaseDialog.Close;
