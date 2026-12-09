import { useId, useState } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const levels = ["easy", "medium", "hard"] as const;

type Level = (typeof levels)[number];

const names: Record<Level, string> = {
  easy: "Easy",
  hard: "Hard",
  medium: "Medium",
};

export const Demo = () => {
  const [level, setLevel] = useState<Level[]>([]);
  const [chosen] = level;
  const labelId = useId();

  return (
    <div className="flex flex-col gap-3">
      <p id={labelId} className="text-base font-extrabold">
        Show only
      </p>
      <ToggleGroup<Level>
        aria-labelledby={labelId}
        size="sm"
        tone="success"
        value={level}
        onValueChange={setLevel}
      >
        {levels.map((value) => (
          <ToggleGroupItem key={value} value={value}>
            {names[value]}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className="text-muted-foreground text-sm font-semibold">
        {chosen === undefined
          ? "Showing lessons of every level. Press a level to show only it."
          : `Showing ${names[chosen].toLowerCase()} lessons. Press it again to show all.`}
      </p>
    </div>
  );
};
