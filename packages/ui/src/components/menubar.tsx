"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { usePress } from "../lib/use-press.ts";
import { Menu, MenuContent } from "./menu.tsx";
import type { MenuContentProps, MenuProps } from "./menu.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type MenubarProps = WithClassName<ComponentProps<typeof BaseMenubar>>;

/**
 * A bar of menus at the top of a desktop app, such as File, Edit, and View. People move along it
 * with the arrow keys, and each menu looks like `Menu`.
 */
export const Menubar = ({ className, ...props }: MenubarProps) => (
  <BaseMenubar
    className={cn(
      "chunky-static border-border bg-card text-card-foreground flex w-fit max-w-full items-center gap-1 rounded-[calc(var(--radius-lg)+0.25rem)] border-2 p-1",
      "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
      className
    )}
    {...props}
  />
);

export type MenubarMenuProps = Omit<MenuProps, "sheet">;

/**
 * One menu in the bar. It is a `Menu` that always drops down, because the bar needs its menus in a
 * row. Fill it with a `MenubarTrigger` and a `MenubarContent`.
 */
export const MenubarMenu = (props: MenubarMenuProps) => (
  <Menu {...props} sheet={false} />
);

export type MenubarTriggerProps = WithClassName<
  Omit<
    ComponentProps<typeof BaseMenu.Trigger>,
    "openOnHover" | "delay" | "closeDelay" | "handle" | "payload"
  >
> & {
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/** The name of a menu in the bar, such as "File". It sinks a little when pressed. */
export const MenubarTrigger = ({
  className,
  cue,
  ...props
}: MenubarTriggerProps) => {
  // Base UI sets `data-pressed` while the menu is open, so the press uses `data-held`.
  const pressProps = usePress(cue, "held");

  return (
    <BaseMenu.Trigger
      className={cn(
        "focus-ring relative flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 text-base font-extrabold whitespace-nowrap select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-offset-0",
        "[&_svg]:size-[1.15em] [&_svg]:shrink-0",
        "ease-spring transition-[background-color,color,scale] duration-(--duration-release)",
        "hover:bg-muted data-popup-open:bg-primary-soft data-popup-open:text-primary-ink",
        "data-held:scale-[0.95] data-held:duration-(--duration-press) data-held:ease-out",
        "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60 data-disabled:hover:bg-transparent",
        className
      )}
      {...mergeProps(pressProps, props)}
    />
  );
};

export type MenubarContentProps = MenuContentProps;

/**
 * The list under a trigger: the same raised card as `MenuContent`. Fill it with the `Menu` parts:
 * `MenuItem`, `MenuSeparator`, `MenuGroup`, and `MenuGroupLabel`.
 */
export const MenubarContent = ({
  sideOffset = 8,
  ...props
}: MenubarContentProps) => <MenuContent sideOffset={sideOffset} {...props} />;
