import { useState } from "react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Direction } from "@/components/ui/direction";
import { Progress } from "@/components/ui/progress";
import { Segment, SegmentedControl } from "@/components/ui/segmented-control";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTab } from "@/components/ui/tabs";
import { XpBar } from "@/components/ui/xp-bar";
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
        "`xp`, `streak`, and `heart` for rewards, so XP, streaks, and lives look the same everywhere.",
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

interface Source {
  title: string;
  href: string;
  by: string;
  takes: string;
}

const sources: Source[] = [
  {
    by: "Rauno Freiberg",
    href: "https://interfaces.rauno.me",
    takes: "interactions, focus, forms, and layout",
    title: "Web Interface Guidelines",
  },
  {
    by: "Vercel",
    href: "https://vercel.com/design/guidelines",
    takes: "interactions, focus, forms, layout, and performance",
    title: "Web Interface Guidelines",
  },
  {
    by: "Rauno Freiberg",
    href: "https://rauno.me/craft/interaction-design",
    takes: "gestures, and responding to what people mean to do",
    title: "Invisible Details of Interaction Design",
  },
  {
    by: "Jakub Krehel",
    href: "https://jakub.kr/writing/details-that-make-interfaces-feel-better",
    takes: "hit areas, nested corners, balanced text, and calm exits",
    title: "Details that make interfaces feel better",
  },
  {
    by: "Jakub Krehel",
    href: "https://oklch.fyi",
    takes: "OKLCH colors, contrast, and dark mode",
    title: "oklch.fyi",
  },
  {
    by: "Emil Kowalski",
    href: "https://emilkowal.ski/ui/great-animations",
    takes: "easing, duration, what to animate, and reduced motion",
    title: "Great animations",
  },
  {
    by: "Emil Kowalski",
    href: "https://emilkowal.ski/ui/good-vs-great-animations",
    takes: "when an animation helps, and when to leave it out",
    title: "Good vs great animations",
  },
];

const linkClass =
  "focus-ring text-primary-ink rounded font-bold underline underline-offset-2";

const Principles = () => (
  <>
    <P>
      Bloopy follows the interface guidelines that these design engineers
      publish. We take their principles, not their code or their look. Read them
      for the full reasoning. They do not maintain or endorse Bloopy.
    </P>
    <ul className="flex max-w-2xl flex-col gap-3">
      {sources.map((source) => (
        <li key={source.href} className="flex gap-3 leading-relaxed">
          <span
            aria-hidden="true"
            className="bg-primary mt-2 size-2 shrink-0 rounded-full"
          />
          <span>
            <a href={source.href} className={linkClass}>
              {source.title}
            </a>{" "}
            by {source.by}: {source.takes}.
          </span>
        </li>
      ))}
    </ul>
    <P>
      We also compare components with patterns that have proven themselves:
      Sonner for toasts, Vaul for sheets, cmdk for command menus, and shadcn/ui
      for how components fit together.
    </P>

    <H2>Press and touch</H2>
    <List
      items={[
        "A press sinks at once and springs back on release, with a mouse, a finger, and Space or Enter.",
        "Every control has a hit area of at least 44px on touch screens. Small controls keep their look and grow an invisible area with `hit-area`.",
        "A touch plays its sound when the finger lifts. A touch that turns into a scroll stays silent.",
      ]}
    />

    <H2>Motion</H2>
    <List
      items={[
        "Only `transform` and `opacity` animate, so motion stays smooth on phones.",
        "Popups start at 90% scale from their trigger, and leave faster than they came.",
        "Moving from one tooltip to the next shows it at once, without a second animation.",
        "Rewards move when they change, not each time they appear.",
        "With reduced motion, nothing slides, bounces, or shakes.",
      ]}
    />

    <H2>Color</H2>
    <List
      items={[
        "Every color is OKLCH, so light and dark steps are even across hues.",
        "Text has 4.5:1 contrast. The focus ring and the edges of controls have 3:1, in light and dark mode.",
        "The focus ring shows at once, without a transition.",
      ]}
    />

    <H2>Shape and type</H2>
    <List
      items={[
        "Corners nest. A card's radius is the radius of the controls inside plus its padding.",
        "Titles balance their lines, so no line ends with one lonely word.",
        "Numbers that change use even-width digits, so the text around them does not move.",
      ]}
    />

    <H2>Check your own screens</H2>
    <P>
      The repository has the full rules in <Code>DESIGN.md</Code>, and a review
      checklist in <Code>docs/engineering/adding-a-component.md</Code>. Check
      each screen in a browser, with a mouse, a finger, a keyboard, and reduced
      motion, at phone width and in dark mode.
    </P>
  </>
);

const DirectionPreview = () => {
  const { direction, setDirection } = useSettings();
  const [xp, setXp] = useState(40);

  return (
    <Card className="gap-6">
      <SegmentedControl<Direction>
        aria-label="Reading direction"
        value={direction}
        onValueChange={setDirection}
      >
        <Segment value="ltr">Left to right</Segment>
        <Segment value="rtl">Right to left</Segment>
      </SegmentedControl>
      <XpBar level={3} value={xp} max={100} />
      <Progress label="Lesson" showValue value={60} />
      <Slider defaultValue={30} thumbLabel="Volume" />
      <Tabs defaultValue="learn">
        <TabsList>
          <TabsTab value="learn">Learn</TabsTab>
          <TabsTab value="practice">Practice</TabsTab>
          <TabsTab value="shop">Shop</TabsTab>
        </TabsList>
      </Tabs>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-3 font-extrabold">
          <Switch defaultChecked />
          Sound
        </label>
        <Button
          variant="secondary"
          onClick={() => {
            setXp((value) => (value >= 100 ? 10 : value + 10));
          }}
        >
          Add 10 XP
        </Button>
      </div>
    </Card>
  );
};

