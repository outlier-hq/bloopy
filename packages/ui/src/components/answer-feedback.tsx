"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { createContext, use, useEffect, useId, useMemo, useRef } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";

export type AnswerFeedbackStatus = "correct" | "incorrect";

const looks = {
  correct: {
    bubble: "bg-success text-success-foreground",
    button: "success",
    cue: "success",
    icon: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    ink: "text-success-ink",
    panel: "border-success-edge/40 bg-success-soft",
  },
  incorrect: {
    bubble: "bg-destructive text-destructive-foreground",
    button: "destructive",
    cue: "error",
    icon: <path d="M7 7l10 10M17 7 7 17" />,
    ink: "text-destructive-ink",
    panel: "border-destructive/40 bg-destructive-soft",
  },
} as const;

interface AnswerFeedbackContextValue {
  status: AnswerFeedbackStatus;
  statusId: string;
  titleId: string;
  descriptionId: string;
}

const AnswerFeedbackContext = createContext<AnswerFeedbackContextValue>({
  descriptionId: "",
  status: "correct",
  statusId: "",
  titleId: "",
});

export type AnswerFeedbackProps = useRender.ComponentProps<"div"> & {
  /** Whether the answer was right. It sets the color, the icon, and the cue. */
  status: AnswerFeedbackStatus;
  /**
   * What screen readers hear before the title, such as "Correct". The default is "Correct" or
   * "Incorrect". Translate it with your app.
   */
  statusLabel?: string;
  /**
   * Plays the success or the error cue when the panel appears. Pass `false` when your app already
   * plays one. Needs a FeedbackProvider.
   */
  cue?: boolean;
};

/**
 * The panel that slides up after people check an answer in a lesson: right or wrong, why, and
 * "Continue". Render it in place of the "Check" button, at the bottom of the lesson screen.
 * Compose it from `AnswerFeedbackTitle`, `AnswerFeedbackDescription`, and `AnswerFeedbackAction`.
 */
export const AnswerFeedback = definePart(
  "AnswerFeedback",
  ({
    status,
    statusLabel,
    cue = true,
    className,
    children,
    render,
    ...props
  }: AnswerFeedbackProps) => {
    const { play } = useFeedback();
    const { messages } = useLocale();
    const look = looks[status];
    const id = useId();
    const played = useRef<AnswerFeedbackStatus>(undefined);

    const context = useMemo(
      () => ({
        descriptionId: `${id}-description`,
        status,
        statusId: `${id}-status`,
        titleId: `${id}-title`,
      }),
      [id, status]
    );

    useEffect(() => {
      // Strict mode runs effects twice. Play each result once.
      if (cue && played.current !== status) {
        play(looks[status].cue);
      }

      played.current = status;
    }, [cue, play, status]);

    const element = useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  "animate-pop-in row-span-2 flex size-10 shrink-0 items-center justify-center rounded-full motion-reduce:animate-none [&_svg]:size-6",
                  look.bubble
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {look.icon}
                </svg>
              </span>
              <span id={context.statusId} className="sr-only">
                {statusLabel ??
                  (status === "correct"
                    ? messages.answerFeedback.correct
                    : messages.answerFeedback.incorrect)}
              </span>
              {children}
            </>
          ),
          className: cn(
            "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 border-t-2 px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))]",
            // It slides up from below with a soft spring. With reduced motion, it fades in place.
            "ease-spring-soft transition-[translate,opacity] duration-(--duration-sheet) starting:translate-y-full",
            "motion-reduce:transition-opacity motion-reduce:duration-200 motion-reduce:ease-out motion-reduce:starting:translate-y-0 motion-reduce:starting:opacity-0",
            look.panel,
            className
          ),
        },
        props
      ),
      render,
      // Sets `data-status`.
      state: { status },
    });

    return (
      <AnswerFeedbackContext value={context}>{element}</AnswerFeedbackContext>
    );
  }
);

export type AnswerFeedbackTitleProps = useRender.ComponentProps<"p">;

/** The verdict in a few words, such as "Nice one!" or "Not quite". */
export const AnswerFeedbackTitle = definePart(
  "AnswerFeedbackTitle",
  ({ className, render, ...props }: AnswerFeedbackTitleProps) => {
    const { status, titleId } = use(AnswerFeedbackContext);

    return useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "font-display col-start-2 text-xl leading-tight font-semibold text-balance",
            looks[status].ink,
            className
          ),
          id: titleId,
        },
        props
      ),
      render,
    });
  }
);

export type AnswerFeedbackDescriptionProps = useRender.ComponentProps<"p">;

/** Why: the right answer, or a fact to remember. */
export const AnswerFeedbackDescription = definePart(
  "AnswerFeedbackDescription",
  ({ className, render, ...props }: AnswerFeedbackDescriptionProps) => {
    const { status, descriptionId } = use(AnswerFeedbackContext);

    return useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "col-start-2 text-sm font-semibold text-pretty",
            looks[status].ink,
            className
          ),
          id: descriptionId,
        },
        props
      ),
      render,
    });
  }
);

export type AnswerFeedbackActionProps = ButtonProps & {
  /** Moves focus to the button when the panel appears, so Enter or Space continues. */
  autoFocus?: boolean;
};

/**
 * The button that moves on, usually "Continue". It fills the width in the panel's color. It takes
 * focus when the panel appears, and screen readers read the result with it.
 */
export const AnswerFeedbackAction = definePart(
  "AnswerFeedbackAction",
  ({
    className,
    autoFocus = true,
    id,
    ...props
  }: AnswerFeedbackActionProps) => {
    const { status, statusId, titleId, descriptionId } = use(
      AnswerFeedbackContext
    );

    const ownId = useId();
    const buttonId = id ?? ownId;

    useEffect(() => {
      if (autoFocus) {
        // The "Check" button that people pressed is gone, so focus moves here.
        // An attribute selector, because React IDs hold characters that `#` would need escaped.
        document
          .querySelector<HTMLElement>(`[id="${buttonId}"]`)
          ?.focus({ preventScroll: true });
      }
    }, [autoFocus, buttonId]);

    return (
      <Button
        id={buttonId}
        block
        size="lg"
        variant={looks[status].button}
        // Screen readers skip the IDs of parts that are not there.
        aria-describedby={`${statusId} ${titleId} ${descriptionId}`}
        className={cn("col-span-2 mt-4", className)}
        {...props}
      />
    );
  }
);
