import { useRef, useState } from "react";

import {
  AnswerFeedback,
  AnswerFeedbackAction,
  AnswerFeedbackDescription,
  AnswerFeedbackTitle,
} from "@/components/ui/answer-feedback";
import { Button } from "@/components/ui/button";
import { Choice, ChoiceGroup } from "@/components/ui/choice-group";

const choices = ["Lisbon", "Madrid", "Porto"];
const answer = "Lisbon";

export const Demo = () => {
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const question = useRef<HTMLParagraphElement>(null);
  const right = picked === answer;

  const status = (value: string) => {
    if (checked && value === answer) {
      return "correct";
    }

    return checked && value === picked ? "incorrect" : undefined;
  };

  return (
    // The panel slides up from the bottom of the lesson, so the frame clips it.
    <div className="border-border bg-background flex w-full max-w-sm flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1.25rem)] border-2">
      <div className="flex flex-col gap-4 p-5">
        <p
          ref={question}
          id="capital"
          tabIndex={-1}
          className="font-display text-xl font-semibold outline-none"
        >
          What is the capital of Portugal?
        </p>
        <ChoiceGroup
          aria-labelledby="capital"
          value={picked}
          disabled={checked}
          onValueChange={setPicked}
        >
          {choices.map((choice) => (
            <Choice key={choice} value={choice} status={status(choice)}>
              {choice}
            </Choice>
          ))}
        </ChoiceGroup>
      </div>
      {checked ? (
        <AnswerFeedback status={right ? "correct" : "incorrect"}>
          <AnswerFeedbackTitle>
            {right ? "Nice one!" : "Not quite"}
          </AnswerFeedbackTitle>
          <AnswerFeedbackDescription>
            {right
              ? "Lisbon is one of the oldest cities in Europe."
              : "The answer is Lisbon."}
          </AnswerFeedbackDescription>
          <AnswerFeedbackAction
            onClick={() => {
              setChecked(false);
              setPicked(null);
              // The panel goes away, so focus moves to the next question.
              question.current?.focus();
            }}
          >
            Continue
          </AnswerFeedbackAction>
        </AnswerFeedback>
      ) : (
        <div className="border-border border-t-2 px-5 pt-4 pb-5">
          <Button
            block
            size="lg"
            disabled={picked === null}
            onClick={() => {
              setChecked(true);
            }}
          >
            Check
          </Button>
        </div>
      )}
    </div>
  );
};
