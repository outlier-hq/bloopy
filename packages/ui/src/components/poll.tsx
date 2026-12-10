"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { Digits } from "../lib/digits.tsx";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

/**
 * Whole percentages that add up to 100, by the largest remainder: each option gets its share
 * rounded down, and the leftover points go to the options that lost the most in rounding.
 */
const sharesOf = (results: Record<string, number>) => {
  const entries = Object.entries(results).map(
    ([key, count]) => [key, Math.max(count, 0)] as const
  );

  const total = entries.reduce((sum, [, count]) => sum + count, 0);
  const shares = new Map<string, number>();

  if (total === 0) {
    return { shares, total };
  }

  const exact = entries.map(([key, count]) => {
    const share = (count / total) * 100;

    return { key, rest: share - Math.floor(share), share: Math.floor(share) };
  });

  let left = 100 - exact.reduce((sum, item) => sum + item.share, 0);

  for (const item of exact.toSorted((a, b) => b.rest - a.rest)) {
    if (left <= 0) {
      break;
    }

    if (item.rest > 0) {
      item.share += 1;
      left -= 1;
    }
  }

  for (const item of exact) {
    shares.set(item.key, item.share);
  }

  return { shares, total };
};

/* Custom properties for `style`, such as `{ "--poll-share": "0.5" }`. */
const cssVariables = (variables: Record<`--${string}`, string>) =>
  Object.fromEntries(Object.entries(variables));

interface PollContextValue {
  results: Record<string, number>;
  shares: Map<string, number>;
  total: number;
  /** The option the person voted for, or `null`. */
  vote: string | null;
  showResults: boolean;
  disabled: boolean;
  questionId: string;
  setHasQuestion: (has: boolean) => void;
  castVote: (value: string) => void;
  getCountLabel: (count: number) => string;
  yourVoteLabel: string;
}

const PollContext = createContext<PollContextValue | null>(null);

const usePollContext = (part: string) => {
  const context = use(PollContext);

  if (context === null) {
    throw new Error(`${part} must be inside a Poll.`);
  }

  return context;
};

export type PollProps = Omit<
  useRender.ComponentProps<"div">,
  "defaultValue" | "results"
> & {
  /** The count of votes for each option, keyed by the option's `value`. Your app owns them. */
  results: Record<string, number>;
  /** The option the person voted for, when you control it. Pass it for a vote cast before. */
  value?: string | null;
  /** The vote at the start, when the poll controls itself. */
  defaultValue?: string | null;
  /** Called when the person votes. Add the vote to `results` here. */
  onValueChange?: (value: string) => void;
  /** Shows the results without a vote, such as after the poll closes. People cannot vote. */
  revealed?: boolean;
  /** Stops people from voting, such as before they sign in. */
  disabled?: boolean;
  /** Plays a pop when the person votes. Needs a FeedbackProvider. */
  cue?: boolean;
  /** How a count reads, such as "128 votes". Pass it to translate the words. */
  getCountLabel?: (count: number) => string;
  /** The words that mark the person's own choice for screen readers. */
  yourVoteLabel?: string;
};

/**
 * A question that people vote on with one tap, then see the results: a bar for each option that
 * fills to its share with a spring, the percentage, the count, and a check on their own choice.
 * Your app owns the counts. Screen readers hear the results once, right after the vote.
 */
export const Poll = definePart(
  "Poll",
  ({
    results,
    value,
    defaultValue = null,
    onValueChange,
    revealed = false,
    disabled = false,
    cue = true,
    getCountLabel: getCountLabelProp,
    yourVoteLabel: yourVoteLabelProp,
    className,
    children,
    render,
    ...props
  }: PollProps) => {
    const { play } = useFeedback();
    const { locale, messages } = useLocale();
    const yourVoteLabel = yourVoteLabelProp ?? messages.poll.yourVote;

    const getCountLabel = useCallback(
      (count: number) =>
        getCountLabelProp?.(count) ??
        messages.poll.votes(count, new Intl.NumberFormat(locale).format(count)),
      [getCountLabelProp, messages, locale]
    );

    const rootRef = useRef<HTMLDivElement>(null);
    const questionId = useId();
    const [hasQuestion, setHasQuestion] = useState(false);
    const [own, setOwn] = useState(defaultValue);
    const [announcement, setAnnouncement] = useState("");
    const vote = value === undefined ? own : value;
    const showResults = vote !== null || revealed;

    const context = useMemo<PollContextValue>(() => {
      const { shares, total } = sharesOf(results);

      return {
        castVote: (next) => {
          if (disabled || showResults) {
            return;
          }

          if (cue) {
            play("pop");
          }

          setOwn(next);
          onValueChange?.(next);

          // On the next frame the results are on the screen. The pressed option is gone, so focus
          // fell to the page: keep it in the poll, and read the results out once.
          requestAnimationFrame(() => {
            const root = rootRef.current;

            if (root === null) {
              return;
            }

            if (
              document.activeElement === null ||
              document.activeElement === document.body
            ) {
              root.focus({ preventScroll: true });
            }

            setAnnouncement(
              [...root.querySelectorAll("[data-poll-summary]")]
                .map((row) => row.textContent)
                .join(". ")
            );
          });
        },
        disabled,
        getCountLabel,
        questionId,
        results,
        setHasQuestion,
        shares,
        showResults,
        total,
        vote,
        yourVoteLabel,
      };
    }, [
      cue,
      disabled,
      getCountLabel,
      onValueChange,
      play,
      questionId,
      results,
      showResults,
      vote,
      yourVoteLabel,
    ]);

    const element = useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-labelledby": hasQuestion ? questionId : undefined,
          children: (
            <>
              {children}
              <output className="sr-only">{announcement}</output>
            </>
          ),
          className: cn("flex w-full flex-col gap-3 outline-none", className),
          role: "group",
          tabIndex: -1,
        },
        props
      ),
      ref: rootRef,
      render,
      state: { revealed: showResults },
    });

    return <PollContext value={context}>{element}</PollContext>;
  }
);

