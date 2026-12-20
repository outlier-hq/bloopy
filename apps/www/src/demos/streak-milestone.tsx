import { useState } from "react";

import { StreakMilestone } from "@/components/streak-milestone";

const week = ["M", "T", "W", "T", "F", "S", "S"].map((label, index) => ({
  done: index <= 4,
  label,
}));

export const Demo = () => {
  // Continue plays the screen again here. In your app, go back home.
  const [round, setRound] = useState(0);

  return (
    <StreakMilestone
      key={round}
      streak={30}
      week={week}
      today={4}
      className="h-full"
      onContinue={() => {
        setRound((count) => count + 1);
      }}
      onShare={() => {
        setRound((count) => count + 1);
      }}
    />
  );
};
