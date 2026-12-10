"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { useRender } from "@base-ui/react/use-render";
import { createContext, use } from "react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

type Orientation = "horizontal" | "vertical";

const ButtonGroupContext = createContext<Orientation>("horizontal");

export type ButtonGroupProps = useRender.ComponentProps<"div"> & {
  /** Lays the buttons in a row, or in a column. */
  orientation?: Orientation;
};

/**
 * Joins related `Button`s into one chunky bar, such as Previous and Next, or a split button with a
 * main action and a `MenuTrigger`. The inner corners go square, and each button still presses on its
 * own. Each button is a stop in the tab order. Name the group with `aria-label` or
 * `aria-labelledby`.
 */
export const ButtonGroup = definePart(
  "ButtonGroup",
  ({
    className,
    orientation = "horizontal",
    render,
    ...props
  }: ButtonGroupProps) => {
    const element = useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "flex w-fit max-w-full items-stretch",
            // A focused button rises above its neighbors, so its whole focus ring shows.
            "*:focus-visible:z-10",
            orientation === "horizontal"
              ? [
                  // Square the corners where two buttons meet. Logical sides mirror right to left.
                  "*:not-first:rounded-s-none *:not-last:rounded-e-none",
                  // Each part overlaps the one before it, so two borders become one.
                  "*:not-first:-ms-0.5",
                ]
              : [
                  "flex-col",
                  "*:not-first:rounded-t-none *:not-last:rounded-b-none",
                  "*:not-first:-mt-0.5",
                ],
            className
          ),
          // A `fieldset` is for form controls, and it would disable every button with it. The
          // buttons run actions.
          role: "group",
        },
        props
      ),
      render,
      // Sets `data-slot` and `data-orientation`.
      state: { orientation, slot: "button-group" },
    });

    return (
      <ButtonGroupContext value={orientation}>{element}</ButtonGroupContext>
    );
  }
);

export type ButtonGroupSeparatorProps = Omit<
  ComponentProps<typeof BaseSeparator>,
  "className" | "orientation"
> & {
  className?: string;
};

/**
 * A line between two filled buttons, such as the two halves of a primary split button. Buttons
 * with a border, such as `secondary`, share their border and need no separator.
 */
export const ButtonGroupSeparator = definePart(
  "ButtonGroupSeparator",
  ({ className, ...props }: ButtonGroupSeparatorProps) => {
    const orientation = use(ButtonGroupContext);

    return (
      <BaseSeparator
        data-slot="button-group-separator"
        // The line runs across the group: up and down in a row, side to side in a column.
        orientation={orientation === "horizontal" ? "vertical" : "horizontal"}
        className={cn(
          "relative z-10 shrink-0 bg-[color-mix(in_oklch,currentColor,transparent_70%)]",
          "data-[orientation=horizontal]:h-0.5 data-[orientation=vertical]:w-0.5",
          className
        )}
        {...props}
      />
    );
  }
);
