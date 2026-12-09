import { useEffect, useRef, useState } from "react";

import {
  AnswerFeedback,
  AnswerFeedbackAction,
  AnswerFeedbackDescription,
  AnswerFeedbackTitle,
} from "@/components/ui/answer-feedback";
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
import { SpeechBubble } from "@/components/ui/speech-bubble";

import { CloseIcon, HeartIcon } from "../components/icons.tsx";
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

const moods = { open: "happy", right: "cheer", wrong: "sad" } as const;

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
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [verdict, setVerdict] = useState<Verdict>("open");
  const [correct, setCorrect] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [quitOpen, setQuitOpen] = useState(false);
  const prompt = useRef<HTMLDivElement>(null);

  // Continue removes the panel that held focus, so focus moves to the next question.
  useEffect(() => {
    if (index > 0) {
      prompt.current?.focus();
    }
  }, [index]);

  const question = questions[index];

  if (question === undefined) {
    return null;
  }

  const checked = verdict !== "open";

  const check = () => {
    if (answer === question.answer) {
      setVerdict("right");
      setCorrect(correct + 1);
    } else {
      setVerdict("wrong");
      setHearts(Math.max(0, hearts - 1));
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
        <div className="flex items-end gap-4">
          <Mascot
            className="size-16 shrink-0"
            mood={moods[verdict]}
            color={verdict === "right" ? "mint" : "grape"}
          />
          <SpeechBubble
            ref={prompt}
            id="question"
            tabIndex={-1}
            className="text-xl outline-none"
          >
            {question.prompt}
          </SpeechBubble>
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

      {checked ? (
        <AnswerFeedback status={verdict === "right" ? "correct" : "incorrect"}>
          <AnswerFeedbackTitle>
            {verdict === "right" ? "Nice one!" : "Not quite"}
          </AnswerFeedbackTitle>
          <AnswerFeedbackDescription>
            {verdict === "right"
              ? question.fact
              : `The answer is ${question.answer}.`}
          </AnswerFeedbackDescription>
          <AnswerFeedbackAction onClick={next}>Continue</AnswerFeedbackAction>
        </AnswerFeedback>
      ) : (
        <div className="border-border border-t-2 px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))]">
          <Button block size="lg" disabled={answer === null} onClick={check}>
            Check
          </Button>
        </div>
      )}

      <QuitDialog open={quitOpen} onOpenChange={setQuitOpen} onQuit={onQuit} />
    </div>
  );
};
