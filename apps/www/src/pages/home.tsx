import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { AchievementBadge } from "@/components/ui/achievement";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, IconButton, buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Choice, ChoiceGroup } from "@/components/ui/choice-group";
import { confetti } from "@/components/ui/confetti";
import { Mascot } from "@/components/ui/mascot";
import type { MascotMood } from "@/components/ui/mascot";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { StreakCounter } from "@/components/ui/streak";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTab } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { XpBar } from "@/components/ui/xp-bar";
import { cn } from "@/lib/utils";

import { CodeBlock, installCommand } from "../components/code-block.tsx";
import {
  ArrowRightIcon,
  BoltIcon,
  GemIcon,
  GitHubIcon,
  HeartIcon,
  RocketIcon,
  StarIcon,
} from "../components/icons.tsx";
import { PhoneFrame } from "../components/phone-frame.tsx";
import { QuizApp } from "../demo-app/quiz-app.tsx";
import { Link } from "../lib/router.tsx";
import { useSettings } from "../lib/settings.tsx";

const moods: { at: number; mood: MascotMood; say: string }[] = [
  { at: 0, mood: "happy", say: "Go on, press it." },
  { at: 1, mood: "wow", say: "Ooh. Again!" },
  { at: 5, mood: "cheer", say: "You're a natural." },
  { at: 10, mood: "cheer", say: "Ten presses! Have some confetti." },
  { at: 11, mood: "happy", say: "Okay, you can stop now." },
  { at: 25, mood: "sleepy", say: "Wake me at fifty." },
  { at: 50, mood: "cheer", say: "Fifty! You are the press champion." },
  { at: 51, mood: "wow", say: "Still going?" },
];

const PressDemo = () => {
  const [count, setCount] = useState(0);
  const button = useRef<HTMLButtonElement>(null);
  const current = moods.findLast((entry) => count >= entry.at) ?? moods[0];

  useEffect(() => {
    if (count === 10 || count === 50) {
      confetti({ from: button.current });
    }
  }, [count]);

  return (
    <Card className="relative w-full max-w-sm items-center gap-6 px-6 py-8 text-center">
      <div className="flex flex-col items-center gap-3">
        <Mascot
          className="size-28"
          mood={current?.mood ?? "happy"}
          animated
          label="Bloop"
        />
        <output
          className="bg-muted min-h-12 rounded-xl px-4 py-2 font-semibold text-balance"
          aria-live="polite"
        >
          {current?.say}
        </output>
      </div>
      <Button
        ref={button}
        size="lg"
        block
        className="h-16 text-xl"
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Press me
      </Button>
      <p className="text-muted-foreground text-sm font-semibold">
        Pressed <span className="text-primary-ink tabular-nums">{count}</span>{" "}
        {count === 1 ? "time" : "times"}
      </p>
    </Card>
  );
};

const Pillar = ({
  title,
  children,
  preview,
  className,
}: {
  title: string;
  children: ReactNode;
  preview: ReactNode;
  className?: string;
}) => (
  <Card className={cn("gap-5", className)}>
    <div className="bg-muted/60 flex min-h-32 items-center justify-center rounded-xl p-5">
      {preview}
    </div>
    <div className="flex flex-col gap-1">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground font-semibold">{children}</p>
    </div>
  </Card>
);

const XpPreview = () => {
  const [xp, setXp] = useState(55);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <XpBar className="w-full" value={xp} max={100} level={7} />
      <Button
        size="sm"
        variant="warning"
        onClick={() => {
          setXp(xp >= 90 ? 10 : xp + 15);
        }}
      >
        <BoltIcon /> Earn XP
      </Button>
    </div>
  );
};

const FeedbackPreview = () => {
  const { sound, setSound, haptics, setHaptics } = useSettings();

  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center justify-between gap-6 font-semibold">
        Sound
        <Switch
          checked={sound}
          onCheckedChange={(checked) => {
            setSound(checked);
          }}
        />
      </label>
      <label className="flex items-center justify-between gap-6 font-semibold">
        Haptics
        <Switch
          checked={haptics}
          onCheckedChange={(checked) => {
            setHaptics(checked);
          }}
        />
      </label>
    </div>
  );
};

