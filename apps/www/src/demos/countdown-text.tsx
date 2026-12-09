import { useEffect, useState } from "react";

import { Countdown } from "@/components/ui/countdown";

const offer = 2 * 60 * 60;

export const Demo = () => {
  const [left, setLeft] = useState(offer);

  // A limited offer that ends 2 hours after the page opens. A real app counts down to a time from its server.
  useEffect(() => {
    const endsAt = Date.now() + offer * 1000;

    const timer = setInterval(() => {
      setLeft(Math.max((endsAt - Date.now()) / 1000, 0));
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <Countdown
        variant="text"
        value={left}
        max={offer}
        label="Offer ends in"
      />
      <Countdown variant="text" value={8} max={30} aria-label="Time left" />
    </div>
  );
};
