"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { Button } from "./button.tsx";
import { confetti } from "./confetti.ts";
import { Mascot } from "./mascot.tsx";

export interface CelebrationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  /** The art at the top. The default is a cheering mascot. */
  art?: ReactNode;
  /** Extra content, such as stats, between the description and the button. */
  children?: ReactNode;
  /** The label of the button that closes the celebration. */
  actionLabel?: ReactNode;
  className?: string;
}

/**
 * A full-screen moment for a big win, such as a level up or a finished course. It bursts
 * confetti and plays the level-up cue when it opens. Use it rarely, so it stays special.
 */
export const Celebration = ({
  open,
  onOpenChange,
  title,
  description,
  art,
  children,
  actionLabel: actionLabelProp,
  className,
}: CelebrationProps) => {
  const { play } = useFeedback();
  const { messages } = useLocale();
  const actionLabel = actionLabelProp ?? messages.celebration.action;
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer = 0;

    if (open) {
      play("level-up");
      timer = window.setTimeout(() => {
        confetti({ count: 120, from: artRef.current, spread: 100 });
      }, 150);
    }

    return () => {
      window.clearTimeout(timer);
    };
  }, [open, play]);

  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="bg-background/95 fixed inset-0 z-50 transition-opacity duration-(--duration-enter) data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]">
          <BaseDialog.Popup
            className={cn(
              "flex w-full max-w-sm flex-col items-center gap-3 text-center outline-none",
              "ease-spring transition-[scale,opacity] duration-(--duration-enter) data-ending-style:scale-90 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
              className
            )}
          >
            <div ref={artRef} className="animate-pop-in mb-2">
              {art ?? <Mascot mood="cheer" animated className="size-36" />}
            </div>
            <BaseDialog.Title className="font-display text-primary-ink text-4xl leading-tight font-semibold text-balance">
              {title}
            </BaseDialog.Title>
            {description === undefined ? null : (
              <BaseDialog.Description className="text-muted-foreground text-lg font-semibold text-pretty">
                {description}
              </BaseDialog.Description>
            )}
            {children}
            <BaseDialog.Close
              render={<Button size="lg" block className="mt-4" />}
            >
              {actionLabel}
            </BaseDialog.Close>
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};