export type PollQuestionProps = useRender.ComponentProps<"p">;

/** The question. It names the poll. Pass `render={<h2 />}` to make it a heading. */
export const PollQuestion = definePart(
  "PollQuestion",
  ({ className, render, ...props }: PollQuestionProps) => {
    const { questionId, setHasQuestion } = usePollContext("PollQuestion");

    useLayoutEffect(() => {
      setHasQuestion(true);

      return () => {
        setHasQuestion(false);
      };
    }, [setHasQuestion]);

    return useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "font-display mb-1 text-xl leading-tight font-semibold text-balance",
            className
          ),
          id: questionId,
        },
        props
      ),
      render,
    });
  }
);

export type PollOptionProps = Omit<ComponentProps<"button">, "value"> & {
  /** The key of this option in `results`. */
  value: string;
};

/**
 * One option. Before the vote it is a big pressable choice. After the vote, or when the poll is
 * `revealed`, it shows a bar filled to its share, the percentage, and the count.
 */
export const PollOption = definePart(
  "PollOption",
  ({ value, className, children, onClick, ...props }: PollOptionProps) => {
    const context = usePollContext("PollOption");
    const pressProps = usePress(false);

    if (context.showResults) {
      return (
        <PollResult value={value} className={className}>
          {children}
        </PollResult>
      );
    }

    return (
      <BaseButton
        disabled={context.disabled}
        className={cn(
          "chunky focus-ring bg-card text-card-foreground flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border-2 border-transparent px-4 py-3 text-start text-base font-semibold [-webkit-tap-highlight-color:transparent]",
          "hover:bg-muted hover:border-[color-mix(in_oklch,var(--border),var(--primary)_45%)]",
          "data-disabled:cursor-not-allowed data-disabled:opacity-60",
          className
        )}
        {...mergeProps<"button">(pressProps, props, {
          onClick: (event) => {
            onClick?.(event);

            if (!event.defaultPrevented) {
              context.castVote(value);
            }
          },
        })}
      >
        {children}
      </BaseButton>
    );
  }
);

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={4}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-3.5"
    aria-hidden="true"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/* The result of one option: a bar behind the text that fills to its share. */
const PollResult = ({
  value,
  className,
  children,
}: {
  value: string;
  className: string | undefined;
  children: ReactNode;
}) => {
  const { results, shares, vote, getCountLabel, yourVoteLabel } =
    usePollContext("PollOption");

  // False until the frame after the result appears, so the bar grows from empty.
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setFilled(true);
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  const count = results[value] ?? 0;
  const share = shares.get(value) ?? 0;
  const mine = vote === value;
  const order = Object.keys(results).indexOf(value);

  return (
    <div
      data-poll-result=""
      data-voted={mine ? "" : undefined}
      className={cn(
        "border-border bg-card text-card-foreground relative isolate flex min-h-14 w-full items-center gap-3 overflow-hidden rounded-xl border-2 px-4 py-3 text-base font-semibold",
        "data-voted:border-primary data-voted:text-primary-ink",
        className
      )}
    >
      {/*
        The bar is as wide as the option, plus 2rem hidden at the start. It grows with `translate`,
        and the hidden 2rem keeps a gap from opening if a theme's curve overshoots. Right to left, it grows from the right.
      */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 -start-8 -z-10 w-[calc(100%+2rem)] rounded-e-lg",
          "translate-x-[calc((100%_-_2rem)*(var(--poll-share)_-_1))] rtl:translate-x-[calc((100%_-_2rem)*(1_-_var(--poll-share)))]",
          "ease-spring transition-[translate] duration-(--duration-fill) motion-reduce:delay-0!",
          mine ? "bg-primary-soft" : "bg-muted"
        )}
        style={{
          ...cssVariables({ "--poll-share": String(filled ? share / 100 : 0) }),
          transitionDelay: `${Math.max(order, 0) * 70}ms`,
        }}
      />
      {mine ? (
        <span className="bg-primary text-primary-foreground flex size-6 shrink-0 items-center justify-center rounded-full">
          <CheckIcon />
        </span>
      ) : null}
      <span data-poll-summary="" className="min-w-0 flex-1">
        {children}
        <span className="sr-only">
          {`, ${share}%, ${getCountLabel(count)}${mine ? `, ${yourVoteLabel}` : ""}`}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="flex shrink-0 items-baseline gap-2 tabular-nums"
      >
        <span className="text-muted-foreground text-sm font-semibold">
          {getCountLabel(count)}
        </span>
        <span className="font-display w-[4ch] text-end text-lg font-semibold">
          <Digits>{`${share}%`}</Digits>
        </span>
      </span>
    </div>
  );
};

export type PollTotalProps = useRender.ComponentProps<"p">;

/** The total line under the options, such as "128 votes". Pass `children` to say more, such as "128 votes · Closed". */
export const PollTotal = definePart(
  "PollTotal",
  ({ className, children, render, ...props }: PollTotalProps) => {
    const { total, getCountLabel } = usePollContext("PollTotal");

    return useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          children: children ?? getCountLabel(total),
          className: cn(
            "text-muted-foreground text-sm font-semibold tabular-nums",
            className
          ),
        },
        props
      ),
      render,
    });
  }
);
