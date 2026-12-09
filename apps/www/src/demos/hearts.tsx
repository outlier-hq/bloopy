import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Hearts } from "@/components/ui/hearts";

const max = 5;

export const Demo = () => {
  const [lives, setLives] = useState(max);

  return (
    <div className="flex flex-col items-center gap-6">
      <Hearts value={lives} max={max} />
      <Hearts value={lives} max={max} variant="compact" />
      <div className="flex gap-3">
        <Button
          variant="secondary"
          disabled={lives === max}
          onClick={() => {
            setLives(lives + 1);
          }}
        >
          Refill one
        </Button>
        <Button
          variant="destructive"
          disabled={lives === 0}
          onClick={() => {
            setLives(lives - 1);
          }}
        >
          Lose a life
        </Button>
      </div>
    </div>
  );
};
