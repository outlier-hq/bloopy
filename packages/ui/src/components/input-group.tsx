"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useLayoutEffect, useRef, useState } from "react";
import type { ComponentProps, MouseEvent, SyntheticEvent } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

const findInput = (element: Element) =>
  element.closest("[data-slot=input-group]")?.querySelector("input") ?? null;

/** Sets the value of an input the way typing does, so React, Base UI, and form libraries see it. */
const setInputValue = (input: HTMLInputElement, value: string) => {
  Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value"
  )?.set?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
};

export type InputGroupProps = useRender.ComponentProps<"div">;

/**
 * The soft well of `Input`, with room for an icon, text, or a button at the start or the end.
 * Put an `InputGroupInput` inside, and `InputGroupAddon`s before or after it. Inside a `Field`,
 * the `FieldLabel` names the input.
 */
export const InputGroup = definePart(
  "InputGroup",
  ({ className, render, ...props }: InputGroupProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "border-input bg-card text-foreground relative flex h-12 w-full min-w-0 cursor-text items-center gap-2 rounded-lg border-2 px-4",
            "transition-[border-color,box-shadow,background-color] duration-150",
            "has-[input:focus]:border-primary has-[input:focus]:shadow-[0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
            "has-[input[data-invalid]]:border-destructive has-[input[data-invalid]]:bg-destructive-soft has-[input[data-invalid]:focus]:shadow-[0_0_0_4px_color-mix(in_oklch,var(--destructive),transparent_60%)]",
            "has-[input:disabled]:bg-muted has-[input:disabled]:text-muted-foreground has-[input:disabled]:cursor-not-allowed",
            className
          ),
          // A click on an icon or text in the well focuses the input. Keyboard users reach the
          // input directly, so the well needs no key handler or role. Your `onClick` runs first.
          onClick: (event: MouseEvent<HTMLDivElement>) => {
            const { target } = event;

            if (
              !event.defaultPrevented &&
              target instanceof Element &&
              target.closest("button, a, input, [role=button]") === null
            ) {
              findInput(event.currentTarget)?.focus();
            }
          },
        },
        props
      ),
      render,
      // Sets `data-slot`.
      state: { slot: "input-group" },
    })
);

export type InputGroupInputProps = WithClassName<
  ComponentProps<typeof BaseInput>
>;

/**
 * The text input inside an `InputGroup`. The group draws the well, so the input is clear.
 * The text is 16px, so iOS does not zoom in on focus.
 */
export const InputGroupInput = definePart(
  "InputGroupInput",
  ({ className, ...props }: InputGroupInputProps) => (
    <BaseInput
      className={cn(
        "text-foreground h-full min-w-0 flex-1 bg-transparent text-base font-medium outline-none",
        "placeholder:text-muted-foreground placeholder:font-medium disabled:cursor-not-allowed",
        "[&::-webkit-search-cancel-button]:appearance-none",
        className
      )}
      {...props}
    />
  )
);

export type InputGroupAddonProps = useRender.ComponentProps<"div">;

/**
 * An icon, text, or a button at the start or the end of an `InputGroup`. Its place in the markup
 * sets its side. A button at the edge moves closer to the edge of the well.
 */
export const InputGroupAddon = definePart(
  "InputGroupAddon",
  ({ className, render, ...props }: InputGroupAddonProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "text-muted-foreground flex shrink-0 items-center gap-1.5 text-base font-semibold select-none [&>svg]:size-5 [&>svg]:shrink-0",
            "has-[button]:first:-ms-2 has-[button]:last:-me-2",
            className
          ),
        },
        props
      ),
      render,
      // Sets `data-slot`.
      state: { slot: "input-group-addon" },
    })
);

export type InputGroupButtonProps = Omit<ButtonProps, "size"> & {
  /** `sm` holds a short word, such as "Show". `icon` holds only an icon, and needs an `aria-label`. */
  size?: "sm" | "icon";
};

/** A small chunky button that fits inside an `InputGroup`, such as "Show" or "Copy". */
export const InputGroupButton = definePart(
  "InputGroupButton",
  ({
    className,
    size = "sm",
    variant = "soft",
    ...props
  }: InputGroupButtonProps) => (
    <Button
      size={size === "icon" ? "icon-sm" : "sm"}
      variant={variant}
      className={cn(
        size === "icon" ? "size-9" : "h-9 rounded-md px-3",
        "focus-visible:outline-offset-1",
        className
      )}
      {...props}
    />
  )
);

export type PasswordInputProps = Omit<InputGroupInputProps, "type"> & {
  /** Classes for the well. Every other prop goes on the input. */
  className?: string;
  /** The text of the button while the password is hidden. */
  showLabel?: string;
  /** The text of the button while the password shows. */
  hideLabel?: string;
  /** The name of the button for screen readers while the password is hidden. It starts with the button text. */
  showAriaLabel?: string;
  /** The name of the button for screen readers while the password shows. It starts with the button text. */
  hideAriaLabel?: string;
  /** What screen readers hear after the password shows. */
  shownMessage?: string;
  /** What screen readers hear after the password hides again. */
  hiddenMessage?: string;
};

