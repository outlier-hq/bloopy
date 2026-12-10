import { useId, useState } from "react";
import type { ReactNode } from "react";

import { Achievement, AchievementBadge } from "@/components/ui/achievement";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Celebration } from "@/components/ui/celebration";
import { Mascot } from "@/components/ui/mascot";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Segment, SegmentedControl } from "@/components/ui/segmented-control";
import { StreakCounter, StreakWeek } from "@/components/ui/streak";
import { Switch } from "@/components/ui/switch";
import { TabBar, TabBarItem } from "@/components/ui/tab-bar";
import { toast } from "@/components/ui/toast";
import { XpBar } from "@/components/ui/xp-bar";
import { cn } from "@/lib/utils";

import {
  BoltIcon,
  CheckIcon,
  GemIcon,
  HomeIcon,
  LockIcon,
  StarIcon,
  TrophyIcon,
  UserIcon,
} from "../components/icons.tsx";
import { useSettings } from "../lib/settings.tsx";
import { Lesson } from "./lesson.tsx";
import type { LessonResult } from "./lesson.tsx";
import { lessons } from "./questions.ts";

const levelSize = 50;
const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const today = 3;

type Tab = "learn" | "quests" | "profile";

interface Progress {
  xp: number;
  level: number;
  streak: number;
  doneToday: boolean;
  finished: number;
  gems: number;
  perfect: number;
}

const start: Progress = {
  doneToday: false,
  finished: 0,
  gems: 120,
  level: 3,
  perfect: 0,
  streak: 12,
  xp: 30,
};

const StatChip = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      "flex items-center gap-1 text-lg font-semibold [&_svg]:size-6",
      className
    )}
  >
    {children}
  </span>
);

const TopBar = ({ progress }: { progress: Progress }) => (
  <div className="border-border flex items-center justify-between border-b-2 px-5 py-3">
    <StreakCounter
      count={progress.streak}
      active={progress.doneToday}
      size="sm"
    />
    <StatChip className="text-sky-ink">
      <GemIcon className="text-sky" />
      <span className="sr-only">Gems:</span>
      {progress.gems}
    </StatChip>
    <StatChip className="text-xp-ink">
      <BoltIcon className="text-xp" />
      <span className="sr-only">Level</span>
      {progress.level}
    </StatChip>
  </div>
);

/* The lesson path zigzags, so it reads as a trail rather than a list. */
const offsets = [
  "translate-x-0",
  "translate-x-12",
  "-translate-x-10",
  "translate-x-8",
];

type NodeState = "done" | "active" | "locked";

const nodeVariant = {
  active: "primary",
  done: "warning",
  locked: "secondary",
} as const;

const nodeIcon = {
  active: <StarIcon />,
  done: <CheckIcon />,
  locked: <LockIcon />,
};

const Learn = ({
  progress,
  onStart,
}: {
  progress: Progress;
  onStart: (lesson: number) => void;
}) => {
  const current = Math.min(progress.finished, lessons.length);

  return (
    <div className="flex flex-col gap-6 px-5 py-5">
      <Card className="gap-3 p-4">
        <p className="font-display text-lg font-semibold">Daily goal</p>
        <XpBar value={progress.xp} max={levelSize} level={progress.level} cue />
        <StreakWeek
          days={weekLabels.map((label, index) => ({
            done: index < today || (index === today && progress.doneToday),
            label,
          }))}
          today={today}
        />
      </Card>
      <ol
        aria-label="Lessons"
        className="flex flex-col items-center gap-5 py-2"
      >
        {lessons.map((lesson, index) => {
          const done = index < progress.finished;
          const active = index === current;
          let state: NodeState = "locked";

          if (done) {
            state = "done";
          } else if (active) {
            state = "active";
          }

          return (
            <li
              key={lesson.title}
              className={cn(
                "flex flex-col items-center gap-2",
                offsets[index % offsets.length]
              )}
            >
              {active ? (
                <span className="motion-safe:animate-float bg-primary text-primary-foreground rounded-lg px-3 py-1 text-sm font-semibold">
                  Start
                </span>
              ) : null}
              <Button
                aria-label={`${lesson.title}, ${state}`}
                variant={nodeVariant[state]}
                disabled={state === "locked"}
                className="size-20 rounded-full [&_svg]:size-9"
                onClick={() => {
                  onStart(index);
                }}
              >
                {nodeIcon[state]}
              </Button>
              <span className="text-muted-foreground text-sm font-semibold">
                {lesson.title}
              </span>
            </li>
          );
        })}
      </ol>
      {current >= lessons.length ? (
        <div className="flex flex-col items-center gap-2 text-center">
          <Mascot className="size-20" mood="cheer" animated />
          <p className="font-display text-xl font-semibold">
            You finished every lesson!
          </p>
          <p className="text-muted-foreground font-semibold">
            Come back tomorrow for more.
          </p>
        </div>
      ) : null}
    </div>
  );
};

