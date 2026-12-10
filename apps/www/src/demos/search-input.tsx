import { useState } from "react";

import { SearchInput } from "@/components/ui/input-group";

const courses = [
  "Spanish",
  "French",
  "Japanese",
  "Korean",
  "Italian",
  "Swahili",
];

export const Demo = () => {
  const [query, setQuery] = useState("");

  const matches = courses.filter((course) =>
    course.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <SearchInput
        aria-label="Search courses"
        placeholder="Search courses"
        value={query}
        onValueChange={setQuery}
      />
      <p
        className="text-muted-foreground text-sm font-semibold"
        aria-live="polite"
      >
        {matches.length === 0
          ? "No courses match."
          : `${matches.length} of ${courses.length}: ${matches.join(", ")}`}
      </p>
    </div>
  );
};
