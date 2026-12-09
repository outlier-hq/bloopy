import { useState } from "react";

import { LessonComplete } from "@/components/lesson-complete";

const Target = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />
  </svg>
);

export const Demo = () => {
  // Continue plays the screen again here. In your app, go to the next screen instead.
  const [round, setRound] = useState(0);

  return (
    <LessonComplete
      key={round}
      xp={30}
      accuracy={92}
      seconds={135}
      streak={12}
      level={{ level: 4, max: 200, value: 140 }}
      achievement={{
        description: "Get over 90% right in a lesson.",
        icon: <Target />,
        title: "Sharp shooter",
        color: "bubblegum",
      }}
      className="h-full"
      onContinue={() => {
        setRound((count) => count + 1);
      }}
    />
  );
};
