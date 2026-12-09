import { Meter } from "@/components/ui/meter";

export const Demo = () => (
  <div className="flex w-full max-w-sm flex-col gap-5">
    <Meter
      label="Offline lessons"
      value={3.2}
      max={5}
      tone="info"
      showValue={(_, value) => `${value} of 5 GB`}
    />
    <Meter
      label="Daily practice time"
      value={18}
      max={20}
      tone="warning"
      showValue={(_, value) => `${value} of 20 min`}
    />
    <Meter label="Gems spent" value={64} showValue />
  </div>
);
