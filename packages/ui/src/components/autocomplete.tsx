"use client";

import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import {
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
} from "./combobox.tsx";
import type {
  ComboboxCollectionProps,
  ComboboxContentProps,
  ComboboxEmptyProps,
  ComboboxGroupLabelProps,
  ComboboxGroupProps,
  ComboboxInputProps,
  ComboboxItemProps,
  ComboboxListProps,
  ComboboxSeparatorProps,
} from "./combobox.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type AutocompleteProps<ItemValue> = Omit<
  BaseAutocomplete.Root.Props<ItemValue>,
  "items"
> & {
  /**
   * The suggestions. For groups, pass objects with `value` and `items`: `ItemValue` is then the
   * group, and `AutocompleteList` renders each group.
   */
  items?: readonly ItemValue[];
  /** Plays a pop when someone picks a suggestion. Typing plays nothing. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * A text input that suggests values as people type, such as a city or a username. The typed text
 * is the value: people may pick a suggestion or keep their own text. To make people pick from the
 * list, use `Combobox`.
 */
export const Autocomplete = <ItemValue,>({
  cue = true,
  onValueChange,
  ...props
}: AutocompleteProps<ItemValue>) => {
  const { play } = useFeedback();

  return (
    <BaseAutocomplete.Root<ItemValue>
      onValueChange={(value, details) => {
        if (cue && details.reason === "item-press") {
          play("pop");
        }

        onValueChange?.(value, details);
      }}
      {...props}
    />
  );
};

export type AutocompleteInputProps = ComboboxInputProps;

/**
 * The text input, in the same soft well as `Input` and `ComboboxInput`, with a clear button at the
 * end. The chevron button is off by default, because people type first; pass `showTrigger` to show
 * every suggestion with one press. `className` goes on the well; every other prop goes on the input.
 */
export const AutocompleteInput = definePart(
  "AutocompleteInput",
  ({ showTrigger = false, triggerLabel, ...props }: AutocompleteInputProps) => {
    const { messages } = useLocale();

    return (
      <ComboboxInput
        showTrigger={showTrigger}
        triggerLabel={triggerLabel ?? messages.autocomplete.showSuggestions}
        {...props}
      />
    );
  }
);

export type AutocompleteContentProps = ComboboxContentProps;

/**
 * The popup of suggestions: the raised card of `ComboboxContent`. It stays a dropdown on phones,
 * because the on-screen keyboard leaves no room for a sheet.
 */
export const AutocompleteContent = definePart(
  "AutocompleteContent",
  (props: AutocompleteContentProps) => <ComboboxContent {...props} />
);

export type AutocompleteListProps = ComboboxListProps;

/** The scrolling list of suggestions. Pass a function as its child to render each match. */
export const AutocompleteList = definePart(
  "AutocompleteList",
  (props: AutocompleteListProps) => <ComboboxList {...props} />
);

export type AutocompleteItemProps = ComboboxItemProps;

/** One suggestion: a big touch row. Picking it puts its text in the input. */
export const AutocompleteItem = definePart(
  "AutocompleteItem",
  (props: AutocompleteItemProps) => <ComboboxItem {...props} />
);

export type AutocompleteEmptyProps = ComboboxEmptyProps;

/**
 * The message that shows when no suggestion matches. Tell people their own text still counts,
 * such as "No saved cities match. You can keep what you typed."
 */
export const AutocompleteEmpty = definePart(
  "AutocompleteEmpty",
  ({ children, ...props }: AutocompleteEmptyProps) => {
    const { messages } = useLocale();

    return (
      <ComboboxEmpty {...props}>
        {children ?? messages.autocomplete.empty}
      </ComboboxEmpty>
    );
  }
);

export type AutocompleteGroupProps = ComboboxGroupProps;

/** Groups related suggestions under an `AutocompleteGroupLabel`, such as "Recent". */
export const AutocompleteGroup = definePart(
  "AutocompleteGroup",
  (props: AutocompleteGroupProps) => <ComboboxGroup {...props} />
);

export type AutocompleteGroupLabelProps = ComboboxGroupLabelProps;

export const AutocompleteGroupLabel = definePart(
  "AutocompleteGroupLabel",
  (props: AutocompleteGroupLabelProps) => <ComboboxGroupLabel {...props} />
);

export type AutocompleteCollectionProps = ComboboxCollectionProps;

/** Renders the matching items of an `AutocompleteGroup`. Pass a function as its child. */
export const AutocompleteCollection = (props: AutocompleteCollectionProps) => (
  <ComboboxCollection {...props} />
);

export type AutocompleteSeparatorProps = ComboboxSeparatorProps;

export const AutocompleteSeparator = definePart(
  "AutocompleteSeparator",
  (props: AutocompleteSeparatorProps) => <ComboboxSeparator {...props} />
);

export type AutocompleteStatusProps = WithClassName<
  ComponentProps<typeof BaseAutocomplete.Status>
>;

/**
 * A polite live region at the top of the popup, for suggestions that load from a server. Put
 * "Searching…" or "3 people found" in it, and screen readers announce it.
 */
export const AutocompleteStatus = definePart(
  "AutocompleteStatus",
  ({ className, ...props }: AutocompleteStatusProps) => (
    <BaseAutocomplete.Status
      className={cn(
        "text-muted-foreground flex items-center gap-2 px-4 text-base font-semibold text-pretty not-empty:pt-3 not-empty:pb-1.5 empty:hidden [&_svg]:size-5 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
);
