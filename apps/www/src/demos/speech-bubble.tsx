import { Avatar } from "@/components/ui/avatar";
import { Mascot } from "@/components/ui/mascot";
import { SpeechBubble } from "@/components/ui/speech-bubble";

export const Demo = () => (
  <div className="flex w-full max-w-sm flex-col gap-8">
    <div className="flex items-end gap-4">
      <Mascot className="size-20 shrink-0" mood="happy" animated />
      <SpeechBubble side="start">
        Hi! I am Bloop. Ready for a lesson?
      </SpeechBubble>
    </div>
    <div className="flex items-end justify-end gap-4">
      <SpeechBubble side="end" tone="primary" className="text-base">
        &ldquo;Gato&rdquo; means cat. You will see it again soon.
      </SpeechBubble>
      <Avatar name="Rosa Diaz" size="lg" aria-hidden="true" />
    </div>
  </div>
);
