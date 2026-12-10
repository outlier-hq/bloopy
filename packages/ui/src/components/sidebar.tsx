"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { useDirection } from "@base-ui/react/direction-provider";
import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  createContext,
  use,
  useCallback,
  useId,
  useMemo,
  useState,
} from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { showCutOffText } from "../lib/cut-off-text.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";
import { useSheetQuery } from "../lib/use-sheet-query.ts";
import { buttonStyles } from "./button.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export interface SidebarState {
  /** Whether the sidebar is open: expanded on a wide screen, or showing its sheet on a phone. */
  open: boolean;
  /** Whether the sidebar shows only icons, on a wide screen. */
  collapsed: boolean;
  /** Whether the screen is a phone, where the sidebar is a sheet. */
  phone: boolean;
  /** Opens or closes the sidebar. On a wide screen it expands or collapses. */
  setOpen: (open: boolean) => void;
  /** Opens a closed sidebar, and closes an open one. */
  toggle: () => void;
}

interface SidebarContextValue extends SidebarState {
  /** The id of the sidebar, for the trigger's `aria-controls`. */
  sidebarId: string;
}

const SidebarContext = createContext<SidebarContextValue | undefined>(
  undefined
);

/** The state of the nearest sidebar. Use it in your own parts, such as a header that hides. */
export const useSidebar = (): SidebarState => {
  const context = use(SidebarContext);

  if (context === undefined) {
    throw new Error("useSidebar needs a SidebarProvider around it.");
  }

  return context;
};

const useSidebarContext = () => {
  const context = use(SidebarContext);

  if (context === undefined) {
    throw new Error("Sidebar parts need a SidebarProvider around them.");
  }

  return context;
};

export type SidebarProviderProps = useRender.ComponentProps<"div"> & {
  /** Whether the sidebar is expanded on a wide screen, when you control it. */
  open?: boolean;
  /** Whether the sidebar starts expanded on a wide screen, when it controls itself. */
  defaultOpen?: boolean;
  /** Called when the sidebar expands or collapses on a wide screen. */
  onOpenChange?: (open: boolean) => void;
};

/**
 * Holds the state of a `Sidebar` and lays it out next to your page. Put the `Sidebar` first and
 * your `main` after it. On a phone the sheet always starts closed.
 */
export const SidebarProvider = definePart(
  "SidebarProvider",
  ({
    open: openProp,
    defaultOpen = true,
    onOpenChange,
    className,
    children,
    render,
    ...props
  }: SidebarProviderProps) => {
    const phone = useSheetQuery();
    const sidebarId = useId();
    const [openState, setOpenState] = useState(defaultOpen);
    const [openSheet, setOpenSheet] = useState(false);
    const openWide = openProp ?? openState;

    const setOpenWide = useCallback(
      (next: boolean) => {
        if (openProp === undefined) {
          setOpenState(next);
        }

        onOpenChange?.(next);
      },
      [onOpenChange, openProp]
    );

    const context = useMemo<SidebarContextValue>(() => {
      const open = phone ? openSheet : openWide;
      const setOpen = phone ? setOpenSheet : setOpenWide;

      return {
        collapsed: !phone && !openWide,
        open,
        phone,
        setOpen,
        sidebarId,
        toggle: () => {
          setOpen(!open);
        },
      };
    }, [openSheet, openWide, phone, setOpenWide, sidebarId]);

    const element = useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children,
          className: cn("flex w-full min-w-0", className),
        },
        props
      ),
      render,
    });

    return <SidebarContext value={context}>{element}</SidebarContext>;
  }
);

export type SidebarProps = useRender.ComponentProps<"nav">;

/**
 * A side panel for the main navigation of a desktop app. On a wide screen it is a raised card on
 * the start side that collapses to icons. On a phone it is a sheet that slides in from the start
 * side, and people swipe it away. It renders a `nav` named "Main".
 */
