import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/ui/countdown";

const time = 20;

export const Demo = () => {
  const [left, setLeft] = useState(time);
  const [running, setRunning] = useState(false);

  // The app owns the clock. Pausing stops it, and the countdown waits.
  useEffect(() => {
    const timer = running
      ? setInterval(() => {
          setLeft((seconds) => Math.max(seconds - 1, 0));
        }, 1000)
      : undefined;

    return () => {
      clearInterval(timer);
    };
  }, [running]);

  return (
    <div className="flex flex-col items-center gap-6">
      <Countdown
        value={left}
        max={time}
        size="lg"
        label="Time left"
        onComplete={() => {
          setRunning(false);
        }}
      />
      <div className="flex gap-3">
        <Button
          variant="secondary"
          onClick={() => {
            setRunning(false);
            setLeft(time);
          }}
        >
          Reset
        </Button>
        <Button
          disabled={left === 0}
          onClick={() => {
            setRunning(!running);
          }}
        >
          {running ? "Pause" : "Start"}
        </Button>
      </div>
    </div>
  );
};
