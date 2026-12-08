import { Button } from "@/components/ui/button";
import { confetti } from "@/components/ui/confetti";

export const Demo = () => (
  <div className="flex flex-wrap justify-center gap-3">
    <Button
      variant="success"
      onClick={(event) => {
        confetti({ from: event.currentTarget });
      }}
    >
      Burst from here
    </Button>
    <Button
      variant="soft"
      onClick={() => {
        confetti({ count: 160, origin: { x: 0.5, y: 0.3 }, spread: 120 });
      }}
    >
      Big burst
    </Button>
  </div>
);
