"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";

/** Where a copy stands: not tried yet, on the clipboard, or blocked by the browser. */
export type CopyState = "idle" | "copied" | "failed";

export interface UseCopyToClipboardOptions {
  /** How long `copied` or `failed` lasts before the state goes back to `idle`, in milliseconds. */
  resetAfter?: number;
}

/**
 * Copies text to the clipboard and remembers how it went for a moment. `copy` resolves to `true`
 * when the text is on the clipboard, and to `false` when the browser blocked it, for example
 * because the page is not served over HTTPS or people denied the permission.
 */
export const useCopyToClipboard = ({
  resetAfter = 2000,
}: UseCopyToClipboardOptions = {}) => {
  // Each copy gets a new object, so copying twice in a row restarts the timer.
  const [result, setResult] = useState<{ state: CopyState }>({
    state: "idle",
  });

  // Counts the copies, so a slow copy that finishes after a newer one does not win.
  const attempt = useRef(0);

  useEffect(() => {
    let timer = 0;

    if (result.state !== "idle") {
      timer = window.setTimeout(() => {
        setResult({ state: "idle" });
      }, resetAfter);
    }

    return () => {
      window.clearTimeout(timer);
    };
  }, [result, resetAfter]);

  const copy = useCallback(async (text: string) => {
    attempt.current += 1;
    const { current } = attempt;
    let copied = true;

    try {
      // Without a secure context, `navigator.clipboard` is missing, and this throws too.
      await navigator.clipboard.writeText(text);
    } catch {
      copied = false;
    }

    if (current === attempt.current) {
      setResult({ state: copied ? "copied" : "failed" });
    }

    return copied;
  }, []);

  const reset = useCallback(() => {
    setResult({ state: "idle" });
  }, []);

  return { copy, reset, state: result.state };
};

const iconProps = {
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
} as const;

const CopyIcon = () => (
  <svg {...iconProps} strokeWidth={2.5}>
    <rect x="8.5" y="8.5" width="12" height="12" rx="3" />
    <path d="M15.5 8.5V6.5a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h2" />
  </svg>
);

const CheckIcon = () => (
  <svg
    {...iconProps}
    strokeWidth={3}
    className="animate-pop-in motion-reduce:animate-none"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const FailedIcon = () => (
  <svg
    {...iconProps}
    strokeWidth={3}
    className="animate-shake motion-reduce:animate-none"
  >
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5v5M12 16.25v.25" />
  </svg>
);

const icons = {
  copied: <CheckIcon />,
  failed: <FailedIcon />,
  idle: <CopyIcon />,
};

const iconSizes = new Set(["icon-sm", "icon", "icon-lg"]);

export type CopyButtonProps = Omit<ButtonProps, "children" | "cue"> & {
  /** The text to copy, such as an invite code, a link, or a code snippet. */
  value: string;
  /** The button text. With an icon size, it is the name screen readers hear, such as "Copy link". */
  label?: ReactNode;
  /** The text after copying, which screen readers also announce. */
  copiedLabel?: string;
  /** The text when the browser blocks the clipboard, which screen readers also announce. */
  failedLabel?: string;
  /** The feedback cue to play when the text is on the clipboard. Pass `false` for none. */
  cue?: FeedbackCue | false;
  /** How long "Copied" or the failure shows, in milliseconds. */
  resetAfter?: number;
  /** Called after each copy, with `true` when the text is on the clipboard. */
  onCopyResult?: (copied: boolean) => void;
};

/**
 * A chunky button that copies a value, such as an invite code or a link. It turns into a check and
 * "Copied" for two seconds, plays the success cue, and tells screen readers. When the browser
 * blocks the clipboard, it says so and plays the error cue. Use an icon size, such as `icon-sm`,
 * for a button with only an icon.
 */
export const CopyButton = definePart(
  "CopyButton",
  ({
    value,
    label: labelProp,
    copiedLabel: copiedLabelProp,
    failedLabel: failedLabelProp,
    cue = "success",
    resetAfter,
    onCopyResult,
    variant = "secondary",
    size = "md",
    className,
    onClick,
    ...props
  }: CopyButtonProps) => {
    const { play } = useFeedback();
    const { messages } = useLocale();
    const label = labelProp ?? messages.copyButton.copy;
    const copiedLabel = copiedLabelProp ?? messages.copyButton.copied;
    const failedLabel = failedLabelProp ?? messages.copyButton.failed;
    const { copy, state } = useCopyToClipboard({ resetAfter });
    const iconOnly = iconSizes.has(size);

    const labels = { copied: copiedLabel, failed: failedLabel, idle: label };

    const run = async () => {
      const copied = await copy(value);

      if (cue !== false) {
        play(copied ? cue : "error");
      }

      onCopyResult?.(copied);
    };

    return (
      <>
        <Button
          data-slot="copy-button"
          data-state={state}
          variant={variant}
          size={size}
          // The cue plays once the text is on the clipboard, not on press.
          cue={false}
          className={className}
          onClick={(event) => {
            onClick?.(event);
            void run();
          }}
          {...props}
        >
          {icons[state]}
          {iconOnly ? (
            // A button with only an icon keeps `label` as its name, while the live region below
            // announces the result.
            <span className="sr-only">{label}</span>
          ) : (
            // "Copy" and "Copied" share one cell, so the button keeps its width when it copies. The
            // failure, which is rare, takes the cell alone.
            <span className="grid">
              {state === "failed" ? (
                <span>{failedLabel}</span>
              ) : (
                (["idle", "copied"] as const).map((name) => (
                  <span
                    key={name}
                    aria-hidden={name === state ? undefined : "true"}
                    className={cn(
                      "col-start-1 row-start-1",
                      name !== state && "invisible"
                    )}
                  >
                    {labels[name]}
                  </span>
                ))
              )}
            </span>
          )}
        </Button>
        <span aria-live="polite" className="sr-only">
          {state === "idle" ? "" : labels[state]}
        </span>
      </>
    );
  }
);
