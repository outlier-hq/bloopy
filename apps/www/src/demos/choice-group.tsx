import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Choice, ChoiceGroup } from "@/components/ui/choice-group";
import type { ChoiceStatus } from "@/components/ui/choice-group";

const answers = ["Mars", "Venus", "Jupiter", "Mercury"];
const correct = "Jupiter";

export const Demo = () => {
  const [answer, setAnswer] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const status = (value: string) => {
    let result: ChoiceStatus | undefined;

    if (checked && value === correct) {
      result = "correct";
    } else if (checked && value === answer) {
      result = "incorrect";
    }

    return result;
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <p id="planet-question" className="font-display text-xl font-semibold">
        Which planet is the largest?
      </p>
      <ChoiceGroup
        aria-labelledby="planet-question"
        value={answer}
        onValueChange={(value) => {
          setAnswer(value);
          setChecked(false);
        }}
      >
        {answers.map((value, index) => (
          <Choice
            key={value}
            value={value}
            marker={index + 1}
            status={status(value)}
          >
            {value}
          </Choice>
        ))}
      </ChoiceGroup>
      <Button
        block
        variant={checked && answer === correct ? "success" : "primary"}
        disabled={answer === null}
        onClick={() => {
          setChecked(true);
        }}
      >
        Check
      </Button>
    </div>
  );
};
