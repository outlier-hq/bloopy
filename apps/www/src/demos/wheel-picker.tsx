import { useState } from "react";

import { WheelPicker, WheelPickerItem } from "@/components/ui/wheel-picker";

const ages = Array.from({ length: 88 }, (_, index) => String(index + 13));

export const Demo = () => {
  const [age, setAge] = useState("25");

  return (
    <div className="flex w-full max-w-60 flex-col items-center gap-3">
      <p id="age-label" className="font-display text-xl font-semibold">
        How old are you?
      </p>
      <WheelPicker
        aria-labelledby="age-label"
        className="w-full"
        value={age}
        onValueChange={setAge}
      >
        {ages.map((item) => (
          <WheelPickerItem key={item} value={item}>
            {item}
          </WheelPickerItem>
        ))}
      </WheelPicker>
      <p className="text-muted-foreground text-sm font-semibold">
        You are {age}.
      </p>
    </div>
  );
};
