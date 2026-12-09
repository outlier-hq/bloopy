import { Achievement, AchievementBadge } from "@/components/ui/achievement";

const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="m12 2.8 2.7 5.7 6.2.8-4.6 4.3 1.2 6.2L12 16.8l-5.5 3 1.2-6.2-4.6-4.3 6.2-.8Z" />
  </svg>
);

const Bolt = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.5 2 4.5 13.5H11L10 22l9-11.5h-6.5Z" />
  </svg>
);

const Moon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
  </svg>
);

export const Demo = () => (
  <div className="flex w-full max-w-md flex-col gap-6">
    <div className="flex justify-center gap-4">
      <AchievementBadge icon={<Star />} color="lemon" size="lg" />
      <AchievementBadge icon={<Bolt />} color="sky" size="lg" />
      <AchievementBadge
        icon={<Moon />}
        color="grape"
        size="lg"
        unlocked={false}
      />
    </div>
    <Achievement
      icon={<Bolt />}
      color="sky"
      title="Speedy"
      description="Finish a lesson in under 2 minutes."
    />
    <Achievement
      icon={<Moon />}
      color="grape"
      title="Night owl"
      description="Practice after 10 PM on 5 days."
      unlocked={false}
      progress={0.6}
    />
  </div>
);