const Gallery = () => {
  const [answer, setAnswer] = useState<string | null>("b");

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card className="gap-4">
        <ChoiceGroup
          aria-label="Pick a fruit"
          value={answer}
          onValueChange={setAnswer}
        >
          <Choice value="a" marker="A">
            Mango
          </Choice>
          <Choice
            value="b"
            marker="B"
            status={answer === "b" ? "correct" : undefined}
          >
            Blueberry
          </Choice>
        </ChoiceGroup>
      </Card>
      <Card className="gap-5">
        <label className="flex items-center gap-3 font-semibold">
          <Checkbox defaultChecked /> Remind me at 7 PM
        </label>
        <Slider defaultValue={40} thumbLabel="Volume" />
        <Progress value={70} tone="success" label="Unit 2" showValue />
      </Card>
      <Card className="gap-4">
        <Tabs defaultValue="week">
          <TabsList>
            <TabsTab value="week">Week</TabsTab>
            <TabsTab value="month">Month</TabsTab>
          </TabsList>
        </Tabs>
        <div className="flex items-center justify-between">
          <div className="flex -space-x-3">
            <Avatar name="Ada Lovelace" />
            <Avatar name="Alan Turing" />
            <Avatar name="Grace Hopper" />
          </div>
          <StreakCounter count={42} size="sm" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge tone="success">Correct</Badge>
          <Badge variant="solid" tone="xp">
            +20 XP
          </Badge>
          <Badge tone="info">New</Badge>
        </div>
      </Card>
      <Card className="flex-row flex-wrap items-center justify-center gap-4">
        <AchievementBadge icon={<StarIcon />} color="lemon" />
        <AchievementBadge icon={<GemIcon />} color="sky" />
        <AchievementBadge icon={<HeartIcon />} color="bubblegum" />
        <AchievementBadge
          icon={<RocketIcon />}
          color="grape"
          unlocked={false}
        />
      </Card>
      <Card className="flex-row flex-wrap items-center justify-center gap-3">
        <IconButton aria-label="Like" variant="destructive">
          <HeartIcon />
        </IconButton>
        <IconButton aria-label="Boost" variant="warning">
          <BoltIcon />
        </IconButton>
        <Button
          variant="success"
          onClick={() => {
            toast({
              description: "That toast slid in, quick and calm.",
              title: "Nice!",
              tone: "success",
            });
          }}
        >
          Show a toast
        </Button>
      </Card>
      <Card className="flex-row items-end justify-center gap-2">
        <Mascot className="size-16" mood="sleepy" color="mint" />
        <Mascot className="size-20" mood="cheer" color="bubblegum" />
        <Mascot className="size-16" mood="wow" color="sky" />
      </Card>
    </div>
  );
};

const Section = ({
  id,
  eyebrow,
  title,
  lede,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  lede: string;
  children: ReactNode;
}) => (
  <section
    id={id}
    className="mx-auto flex max-w-6xl scroll-mt-20 flex-col gap-8 px-4 py-16 sm:py-24"
  >
    <header className="flex max-w-2xl flex-col gap-3">
      <p className="text-primary-ink text-sm font-semibold tracking-wider uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
        {title}
      </h2>
      <p className="text-muted-foreground text-lg font-semibold text-pretty">
        {lede}
      </p>
    </header>
    {children}
  </section>
);

