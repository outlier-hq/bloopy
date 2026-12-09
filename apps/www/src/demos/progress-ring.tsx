import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";

const goal = 20;

export const Demo = () => {
  const [xp, setXp] = useState(10);

  return (
    <div className="flex flex-col items-center gap-6">
      <ProgressRing
        value={xp}
        max={goal}
        tone="xp"
        size="lg"
        label="Daily goal"
      >
        <span className="flex flex-col items-center gap-1">
          {xp}/{goal}
          <span className="text-muted-foreground font-sans text-sm font-extrabold">
            XP
          </span>
        </span>
      </ProgressRing>
      <div className="flex gap-3">
        <Button
          variant="secondary"
          onClick={() => {
            setXp(0);
          }}
        >
          Reset
        </Button>
        <Button
          variant="warning"
          onClick={() => {
            setXp(Math.min(xp + 5, goal));
          }}
        >
          Earn 5 XP
        </Button>
      </div>
    </div>
  );
};
