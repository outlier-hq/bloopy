import { useState } from "react";

import { Button } from "@/components/ui/button";
import { StreakCounter, StreakWeek } from "@/components/ui/streak";

const labels = ["M", "T", "W", "T", "F", "S", "S"];

export const Demo = () => {
  const [done, setDone] = useState(false);

  const days = labels.map((label, index) => ({
    done: index < 3 || (index === 3 && done),
    label,
  }));

  return (
    <div className="flex flex-col items-center gap-6">
      <StreakCounter count={done ? 13 : 12} active={done} size="lg" />
      <StreakWeek days={days} today={3} />
      <Button
        variant={done ? "secondary" : "primary"}
        onClick={() => {
          setDone(!done);
        }}
      >
        {done ? "Undo today" : "Finish today's lesson"}
      </Button>
    </div>
  );
};
