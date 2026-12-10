import { useState } from "react";

import { ColorPicker, ColorSwatch } from "@/components/ui/color-picker";

export const Demo = () => {
  const [color, setColor] = useState<string | null>(null);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <p id="avatar-color" className="font-display text-xl font-semibold">
        Pick your avatar color
      </p>
      <ColorPicker
        aria-labelledby="avatar-color"
        value={color}
        onValueChange={setColor}
      />
      <p className="text-muted-foreground flex h-8 items-center gap-2 font-semibold">
        {color === null ? (
          "No color yet"
        ) : (
          <>
            <ColorSwatch color={color} size="sm" />
            Looking good!
          </>
        )}
      </p>
    </div>
  );
};