/** The landing page. */
export const HomePage = () => {
  useEffect(() => {
    document.title = "Bloopy: UI that feels good to press";
  }, []);

  return (
    <main id="main">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-16 sm:pt-20 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <Badge tone="primary">
            v{__BLOOPY_VERSION__.split(".").slice(0, 2).join(".")} · Free and
            open source
          </Badge>
          <h1
            // oxlint-disable-next-line shadcn/no-arbitrary-values -- The hero title is set tighter than any leading token.
            className="font-display text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-7xl"
          >
            UI that feels good to{" "}
            <span className="text-primary-ink">press</span>.
          </h1>
          <p className="text-muted-foreground max-w-xl text-xl font-medium text-pretty">
            Bloopy is a chunky, bubbly React component library with a reward kit
            built in: streaks, XP bars, confetti, and a friendly blob named
            Bloop. Built on Base UI and Tailwind CSS, delivered as a shadcn
            registry.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/docs/getting-started"
              className={buttonStyles({ size: "lg" })}
            >
              Get started <ArrowRightIcon />
            </Link>
            <Link
              to="/demo"
              className={buttonStyles({ size: "lg", variant: "secondary" })}
            >
              Try the demo app
            </Link>
          </div>
        </div>
        <div className="flex justify-center">
          <PressDemo />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <CodeBlock language="shell" code={installCommand("bloopy")} />
      </section>

      <Section
        eyebrow="Why Bloopy"
        title="Playful on the outside. Solid on the inside."
        lede="Most component libraries are calm and flat. Bloopy is for apps that want to feel like a game: learning apps, habit trackers, kids' apps, and anything that rewards people for coming back."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Pillar
            title="A press you can feel"
            preview={
              <div className="flex flex-wrap justify-center gap-3">
                <Button>Press</Button>
                <Button variant="success">Me</Button>
                <Button variant="warning">Too</Button>
              </div>
            }
          >
            Every button, tile, and toggle presses in quickly when you touch it,
            and glides back when you let go. It works with touch, mouse, and
            keyboard.
          </Pillar>
          <Pillar title="A reward kit, built in" preview={<XpPreview />}>
            XP bars, streaks, achievements, level-up celebrations, and confetti.
            The parts other libraries leave for you to build.
          </Pillar>
          <Pillar
            title="Made for thumbs"
            preview={
              <Mascot className="size-24" mood="cheer" color="sky" animated />
            }
          >
            Large targets, bottom sheets, a tab bar, and safe areas. Bloopy is
            designed for phones first and scales up.
          </Pillar>
          <Pillar
            title="Sound and haptics, if you want them"
            preview={<FeedbackPreview />}
          >
            Tiny sounds and short vibrations that match each action. They are
            off by default and need no audio files.
          </Pillar>
        </div>
      </Section>

      <Section
        id="demo"
        eyebrow="Demo app"
        title="A whole app, made of Bloopy."
        lede="This daily quiz uses only Bloopy components. Take a lesson, get an answer wrong on purpose, and finish to level up."
      >
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
          <PhoneFrame>
            <QuizApp />
          </PhoneFrame>
          <ul className="flex max-w-sm flex-col gap-5">
            {[
              ["Choice group", "Answer tiles that shake when you're wrong."],
              [
                "XP bar and streak",
                "Progress that slides forward when you earn it.",
              ],
              ["Celebration", "Confetti and a cheer for a finished lesson."],
              ["Tab bar and dialog", "Phone navigation and a quit prompt."],
            ].map(([title, text]) => (
              <li key={title} className="flex gap-3">
                <span className="bg-success text-success-foreground mt-1 flex size-7 shrink-0 items-center justify-center rounded-full">
                  <StarIcon className="size-4" />
                </span>
                <span>
                  <span className="font-display block text-lg font-semibold">
                    {title}
                  </span>
                  <span className="text-muted-foreground font-semibold">
                    {text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        eyebrow="Components"
        title="Everything you need for a playful app."
        lede="Controls, surfaces, overlays, and rewards. Every one is accessible, themeable, and yours to change."
      >
        <Gallery />
        <Link
          to="/docs/button"
          className={cn(buttonStyles({ variant: "secondary" }), "self-start")}
        >
          Browse all components <ArrowRightIcon />
        </Link>
      </Section>

      <Section
        eyebrow="For AI agents"
        title="Easy for agents to get right."
        lede="Bloopy ships with an llms.txt and a DESIGN.md of style rules, so coding agents use the right component and the right tokens."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [
              "llms.txt",
              "Every component, its install command, and its docs, in one file.",
            ],
            [
              "DESIGN.md",
              "The rules for every screen, and one short file per topic: which variant, which tokens, and what to avoid.",
            ],
            [
              "shadcn registry",
              "Agents can search and add components with the shadcn CLI and MCP server.",
            ],
          ].map(([title, text]) => (
            <Card key={title} className="gap-2">
              <p className="text-primary-ink font-mono text-lg font-semibold">
                {title}
              </p>
              <p className="text-muted-foreground font-medium">{text}</p>
            </Card>
          ))}
        </div>
        <Link
          to="/docs/for-agents"
          className={cn(buttonStyles({ variant: "secondary" }), "self-start")}
        >
          Read the agent guide <ArrowRightIcon />
        </Link>
      </Section>

      <footer className="border-border border-t-2">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row">
          <div className="flex items-center gap-3">
            <Mascot className="size-10" mood="sleepy" />
            <p className="text-muted-foreground font-medium">
              Made by Outlier. Free to use under the MIT license.
            </p>
          </div>
          <a
            href="https://github.com/outlier-hq/bloopy"
            className={buttonStyles({ size: "sm", variant: "ghost" })}
          >
            <GitHubIcon /> GitHub
          </a>
        </div>
      </footer>
    </main>
  );
};
