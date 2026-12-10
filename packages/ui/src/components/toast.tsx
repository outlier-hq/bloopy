"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { useEffect } from "react";
import type { ReactNode } from "react";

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

interface ToastData {
  /** Replaces the default icon in the bubble. */
  icon?: ReactNode;
}

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  /** The icon and its color. `success`, `destructive`, and `xp` also play a cue. */
  tone?: ToastTone;
  icon?: ReactNode;
  /** Milliseconds before the toast closes. `0` keeps it open. */
  timeout?: number;
}

const manager = BaseToast.createToastManager();

/** Shows a toast. Render one `<Toaster />` near the root of the app first. */
export const toast = ({ icon, tone, ...options }: ToastOptions) =>
  manager.add<ToastData>({ ...options, data: { icon }, type: tone });

/** Closes one toast by its ID, or every toast without one. */
export const dismissToast = (id?: string) => {
  manager.close(id);
};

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

const isToastTone = (type: string | undefined): type is ToastTone =>
  type !== undefined && Object.hasOwn(styles, type);

const ToastItem = ({
  item,
}: {
  item: BaseToast.Root.ToastObject<ToastData>;
}) => {
  const { play } = useFeedback();
  const { messages } = useLocale();
  const tone = isToastTone(item.type) ? item.type : "primary";
  const style = styles[tone];

  useEffect(() => {
    if (style.cue !== undefined) {
      play(style.cue);
    }
  }, [play, style.cue]);

  return (
    <BaseToast.Root
      toast={item}
      swipeDirection={["up", "left", "right"]}
      className={cn(
        "[--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)+(var(--toast-index)*var(--gap))+var(--toast-swipe-movement-y))] [--peek:0.6rem] [--scale:calc(max(0,1-(var(--toast-index)*0.08)))] [--shrink:calc(1-var(--scale))]",
        "chunky-static bg-popover text-popover-foreground absolute top-0 right-0 left-0 z-[calc(1000-var(--toast-index))] mx-auto w-full origin-top rounded-xl border-2 border-transparent select-none [--chunky-shadow:var(--elevation-overlay)]",
        "h-(--height) data-expanded:h-(--toast-height)",
        "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+(var(--toast-index)*var(--peek))+(var(--shrink)*var(--height))))_scale(var(--scale))]",
        "data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
        "[transition:transform_var(--duration-enter)_var(--spring-soft),opacity_var(--duration-enter),height_var(--duration-exit)]",
        // With reduced motion, a toast appears in place instead of sliding in.
        "motion-reduce:[transition:transform_var(--duration-enter),opacity_var(--duration-enter),height_var(--duration-enter)]",
        // Leaving is quicker and calmer than arriving.
        "data-ending-style:[transition:transform_var(--duration-exit)_var(--smooth),opacity_var(--duration-exit),height_var(--duration-exit)]",
        "data-limited:opacity-0 data-starting-style:[transform:translateY(-150%)_scale(0.95)]",
        "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(-150%)]",
        "data-ending-style:opacity-0 data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']"
      )}
    >
      <BaseToast.Content className="flex items-center gap-3 overflow-hidden p-3 pe-2 transition-opacity duration-200 data-behind:opacity-0 data-expanded:opacity-100">
        <span
          aria-hidden="true"
          className={cn(
            "animate-pop-in flex size-10 shrink-0 items-center justify-center rounded-full [&_svg]:size-5",
            style.bubble
          )}
        >
          {item.data?.icon ?? (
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
          <BaseToast.Title className="text-base leading-tight font-semibold text-balance" />
          <BaseToast.Description className="text-muted-foreground text-sm font-medium text-pretty" />
        </div>
        <BaseToast.Close
          aria-label={messages.toast.dismiss}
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
        </BaseToast.Close>
      </BaseToast.Content>
    </BaseToast.Root>
  );
};

const ToastList = () => {
  const { toasts } = BaseToast.useToastManager<ToastData>();

  return toasts.map((item) => <ToastItem key={item.id} item={item} />);
};

export interface ToasterProps {
  /** How many toasts stay visible at once. */
  limit?: number;
  className?: string;
}

/**
 * Renders toasts at the top of the screen, below the safe area, where a thumb does not cover them.
 * Render it once near the root of the app.
 */
export const Toaster = ({ limit = 3, className }: ToasterProps) => {
  const { messages } = useLocale();

  return (
    <BaseToast.Provider toastManager={manager} limit={limit}>
      <BaseToast.Portal>
        <BaseToast.Viewport
          aria-label={messages.toast.region}
          className={cn(
            "fixed top-[calc(env(safe-area-inset-top,0px)+1rem)] right-4 left-4 z-[60] mx-auto max-w-sm",
            className
          )}
        >
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
};
