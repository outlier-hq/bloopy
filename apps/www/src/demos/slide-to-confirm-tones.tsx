import { SlideToConfirm } from "@/components/ui/slide-to-confirm";

export const Demo = () => (
  <div className="flex w-full max-w-sm flex-col gap-4">
    <SlideToConfirm
      tone="success"
      label="Slide to start the test"
      doneLabel="Good luck!"
    />
    <SlideToConfirm
      tone="destructive"
      label="Slide to leave the league"
      doneLabel="You left"
    />
    <SlideToConfirm label="Slide to unlock" disabled />
  </div>
);
