"use client";

import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { createContext, use, useCallback, useMemo, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";
import { useSheetQuery } from "../lib/use-sheet-query.ts";
import { Kbd, KbdGroup } from "./kbd.tsx";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./sheet.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

interface CommandPaletteContextValue {
  /** Whether the palette shows as a bottom sheet. */
  sheet: boolean;
  /** Closes the palette. */
  close: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue>({
  close: () => {
    // Without a palette around it, there is nothing to close.
  },
  sheet: false,
});

export interface CommandPaletteProps {
  children?: ReactNode;
  /** Whether the palette is open, when you control it. Control it to open it with Ctrl K. */
  open?: boolean;
  /** Whether the palette starts open, when it controls itself. */
  defaultOpen?: boolean;
  /** Called when the palette opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Shows the palette as a bottom sheet. By default it is a sheet on phones (screens narrower than
   * 640px, and touch screens shorter than 500px) and a dialog everywhere else.
   */
  sheet?: boolean;
}

/**
 * Search for any action, such as "New lesson" or "Dark mode". People type to filter a list of
 * commands, and pick one with Enter. It is a dialog near the top of the screen on a desktop, and a
 * bottom sheet on a phone.
 */
export const CommandPalette = ({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  sheet,
}: CommandPaletteProps) => {
  const phone = useSheetQuery(sheet === undefined);
  const asSheet = sheet ?? phone;
  const [openState, setOpenState] = useState(defaultOpen);
  const isOpen = open ?? openState;

  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) {
        setOpenState(next);
      }

      onOpenChange?.(next);
    },
    [onOpenChange, open]
  );

  const context = useMemo(
    () => ({
      close: () => {
        setOpen(false);
      },
      sheet: asSheet,
    }),
    [asSheet, setOpen]
  );

  return (
    <CommandPaletteContext value={context}>
      {asSheet ? (
        <Sheet open={isOpen} onOpenChange={setOpen}>
          {children}
        </Sheet>
      ) : (
        <BaseDialog.Root open={isOpen} onOpenChange={setOpen}>
          {children}
        </BaseDialog.Root>
      )}
    </CommandPaletteContext>
  );
};

export type CommandPaletteTriggerProps = WithClassName<
  Omit<ComponentProps<typeof BaseDialog.Trigger>, "handle" | "payload">
>;

/**
 * Opens the palette. Use `render={<Button />}` to make it a Bloopy button, and show its shortcut
 * in a `KbdGroup`.
 */
export const CommandPaletteTrigger = definePart(
  "CommandPaletteTrigger",
  (props: CommandPaletteTriggerProps) => {
    const { sheet } = use(CommandPaletteContext);

    return sheet ? (
      <SheetTrigger {...props} />
    ) : (
      <BaseDialog.Trigger {...props} />
    );
  }
);

type AutocompleteRootProps<ItemValue> = Omit<
  BaseAutocomplete.Root.Props<ItemValue>,
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "onOpenChangeComplete"
  | "inline"
  | "autoHighlight"
  | "keepHighlight"
  | "children"
  | "items"
>;

/** A group of commands, such as `{ value: "Settings", items: [...] }`. */
export interface CommandPaletteItemGroup<ItemValue> {
  items: readonly ItemValue[];
}

export type CommandPaletteContentProps<ItemValue = unknown> =
  AutocompleteRootProps<ItemValue> & {
    /** The commands: a flat list, or groups that each hold `items`. */
    items?:
      | readonly ItemValue[]
      | readonly CommandPaletteItemGroup<ItemValue>[];
    children?: ReactNode;
    className?: string;
    /** The name of the palette, for screen readers. */
    "aria-label"?: string;
  };

const isGrouped = <ItemValue,>(
  items: readonly ItemValue[] | readonly CommandPaletteItemGroup<ItemValue>[]
): items is readonly CommandPaletteItemGroup<ItemValue>[] => {
  const [first] = items;

  return typeof first === "object" && first !== null && "items" in first;
};

/**
 * The palette: a search input over a list of commands. Pass the commands as `items`, flat or in
 * groups of `{ items }`, and render them in `CommandPaletteList`. It takes the other props of Base
 * UI Autocomplete too, such as `filter`, `limit`, and `itemToStringValue`.
 */
