import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type FieldsetProps = WithClassName<
  ComponentProps<typeof BaseFieldset.Root>
>;

/** Groups related fields under one legend, such as "Your account". `disabled` disables them all. */
export const Fieldset = definePart(
  "Fieldset",
  ({ className, ...props }: FieldsetProps) => (
    <BaseFieldset.Root
      className={cn("m-0 flex min-w-0 flex-col gap-5 border-0 p-0", className)}
      {...props}
    />
  )
);

export type FieldsetLegendProps = WithClassName<
  ComponentProps<typeof BaseFieldset.Legend>
>;

/** The title of a `Fieldset`. Screen readers read it as the name of the group. */
export const FieldsetLegend = definePart(
  "FieldsetLegend",
  ({ className, ...props }: FieldsetLegendProps) => (
    <BaseFieldset.Legend
      className={cn(
        "font-display data-disabled:text-muted-foreground text-xl font-semibold text-balance",
        className
      )}
      {...props}
    />
  )
);
