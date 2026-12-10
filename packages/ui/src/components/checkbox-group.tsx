import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";
import { Checkbox } from "./checkbox.tsx";
import type { CheckboxProps } from "./checkbox.tsx";

export type CheckboxGroupProps = Omit<
  ComponentProps<typeof BaseCheckboxGroup>,
  "className"
> & {
  className?: string;
};

/**
 * A set of checkboxes that share one value: the list of ticked `value`s. Name it with a
 * `CheckboxGroupLabel`. For a "Select all" box, pass every value as `allValues` and add a
 * `CheckboxGroupItem` with `parent`. Inside a `Field` with a `name`, a `Form` submits the list.
 */
export const CheckboxGroup = definePart(
  "CheckboxGroup",
  ({ className, disabled, ...props }: CheckboxGroupProps) => (
    <BaseFieldset.Root
      disabled={disabled}
      className={cn(
        "flex flex-col items-start gap-3",
        "has-[>[data-slot=checkbox-group-parent]]:[&>[data-slot=checkbox-group-item]]:ms-10",
        className
      )}
      render={<BaseCheckboxGroup disabled={disabled} {...props} />}
    />
  )
);

export type CheckboxGroupLabelProps = Omit<
  ComponentProps<typeof BaseFieldset.Legend>,
  "className"
> & {
  className?: string;
};

/** The name of a `CheckboxGroup`. Screen readers read it with each checkbox in the group. */
export const CheckboxGroupLabel = definePart(
  "CheckboxGroupLabel",
  ({ className, ...props }: CheckboxGroupLabelProps) => (
    <BaseFieldset.Legend
      className={cn(
        "data-disabled:text-muted-foreground text-base font-semibold",
        className
      )}
      {...props}
    />
  )
);

export type CheckboxGroupItemProps = CheckboxProps & {
  /** Classes for the row. Every other prop goes on the checkbox. */
  className?: string;
};

/**
 * One checkbox in a `CheckboxGroup`, with its text in a label, so the whole row is a large target.
 * Give it a `value`, or `parent` for the "Select all" box, which shows a dash when only some
 * boxes are ticked.
 */
export const CheckboxGroupItem = definePart(
  "CheckboxGroupItem",
  ({ className, children, parent, ...props }: CheckboxGroupItemProps) => (
    <label
      data-slot={
        parent === true ? "checkbox-group-parent" : "checkbox-group-item"
      }
      className={cn(
        "has-data-disabled:text-muted-foreground flex cursor-pointer items-center gap-3 font-semibold has-data-disabled:cursor-not-allowed",
        className
      )}
    >
      <Checkbox parent={parent} {...props} />
      {children}
    </label>
  )
);
