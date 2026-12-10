import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";
import { DialogContent } from "./dialog.tsx";
import type { DialogContentProps } from "./dialog.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/**
 * A dialog that asks people to confirm an action they cannot undo, such as "Quit the lesson?".
 * It has no close button, and a tap on the backdrop does not close it, so people must pick an
 * answer.
 */
export const AlertDialog = BaseAlertDialog.Root;

/** Opens the alert dialog. Use `asChild` with a `Button` inside to make it a Bloopy button. */
export const AlertDialogTrigger = definePart(
  "AlertDialogTrigger",
  (props: ComponentProps<typeof BaseAlertDialog.Trigger>) => (
    <BaseAlertDialog.Trigger {...props} />
  )
);

export type AlertDialogContentProps = Omit<DialogContentProps, "showClose">;

/**
 * The alert dialog card, with its backdrop. It looks and moves like `DialogContent`, without the
 * close button.
 */
export const AlertDialogContent = definePart(
  "AlertDialogContent",
  (props: AlertDialogContentProps) => (
    <DialogContent showClose={false} {...props} />
  )
);

/** The question. Screen readers read it as the name of the alert dialog. */
export const AlertDialogTitle = definePart(
  "AlertDialogTitle",
  ({
    className,
    ...props
  }: WithClassName<ComponentProps<typeof BaseAlertDialog.Title>>) => (
    <BaseAlertDialog.Title
      className={cn(
        "font-display text-2xl leading-tight font-semibold text-balance",
        className
      )}
      {...props}
    />
  )
);

/*
 * The description (what happens if people go ahead) and the footer (a row for the two answers)
 * are the Dialog parts. Put the safe answer first in the footer, so it gets focus when the dialog
 * opens. On narrow screens the answers stack, and the last one sits on top.
 */
export {
  DialogDescription as AlertDialogDescription,
  DialogFooter as AlertDialogFooter,
} from "./dialog.tsx";

/** Closes the alert dialog. Use `asChild` with a `Button` inside to make it a Bloopy button. */
export const AlertDialogClose = definePart(
  "AlertDialogClose",
  (props: ComponentProps<typeof BaseAlertDialog.Close>) => (
    <BaseAlertDialog.Close {...props} />
  )
);