export const Sidebar = definePart(
  "Sidebar",
  ({
    className,
    children,
    "aria-label": ariaLabelProp,
    render,
    ...props
  }: SidebarProps) => {
    const { collapsed, open, phone, setOpen, sidebarId } = useSidebarContext();
    const { messages } = useLocale();
    const ariaLabel = ariaLabelProp ?? messages.sidebar.label;
    const direction = useDirection();

    const nav = useRender({
      defaultTagName: "nav",
      props: mergeProps<"nav">(
        {
          "aria-label": ariaLabel,
          children,
          className: cn(
            "group/sidebar flex min-h-0 flex-1 flex-col gap-2 overflow-hidden p-3",
            className
          ),
          id: sidebarId,
        },
        props
      ),
      render,
      // Sets `data-state`, which the rows read to hide their labels.
      state: { state: collapsed ? "collapsed" : "expanded" },
    });

    if (phone) {
      return (
        <BaseDrawer.Root
          open={open}
          onOpenChange={setOpen}
          // Swiping toward the start side closes the sheet.
          swipeDirection={direction === "rtl" ? "right" : "left"}
        >
          <BaseDrawer.Portal>
            <BaseDrawer.Backdrop className="bg-overlay ease-spring-soft fixed inset-0 z-50 min-h-dvh opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-(--duration-sheet) data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*var(--duration-sheet-exit))] data-starting-style:opacity-0 data-swiping:duration-0" />
            <BaseDrawer.Viewport className="fixed inset-0 z-50 flex items-stretch justify-start">
              <BaseDrawer.Popup
                aria-label={ariaLabel}
                className={cn(
                  // The panel reaches 3rem past the screen edge, so a swipe past the edge never shows a gap.
                  "border-border bg-card text-card-foreground -ms-12 flex h-full w-[calc(min(20rem,100vw-3rem)+3rem)] flex-col rounded-e-[2rem] border-2 border-s-0 ps-12 outline-none",
                  "pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)]",
                  "ease-spring-soft [transform:translateX(var(--drawer-swipe-movement-x))] transition-transform duration-(--duration-sheet) data-swiping:select-none",
                  "data-starting-style:[transform:translateX(-100%)] rtl:data-starting-style:[transform:translateX(100%)]",
                  "data-ending-style:ease-smooth data-ending-style:[transform:translateX(-100%)] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*var(--duration-sheet-exit))] rtl:data-ending-style:[transform:translateX(100%)]"
                )}
              >
                <BaseDrawer.Content className="flex min-h-0 flex-1 flex-col">
                  {nav}
                </BaseDrawer.Content>
                {/* Swiping and the backdrop are hard to reach with a screen reader on a touch screen. */}
                <BaseDrawer.Close className="sr-only">
                  {messages.sheet.close}
                </BaseDrawer.Close>
              </BaseDrawer.Popup>
            </BaseDrawer.Viewport>
          </BaseDrawer.Portal>
        </BaseDrawer.Root>
      );
    }

    return (
      <div
        data-state={collapsed ? "collapsed" : "expanded"}
        className={cn(
          "sticky top-0 flex max-h-svh shrink-0 flex-col self-stretch p-2",
          // The width changes the page layout, so it moves smoothly.
          "ease-smooth w-68 transition-[width] duration-(--duration-enter) data-[state=collapsed]:w-23 motion-reduce:transition-none"
        )}
      >
        <div className="chunky-static bg-card text-card-foreground flex min-h-0 flex-1 flex-col rounded-[calc(var(--radius-lg)+0.75rem)] border-2 border-transparent">
          {nav}
        </div>
      </div>
    );
  }
);

export type SidebarHeaderProps = useRender.ComponentProps<"div">;

