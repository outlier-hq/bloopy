"use client";

import { useDirection } from "@base-ui/react/direction-provider";
import { Group, Panel, Separator } from "react-resizable-panels";
import type {
  GroupProps,
  PanelProps,
  SeparatorProps,
} from "react-resizable-panels";

import { cn } from "../lib/cn.ts";

// The hit area of the handle, as the `hit-area` utility sets it: 40px, or 44px on touch screens.
const handleHitSize = { coarse: 44, fine: 40 };

export type ResizablePanelGroupProps = GroupProps;

/**
 * Lays out resizable panels side by side, or stacked when `orientation` is `"vertical"`, with a
 * `ResizableHandle` between each pair. Side by side, the first panel sits at the start side, and
 * the arrow keys and drags move the handle the way they point on the screen.
 */
export const ResizablePanelGroup = ({
  className,
  orientation = "horizontal",
  resizeTargetMinimumSize = handleHitSize,
  ...props
}: ResizablePanelGroupProps) => {
  const direction = useDirection();

  return (
    <Group
      // react-resizable-panels orders the panels by where they sit on the screen when the group
      // mounts, so the arrow keys and drags follow a right-to-left layout. It does not notice a
      // change of direction after that, so the group mounts again when the direction changes.
      key={direction}
      data-slot="resizable-panel-group"
      data-orientation={orientation}
      orientation={orientation}
      resizeTargetMinimumSize={resizeTargetMinimumSize}
      className={cn("min-h-0 min-w-0", className)}
      {...props}
    />
  );
};

export type ResizablePanelProps = PanelProps;

/**
 * One panel in a `ResizablePanelGroup`. Sizes take units: `defaultSize="30%"`, `minSize="200px"`,
 * or `maxSize="20rem"`. A number is in pixels. `className` styles the box inside, which scrolls.
 */
export const ResizablePanel = (props: ResizablePanelProps) => (
  <Panel data-slot="resizable-panel" {...props} />
);

export type ResizableHandleProps = SeparatorProps & {
  /** Shows a chunky grip in the middle of the line. It sinks while people drag it. */
  withHandle?: boolean;
};

/**
 * The line between two panels. Drag it, or focus it and press the arrow keys, to resize them.
 * It has a 44px hit area on touch screens, however thin it looks.
 */
export const ResizableHandle = ({
  className,
  withHandle = false,
  ...props
}: ResizableHandleProps) => (
  <Separator
    data-slot="resizable-handle"
    className={cn(
      // react-resizable-panels sets `aria-orientation` to the direction of the line, and
      // `data-separator` to "inactive", "hover", "focus", "active" (while dragging), or "disabled".
      "group/handle hit-area relative z-10 flex shrink-0 items-center justify-center rounded-full",
      // With a grip, the grip shows the focus ring, so the ring does not cut across it.
      withHandle ? "outline-none" : "focus-ring",
      "bg-border transition-[background-color] duration-(--duration-exit)",
      "aria-[orientation=horizontal]:h-1 aria-[orientation=vertical]:w-1",
      "data-[separator=hover]:bg-input data-[separator=active]:bg-primary data-[separator=active]:duration-0",
      "data-[separator=disabled]:opacity-50",
      className
    )}
    {...props}
  >
    {withHandle ? (
      <div
        data-slot="resizable-handle-grip"
        className={cn(
          "bg-knob border-input flex shrink-0 items-center justify-center gap-1 rounded-full border-2",
          "shadow-[0_var(--press-depth-sm)_0_0_var(--knob-edge)]",
          "group-focus-visible/handle:outline-ring outline-3 outline-offset-3 outline-transparent",
          "group-aria-[orientation=vertical]/handle:h-11 group-aria-[orientation=vertical]/handle:w-6 group-aria-[orientation=vertical]/handle:flex-col",
          "group-aria-[orientation=horizontal]/handle:h-6 group-aria-[orientation=horizontal]/handle:w-11",
          // It springs back when let go, and sinks onto its edge and grows a little while dragged.
          "ease-spring transition-[translate,scale,box-shadow,border-color] duration-(--duration-release)",
          "group-data-[separator=hover]/handle:border-primary",
          "group-data-[separator=active]/handle:border-primary group-data-[separator=active]/handle:translate-y-(--press-depth-sm) group-data-[separator=active]/handle:scale-110 group-data-[separator=active]/handle:shadow-none",
          "group-data-[separator=active]/handle:duration-(--duration-press) group-data-[separator=active]/handle:ease-out"
        )}
      >
        <span className="bg-muted-foreground size-1 rounded-full" />
        <span className="bg-muted-foreground size-1 rounded-full" />
        <span className="bg-muted-foreground size-1 rounded-full" />
      </div>
    ) : null}
  </Separator>
);
