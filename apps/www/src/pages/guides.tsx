import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useFeedback } from "@/lib/feedback";
import type { FeedbackCue } from "@/lib/feedback";

import { CodeBlock, installCommand } from "../components/code-block.tsx";
import { Code, H2, List, P } from "../components/prose.tsx";
import { useSettings } from "../lib/settings.tsx";

export interface Guide {
  title: string;
  lede: string;
  body: () => ReactNode;
}

const GettingStarted = () => (
  <>
    <H2>Install</H2>
    <P>
      Bloopy is a shadcn registry. The shadcn CLI copies the components into
      your project, so you own the code and can change anything. You need a
      React 19 app with Tailwind CSS v4.
    </P>
    <P>If your app does not use shadcn yet, set it up first:</P>
    <CodeBlock language="shell" code="npx shadcn@latest init" />
    <P>
      Then add all of Bloopy. This adds the theme, the fonts, the feedback
      provider, and every component.
    </P>
    <CodeBlock language="shell" code={`${installCommand("bloopy")} -o`} />
    <P>
      The <Code>-o</Code> flag lets Bloopy replace the button that{" "}
      <Code>shadcn init</Code> made. To add one component and what it needs, use
      its own URL instead:
    </P>
    <CodeBlock language="shell" code={installCommand("button")} />

    <H2>Use it</H2>
    <P>
      Components land in <Code>components/ui</Code>. Import them like any other
      shadcn component.
    </P>
    <CodeBlock
      code={`import { Button } from "@/components/ui/button";

export const Continue = () => <Button block>Continue</Button>;`}
    />

    <H2>Turn on sound and haptics</H2>
    <P>
      Bloopy is silent until you ask for more. Wrap your app in a{" "}
      <Code>FeedbackProvider</Code> to turn on sound effects and vibration. Let
      people turn them off in your settings.
    </P>
    <CodeBlock
      code={`import { Toaster } from "@/components/ui/toast";
import { FeedbackProvider } from "@/lib/feedback";

export const App = () => (
  <FeedbackProvider sound haptics>
    <Toaster />
    {/* your app */}
  </FeedbackProvider>
);`}
    />

    <H2>Fonts</H2>
    <P>
      Bloopy uses Fredoka for headings and Nunito for text. The theme imports
      both from Fontsource and installs them for you. To use other fonts, change{" "}
      <Code>--font-display</Code> and <Code>--font-sans</Code> in your CSS.
    </P>
  </>
);

const candy = [
  "grape",
  "bubblegum",
  "tangerine",
  "lemon",
  "mint",
  "sky",
  "cherry",
] as const;

const swatch = {
  bubblegum: "bg-bubblegum [--chunky-edge:var(--bubblegum-edge)]",
  cherry: "bg-cherry [--chunky-edge:var(--cherry-edge)]",
  grape: "bg-grape [--chunky-edge:var(--grape-edge)]",
  lemon: "bg-lemon [--chunky-edge:var(--lemon-edge)]",
  mint: "bg-mint [--chunky-edge:var(--mint-edge)]",
  sky: "bg-sky [--chunky-edge:var(--sky-edge)]",
  tangerine: "bg-tangerine [--chunky-edge:var(--tangerine-edge)]",
} as const;

const Theme = () => (
  <>
    <H2>The candy palette</H2>
    <P>
      Seven candy hues, each with four steps: a fill, an edge (the solid side
      under a raised fill), a soft tint for backgrounds, and an ink for text on
      the tint. They are OKLCH colors, so every hue has the same weight.
    </P>
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {candy.map((name) => (
        <li key={name} className="flex flex-col items-center gap-2">
          <span
            className={`chunky-static size-16 rounded-2xl ${swatch[name]}`}
          />
          <span className="text-sm font-extrabold capitalize">{name}</span>
        </li>
      ))}
    </ul>

    <H2>Roles</H2>
    <P>
      Components use role tokens, not hues. The role names match shadcn, so
      other shadcn components pick up the Bloopy look too. Bloopy adds a few of
      its own:
    </P>
    <List
      items={[
        "`success`, `warning`, and `info` for feedback, next to shadcn's `destructive`.",
        "`xp` and `streak` for rewards, so XP and streaks look the same everywhere.",
        "Each role has `-edge`, `-soft`, and `-ink` steps, like the hues.",
      ]}
    />

    <H2>Make it yours</H2>
    <P>
      Change a role in your CSS to rebrand every component. For example, to make
      the primary color sky blue:
    </P>
    <CodeBlock
      language="css"
      code={`:root {
  --primary: var(--sky);
  --primary-edge: var(--sky-edge);
  --primary-soft: var(--sky-soft);
  --primary-ink: var(--sky-ink);
}`}
    />
    <P>Three more tokens set the feel of the whole library:</P>
    <List
      items={[
        "`--radius` sets how round everything is. The default is `1rem`.",
        "`--press-depth` sets how far a surface sits above its edge, and so how far it sinks. The default is `4px`.",
        "`--spring` is the bounce when things are released. Reduced motion turns it into a plain ease-out.",
      ]}
    />

    <H2>Dark mode</H2>
    <P>
      Add the <Code>dark</Code> class to the <Code>html</Code> element. Every
      token has a dark value, so components need no changes.
    </P>
  </>
);

