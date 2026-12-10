import { useState } from "react";

import { Rating } from "@/components/ui/rating";

const reactions = [
  "",
  "Sorry to hear that",
  "Thanks",
  "Good to know",
  "Great!",
  "Glad you loved it!",
];

export const Demo = () => {
  const [stars, setStars] = useState<number | null>(null);

  return (
    <div className="flex flex-col items-center gap-3">
      <p id="rate-label" className="font-display text-xl font-semibold">
        Rate this lesson
      </p>
      <Rating
        aria-labelledby="rate-label"
        value={stars}
        onValueChange={setStars}
      />
      <p aria-live="polite" className="text-muted-foreground h-6 font-semibold">
        {stars === null ? "" : reactions[stars]}
      </p>
    </div>
  );
};
