import { useState } from "react";

import { Button, IconButton } from "@/components/ui/button";
import { Choice, ChoiceGroup } from "@/components/ui/choice-group";
import type { ChoiceStatus } from "@/components/ui/choice-group";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Mascot } from "@/components/ui/mascot";
import { Progress } from "@/components/ui/progress";
import { useFeedback } from "@/lib/feedback";
import { cn } from "@/lib/utils";

import { CheckIcon, CloseIcon, HeartIcon } from "../components/icons.tsx";
import type { Question } from "./questions.ts";

export interface LessonResult {
  correct: number;
  total: number;
}

interface LessonProps {
  questions: Question[];
  onQuit: () => void;
  onFinish: (result: LessonResult) => void;
}

type Verdict = "open" | "right" | "wrong";

const looks = {
  open: { button: "primary", mood: "happy", panel: "border-border" },
  right: {
    button: "success",
    mood: "cheer",
    panel: "border-success-edge/40 bg-success-soft",
  },
  wrong: {
    button: "destructive",
    mood: "sad",
    panel: "border-destructive/40 bg-destructive-soft",
  },
} as const;

/** The panel under a checked answer: right or wrong, and why. */
const VerdictMessage = ({
  verdict,
  question,
}: {
  verdict: Verdict;
  question: Question;
}) => {
  if (verdict === "open") {
    return null;
  }

  const right = verdict === "right";
  const ink = right ? "text-success-ink" : "text-destructive-ink";

  return (
    <output className="animate-pop-in flex items-center gap-3">
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full [&_svg]:size-6",
          right
            ? "bg-success text-success-foreground"
            : "bg-destructive text-destructive-foreground"
        )}
      >
        {right ? <CheckIcon /> : <CloseIcon />}
      </span>
      <span className="flex flex-col">
        <span className={cn("font-display text-xl font-semibold", ink)}>
          {right ? "Nice one!" : "Not quite"}
        </span>
        <span className={cn("text-sm font-bold", ink)}>
          {right ? question.fact : `The answer is ${question.answer}.`}
        </span>
      </span>
    </output>
  );
};

const QuitDialog = ({
  open,
  onOpenChange,
  onQuit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onQuit: () => void;
}) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent showClose={false}>
      <Mascot className="mx-auto size-20" mood="sad" color="sky" />
      <DialogTitle className="text-center">Leave so soon?</DialogTitle>
      <DialogDescription className="text-center">
        You will lose the XP from this lesson.
      </DialogDescription>
      <DialogFooter>
        <DialogClose render={<Button block />}>Keep going</DialogClose>
        <Button block variant="ghost" onClick={onQuit}>
          Quit
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

/** One lesson: a question at a time, a check, and a feedback panel. */
export const Lesson = ({ questions, onQuit, onFinish }: LessonProps) => {
  const { play } = useFeedback();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [verdict, setVerdict] = useState<Verdict>("open");
  const [correct, setCorrect] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [quitOpen, setQuitOpen] = useState(false);

  const question = questions[index];

  if (question === undefined) {
    return null;
  }

  const checked = verdict !== "open";
  const look = looks[verdict];

  const check = () => {
    if (answer === question.answer) {
      setVerdict("right");
      setCorrect(correct + 1);
      play("success");
    } else {
      setVerdict("wrong");
      setHearts(Math.max(0, hearts - 1));
      play("error");
    }
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      onFinish({ correct, total: questions.length });

      return;
    }

    setIndex(index + 1);
    setAnswer(null);
    setVerdict("open");
  };

  const status = (value: string) => {
    let result: ChoiceStatus | undefined;

    if (checked && value === question.answer) {
      result = "correct";
    } else if (checked && value === answer) {
      result = "incorrect";
    }

    return result;
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-4 pt-4">
        <IconButton
          aria-label="Quit the lesson"
          variant="ghost"
          size="sm"
          onClick={() => {
            setQuitOpen(true);
          }}
        >
          <CloseIcon />
        </IconButton>
        <Progress
          className="flex-1"
          value={((index + (checked ? 1 : 0)) / questions.length) * 100}
          tone="success"
          aria-label="Lesson progress"
        />
        <span className="text-destructive-ink flex items-center gap-1 font-extrabold">
          <HeartIcon className="text-destructive size-6" />
          <span className="sr-only">Hearts:</span>
          {hearts}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-5 pt-6 pb-4">
        <p className="text-primary-ink text-sm font-extrabold tracking-wider uppercase">
          Question {index + 1} of {questions.length}
        </p>
        <div className="flex items-end gap-3">
          <Mascot
            className="size-16 shrink-0"
            mood={look.mood}
            color={verdict === "right" ? "mint" : "grape"}
          />
          <p
            id="question"
            className="border-border bg-card font-display relative rounded-xl border-2 px-4 py-3 text-xl leading-snug font-semibold"
          >
            {question.prompt}
          </p>
        </div>
        <ChoiceGroup
          key={index}
          aria-labelledby="question"
          value={answer}
          disabled={checked}
          onValueChange={(value) => {
            setAnswer(value);
          }}
        >
          {question.choices.map((choice, choiceIndex) => (
            <Choice
              key={choice}
              value={choice}
              marker={choiceIndex + 1}
              status={status(choice)}
            >
              {choice}
            </Choice>
          ))}
        </ChoiceGroup>
      </div>

      <div
        className={cn(
          "flex flex-col gap-3 border-t-2 px-5 pt-4 pb-5 transition-colors duration-200",
          look.panel
        )}
      >
        <VerdictMessage verdict={verdict} question={question} />
        <Button
          block
          size="lg"
          variant={look.button}
          disabled={answer === null}
          onClick={checked ? next : check}
        >
          {checked ? "Continue" : "Check"}
        </Button>
      </div>

      <QuitDialog open={quitOpen} onOpenChange={setQuitOpen} onQuit={onQuit} />
    </div>
  );
};
