import {
  Poll,
  PollOption,
  PollQuestion,
  PollTotal,
} from "@/components/ui/poll";

const results = { cats: 512, dogs: 498, owls: 274 };

export const Demo = () => (
  <Poll className="max-w-sm" results={results} value="owls" revealed>
    <PollQuestion>Which mascot should lead the next unit?</PollQuestion>
    <PollOption value="cats">A cat</PollOption>
    <PollOption value="dogs">A dog</PollOption>
    <PollOption value="owls">An owl</PollOption>
    <PollTotal>1,284 votes · Poll closed</PollTotal>
  </Poll>
);
