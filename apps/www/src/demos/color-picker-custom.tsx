import { useState } from "react";

import { ColorPicker } from "@/components/ui/color-picker";

export const Demo = () => {
  const [color, setColor] = useState("#ff6b6b");

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <p id="team-color" className="font-display text-xl font-semibold">
        Team color
      </p>
      <ColorPicker
        aria-labelledby="team-color"
        custom
        value={color}
        onValueChange={setColor}
      />
    </div>
  );
};
