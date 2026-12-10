"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

/*
 * A tree is a nested list of disclosures, not an ARIA `tree` widget. Each branch is a Base UI
 * Collapsible: a native button with `aria-expanded` that shows and hides a nested list. Every row
 * is in the tab order, and screen readers hear lists, buttons, and links that they already know.
 * See the docs page for why.
 */

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type TreeViewProps = useRender.ComponentProps<"ul">;

/**
 * A nested list that people open one branch at a time, such as a course outline, a file list, or
 * docs navigation. Put `TreeViewBranch`, `TreeViewItem`, and `TreeViewLink` in it. Wrap it in a
 * `nav` with a name when it navigates.
 */
export const TreeView = definePart(
  "TreeView",
  ({ className, render, ...props }: TreeViewProps) =>
    useRender({
      defaultTagName: "ul",
      props: mergeProps<"ul">(
        { className: cn("flex min-w-0 flex-col gap-0.5", className) },
        props
      ),
      render,
      state: { slot: "tree-view" },
    })
);

/* A row: a branch's trigger, or a leaf. */
const rowStyles = cn(
  "focus-ring relative flex min-h-11 w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg px-2 text-start text-base font-semibold no-underline select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-offset-0",
  "[&_svg]:size-5 [&_svg]:shrink-0",
  "text-foreground hover:bg-muted",
  "transition-[background-color,color] duration-(--duration-release) ease-out",
  "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60 data-disabled:hover:bg-transparent"
);

/*
 * A leaf leaves room for the chevron, so its label lines up with the labels of the branches. The
 * active leaf is tinted but keeps its weight: a bolder label is wider, and could wrap to a new
 * line and push the rows below it down.
 */
const leafStyles = cn(
  rowStyles,
  "ps-9",
  "data-active:bg-primary-soft data-active:text-primary-ink"
);

export type TreeViewBranchProps = WithClassName<
  ComponentProps<typeof BaseCollapsible.Root>
>;

/**
 * A row that opens to show more rows, such as a unit with its lessons or a folder. Put a
 * `TreeViewTrigger` and a `TreeViewPanel` in it. Pass `defaultOpen`, or control it with `open`
 * and `onOpenChange`.
 */
export const TreeViewBranch = definePart(
  "TreeViewBranch",
  ({ className, ...props }: TreeViewBranchProps) => (
    <BaseCollapsible.Root
      render={<li />}
      className={cn("flex min-w-0 flex-col", className)}
      {...props}
    />
  )
);

export type TreeViewTriggerProps = WithClassName<
  ComponentProps<typeof BaseCollapsible.Trigger>
> & {
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * The button that opens and closes a branch. Its chevron points to the end of the line and turns
 * down when the branch opens. Put an icon before the label if you like.
 */
export const TreeViewTrigger = definePart(
  "TreeViewTrigger",
  ({ className, children, cue, ...props }: TreeViewTriggerProps) => {
    const pressProps = usePress(cue);

    return (
      <BaseCollapsible.Trigger
        className={cn("group/tree-trigger", rowStyles, className)}
        {...mergeProps(pressProps, props)}
      >
        <span
          aria-hidden="true"
          className={cn(
            "text-muted-foreground flex shrink-0",
            "ease-spring transition-[rotate] duration-(--duration-release) rtl:-scale-x-100",
            "group-data-panel-open/tree-trigger:rotate-90 rtl:group-data-panel-open/tree-trigger:-rotate-90"
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9.5 6 6 6-6 6" />
          </svg>
        </span>
        {children}
      </BaseCollapsible.Trigger>
    );
  }
);

export type TreeViewPanelProps = WithClassName<
  ComponentProps<typeof BaseCollapsible.Panel>
>;

/**
 * The rows inside a branch. They sit to the end of a guide line that runs down from the
 * branch's chevron. Its height animates, and with reduced motion it opens at once. `className`
 * styles the nested list.
 */
export const TreeViewPanel = definePart(
  "TreeViewPanel",
  ({ className, children, ...props }: TreeViewPanelProps) => (
    <BaseCollapsible.Panel
      className={cn(
        "h-(--collapsible-panel-height) w-full overflow-hidden",
        // The height changes the layout, so reduced motion opens and closes it at once.
        "ease-spring transition-[height] duration-(--duration-popup) motion-reduce:transition-none",
        "data-ending-style:h-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:h-0"
      )}
      {...props}
    >
      <ul
        className={cn(
          // The guide line sits under the middle of the chevron: the row's padding plus half the
          // chevron, less half the line.
          "border-border ms-[calc(1.125rem-1px)] flex min-w-0 flex-col gap-0.5 border-s-2 py-0.5 ps-1.5",
          className
        )}
      >
        {children}
      </ul>
    </BaseCollapsible.Panel>
  )
);

export type TreeViewItemProps = WithClassName<
  ComponentProps<typeof BaseButton>
> & {
  /** Marks the selected row, such as the open file. Screen readers hear it as current. */
  active?: boolean;
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * A leaf that runs an action, such as opening a file in the same screen. For a leaf that goes to
 * another page, use `TreeViewLink`.
 */
export const TreeViewItem = definePart(
  "TreeViewItem",
  ({ className, active = false, cue, ...props }: TreeViewItemProps) => {
    const pressProps = usePress(cue);

    return (
      <li className="flex min-w-0">
        <BaseButton
          aria-current={active ? "true" : undefined}
          data-active={active ? "" : undefined}
          className={cn(leafStyles, className)}
          {...mergeProps(pressProps, props)}
        />
      </li>
    );
  }
);

export type TreeViewLinkProps = useRender.ComponentProps<"a"> & {
  /** Marks the current page, such as the lesson that is open. Screen readers hear it as the current page. */
  active?: boolean;
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * A leaf that goes to another page, such as a lesson or a docs page. Pass
 * `render={<Link to="..." />}` to use your router's link.
 */
export const TreeViewLink = definePart(
  "TreeViewLink",
  ({ className, active = false, cue, render, ...props }: TreeViewLinkProps) => {
    const pressProps = usePress(cue);

    const link = useRender({
      defaultTagName: "a",
      props: mergeProps<"a">(
        {
          "aria-current": active ? "page" : undefined,
          className: cn(leafStyles, className),
        },
        pressProps,
        props
      ),
      render,
      state: { active },
    });

    return <li className="flex min-w-0">{link}</li>;
  }
);
