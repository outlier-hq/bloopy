import { useState } from "react";

import { Chip, ChipGroup } from "@/components/ui/chip";

const topics = [
  "Travel",
  "Food",
  "Music",
  "Movies",
  "Sports",
  "Science",
  "Art",
  "Games",
];

export const Demo = () => {
  const [picked, setPicked] = useState(["Food", "Music"]);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <p id="topics-label" className="text-base font-extrabold">
        What do you want to talk about?
      </p>
      <ChipGroup
        aria-labelledby="topics-label"
        value={picked}
        onValueChange={setPicked}
      >
        {topics.map((topic) => (
          <Chip key={topic} value={topic}>
            {topic}
          </Chip>
        ))}
      </ChipGroup>
      <p className="text-muted-foreground font-semibold tabular-nums">
        {picked.length} picked
      </p>
    </div>
  );
};
