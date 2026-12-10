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
import { Code } from "../components/prose.tsx";
import { QuizApp } from "../demo-app/quiz-app.tsx";
import { docGroups } from "../docs/nav.ts";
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
          className="bg-muted min-h-12 rounded-xl px-4 py-2 font-extrabold text-balance"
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
      <p className="text-muted-foreground text-sm font-bold">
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
      <label className="flex items-center justify-between gap-6 font-extrabold">
        Sound
        <Switch
          checked={sound}
          onCheckedChange={(checked) => {
            setSound(checked);
          }}
        />
      </label>
      <label className="flex items-center justify-between gap-6 font-extrabold">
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
        <label className="flex items-center gap-3 font-extrabold">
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
              description: "That toast popped in with a spring.",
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
  title,
  lede,
  action,
  children,
}: {
  id?: string;
  title: string;
  lede?: string;
  /** A link that sits next to the title on a wide screen, and under it on a phone. */
  action?: ReactNode;
  children: ReactNode;
}) => (
  <section
    id={id}
    className="mx-auto flex max-w-6xl scroll-mt-20 flex-col gap-8 px-4 py-16 sm:py-24"
  >
    <header className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
      <div className="flex max-w-2xl flex-col gap-3">
        <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
          {title}
        </h2>
        {lede === undefined ? null : (
          <p className="text-muted-foreground text-lg font-semibold text-pretty">
            {lede}
          </p>
        )}
      </div>
      {action}
    </header>
    {children}
  </section>
);

/* What to try in the demo app, in the order a visitor meets it, and the parts that do it. */
const demoSteps = [
  {
    parts: "Tab bar, streak, XP bar",
    text: "Tap the star on the path. The bar at the bottom and the counters at the top are Bloopy parts.",
    title: "Start a lesson",
  },
  {
    parts: "Choice group, answer feedback",
    text: "The tile shakes, and the answer slides up from the bottom in the destructive color.",
    title: "Get one wrong on purpose",
  },
  {
    parts: "Dialog, mascot",
    text: "A sad Bloop asks if you are sure. Keep going is the big button.",
    title: "Try to quit",
  },
  {
    parts: "Celebration, number ticker, toast",
    text: "Confetti falls, Bloop cheers, and your XP counts up.",
    title: "Finish it",
  },
];

/* The number of component pages in the docs: every group except the guides and the blocks. */
const componentCount = docGroups
  .filter((group) => group.title !== "Start" && group.title !== "Blocks")
  .reduce((count, group) => count + group.links.length, 0);

const registryConfig = `{
  "registries": {
    "@bloopy": "${__SITE_URL__}/r/{name}.json"
  }
}`;

/** The landing page. */
export const HomePage = () => (
  <main id="main">
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-16 sm:pt-20 lg:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col items-start gap-6">
        <Badge tone="primary">
          v{__BLOOPY_VERSION__.split(".").slice(0, 2).join(".")} · Free and open
          source
        </Badge>
        <h1
          // oxlint-disable-next-line shadcn/no-arbitrary-values -- The hero title is set tighter than any leading token.
          className="font-display text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-7xl"
        >
          UI that feels good to <span className="text-primary-ink">press</span>.
        </h1>
        <p className="text-muted-foreground max-w-xl text-xl font-semibold text-pretty">
          Bloopy is a chunky, bubbly React component library with a reward kit
          built in: streaks, XP bars, confetti, and a friendly blob named Bloop.
          Built on Base UI and Tailwind CSS, delivered as a shadcn registry.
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
      title="For apps that want people to come back tomorrow"
      lede="Learning apps, habit trackers, and kids' apps live on small rewards: a button that pushes back, a bar that fills, a streak you do not want to break. Most component libraries are calm and leave that part to you. Bloopy starts there."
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
          Every button, tile, and toggle sinks into its edge when pressed and
          springs back when released. It works with touch, mouse, and keyboard.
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
          Tiny sounds and short vibrations that match each action. They are off
          by default and need no audio files.
        </Pillar>
      </div>
    </Section>

    <Section
      id="demo"
      title="Play the demo before you read the docs"
      lede="This daily quiz is built only from Bloopy components, with no custom styles. It runs right here."
    >
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
        <PhoneFrame>
          <QuizApp />
        </PhoneFrame>
        <ol className="flex max-w-sm flex-col gap-6">
          {demoSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="bg-primary-soft text-primary-ink font-display flex size-9 shrink-0 items-center justify-center rounded-full text-lg font-semibold"
              >
                {index + 1}
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-display text-lg font-semibold">
                  {step.title}
                </span>
                <span className="text-muted-foreground font-semibold text-pretty">
                  {step.text}
                </span>
                <span className="text-muted-foreground text-sm font-bold">
                  {step.parts}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Section>

    <Section
      title={`${componentCount} components, and every one presses the same way`}
      lede="Each control sinks into its edge and springs back, works from the keyboard, speaks to screen readers, and takes your theme. These are live. Press them."
      action={
        <Link
          to="/docs/button"
          className={cn(buttonStyles({ variant: "secondary" }), "shrink-0")}
        >
          Browse all components <ArrowRightIcon />
        </Link>
      }
    >
      <Gallery />
    </Section>

    <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 sm:py-24 lg:grid-cols-5">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
          Your coding agent reads the style rules first
        </h2>
        <p className="text-muted-foreground text-lg font-semibold text-pretty">
          An agent that guesses at a design system makes everything a card and
          every button primary. Bloopy gives it three files to read instead.
        </p>
        <dl className="divide-border flex flex-col divide-y-2">
          {[
            [
              "llms.txt",
              "Every component, its install command, and its docs, in one file.",
            ],
            [
              "DESIGN.md",
              "Which variant to use when, which tokens to use, and what to avoid.",
            ],
            [
              "The shadcn registry",
              "Lets the shadcn CLI and MCP server search and add any part by name.",
            ],
          ].map(([title, text]) => (
            <div key={title} className="flex flex-col gap-1 py-4">
              <dt className="text-primary-ink font-mono font-bold">{title}</dt>
              <dd className="text-muted-foreground font-semibold">{text}</dd>
            </div>
          ))}
        </dl>
        <Link
          to="/docs/for-agents"
          className={cn(buttonStyles({ variant: "secondary" }), "self-start")}
        >
          Read the agent guide <ArrowRightIcon />
        </Link>
      </div>
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-3">
        <CodeBlock
          language="json"
          title="components.json"
          code={registryConfig}
        />
        <p className="text-muted-foreground text-sm font-semibold text-pretty">
          Add this, and an agent can run{" "}
          <Code>npx shadcn@latest add @bloopy/button</Code> or find a part
          through the shadcn MCP server.
        </p>
      </div>
    </section>

    <footer className="border-border border-t-2">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row">
        <div className="flex items-center gap-3">
          <Mascot className="size-10" mood="sleepy" />
          <p className="text-muted-foreground font-semibold">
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
