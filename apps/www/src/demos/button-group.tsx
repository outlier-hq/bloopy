import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

const lessons = ["Greetings", "Numbers", "Colors", "Food", "Travel"];

const Arrow = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    // Arrows point the other way in a right-to-left layout.
    className="rtl:-scale-x-100"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

export const Demo = () => {
  const [index, setIndex] = useState(1);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-base font-extrabold" aria-live="polite">
        Lesson {index + 1} of {lessons.length}: {lessons[index]}
      </p>
      <ButtonGroup aria-label="Lessons">
        <Button
          variant="secondary"
          disabled={index === 0}
          onClick={() => {
            setIndex(index - 1);
          }}
        >
          <Arrow d="m15 18-6-6 6-6" />
          Previous
        </Button>
        <Button
          variant="secondary"
          disabled={index === lessons.length - 1}
          onClick={() => {
            setIndex(index + 1);
          }}
        >
          Next
          <Arrow d="m9 18 6-6-6-6" />
        </Button>
      </ButtonGroup>
    </div>
  );
};
