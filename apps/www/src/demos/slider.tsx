import { useState } from "react";

import { Slider } from "@/components/ui/slider";

export const Demo = () => {
  const [minutes, setMinutes] = useState(15);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <p className="flex justify-between font-extrabold">
        Daily goal <span className="text-primary-ink">{minutes} min</span>
      </p>
      <Slider
        value={minutes}
        onValueChange={(value) => {
          setMinutes(value);
        }}
        min={5}
        max={60}
        step={5}
        thumbLabel="Daily goal in minutes"
      />
    </div>
  );
};
