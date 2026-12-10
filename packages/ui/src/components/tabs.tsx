"use client";

import { useDirection } from "@base-ui/react/direction-provider";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type TabsProps = WithClassName<ComponentProps<typeof BaseTabs.Root>> & {
  /** Plays a pop when the tab changes. Needs a FeedbackProvider. */
  cue?: boolean;
};

/** Switches between panels of content. The tab list looks like a segmented control. */
export const Tabs = definePart(
  "Tabs",
  ({ className, cue = true, onValueChange, ...props }: TabsProps) => {
    const { play } = useFeedback();

    return (
      <BaseTabs.Root
        className={cn("flex flex-col gap-4", className)}
        onValueChange={(value, details) => {
          if (cue && details.reason === "none") {
            play("pop");
          }

          onValueChange?.(value, details);
        }}
        {...props}
      />
    );
  }
);

export type TabsListProps = WithClassName<ComponentProps<typeof BaseTabs.List>>;

/** A soft well that holds the tabs. A raised pill slides to the active tab. */
export const TabsList = definePart(
  "TabsList",
  ({ className, children, ...props }: TabsListProps) => {
    // Render again when the reading direction changes, so the pill measures the mirrored tabs.
    useDirection();

    return (
      <BaseTabs.List
        className={cn(
          "bg-muted relative z-0 flex w-full gap-1 rounded-xl p-1.5 pb-2.5",
          className
        )}
        {...props}
      >
        {children}
        <BaseTabs.Indicator className="chunky-static bg-card ease-spring absolute top-1.5 left-0 -z-1 h-[calc(100%-1rem)] w-(--active-tab-width) translate-x-(--active-tab-left) rounded-lg transition-[translate,width] duration-(--duration-release)" />
      </BaseTabs.List>
    );
  }
);

export type TabsTabProps = WithClassName<ComponentProps<typeof BaseTabs.Tab>>;

export const TabsTab = definePart(
  "TabsTab",
  ({ className, ...props }: TabsTabProps) => (
    <BaseTabs.Tab
      className={cn(
        "focus-ring hit-area text-muted-foreground relative flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap transition-[color,scale] duration-150 select-none",
        "hover:text-foreground data-active:text-primary-ink active:scale-[0.96] data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:size-5",
        className
      )}
      {...props}
    />
  )
);

export type TabsPanelProps = WithClassName<
  ComponentProps<typeof BaseTabs.Panel>
>;

export const TabsPanel = definePart(
  "TabsPanel",
  ({ className, ...props }: TabsPanelProps) => (
    <BaseTabs.Panel
      className={cn("focus-ring rounded-lg", className)}
      {...props}
    />
  )
);
