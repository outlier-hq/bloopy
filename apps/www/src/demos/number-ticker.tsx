import { useState } from "react";

import { Button } from "@/components/ui/button";
import { NumberTicker } from "@/components/ui/number-ticker";

import { BoltIcon, GemIcon } from "../components/icons.tsx";

export const Demo = () => {
  const [xp, setXp] = useState(1240);
  const [gems, setGems] = useState(500);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-6">
        <p className="text-xp-ink flex items-center gap-2 text-4xl">
          <BoltIcon aria-hidden="true" className="text-xp size-9" />
          <NumberTicker value={xp} className="font-display font-semibold" />
          <span className="sr-only">XP</span>
        </p>
        <p className="text-sky-ink flex items-center gap-2 text-4xl">
          <GemIcon aria-hidden="true" className="text-sky size-9" />
          <NumberTicker value={gems} className="font-display font-semibold" />
          <span className="sr-only">gems</span>
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          variant="warning"
          onClick={() => {
            setXp(xp + 150);
          }}
        >
          Earn 150 XP
        </Button>
        <Button
          variant="secondary"
          disabled={gems < 120}
          onClick={() => {
            setGems(gems - 120);
          }}
        >
          Spend 120 gems
        </Button>
      </div>
    </div>
  );
};