/**
 * A password input with a "Show" button at the end. The button shows the password as text and
 * hides it again. Focus and the caret stay where they were, so people can keep typing.
 */
export const PasswordInput = definePart(
  "PasswordInput",
  ({
    className,
    showLabel: showLabelProp,
    hideLabel: hideLabelProp,
    showAriaLabel: showAriaLabelProp,
    hideAriaLabel: hideAriaLabelProp,
    shownMessage: shownMessageProp,
    hiddenMessage: hiddenMessageProp,
    disabled,
    ...props
  }: PasswordInputProps) => {
    const { messages } = useLocale();
    const words = messages.passwordInput;
    const showLabel = showLabelProp ?? words.show;
    const hideLabel = hideLabelProp ?? words.hide;
    const showAriaLabel = showAriaLabelProp ?? words.showPassword;
    const hideAriaLabel = hideAriaLabelProp ?? words.hidePassword;
    const shownMessage = shownMessageProp ?? words.shown;
    const hiddenMessage = hiddenMessageProp ?? words.hidden;
    const [visible, setVisible] = useState(false);
    // Empty until the first press, so screen readers hear nothing on load.
    const [message, setMessage] = useState("");

    // The caret to put back after the input changes type.
    const caret = useRef<{
      input: HTMLInputElement;
      start: number | null;
      end: number | null;
    }>(null);

    useLayoutEffect(() => {
      const saved = caret.current;
      caret.current = null;

      if (saved !== null && saved.input === document.activeElement) {
        saved.input.setSelectionRange(saved.start, saved.end);
      }
    });

    return (
      <InputGroup className={className}>
        <InputGroupInput
          type={visible ? "text" : "password"}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          disabled={disabled}
          {...props}
        />
        <InputGroupAddon>
          <InputGroupButton
            // The name changes with the text (as GOV.UK does), so the visible
            // word is always part of the name (WCAG 2.5.3, label in name).
            aria-label={visible ? hideAriaLabel : showAriaLabel}
            disabled={disabled}
            cue={false}
            className="min-w-15"
            // Keep focus in the input when a pointer presses the button.
            onMouseDown={(event: MouseEvent) => {
              event.preventDefault();
            }}
            onClick={(event: SyntheticEvent<HTMLElement>) => {
              const input = findInput(event.currentTarget);

              if (input !== null) {
                caret.current = {
                  end: input.selectionEnd,
                  input,
                  start: input.selectionStart,
                };
              }

              setMessage(visible ? hiddenMessage : shownMessage);
              setVisible(!visible);
            }}
          >
            {visible ? hideLabel : showLabel}
          </InputGroupButton>
        </InputGroupAddon>
        <output aria-live="polite" className="sr-only">
          {message}
        </output>
      </InputGroup>
    );
  }
);

export type SearchInputProps = Omit<InputGroupInputProps, "type"> & {
  /** Classes for the well. Every other prop goes on the input. */
  className?: string;
  /** The name of the clear button, for screen readers. */
  clearLabel?: string;
};

/** Empties a search input and keeps focus in it. */
const clearSearch = (input: HTMLInputElement | null) => {
  if (input === null) {
    return;
  }

  setInputValue(input, "");
  input.focus();
};

const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5 5" />
  </svg>
);

/**
 * A search input with a search icon at the start. A clear button shows while there is text.
 * Escape clears the text too. Clearing keeps focus in the input.
 */
export const SearchInput = definePart(
  "SearchInput",
  ({
    className,
    clearLabel,
    value,
    defaultValue,
    disabled,
    onValueChange,
    onKeyDown,
    ...props
  }: SearchInputProps) => {
    const [ownText, setOwnText] = useState(String(defaultValue ?? ""));
    const { messages } = useLocale();
    const text = value === undefined ? ownText : String(value);

    return (
      <InputGroup className={className}>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          enterKeyHint="search"
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          onValueChange={(next, details) => {
            setOwnText(next);
            onValueChange?.(next, details);
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);

            if (
              event.key === "Escape" &&
              !event.defaultPrevented &&
              event.currentTarget.value !== ""
            ) {
              // Clear the text, and keep the Escape from closing a dialog around the input.
              event.preventDefault();
              event.stopPropagation();
              clearSearch(event.currentTarget);
            }
          }}
          {...props}
        />
        {text !== "" && disabled !== true && (
          <InputGroupAddon>
            <button
              type="button"
              aria-label={clearLabel ?? messages.searchInput.clear}
              className={cn(
                "focus-ring hit-area text-muted-foreground relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full [-webkit-tap-highlight-color:transparent]",
                "hover:bg-muted hover:text-foreground active:scale-[0.96]",
                "ease-spring transition-[scale,opacity,background-color,color] duration-(--duration-release) starting:scale-95 starting:opacity-0"
              )}
              onMouseDown={(event) => {
                event.preventDefault();
              }}
              onClick={(event) => {
                clearSearch(findInput(event.currentTarget));
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-4"
              >
                <path d="M7 7l10 10M17 7 7 17" />
              </svg>
            </button>
          </InputGroupAddon>
        )}
      </InputGroup>
    );
  }
);
