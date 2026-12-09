import { useState } from "react";

import { Segment, SegmentedControl } from "@/components/ui/segmented-control";

const goals = { casual: 10, regular: 20, serious: 30 };

type Goal = keyof typeof goals;

export const Demo = () => {
  const [goal, setGoal] = useState<Goal>("regular");

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <p id="goal-label" className="text-base font-extrabold">
        Daily goal
      </p>
      <SegmentedControl<Goal>
        aria-labelledby="goal-label"
        value={goal}
        onValueChange={setGoal}
      >
        <Segment value="casual">Casual</Segment>
        <Segment value="regular">Regular</Segment>
        <Segment value="serious">Serious</Segment>
      </SegmentedControl>
      <p className="text-muted-foreground font-semibold">
        Earn {goals[goal]} XP a day.
      </p>
    </div>
  );
};
