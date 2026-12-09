import { ProgressRing } from "@/components/ui/progress-ring";

const StarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="text-xp size-6">
    <path
      d="m12 2.5 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 16.9 6.3 20l1.2-6.4-4.7-4.4 6.4-.8Z"
      fill="currentColor"
    />
  </svg>
);

export const Demo = () => (
  <div className="flex flex-wrap items-end justify-center gap-6">
    <ProgressRing value={3} max={5} size="sm" tone="xp" label="Today">
      <StarIcon />
    </ProgressRing>
    <ProgressRing value={65} tone="success" label="Unit 2">
      65%
    </ProgressRing>
    <ProgressRing value={4} max={7} size="sm" tone="streak" label="This week">
      4/7
    </ProgressRing>
  </div>
);