export const CommandPaletteContent = <ItemValue,>({
  children,
  className,
  "aria-label": ariaLabelProp,
  items,
  ...props
}: CommandPaletteContentProps<ItemValue>) => {
  const { sheet } = use(CommandPaletteContext);
  const { messages } = useLocale();
  const ariaLabel = ariaLabelProp ?? messages.commandPalette.label;

  const rootProps = {
    ...props,
    autoHighlight: "always",
    children,
    inline: true,
    keepHighlight: true,
    open: true,
  } as const;

  // Base UI types flat items and groups in two overloads, so each gets its own branch.
  const search =
    items !== undefined && isGrouped(items) ? (
      <BaseAutocomplete.Root {...rootProps} items={items} />
    ) : (
      <BaseAutocomplete.Root {...rootProps} items={items} />
    );

  if (sheet) {
    return (
      <SheetContent
        aria-label={ariaLabel}
        className={cn("h-[85dvh]", className)}
      >
        <div className="-mx-5 -mt-1 flex min-h-0 flex-col">{search}</div>
        <SheetClose className="sr-only">{messages.sheet.close}</SheetClose>
      </SheetContent>
    );
  }

  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="bg-overlay fixed inset-0 z-50 backdrop-blur-[2px]" />
      {/* The palette sits near the top, so the input stays still while the list grows and shrinks. */}
      <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[min(12dvh,8rem)] pb-4">
        <BaseDialog.Popup
          aria-label={ariaLabel}
          className={cn(
            "chunky-static bg-popover text-popover-foreground relative flex max-h-full w-full max-w-xl origin-top flex-col overflow-hidden rounded-[calc(var(--radius-lg)+0.5rem)] border-2 border-transparent outline-none [--chunky-shadow:var(--elevation-overlay)]",
            className
          )}
        >
          {search}
          {/* Esc and the backdrop are hard to reach with a screen reader on a touch screen. */}
          <BaseDialog.Close className="sr-only">
            {messages.dialog.close}
          </BaseDialog.Close>
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
};

export type CommandPaletteInputProps = WithClassName<
  ComponentProps<typeof BaseAutocomplete.Input>
>;

/**
 * The search input, with a magnifier at the start. Its text is 16px, so iOS does not zoom in.
 * It is named "Search commands" unless you pass an `aria-label`.
 */