const Quests = ({ progress }: { progress: Progress }) => (
  <div className="flex flex-col gap-4 px-5 py-5">
    <div className="flex items-center gap-3">
      <Mascot className="size-16" mood="wow" color="tangerine" />
      <div>
        <h2 className="font-display text-2xl font-semibold">Daily quests</h2>
        <p className="text-muted-foreground font-semibold">
          Finish them for gems.
        </p>
      </div>
    </div>
    <Card className="gap-5 p-4">
      <Achievement
        icon={<StarIcon />}
        color="lemon"
        title="Warm up"
        description="Finish 1 lesson"
        unlocked={progress.finished >= 1}
        progress={Math.min(progress.finished, 1)}
      />
      <Achievement
        icon={<BoltIcon />}
        color="sky"
        title="Triple play"
        description="Finish 3 lessons"
        unlocked={progress.finished >= 3}
        progress={Math.min(progress.finished / 3, 1)}
      />
      <Achievement
        icon={<CheckIcon />}
        color="mint"
        title="Sharp mind"
        description="Get a perfect lesson"
        unlocked={progress.perfect >= 1}
        progress={Math.min(progress.perfect, 1)}
      />
    </Card>
  </div>
);

type Goal = "casual" | "regular" | "serious";

const Profile = ({ progress }: { progress: Progress }) => {
  const { sound, setSound, haptics, setHaptics } = useSettings();
  const [goal, setGoal] = useState<Goal>("regular");
  const goalLabel = useId();

  return (
    <div className="flex flex-col gap-5 px-5 py-5">
      <div className="flex items-center gap-4">
        <Avatar name="Sam Rivera" size="lg" />
        <div>
          <h2 className="font-display text-2xl font-semibold">Sam Rivera</h2>
          <p className="text-muted-foreground font-semibold">Joined in 2026</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Card className="items-start gap-1 p-4">
          <StreakCounter
            count={progress.streak}
            active={progress.doneToday}
            size="sm"
          />
          <span className="text-muted-foreground text-sm font-semibold">
            Day streak
          </span>
        </Card>
        <Card className="items-start gap-1 p-4">
          <StatChip className="text-xp-ink text-xl">
            <BoltIcon className="text-xp" />
            {(progress.level - 1) * levelSize + progress.xp}
          </StatChip>
          <span className="text-muted-foreground text-sm font-semibold">
            Total XP
          </span>
        </Card>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-lg font-semibold">Medals</h3>
        <div className="flex gap-3">
          <AchievementBadge
            icon={<StarIcon />}
            color="lemon"
            unlocked={progress.finished >= 1}
          />
          <AchievementBadge
            icon={<BoltIcon />}
            color="sky"
            unlocked={progress.finished >= 3}
          />
          <AchievementBadge
            icon={<CheckIcon />}
            color="mint"
            unlocked={progress.perfect >= 1}
          />
          <AchievementBadge
            icon={<TrophyIcon />}
            color="bubblegum"
            unlocked={false}
          />
        </div>
      </div>
      <Card className="gap-4 p-4">
        <div className="flex flex-col gap-2">
          <p id={goalLabel} className="font-semibold">
            Daily goal
          </p>
          <SegmentedControl<Goal>
            aria-labelledby={goalLabel}
            value={goal}
            onValueChange={setGoal}
          >
            <Segment value="casual">Casual</Segment>
            <Segment value="regular">Regular</Segment>
            <Segment value="serious">Serious</Segment>
          </SegmentedControl>
        </div>
        <label className="flex items-center justify-between gap-3 font-semibold">
          Sound effects
          <Switch
            checked={sound}
            onCheckedChange={(checked) => {
              setSound(checked);
            }}
          />
        </label>
        <label className="flex items-center justify-between gap-3 font-semibold">
          Haptics
          <Switch
            checked={haptics}
            onCheckedChange={(checked) => {
              setHaptics(checked);
            }}
          />
        </label>
      </Card>
    </div>
  );
};

