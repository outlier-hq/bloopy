import { useState } from "react";

import { Button } from "@/components/ui/button";
import { PointsCounter } from "@/components/ui/points-counter";
import { StreakCounter } from "@/components/ui/streak";

import { GemIcon, HeartIcon } from "../components/icons.tsx";

export const Demo = () => {
  const [gems, setGems] = useState(480);
  const [hearts, setHearts] = useState(5);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      <div className="border-border bg-card flex w-full items-center justify-around rounded-2xl border-2 px-3 py-2">
        <StreakCounter count={12} size="sm" />
        <PointsCounter
          value={gems}
          icon={<GemIcon className="text-sky" />}
          color="sky"
          size="sm"
          label={`${gems} gems`}
        />
        <PointsCounter
          value={hearts}
          icon={<HeartIcon className="text-heart" />}
          size="sm"
          className="text-heart-ink"
          label={`${hearts} hearts`}
        />
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          variant="info"
          onClick={() => {
            setGems(gems + 25);
          }}
        >
          Earn 25 gems
        </Button>
        <Button
          variant="secondary"
          disabled={hearts === 5 || gems < 50}
          onClick={() => {
            setGems(gems - 50);
            setHearts(5);
          }}
        >
          Refill hearts
        </Button>
        <Button
          variant="ghost"
          disabled={hearts === 0}
          onClick={() => {
            setHearts(hearts - 1);
          }}
        >
          Lose a heart
        </Button>
      </div>
    </div>
  );
};
