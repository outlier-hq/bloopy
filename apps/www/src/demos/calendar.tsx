import { useState } from "react";

import { Calendar } from "@/components/ui/calendar";

const today = new Date();

export const Demo = () => {
  const [day, setDay] = useState<Date | undefined>(today);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <Calendar mode="single" selected={day} onSelect={setDay} />
      <p className="text-muted-foreground text-sm font-semibold">
        {day === undefined
          ? "Pick a day for your next lesson."
          : `Next lesson: ${day.toLocaleDateString(undefined, { dateStyle: "full" })}`}
      </p>
    </div>
  );
};