const cues: { cue: FeedbackCue; use: string }[] = [
  { cue: "press", use: "Buttons and tiles" },
  { cue: "toggle-on", use: "Switch and checkbox on" },
  { cue: "toggle-off", use: "Switch and checkbox off" },
  { cue: "tick", use: "Slider steps" },
  { cue: "pop", use: "Tabs and toasts" },
  { cue: "success", use: "A right answer" },
  { cue: "error", use: "A wrong answer" },
  { cue: "reward", use: "XP and rewards" },
  { cue: "level-up", use: "Celebrations" },
];

const CuePlayer = () => {
  const { play } = useFeedback();
  const { sound, setSound, haptics, setHaptics } = useSettings();

  return (
    <Card className="gap-5">
      <div className="flex flex-wrap gap-x-8 gap-y-3">
        <label className="flex items-center gap-3 font-extrabold">
          <Switch
            checked={sound}
            onCheckedChange={(checked) => {
              setSound(checked);
            }}
          />
          Sound
        </label>
        <label className="flex items-center gap-3 font-extrabold">
          <Switch
            checked={haptics}
            onCheckedChange={(checked) => {
              setHaptics(checked);
            }}
          />
          Haptics
        </label>
      </div>
      <ul className="grid gap-3 sm:grid-cols-3">
        {cues.map(({ cue, use }) => (
          <li key={cue}>
            <Button
              block
              variant="secondary"
              className="h-auto flex-col gap-0 py-3"
              onClick={() => {
                play(cue);
              }}
            >
              <span className="font-mono text-sm">{cue}</span>
              <span className="text-muted-foreground text-xs font-semibold">
                {use}
              </span>
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  );
};

const SoundAndHaptics = () => (
  <>
    <P>
      Bloopy can play a tiny sound and a short vibration when things happen.
      Sounds are made in the browser with the Web Audio API, so there are no
      audio files to load. Both are off by default.
    </P>
    <H2>Try the cues</H2>
    <CuePlayer />
    <H2>Set it up</H2>
    <P>
      Wrap your app in a <Code>FeedbackProvider</Code>. Pass <Code>sound</Code>{" "}
      and <Code>haptics</Code> from your own settings, so people can turn them
      off.
    </P>
    <CodeBlock
      code={`<FeedbackProvider sound={settings.sound} haptics={settings.haptics}>
  <App />
</FeedbackProvider>`}
    />
    <H2>Play a cue yourself</H2>
    <P>
      Components play their own cues. To play one from your code, such as when
      an answer is right, use <Code>useFeedback</Code>.
    </P>
    <CodeBlock
      code={`const { play } = useFeedback();

const check = () => {
  play(isRight ? "success" : "error");
};`}
    />
    <H2>Good to know</H2>
    <List
      items={[
        "Browsers start audio only after the first tap or key press, so the first cue may be silent.",
        "On a touch screen, a press plays its cue when the finger lifts. A touch that turns into a scroll stays silent.",
        "Haptics use the Vibration API. Android browsers support it. iPhones do not, so they stay silent.",
        "Keep cues short and rare. A sound on every tap gets tiring fast.",
      ]}
    />
  </>
);

const ForAgents = () => (
  <>
    <P>
      Bloopy is built to be used by AI coding agents as well as people. Point
      your agent at these files:
    </P>
    <List
      items={[
        `\`${__SITE_URL__}/llms.txt\` lists every component with its install command and its docs.`,
        `\`${__SITE_URL__}/r/registry.json\` is the shadcn registry. Agents with the shadcn MCP server can search it.`,
        "`DESIGN.md` in the repository holds the style rules: which variant to use where, which tokens to use, and what not to do.",
      ]}
    />
    <H2>A prompt to start with</H2>
    <CodeBlock
      language="shell"
      code={`Use Bloopy for the UI. Read ${__SITE_URL__}/llms.txt first.
Install components with the shadcn CLI and follow the rules in DESIGN.md.`}
    />
    <H2>The short version of the rules</H2>
    <List
      items={[
        "Use the role tokens, such as `bg-primary` and `text-success-ink`. Never hardcode a color.",
        "One `primary` button per screen. Use `secondary` or `ghost` for the rest.",
        "Things people press use `Button`, `Choice`, or the `chunky` utility. Things they only read do not press.",
        "Save `Celebration` and `confetti` for real wins.",
        "Keep sound and haptics off unless the person turns them on.",
      ]}
    />
  </>
);

const guidePages = {
  "for-agents": {
    body: ForAgents,
    lede: "Everything an AI agent needs to build with Bloopy and keep the style right.",
    title: "For AI agents",
  },
  "getting-started": {
    body: GettingStarted,
    lede: "Add Bloopy to a React app with the shadcn CLI in two commands.",
    title: "Getting started",
  },
  "sound-and-haptics": {
    body: SoundAndHaptics,
    lede: "Optional sound effects and vibration that make each press feel real.",
    title: "Sound and haptics",
  },
  theme: {
    body: Theme,
    lede: "Bloopy's look comes from a small set of CSS variables. Change them to make it yours.",
    title: "Theme",
  },
} satisfies Record<string, Guide>;

export const guides = new Map<string, Guide>(Object.entries(guidePages));