/** The top of the sidebar, such as the app's logo and name. */
export const SidebarHeader = definePart(
  "SidebarHeader",
  ({ className, render, ...props }: SidebarHeaderProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "flex min-w-0 shrink-0 items-center gap-3 p-1",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type SidebarContentProps = useRender.ComponentProps<"div">;

/** The scrolling middle of the sidebar. Put `SidebarGroup`s in it. */
export const SidebarContent = definePart(
  "SidebarContent",
  ({ className, render, ...props }: SidebarContentProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "-mx-3 flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-1",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type SidebarFooterProps = useRender.ComponentProps<"div">;

/** The bottom of the sidebar, such as the person's avatar or a Settings item. */
export const SidebarFooter = definePart(
  "SidebarFooter",
  ({ className, render, ...props }: SidebarFooterProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "flex min-w-0 shrink-0 flex-col gap-1 p-1 empty:hidden",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type SidebarGroupProps = Omit<
  useRender.ComponentProps<"div">,
  "children"
> & {
  /** A small heading over the group, such as "Learn". It names the group for screen readers. */
  label?: ReactNode;
  /** The `SidebarItem`s of the group. */
  children?: ReactNode;
};

/** A list of related items, with an optional heading. */
export const SidebarGroup = definePart(
  "SidebarGroup",
  ({ className, label, children, render, ...props }: SidebarGroupProps) => {
    const labelId = useId();

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-labelledby": label === undefined ? undefined : labelId,
          children: (
            <>
              {label !== undefined && (
                <div
                  id={labelId}
                  className="text-muted-foreground truncate px-3 pt-1 pb-0.5 text-sm font-semibold group-data-[state=collapsed]/sidebar:sr-only"
                >
                  {label}
                </div>
              )}
              <ul className="flex min-w-0 flex-col gap-1">{children}</ul>
            </>
          ),
          className: cn("flex min-w-0 flex-col gap-1", className),
          role: label === undefined ? undefined : "group",
        },
        props
      ),
      render,
    });
  }
);

export type SidebarItemProps = useRender.ComponentProps<"a"> & {
  /** An icon before the label. It stays when the sidebar collapses. */
  icon?: ReactNode;
  /** Marks the current page. Screen readers hear it as the current page. */
  active?: boolean;
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * One link in the sidebar: a big row that tints on hover. The current page is tinted.
 * When the sidebar collapses, only the icon shows, and a tooltip names it. On a phone, picking an
 * item closes the sheet. Pass `render={<Link to="..." />}` to use your router's link.
 */
export const SidebarItem = definePart(
  "SidebarItem",
  ({
    className,
    icon,
    active = false,
    cue,
    render,
    children,
    ...props
  }: SidebarItemProps) => {
    const { collapsed, phone, setOpen } = useSidebarContext();
    const pressProps = usePress(cue);

    const link = useRender({
      defaultTagName: "a",
      props: mergeProps<"a">(
        {
          "aria-current": active ? "page" : undefined,
          children: (
            <>
              {icon !== undefined && (
                <span aria-hidden="true" className="flex shrink-0">
                  {icon}
                </span>
              )}
              <span
                className="min-w-0 flex-1 truncate group-data-[state=collapsed]/sidebar:sr-only"
                onPointerEnter={showCutOffText}
              >
                {children}
              </span>
            </>
          ),
          className: cn(
            "focus-ring relative flex min-h-12 w-full min-w-0 cursor-pointer items-center gap-3 rounded-lg px-3 text-start text-base font-semibold no-underline select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-offset-0",
            "[&_svg]:size-6 [&_svg]:shrink-0",
            "transition-[background-color,color] duration-(--duration-release) ease-out",
            "text-foreground hover:bg-muted",
            "aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary-ink",
            className
          ),
          onClick: () => {
            if (phone) {
              setOpen(false);
            }
          },
        },
        pressProps,
        props
      ),
      render,
    });

    return (
      <li className="flex min-w-0">
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>{link}</TooltipTrigger>
            <TooltipContent side="inline-end">{children}</TooltipContent>
          </Tooltip>
        ) : (
          link
        )}
      </li>
    );
  }
);

export type SidebarTriggerProps = WithClassName<
  ComponentProps<typeof BaseButton>
> & {
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * The round button that collapses and expands the sidebar on a wide screen, and opens its sheet on
 * a phone. Put it in your page's header.
 */
export const SidebarTrigger = definePart(
  "SidebarTrigger",
  ({
    className,
    cue,
    children,
    "aria-label": ariaLabel,
    ...props
  }: SidebarTriggerProps) => {
    const { open, phone, sidebarId, toggle } = useSidebarContext();
    const { messages } = useLocale();
    const pressProps = usePress(cue);

    return (
      <BaseButton
        aria-label={ariaLabel ?? messages.sidebar.trigger}
        aria-expanded={open}
        aria-controls={phone && !open ? undefined : sidebarId}
        className={cn(
          buttonStyles({ size: "icon-sm", variant: "ghost" }),
          "text-foreground",
          className
        )}
        {...mergeProps(pressProps, { onClick: toggle }, props)}
      >
        {children ?? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="rtl:-scale-x-100"
          >
            <rect x="3.5" y="4.5" width="17" height="15" rx="4" />
            <path d="M9.5 4.5v15" />
          </svg>
        )}
      </BaseButton>
    );
  }
);
