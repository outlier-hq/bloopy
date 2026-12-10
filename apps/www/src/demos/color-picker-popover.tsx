import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ColorPicker, ColorSwatch } from "@/components/ui/color-picker";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export const Demo = () => {
  const [color, setColor] = useState("#815ae4");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary">
          <ColorSwatch color={color} size="sm" />
          Team color
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[min(23rem,calc(100vw-2rem))] max-w-none gap-4">
        <PopoverTitle id="team-color-title">Team color</PopoverTitle>
        <ColorPicker
          aria-labelledby="team-color-title"
          custom
          value={color}
          onValueChange={setColor}
        />
      </PopoverContent>
    </Popover>
  );
};
