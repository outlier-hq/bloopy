import { useState } from "react";

import { Calendar } from "@/components/ui/calendar";

interface Range {
  from: Date | undefined;
  to?: Date | undefined;
}

const today = new Date();

const inDays = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);

  return date;
};

export const Demo = () => {
  const [range, setRange] = useState<Range | undefined>({
    from: inDays(1),
    to: inDays(5),
  });

  return (
    <div className="w-full max-w-sm">
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        disabled={{ before: today }}
      />
    </div>
  );
};
