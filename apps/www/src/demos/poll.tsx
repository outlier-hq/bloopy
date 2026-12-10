import { useState } from "react";

import {
  Poll,
  PollOption,
  PollQuestion,
  PollTotal,
} from "@/components/ui/poll";

const start = {
  evening: 61,
  lunch: 23,
  morning: 44,
  night: 12,
};

export const Demo = () => {
  const [results, setResults] = useState<Record<string, number>>(start);
  const [vote, setVote] = useState<string | null>(null);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Poll
        results={results}
        value={vote}
        onValueChange={(choice) => {
          // Count the vote at once. Send it to your server here too.
          setResults({
            ...results,
            [choice]: (results[choice] ?? 0) + 1,
          });
          setVote(choice);
        }}
      >
        <PollQuestion>When do you practice?</PollQuestion>
        <PollOption value="morning">Before school or work</PollOption>
        <PollOption value="lunch">At lunch</PollOption>
        <PollOption value="evening">In the evening</PollOption>
        <PollOption value="night">Right before bed</PollOption>
        <PollTotal />
      </Poll>
      {vote === null ? null : (
        <button
          type="button"
          className="text-primary-ink self-start text-sm font-semibold underline underline-offset-4"
          onClick={() => {
            setResults(start);
            setVote(null);
          }}
        >
          Reset the demo
        </button>
      )}
    </div>
  );
};
