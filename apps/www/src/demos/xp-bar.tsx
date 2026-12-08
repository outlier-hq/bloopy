import { useState } from "react";

import { Button } from "@/components/ui/button";
import { XpBar } from "@/components/ui/xp-bar";

const max = 100;

export const Demo = () => {
  const [level, setLevel] = useState(3);
  const [xp, setXp] = useState(40);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      <XpBar className="w-full" value={xp} max={max} level={level} cue />
      <Button
        variant="warning"
        onClick={() => {
          const next = xp + 15;

          if (next >= max) {
            setLevel(level + 1);
            setXp(next - max);
          } else {
            setXp(next);
          }
        }}
      >
        Earn 15 XP
      </Button>
    </div>
  );
};
