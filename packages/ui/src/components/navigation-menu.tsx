"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type NavigationMenuProps = WithClassName<
  ComponentProps<typeof BaseNavigationMenu.Root>
> & {
  /** How the panel lines up with its trigger. */
  align?: ComponentProps<typeof BaseNavigationMenu.Positioner>["align"];
  /** The gap between the trigger and the panel, in pixels. */
  sideOffset?: number;
};

/**
 * The links of a site header, such as Courses and Pricing. A trigger opens a panel of links that
 * grows open below it, and the panel glides and resizes as people move to the next trigger.
 * It renders a `nav`. On phones, put the same links in a `Sidebar` or a `Sheet`.
 */
export const NavigationMenu = definePart(
  "NavigationMenu",
  ({
    className,
    children,
    align = "start",
    sideOffset = 10,
    ...props
  }: NavigationMenuProps) => (
    <BaseNavigationMenu.Root
      className={cn("relative min-w-0", className)}
      {...props}
    >
      {children}
      <BaseNavigationMenu.Portal>
        <BaseNavigationMenu.Positioner
          align={align}
          sideOffset={sideOffset}
          collisionPadding={12}
          collisionAvoidance={{ side: "none" }}
          className={cn(
            "z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width)",
            // Base UI moves the panel to the next trigger. It glides there with the overlay motion.
            "ease-spring-soft transition-[top,left,right,bottom] duration-(--duration-popup) data-instant:transition-none motion-reduce:transition-none",
            // An invisible bridge over the gap, so the pointer can travel from a trigger to its panel.
            "before:absolute before:inset-x-0 before:-top-2.5 before:h-2.5 before:content-['']"
          )}
        >
          <BaseNavigationMenu.Popup
            className={cn(
              "chunky-static bg-popover text-popover-foreground relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-[calc(var(--radius-lg)+0.5rem)] border-2 border-transparent outline-none [--chunky-shadow:var(--elevation-overlay)]",
              // Base UI measures each panel, so the size may animate between them.
              "ease-spring transition-[scale,opacity,width,height] duration-(--duration-popup) motion-reduce:transition-opacity",
              "data-starting-style:scale-95 data-starting-style:opacity-0",
              "data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-ending-style:ease-out"
            )}
          >
            <BaseNavigationMenu.Viewport className="relative size-full overflow-hidden rounded-[calc(var(--radius-lg)+0.375rem)]" />
          </BaseNavigationMenu.Popup>
        </BaseNavigationMenu.Positioner>
      </BaseNavigationMenu.Portal>
    </BaseNavigationMenu.Root>
  )
);

export type NavigationMenuListProps = WithClassName<
  ComponentProps<typeof BaseNavigationMenu.List>
>;

/** The row of triggers and links. */
export const NavigationMenuList = definePart(
  "NavigationMenuList",
  ({ className, ...props }: NavigationMenuListProps) => (
    <BaseNavigationMenu.List
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  )
);

export type NavigationMenuItemProps = ComponentProps<
  typeof BaseNavigationMenu.Item
>;

/** One entry in the row: a trigger with its content, or a single link. */
export const NavigationMenuItem = definePart(
  "NavigationMenuItem",
  (props: ComponentProps<typeof BaseNavigationMenu.Item>) => (
    <BaseNavigationMenu.Item {...props} />
  )
);

/* The look of a trigger, and of a link in the row. */
const triggerStyles = cn(
  "focus-ring relative flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-base font-semibold whitespace-nowrap no-underline select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-offset-0",
  "ease-spring transition-[background-color,color,scale] duration-(--duration-release)",
  "hover:bg-muted data-popup-open:bg-primary-soft data-popup-open:text-primary-ink data-active:text-primary-ink",
  "data-held:scale-[0.96] data-held:duration-(--duration-press) data-held:ease-out",
  "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60"
);

export type NavigationMenuTriggerProps = WithClassName<
  ComponentProps<typeof BaseNavigationMenu.Trigger>
> & {
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * Opens the panel of its item, on hover or on press. It shrinks a little when pressed, and its
 * chevron flips while the panel is open.
 */
export const NavigationMenuTrigger = definePart(
  "NavigationMenuTrigger",
  ({ className, children, cue, ...props }: NavigationMenuTriggerProps) => {
    // Base UI sets `data-pressed` while the panel is open, so the press uses `data-held`.
    const pressProps = usePress(cue, "held");

    return (
      <BaseNavigationMenu.Trigger
        className={cn(triggerStyles, className)}
        {...mergeProps(pressProps, props)}
      >
        {children}
        <BaseNavigationMenu.Icon className="ease-spring flex transition-[rotate] duration-(--duration-release) data-popup-open:rotate-180">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="m6 9.5 6 6 6-6" />
          </svg>
        </BaseNavigationMenu.Icon>
      </BaseNavigationMenu.Trigger>
    );
  }
);

export type NavigationMenuContentProps = WithClassName<
  ComponentProps<typeof BaseNavigationMenu.Content>
>;

/**
 * The panel of an item. It fills the full width on a phone, and fits its links on a desktop.
 * When people move to the next trigger, it slides in from that side.
 */
export const NavigationMenuContent = definePart(
  "NavigationMenuContent",
  ({ className, ...props }: NavigationMenuContentProps) => (
    <BaseNavigationMenu.Content
      className={cn(
        "h-full w-[calc(100vw-2rem)] p-2 sm:w-max sm:max-w-xl",
        "ease-smooth transition-[opacity,translate] duration-(--duration-popup) data-ending-style:opacity-0 data-starting-style:opacity-0",
        // Base UI reports the side on the screen, so these physical directions also suit right to left.
        "data-starting-style:data-[activation-direction=left]:-translate-x-1/4 data-starting-style:data-[activation-direction=right]:translate-x-1/4",
        "data-ending-style:data-[activation-direction=left]:translate-x-1/4 data-ending-style:data-[activation-direction=right]:-translate-x-1/4",
        className
      )}
      {...props}
    />
  )
);

const linkVariants = {
  /** A row in a panel, with a title and an optional description. */
  default: cn(
    "focus-ring relative flex w-full min-w-0 cursor-pointer flex-col gap-0.5 rounded-lg p-3 text-start no-underline select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-offset-0",
    "text-foreground [&>span+span]:text-muted-foreground text-base font-semibold [&>span+span]:text-sm [&>span+span]:font-medium [&>span+span]:text-pretty",
    "hover:bg-muted data-active:bg-primary-soft data-active:text-primary-ink"
  ),
  /** A link in the row that opens a page instead of a panel. It looks like a trigger. */
  trigger: triggerStyles,
} as const;

export type NavigationMenuLinkVariant = keyof typeof linkVariants;

export type NavigationMenuLinkProps = WithClassName<
  ComponentProps<typeof BaseNavigationMenu.Link>
> & {
  /**
   * `default` is a row in a panel. `trigger` is a link in the row itself, such as Pricing, and
   * looks like a trigger.
   */
  variant?: NavigationMenuLinkVariant;
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * A link to a page. In a panel, put a title in a `span`, and a description in a second `span`.
 * Pass `active` for the current page, and `render={<Link />}` to use your router's link.
 */
export const NavigationMenuLink = definePart(
  "NavigationMenuLink",
  ({
    className,
    variant = "default",
    cue,
    ...props
  }: NavigationMenuLinkProps) => {
    const pressProps = usePress(cue, "held");

    return (
      <BaseNavigationMenu.Link
        className={cn(linkVariants[variant], className)}
        {...mergeProps(pressProps, props)}
      />
    );
  }
);