interface Win {
  leveledUp: boolean;
  xp: number;
  result: LessonResult;
}

/** A small quiz app built only from Bloopy components. */
export const QuizApp = ({ className }: { className?: string }) => {
  const [tab, setTab] = useState<Tab>("learn");
  const [lesson, setLesson] = useState<number | null>(null);
  const [progress, setProgress] = useState(start);
  const [win, setWin] = useState<Win | null>(null);

  const finish = (result: LessonResult) => {
    const perfect = result.correct === result.total;
    const earned = result.correct * 5 + (perfect ? 5 : 0);
    const total = progress.xp + earned;
    const leveledUp = total >= levelSize;
    setProgress({
      doneToday: true,
      finished: progress.finished + 1,
      gems: progress.gems + (perfect ? 10 : 5),
      level: progress.level + (leveledUp ? 1 : 0),
      perfect: progress.perfect + (perfect ? 1 : 0),
      streak: progress.doneToday ? progress.streak : progress.streak + 1,
      xp: leveledUp ? total - levelSize : total,
    });
    setLesson(null);
    setTab("learn");
    setWin({ leveledUp, result, xp: earned });
  };

  const unit = lesson === null ? undefined : lessons[lesson];

  return (
    <div
      className={cn(
        "bg-background text-foreground flex h-full flex-col",
        className
      )}
    >
      {unit === undefined ? (
        <>
          <TopBar progress={progress} />
          <div className="flex-1 overflow-y-auto">
            {tab === "learn" ? (
              <Learn
                progress={progress}
                onStart={(index) => {
                  setLesson(index);
                }}
              />
            ) : null}
            {tab === "quests" ? <Quests progress={progress} /> : null}
            {tab === "profile" ? <Profile progress={progress} /> : null}
          </div>
          <TabBar aria-label="Quiz app">
            <TabBarItem
              icon={<HomeIcon />}
              label="Learn"
              active={tab === "learn"}
              onClick={() => {
                setTab("learn");
              }}
            />
            <TabBarItem
              icon={<TrophyIcon />}
              label="Quests"
              active={tab === "quests"}
              onClick={() => {
                setTab("quests");
              }}
            />
            <TabBarItem
              icon={<UserIcon />}
              label="Profile"
              active={tab === "profile"}
              onClick={() => {
                setTab("profile");
              }}
            />
          </TabBar>
        </>
      ) : (
        <Lesson
          key={lesson}
          questions={unit.questions}
          onQuit={() => {
            setLesson(null);
          }}
          onFinish={finish}
        />
      )}
      <Celebration
        open={win !== null}
        onOpenChange={(open) => {
          if (!open && win !== null) {
            toast({
              description: `Your streak is ${progress.streak} days.`,
              title: `+${win.xp} XP`,
              tone: "xp",
            });
            setWin(null);
          }
        }}
        title={
          win?.leveledUp === true
            ? `Level ${progress.level}!`
            : "Lesson complete!"
        }
        description={
          win === null
            ? undefined
            : `You got ${win.result.correct} of ${win.result.total} right.`
        }
      >
        <div className="flex justify-center gap-3 font-semibold">
          <span className="bg-xp-soft text-xp-ink rounded-full px-4 py-2">
            +<NumberTicker from={0} value={win?.xp ?? 0} duration={1200} /> XP
          </span>
          <span className="bg-streak-soft text-streak-ink rounded-full px-4 py-2">
            {progress.streak} days
          </span>
        </div>
      </Celebration>
    </div>
  );
};
