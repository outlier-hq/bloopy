import { Button as BaseButton } from "@base-ui/react/button";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { mergeProps } from "@base-ui/react/merge-props";
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import {
  createContext,
  use,
  useId,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { CSSProperties, ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { usePress } from "../lib/use-press.ts";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./sheet.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/* A phone: a narrow screen, or a touch screen turned on its side. */
const sheetQuery =
  "(max-width: 639px), (pointer: coarse) and (max-height: 500px)";

const subscribeToSheetQuery = (onChange: () => void) => {
  const query = window.matchMedia(sheetQuery);
  query.addEventListener("change", onChange);

  return () => {
    query.removeEventListener("change", onChange);
  };
};

const getSheetQuery = () => window.matchMedia(sheetQuery).matches;

/* The server cannot know the screen, so it renders the dropdown. */
const getServerSheetQuery = () => false;

const subscribeToNothing = () => () => {
  // A menu with a fixed look does not watch the screen.
};

/* Whether the screen is a phone. It watches the screen only when `watch` is true. */
const useSheetQuery = (watch: boolean) =>
  useSyncExternalStore(
    watch ? subscribeToSheetQuery : subscribeToNothing,
    watch ? getSheetQuery : getServerSheetQuery,
    getServerSheetQuery
  );

interface MenuContextValue {
  /** Whether the menu shows as a bottom sheet. */
  sheet: boolean;
  /** The id of the trigger. In a sheet, it names the sheet. */
  triggerId: string;
}

const MenuContext = createContext<MenuContextValue>({
  sheet: false,
  triggerId: "",
});

export interface MenuProps {
  children?: ReactNode;
  /** Whether the menu is open, when you control it. */
  open?: boolean;
  /** Whether the menu starts open, when it controls itself. */
  defaultOpen?: boolean;
  /** Called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Called after the menu finishes opening or closing. */
  onOpenChangeComplete?: (open: boolean) => void;
  /**
   * Shows the menu as a bottom sheet. By default it is a sheet on phones (screens narrower than
   * 640px, and touch screens shorter than 500px) and a dropdown everywhere else.
   */
  sheet?: boolean;
}

/**
 * A list of actions behind a button, such as "Share" and "Report" on a lesson card. It drops down
 * from its trigger on a desktop and slides up as a bottom sheet on a phone, with the same parts.
 */
export const Menu = ({
  children,
  open,
  defaultOpen,
  onOpenChange,
  onOpenChangeComplete,
  sheet,
}: MenuProps) => {
  const phone = useSheetQuery(sheet === undefined);
  const triggerId = useId();
  const asSheet = sheet ?? phone;

  const context = useMemo(
    () => ({ sheet: asSheet, triggerId }),
    [asSheet, triggerId]
  );

  const rootProps = {
    defaultOpen,
    onOpenChange: (next: boolean) => onOpenChange?.(next),
    onOpenChangeComplete,
    open,
  };

  return (
    <MenuContext value={context}>
      {asSheet ? (
        <Sheet {...rootProps}>{children}</Sheet>
      ) : (
        <BaseMenu.Root {...rootProps}>{children}</BaseMenu.Root>
      )}
    </MenuContext>
  );
};

export type MenuTriggerProps = WithClassName<
  Omit<
    ComponentProps<typeof BaseMenu.Trigger>,
    "openOnHover" | "delay" | "closeDelay" | "handle" | "payload"
  >
>;

/** Opens the menu. Use `render={<IconButton />}` or `render={<Button />}` to make it a Bloopy button. */
export const MenuTrigger = (props: MenuTriggerProps) => {
  const { sheet, triggerId } = use(MenuContext);

  return sheet ? (
    <SheetTrigger id={triggerId} {...props} />
  ) : (
    <BaseMenu.Trigger {...props} />
  );
};

/* The popup props that both the dropdown and the sheet take. */
export type MenuContentProps = WithClassName<
  Omit<ComponentProps<typeof BaseMenu.Popup>, "render" | "style">
> & {
  style?: CSSProperties;
  /** The side of the trigger that the dropdown shows on. A sheet ignores it. */
  side?: ComponentProps<typeof BaseMenu.Positioner>["side"];
  /** How the dropdown lines up with the trigger. A sheet ignores it. */
  align?: ComponentProps<typeof BaseMenu.Positioner>["align"];
  /** The gap between the trigger and the dropdown, in pixels. */
  sideOffset?: number;
};

/**
 * The list of items. On a desktop it is a raised card that springs open from the trigger. On a
 * phone it is a bottom sheet that people swipe down to close.
 */
export const MenuContent = ({
  className,
  children,
  side = "bottom",
  align = "start",
  sideOffset = 10,
  ...props
}: MenuContentProps) => {
  const { sheet, triggerId } = use(MenuContext);

  if (sheet) {
    return (
      <SheetContent
        aria-labelledby={triggerId}
        className={className}
        {...props}
      >
        {/* Items line up with the sheet's edge, and their highlight reaches past the text. */}
        <div className="-mx-2 flex flex-col gap-1">{children}</div>
        {/* Swiping and the backdrop are hard to reach with a screen reader on a touch screen. */}
        <SheetClose className="sr-only">Close</SheetClose>
      </SheetContent>
    );
  }

  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={12}
        className="z-50 outline-none"
      >
        <BaseMenu.Popup
          className={cn(
            "chunky-static border-border bg-popover text-popover-foreground flex max-h-(--available-height) max-w-(--available-width) min-w-52 origin-(--transform-origin) flex-col gap-1 overflow-y-auto overscroll-contain rounded-xl border-2 p-1.5 outline-none",
            "ease-spring-soft transition-[scale,opacity] duration-(--duration-enter) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-exit) data-ending-style:ease-out data-starting-style:scale-90 data-starting-style:opacity-0",
            className
          )}
          {...props}
        >
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
};

const itemVariants = {
  default:
    "text-foreground not-data-disabled:data-highlighted:bg-muted not-data-disabled:hover:bg-muted not-data-disabled:focus-visible:bg-muted",
  destructive:
    "text-destructive-ink not-data-disabled:data-highlighted:bg-destructive-soft not-data-disabled:hover:bg-destructive-soft not-data-disabled:focus-visible:bg-destructive-soft",
} as const;

export type MenuItemVariant = keyof typeof itemVariants;

/* The item props that both the dropdown and the sheet take. */
export type MenuItemProps = WithClassName<
  Omit<ComponentProps<typeof BaseMenu.Item>, "render" | "style">
> & {
  style?: CSSProperties;
  /** `destructive` colors an item that removes or ends something, such as "Quit lesson". */
  variant?: MenuItemVariant;
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * One action: a big row that sinks a little when pressed. Put an icon before the text if you like.
 * The menu closes when an item is picked. Pass `closeOnClick={false}` to keep it open.
 */
export const MenuItem = ({
  className,
  variant = "default",
  cue,
  closeOnClick = true,
  label,
  ...props
}: MenuItemProps) => {
  const { sheet } = use(MenuContext);
  const pressProps = usePress(cue);

  const classes = cn(
    "focus-ring relative flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-lg px-3 text-start font-bold select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-offset-0",
    "[&_svg]:size-[1.25em] [&_svg]:shrink-0",
    "ease-spring transition-[background-color,color,scale] duration-(--duration-release)",
    "data-pressed:scale-[0.97] data-pressed:duration-(--duration-press) data-pressed:ease-out",
    "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60",
    sheet ? "min-h-14 text-lg" : "min-h-12 text-base",
    itemVariants[variant],
    className
  );

  if (!sheet) {
    return (
      <BaseMenu.Item
        className={classes}
        closeOnClick={closeOnClick}
        label={label}
        {...mergeProps(pressProps, props)}
      />
    );
  }

  /* A sheet is a dialog of buttons, as a native action sheet is. */
  const buttonProps = mergeProps(pressProps, props);

  return closeOnClick ? (
    <SheetClose className={classes} {...buttonProps} />
  ) : (
    <BaseButton className={classes} {...buttonProps} />
  );
};

export type MenuSeparatorProps = WithClassName<
  ComponentProps<typeof BaseSeparator>
>;

/** A line between groups of items. */
export const MenuSeparator = ({ className, ...props }: MenuSeparatorProps) => (
  <BaseSeparator
    className={cn("bg-border mx-3 my-1 h-0.5 shrink-0 rounded-full", className)}
    {...props}
  />
);

export type MenuGroupProps = WithClassName<
  ComponentProps<typeof BaseMenu.Group>
>;

/** Groups related items under a `MenuGroupLabel`. It works in the dropdown and in the sheet. */
export const MenuGroup = ({ className, ...props }: MenuGroupProps) => (
  <BaseMenu.Group className={cn("flex flex-col gap-1", className)} {...props} />
);

export type MenuGroupLabelProps = WithClassName<
  ComponentProps<typeof BaseMenu.GroupLabel>
>;

/** A small muted heading over a group. Screen readers read it as the name of the group. */
export const MenuGroupLabel = ({
  className,
  ...props
}: MenuGroupLabelProps) => (
  <BaseMenu.GroupLabel
    className={cn(
      "text-muted-foreground px-3 pt-2 pb-1 text-sm font-extrabold",
      className
    )}
    {...props}
  />
);