export const CommandPaletteInput = definePart(
  "CommandPaletteInput",
  ({
    className,
    "aria-label": ariaLabel,
    ...props
  }: CommandPaletteInputProps) => {
    const { messages } = useLocale();

    return (
      <BaseAutocomplete.InputGroup
        className={cn(
          "border-border bg-popover sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b-2 px-4",
          className
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-muted-foreground size-5 shrink-0"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 4.5 4.5" />
        </svg>
        <BaseAutocomplete.Input
          aria-label={ariaLabel ?? messages.commandPalette.search}
          className="placeholder:text-muted-foreground h-full min-w-0 flex-1 bg-transparent text-base font-medium outline-none placeholder:font-medium"
          {...props}
        />
      </BaseAutocomplete.InputGroup>
    );
  }
);

export type CommandPaletteListProps = WithClassName<
  ComponentProps<typeof BaseAutocomplete.List>
>;

/**
 * The list of commands that match the search. Pass a function as its child to render each
 * command, or each group.
 */
export const CommandPaletteList = definePart(
  "CommandPaletteList",
  ({ className, ...props }: CommandPaletteListProps) => {
    const { sheet } = use(CommandPaletteContext);

    return (
      <BaseAutocomplete.List
        className={cn(
          "flex scroll-py-2 flex-col gap-2 p-2 outline-none data-empty:p-0",
          // In a sheet, the sheet scrolls. In a dialog, the list scrolls under the input.
          !sheet &&
            "max-h-[min(24rem,60dvh)] overflow-y-auto overscroll-contain",
          className
        )}
        {...props}
      />
    );
  }
);

export type CommandPaletteEmptyProps = WithClassName<
  ComponentProps<typeof BaseAutocomplete.Empty>
>;

/**
 * The message that shows when no command matches the search. Write it kindly, and say what to try
 * next.
 */
export const CommandPaletteEmpty = definePart(
  "CommandPaletteEmpty",
  ({ className, children, ...props }: CommandPaletteEmptyProps) => {
    const { messages } = useLocale();

    return (
      <BaseAutocomplete.Empty
        className={cn(
          "text-muted-foreground px-4 text-center text-base font-semibold text-pretty not-empty:py-10",
          className
        )}
        {...props}
      >
        {children === undefined ? messages.commandPalette.empty : children}
      </BaseAutocomplete.Empty>
    );
  }
);

export type CommandPaletteGroupProps = WithClassName<
  ComponentProps<typeof BaseAutocomplete.Group>
>;

/**
 * Groups related commands under a `CommandPaletteGroupLabel`. Pass the group's `items`, and render
 * them with `CommandPaletteCollection`.
 */
export const CommandPaletteGroup = definePart(
  "CommandPaletteGroup",
  ({ className, ...props }: CommandPaletteGroupProps) => (
    <BaseAutocomplete.Group
      className={cn("flex flex-col gap-1", className)}
      {...props}
    />
  )
);

export type CommandPaletteGroupLabelProps = WithClassName<
  ComponentProps<typeof BaseAutocomplete.GroupLabel>
>;

/** A small muted heading over a group. Screen readers read it as the name of the group. */
export const CommandPaletteGroupLabel = definePart(
  "CommandPaletteGroupLabel",
  ({ className, ...props }: CommandPaletteGroupLabelProps) => (
    <BaseAutocomplete.GroupLabel
      className={cn(
        "text-muted-foreground px-3 pt-1 pb-0.5 text-sm font-semibold select-none",
        className
      )}
      {...props}
    />
  )
);

/** Renders the matching commands of a `CommandPaletteGroup`. Pass a function as its child. */
export const CommandPaletteCollection = BaseAutocomplete.Collection;

export type CommandPaletteCollectionProps = ComponentProps<
  typeof BaseAutocomplete.Collection
>;

export type CommandPaletteItemProps = WithClassName<
  ComponentProps<typeof BaseAutocomplete.Item>
> & {
  /** Closes the palette when the command is picked. */
  closeOnClick?: boolean;
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * One command: a big row with an optional icon, a label, and a shortcut. Run the command in
 * `onClick`. Enter picks the highlighted command, and picking it closes the palette.
 */
export const CommandPaletteItem = definePart(
  "CommandPaletteItem",
  ({
    className,
    closeOnClick = true,
    cue,
    ...props
  }: CommandPaletteItemProps) => {
    const { close } = use(CommandPaletteContext);
    const pressProps = usePress(cue);

    return (
      <BaseAutocomplete.Item
        className={cn(
          "text-foreground relative flex min-h-12 w-full min-w-0 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-start text-base font-semibold outline-none select-none [-webkit-tap-highlight-color:transparent]",
          "[&>svg]:text-muted-foreground [&>svg]:size-[1.25em] [&>svg]:shrink-0",
          "data-highlighted:bg-muted data-highlighted:[&>svg]:text-foreground",
          "data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-60",
          className
        )}
        {...mergeProps(
          pressProps,
          {
            onClick: () => {
              if (closeOnClick) {
                close();
              }
            },
          },
          props
        )}
      />
    );
  }
);

export type CommandPaletteFooterProps = useRender.ComponentProps<"div">;

/**
 * A strip of keyboard hints under the list. It shows how to move, pick, and close by default, and
 * hides on touch screens, which have no keys.
 */
export const CommandPaletteFooter = definePart(
  "CommandPaletteFooter",
  ({ className, children, render, ...props }: CommandPaletteFooterProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: children ?? (
            <>
              <span className="flex items-center gap-1.5">
                <KbdGroup>
                  <Kbd>
                    <span aria-hidden="true">↑</span>
                    <span className="sr-only">
                      {messages.commandPalette.upArrow}
                    </span>
                  </Kbd>
                  <Kbd>
                    <span aria-hidden="true">↓</span>
                    <span className="sr-only">
                      {messages.commandPalette.downArrow}
                    </span>
                  </Kbd>
                </KbdGroup>
                {messages.commandPalette.move}
              </span>
              <span className="flex items-center gap-1.5">
                <Kbd>{messages.commandPalette.enterKey}</Kbd>
                {messages.commandPalette.pick}
              </span>
              <span className="flex items-center gap-1.5">
                <Kbd>{messages.commandPalette.escapeKey}</Kbd>
                {messages.commandPalette.close}
              </span>
            </>
          ),
          className: cn(
            "border-border text-muted-foreground flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-t-2 px-4 py-3 text-xs font-semibold pointer-coarse:hidden",
            className
          ),
        },
        props
      ),
      render,
    });
  }
);
