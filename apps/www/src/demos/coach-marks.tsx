import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { CoachMarks } from "@/components/ui/coach-marks";
import type { CoachMarkStep } from "@/components/ui/coach-marks";
import { Hearts } from "@/components/ui/hearts";
import { StreakCounter } from "@/components/ui/streak";

export const Demo = () => {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const streak = useRef<HTMLDivElement>(null);
  const hearts = useRef<HTMLDivElement>(null);
  const start = useRef<HTMLButtonElement>(null);

  const steps: CoachMarkStep[] = [
    {
      description: "Do one lesson a day to keep the flame going.",
      target: streak,
      title: "This is your streak",
    },
    {
      description: "You lose one for each mistake. They refill over time.",
      target: hearts,
      title: "Mind your hearts",
    },
    {
      description: "Your next lesson is ready. It takes about five minutes.",
      side: "top",
      target: start,
      title: "Start here",
    },
  ];

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="border-border bg-card flex flex-col gap-6 rounded-xl border-2 p-4">
        <div className="flex items-center justify-between">
          <div ref={streak}>
            <StreakCounter count={12} active />
          </div>
          <div ref={hearts}>
            <Hearts value={4} max={5} variant="compact" />
          </div>
        </div>
        <Button ref={start} block>
          Start lesson
        </Button>
      </div>
      <Button
        variant="secondary"
        onClick={() => {
          setOpen(true);
        }}
      >
        {seen ? "Take the tour again" : "Take the tour"}
      </Button>
      <CoachMarks
        steps={steps}
        open={open}
        onOpenChange={(next) => {
          setOpen(next);

          if (!next) {
            setSeen(true);
          }
        }}
      />
    </div>
  );
};