const RightToLeft = () => (
  <>
    <P>
      Bloopy mirrors for languages that read right to left, such as Arabic,
      Hebrew, Persian, and Urdu. Bars fill from the right, switches turn on to
      the left, and arrow keys follow the reading direction.
    </P>
    <H2>Try it</H2>
    <P>
      This turns the whole site right to left, like the arrows button in the
      header. Drag the slider and use the arrow keys on the tabs.
    </P>
    <DirectionPreview />
    <H2>Set it up</H2>
    <P>Add the direction provider:</P>
    <CodeBlock language="shell" code={installCommand("direction")} />
    <P>
      Then set the direction in two places: <Code>dir</Code> on the{" "}
      <Code>html</Code> element, and a <Code>DirectionProvider</Code> around
      your app.
    </P>
    <CodeBlock
      code={`// index.html: <html lang="ar" dir="rtl">

import { DirectionProvider } from "@/components/ui/direction";

export const App = () => (
  <DirectionProvider direction="rtl">
    {/* your app */}
  </DirectionProvider>
);`}
    />
    <List
      items={[
        "`dir` mirrors the layout. It sits on the `html` element so that it also reaches dialogs, sheets, toasts, and popovers, which render at the end of the page.",
        "`DirectionProvider` tells Base UI the direction, so arrow keys move sliders, tabs, and radios the right way, and popups place `inline-start` and `inline-end` sides correctly.",
      ]}
    />
    <H2>Build your own</H2>
    <List
      items={[
        "Use logical classes: `ps-4` and `pe-4`, `ms-2` and `me-2`, `start-0` and `end-0`, `text-start`, and `rounded-s-lg`. They follow the reading direction.",
        "A `translate-x` moves the same way in both directions. Add an `rtl:` variant that moves the other way, as `Switch` does.",
        "Flip icons that point, such as arrows, with `rtl:-scale-x-100`. Leave icons of real things, such as a clock, as they are.",
        'Pass `side="inline-start"` or `side="inline-end"` to a tooltip or popover to place it by reading direction.',
        'Set `dir="ltr"` on code and other text that always reads left to right.',
        "To switch direction while the app runs, change `dir` on `html` first, then the provider, so the tab and segment pills measure the mirrored layout.",
        'Set the direction once, on `html`. Tailwind\'s `rtl:` variant matches anything inside a right-to-left element, so a `dir="ltr"` box inside a right-to-left page still gets `rtl:` styles.',
      ]}
    />
  </>
);

const registriesConfig = `{
  "registries": {
    "@bloopy": "${__SITE_URL__}/r/{name}.json"
  }
}`;

const ForAgents = () => (
  <>
    <P>
      Bloopy is built to be used by AI coding agents as well as people. Point
      your agent at these files:
    </P>
    <List
      items={[
        `\`${__SITE_URL__}/llms.txt\` lists every component with its install command and its docs. Each docs page has a Markdown copy: add \`.md\` to its URL.`,
        `\`${__SITE_URL__}/r/registry.json\` is the shadcn registry. Agents with the shadcn MCP server can search it.`,
        "`DESIGN.md` in the repository holds the style rules: which variant to use where, which tokens to use, and what not to do.",
        "The `bloopy` agent skill teaches an agent to set up Bloopy, pick the right component, and keep the style.",
      ]}
    />
    <H2>Install the agent skill</H2>
    <P>
      The skill is in the open Agent Skills format, so it works with Claude
      Code, Cursor, Codex, and other agents. It is short, and it tells the agent
      to read <Code>llms.txt</Code> and <Code>DESIGN.md</Code>, so it does not
      fall behind a release.
    </P>
    <CodeBlock language="shell" code="npx skills add outlier-hq/bloopy" />
    <H2>Add the registry by name</H2>
    <P>
      Add Bloopy to the <Code>registries</Code> in your{" "}
      <Code>components.json</Code>. Then you and your agent can add components
      by name, and the shadcn MCP server can search Bloopy.
    </P>
    <CodeBlock code={registriesConfig} />
    <CodeBlock
      language="shell"
      code={`npx shadcn@latest add @bloopy/bloopy -o
npx shadcn@latest add @bloopy/button
npx shadcn@latest search @bloopy -q streak`}
    />
    <H2>Connect the shadcn MCP server</H2>
    <P>
      The MCP server lets an agent browse, search, and install registry items
      itself. Set it up for your client, such as <Code>claude</Code>,{" "}
      <Code>cursor</Code>, <Code>vscode</Code>, or <Code>codex</Code>:
    </P>
    <CodeBlock
      language="shell"
      code="npx shadcn@latest mcp init --client claude"
    />
    <P>
      Then ask, for example: &ldquo;Add a streak counter from @bloopy to the
      home screen.&rdquo;
    </P>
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
  "right-to-left": {
    body: RightToLeft,
    lede: "Mirror every component for languages that read right to left.",
    title: "Right to left",
  },
  principles: {
    body: Principles,
    lede: "The interface guidelines Bloopy follows, and the design engineers we learned them from.",
    title: "Principles",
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
