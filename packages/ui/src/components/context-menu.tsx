import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";
import { MenuDropdown, menuPopupStyles } from "./menu.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type ContextMenuProps = ComponentProps<typeof BaseContextMenu.Root>;

/**
 * A menu that opens where people right-click, or where they long-press on a touch screen. It
 * looks like `Menu`. It is a shortcut: offer the same actions in a visible control too.
 */
export const ContextMenu = (props: ContextMenuProps) => (
  <MenuDropdown>
    <BaseContextMenu.Root {...props} />
  </MenuDropdown>
);

export type ContextMenuTriggerProps = WithClassName<
  ComponentProps<typeof BaseContextMenu.Trigger>
>;

/**
 * The area that opens the menu on right-click or long press, such as a lesson card. A long press
 * does not select text or show the browser's own menu.
 */
export const ContextMenuTrigger = definePart(
  "ContextMenuTrigger",
  ({ className, ...props }: ContextMenuTriggerProps) => (
    <BaseContextMenu.Trigger
      className={cn(
        "select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]",
        className
      )}
      {...props}
    />
  )
);

export type ContextMenuContentProps = WithClassName<
  ComponentProps<typeof BaseContextMenu.Popup>
>;

/**
 * The list: the same raised card as `MenuContent`, opened at the pointer. Fill it with the `Menu`
 * parts: `MenuItem`, `MenuSeparator`, `MenuGroup`, and `MenuGroupLabel`.
 */
export const ContextMenuContent = definePart(
  "ContextMenuContent",
  ({ className, ...props }: ContextMenuContentProps) => (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner
        collisionPadding={12}
        className="z-50 outline-none"
      >
        <BaseContextMenu.Popup
          className={cn(menuPopupStyles, className)}
          {...props}
        />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  )
);
