import {
  Achievement,
  Button,
  Card,
  Celebration,
  FeedbackProvider,
  Mascot,
  StreakCounter,
  StreakWeek,
  Toaster,
  XpBar,
  confetti,
} from "@bloopy/ui";
import { useState } from "react";

const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6-4.5-4.1 6-.7Z" />
  </svg>
);

const days = ["M", "T", "W", "T", "F", "S", "S"].map((label, index) => ({
  done: index < 4,
  label: `${label}${index}`,
}));

/** The playground. It shows Bloopy components while they are built. */
export const App = () => {
  const [xp, setXp] = useState(60);
  const [streak, setStreak] = useState(6);
  const [open, setOpen] = useState(false);

  return (
    <FeedbackProvider sound>
      <Toaster />
      <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-8 px-4 py-10">
        <div className="flex items-end gap-2">
          {(["happy", "cheer", "wow", "sad", "sleepy"] as const).map(
            (mood, index) => (
              <Mascot
                key={mood}
                mood={mood}
                animated
                className="size-16"
                color={
                  (["grape", "mint", "sky", "bubblegum", "tangerine"] as const)[
                    index
                  ]
                }
              />
            )
          )}
        </div>
        <Card>
          <XpBar value={xp} max={100} level={4} />
          <div className="flex items-center justify-between">
            <StreakCounter count={streak} />
            <StreakCounter count={0} active={false} size="sm" />
          </div>
          <StreakWeek days={days} today={3} />
        </Card>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="warning"
            onClick={() => {
              setXp((value) => Math.min(100, value + 15));
            }}
          >
            +15 XP
          </Button>
          <Button
            variant="info"
            onClick={() => {
              setStreak((value) => value + 1);
            }}
          >
            +1 day
          </Button>
          <Button
            onClick={() => {
              setOpen(true);
            }}
          >
            Level up
          </Button>
          <Button
            variant="secondary"
            onClick={(event) => {
              confetti({ from: event.currentTarget });
            }}
          >
            Confetti
          </Button>
        </div>
        <Card>
          <Achievement
            title="First steps"
            description="Finish your first lesson"
            icon={<Star />}
            tone="lemon"
            unlocked
          />
          <Achievement
            title="On fire"
            description="Keep a 7 day streak"
            icon={<Star />}
            tone="tangerine"
            progress={0.6}
          />
          <Achievement
            title="Night owl"
            description="Learn after 10 pm"
            icon={<Star />}
            tone="sky"
            unlocked
          />
        </Card>
        <Celebration
          open={open}
          onOpenChange={setOpen}
          title="Level 5!"
          description="You earned 500 XP this week."
        />
      </main>
    </FeedbackProvider>
  );
};
