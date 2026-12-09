import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Steps } from "@/components/ui/steps";

const labels = ["Your goal", "Your level", "Daily time", "Reminders"];

export const Demo = () => {
  const [step, setStep] = useState(2);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8">
      <Steps
        count={labels.length}
        step={step}
        labels={labels}
        aria-label="Sign-up progress"
      />
      <Steps
        count={labels.length}
        step={step}
        labels={labels}
        variant="dots"
        aria-label="Sign-up progress"
      />
      <p className="text-muted-foreground text-sm font-extrabold">
        Step {step} of {labels.length}: {labels[step - 1]}
      </p>
      <div className="flex gap-3">
        <Button
          variant="secondary"
          disabled={step === 1}
          onClick={() => {
            setStep(step - 1);
          }}
        >
          Back
        </Button>
        <Button
          disabled={step === labels.length}
          onClick={() => {
            setStep(step + 1);
          }}
        >
          Next
        </Button>
      </div>
    </div>
  );
};
