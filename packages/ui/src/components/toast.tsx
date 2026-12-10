"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { Toaster as SonnerToaster, toast as sonnerToast } from "sonner";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";

export type ToastTone =
  | "primary"
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "xp";

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  /** The icon and its color. `success`, `destructive`, and `xp` also play a cue. */
  tone?: ToastTone;
  icon?: ReactNode;
  /** Milliseconds before the toast closes. `0` keeps it open. */
  timeout?: number;
}

/** The ID of a toast, from `toast()`. Sonner makes it a string or a number. */
export type ToastId = string | number;

const styles: Record<
  ToastTone,
  { bubble: string; cue?: FeedbackCue; icon: ReactNode }
> = {
  primary: {
    bubble: "bg-primary text-primary-foreground",
    icon: <path d="M12 7v6m0 4h.01" />,
  },
  destructive: {
    bubble: "bg-destructive text-destructive-foreground",
    cue: "error",
    icon: <path d="M7 7l10 10M17 7 7 17" />,
  },
  info: {
    bubble: "bg-info text-info-foreground",
    icon: <path d="M12 11v6m0-10h.01" />,
  },
  xp: {
    bubble: "bg-xp text-xp-foreground",
    cue: "reward",
    icon: (
      <path
        d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6-4.5-4.1 6-.7Z"
        fill="currentColor"
      />
    ),
  },
  success: {
    bubble: "bg-success text-success-foreground",
    cue: "success",
    icon: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  },
  warning: {
    bubble: "bg-warning text-warning-foreground",
    icon: <path d="M12 4 3 20h18L12 4Zm0 6v4m0 3h.01" />,
  },
};

interface ToastCardProps extends Omit<ToastOptions, "timeout"> {
  id: ToastId;
}

/* One toast. Sonner stacks it, times it, and lets people swipe it away. */
const ToastCard = ({
  id,
  title,
  description,
  tone = "primary",
  icon,
}: ToastCardProps) => {
  const { play } = useFeedback();
  const { messages } = useLocale();
  const style = styles[tone];

  useEffect(() => {
    if (style.cue !== undefined) {
      play(style.cue);
    }
  }, [play, style.cue]);

  return (
    <div className="chunky-static bg-popover text-popover-foreground flex w-full items-center gap-3 rounded-xl border-2 border-transparent p-3 pe-2 select-none [--chunky-shadow:var(--elevation-overlay)]">
      <span
        aria-hidden="true"
        className={cn(
          "animate-pop-in flex size-10 shrink-0 items-center justify-center rounded-full [&_svg]:size-5",
          style.bubble
        )}
      >
        {icon ?? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {style.icon}
          </svg>
        )}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="text-base leading-tight font-semibold text-balance">
          {title}
        </div>
        {description !== undefined && (
          <div className="text-muted-foreground text-sm font-medium text-pretty">
            {description}
          </div>
        )}
      </div>
      <button
        type="button"
        aria-label={messages.toast.dismiss}
        onClick={() => {
          sonnerToast.dismiss(id);
        }}
        className="focus-ring hit-area text-muted-foreground hover:bg-muted relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,scale] active:scale-[0.96]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          className="size-4"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
};

/** Shows a toast and returns its ID. Render one `<Toaster />` near the root of the app first. */
export const toast = ({ timeout, ...options }: ToastOptions): ToastId =>
  sonnerToast.custom((id) => <ToastCard id={id} {...options} />, {
    duration: timeout === 0 ? Number.POSITIVE_INFINITY : timeout,
  });

/** Closes one toast by its ID, or every toast without one. */
export const dismissToast = (id?: ToastId) => {
  sonnerToast.dismiss(id);
};

export interface ToasterProps {
  /** How many toasts stay visible at once. */
  limit?: number;
  className?: string;
}

/**
 * Renders toasts at the top of the screen, below the safe area, where a thumb does not cover them.
 * It is Sonner's `Toaster` with the Bloopy card. Render it once near the root of the app.
 */
export const Toaster = ({ limit = 3, className }: ToasterProps) => {
  const { messages } = useLocale();

  return (
    <SonnerToaster
      position="top-center"
      visibleToasts={limit}
      containerAriaLabel={messages.toast.region}
      offset="calc(env(safe-area-inset-top, 0px) + 1rem)"
      mobileOffset="calc(env(safe-area-inset-top, 0px) + 1rem)"
      swipeDirections={["top", "left", "right"]}
      className={className}
      toastOptions={{ unstyled: true, className: "w-full" }}
    />
  );
};
