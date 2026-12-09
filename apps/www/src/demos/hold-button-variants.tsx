import { HoldButton } from "@/components/ui/hold-button";

export const Demo = () => (
  <div className="flex flex-wrap items-center justify-center gap-4">
    <HoldButton size="sm" variant="secondary">
      Hold to skip
    </HoldButton>
    <HoldButton variant="warning">Hold to reset your streak</HoldButton>
    <HoldButton size="lg" duration={800}>
      Hold to start
    </HoldButton>
  </div>
);
