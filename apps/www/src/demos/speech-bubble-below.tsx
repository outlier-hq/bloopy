import { Mascot } from "@/components/ui/mascot";
import { SpeechBubble } from "@/components/ui/speech-bubble";

export const Demo = () => (
  <div className="flex flex-col items-start gap-5">
    <SpeechBubble side="bottom">You did it! Seven days in a row.</SpeechBubble>
    <Mascot className="size-24" mood="cheer" color="tangerine" />
  </div>
);
