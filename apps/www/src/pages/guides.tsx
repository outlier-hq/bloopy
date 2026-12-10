import { useState } from "react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DatePicker } from "@/components/ui/date-picker";
import type { Direction } from "@/components/ui/direction";
import { PasswordInput } from "@/components/ui/input-group";
import { NumberTicker } from "@/components/ui/number-ticker";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import { Segment, SegmentedControl } from "@/components/ui/segmented-control";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTab } from "@/components/ui/tabs";
import { XpBar } from "@/components/ui/xp-bar";
import { useFeedback } from "@/lib/feedback";
import type { FeedbackCue } from "@/lib/feedback";

import { CodeBlock, installCommand } from "../components/code-block.tsx";
import { DemoFrame } from "../components/demo-frame.tsx";
import { Code, H2, Inline, List, P } from "../components/prose.tsx";
import { languages } from "../lib/languages.ts";
import { Link } from "../lib/router.tsx";
import { useSettings } from "../lib/settings.tsx";
import { presets } from "../lib/theme.ts";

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

    <H2>Set up the provider</H2>
    <P>
      Put one <Code>BloopyProvider</Code> around your app. It sets the reading
      direction, the language, sound and haptics, and the nonce of your Content
      Security Policy. Pass only what you need. Without any props, Bloopy is
      left to right, speaks English, and stays silent.
    </P>
    <CodeBlock language="shell" code={installCommand("provider")} />
    <CodeBlock
      code={`import { BloopyProvider } from "@/components/ui/provider";
import { Toaster } from "@/components/ui/toast";

export const App = () => (
  <BloopyProvider sound={settings.sound} haptics={settings.haptics}>
    <Toaster />
    {/* your app */}
  </BloopyProvider>
);`}
    />
    <List
      items={[
        "Sound and haptics are off by default. Turn them on only from a setting the person controls.",
        "For another language, pass `locale` and `messages`. The Translate Bloopy guide shows how.",
        'For Arabic, Hebrew, Persian, or Urdu, pass `direction="rtl"`. The Right to left guide shows how.',
        "If your Content Security Policy blocks inline styles, pass its `nonce`. Base UI puts it on the inline `style` tags that `ScrollArea` and `Select` render.",
        "`BloopyProvider` wraps `DirectionProvider`, `LocaleProvider`, `FeedbackProvider`, and Base UI's `CSPProvider`. You can still use each one on its own.",
      ]}
    />

    <H2>Next.js and server components</H2>
    <P>
      Every Bloopy file that uses state, effects, or event handlers starts with{" "}
      <Code>&quot;use client&quot;</Code>. You can render Bloopy components and{" "}
      <Code>BloopyProvider</Code> from a server component, such as a page or a
      layout in the App Router. Style helpers such as <Code>buttonStyles</Code>{" "}
      live in client files, so call them only from client components. In a
      server component, use <Code>asChild</Code> instead:{" "}
      <Code>{'<Button asChild><Link href="/learn">Learn</Link></Button>'}</Code>
      .
    </P>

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
  bubblegum: "bg-bubblegum",
  cherry: "bg-cherry",
  grape: "bg-grape",
  lemon: "bg-lemon",
  mint: "bg-mint",
  sky: "bg-sky",
  tangerine: "bg-tangerine",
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
          <span className="text-sm font-semibold capitalize">{name}</span>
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

    <H2>Presets</H2>
    <P>
      Five presets change the surfaces, the primary color, and the shape, and
      keep everything else: Blueberry (royal blue, very round), Lagoon (teal on
      sea-glass), Licorice (black and white, crisp, for dashboards), Sorbet
      (berry on cream), and Toffee (caramel on oat). Add one after the Bloopy
      theme:
    </P>
    {presets
      .filter((preset) => preset.item !== "theme")
      .map((preset) => (
        <CodeBlock
          key={preset.item}
          language="shell"
          code={installCommand(preset.item)}
        />
      ))}
    <P>
      Try them, and tune the primary color and roundness in the{" "}
      <Link
        to="/themes"
        className="focus-ring text-primary-ink rounded font-semibold underline underline-offset-2"
      >
        theme editor
      </Link>
      . It gives you the CSS to paste.
    </P>

    <H2>Make it yours</H2>
    <P>
      Change a role in your CSS to rebrand every component. For example, to make
      the primary color sky blue. Sky is a bright candy, so its text is dark
      ink, not white. Set <Code>.dark</Code> too, because a theme installed with
      shadcn sets the roles again there.
    </P>
    <CodeBlock
      language="css"
      code={`:root,
.dark {
  --primary: var(--sky);
  --primary-foreground: var(--candy-foreground);
  --primary-edge: var(--sky-edge);
  --primary-soft: var(--sky-soft);
  --primary-ink: var(--sky-ink);
  --accent: var(--sky-soft);
  --accent-foreground: var(--sky-ink);
}`}
    />
    <P>Three more tokens set the feel of the whole library:</P>
    <List
      items={[
        "`--radius` sets how round everything is. The default is `0.625rem` (10px).",
        "`--elevation-raised` and `--elevation-overlay` set the layered shadows that raised surfaces and popups float on. Dark mode turns each into a faint white ring.",
        "`--spring` is the curve for presses, toggles, and popups. It does not overshoot. Reduced motion turns it into a plain ease-out.",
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
        <label className="flex items-center gap-3 font-semibold">
          <Switch
            checked={sound}
            onCheckedChange={(checked) => {
              setSound(checked);
            }}
          />
          Sound
        </label>
        <label className="flex items-center gap-3 font-semibold">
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
              <span className="text-muted-foreground text-xs font-medium">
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
      Pass <Code>sound</Code> and <Code>haptics</Code> to the{" "}
      <Code>BloopyProvider</Code> around your app. Take them from your own
      settings, so people can turn them off.
    </P>
    <CodeBlock
      code={`<BloopyProvider sound={settings.sound} haptics={settings.haptics}>
  <App />
</BloopyProvider>`}
    />
    <P>
      <Code>BloopyProvider</Code> wraps a <Code>FeedbackProvider</Code>. You can
      also use <Code>FeedbackProvider</Code> on its own, from{" "}
      <Code>@/lib/feedback</Code>.
    </P>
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
  "focus-ring text-primary-ink rounded font-semibold underline underline-offset-2";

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
        "A press scales to 0.96 in 150ms and glides back on release, with a mouse, a finger, and Space or Enter.",
        "Every control has a hit area of at least 44px on touch screens. Small controls keep their look and grow an invisible area with `hit-area`.",
        "A touch plays its sound when the finger lifts. A touch that turns into a scroll stays silent.",
      ]}
    />

    <H2>Motion</H2>
    <List
      items={[
        "Only `transform` and `opacity` animate, so motion stays smooth on phones.",
        "Motion stays under 300ms and does not bounce. Things people use all day, such as the command palette, do not animate at all.",
        "Popups start at 95% scale from their trigger, and leave faster than they came.",
        "Moving from one tooltip to the next shows it at once, without a second animation.",
        "Rewards move when they change, not each time they appear.",
        "With reduced motion, nothing slides, scales, or shakes. Short fades stay, so people can follow what changed.",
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
      The repository has the full rules in <Code>DESIGN.md</Code> and the files
      in <Code>design/</Code>, and a review checklist in{" "}
      <Code>docs/engineering/adding-a-component.md</Code>. Check each screen in
      a browser, with a mouse, a finger, a keyboard, and reduced motion, at
      phone width and in dark mode.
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
        <label className="flex items-center gap-3 font-semibold">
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
    <P>Add the provider:</P>
    <CodeBlock language="shell" code={installCommand("provider")} />
    <P>
      Then set the direction in two places: <Code>dir</Code> on the{" "}
      <Code>html</Code> element, and <Code>direction</Code> on the{" "}
      <Code>BloopyProvider</Code> around your app.
    </P>
    <CodeBlock
      code={`// index.html: <html lang="ar" dir="rtl">

import { BloopyProvider } from "@/components/ui/provider";

export const App = () => (
  <BloopyProvider direction="rtl">
    {/* your app */}
  </BloopyProvider>
);`}
    />
    <List
      items={[
        "`dir` mirrors the layout. It sits on the `html` element so that it also reaches dialogs, sheets, toasts, and popovers, which render at the end of the page.",
        "`direction` tells Base UI the direction, so arrow keys move sliders, tabs, and radios the right way, and popups place `inline-start` and `inline-end` sides correctly.",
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
        "In a chart, use `ChartXAxis` and `ChartYAxis`. Right to left, the categories run from the right, the value axis sits on the right, and the arrow keys follow. Numbers on the value axis still grow upward.",
        "To switch direction while the app runs, change `dir` on `html` first, then the provider, so the tab and segment pills measure the mirrored layout.",
        'Set the direction once, on `html`. Tailwind\'s `rtl:` variant matches anything inside a right-to-left element, so a `dir="ltr"` box inside a right-to-left page still gets `rtl:` styles.',
      ]}
    />
  </>
);

const SafeAreas = () => (
  <>
    <P>
      On a phone, the notch, the rounded corners, and the home indicator cover
      part of the screen. These are the safe areas. Content in them is hard to
      see and hard to tap.
    </P>
    <H2>Turn them on</H2>
    <P>
      Let the page fill the whole screen with <Code>viewport-fit=cover</Code> in
      the viewport meta tag. Without it, the browser keeps the page out of the
      safe areas, and every inset is 0.
    </P>
    <CodeBlock
      language="html"
      code={`<meta
  name="viewport"
  content="width=device-width, initial-scale=1, viewport-fit=cover"
/>`}
    />
    <P>
      <Code>TabBar</Code>, <Code>TopAppBar</Code>, <Code>Sheet</Code>,{" "}
      <Code>Fab</Code>, <Code>Toaster</Code>, <Code>Celebration</Code>,{" "}
      <Code>AnswerFeedback</Code>, <Code>SkipLink</Code>, and the{" "}
      <Code>lesson-complete</Code> block already keep clear of them. Use the
      utilities below for your own screens.
    </P>
    <H2>The utilities</H2>
    <P>
      Each utility adds the inset of one side. Add <Code>-offset-</Code> and a
      number to add space on top of the inset: <Code>pb-safe-offset-4</Code> is
      the inset plus 1rem, the same as <Code>pb-4</Code> on a screen with no
      home indicator.
    </P>
    <List
      items={[
        "Padding: `p-safe`, `px-safe`, `py-safe`, `pt-safe`, `pb-safe`, `ps-safe`, and `pe-safe`.",
        "Margin: `mt-safe`, `mb-safe`, `ms-safe`, and `me-safe`.",
        "Position: `inset-safe`, `top-safe`, `bottom-safe`, `start-safe`, and `end-safe`.",
        "Every one has an `-offset-<number>` form, such as `pt-safe-offset-2` or `bottom-safe-offset-6`.",
      ]}
    />
    <CodeBlock
      code={`// A full screen: the header clears the notch, and the button clears the home indicator.
<div className="flex min-h-svh flex-col px-safe">
  <header className="pt-safe-offset-4">…</header>
  <main id="main" className="flex-1">…</main>
  <footer className="pb-safe-offset-4">
    <Button block>Continue</Button>
  </footer>
</div>`}
    />
    <H2>The variables</H2>
    <P>
      For your own <Code>calc()</Code>, use the variables that the utilities
      read: <Code>--safe-top</Code>, <Code>--safe-bottom</Code>,{" "}
      <Code>--safe-start</Code>, and <Code>--safe-end</Code>.
    </P>
    <CodeBlock code='<div className="fixed bottom-[calc(var(--safe-bottom)+5rem)] end-safe-offset-4">…</div>' />
    <H2>Right to left</H2>
    <P>
      The start and end sides follow the reading direction, as <Code>ps-4</Code>{" "}
      and <Code>pe-4</Code> do. In a right-to-left page, <Code>ps-safe</Code>{" "}
      takes the inset of the right side. Set <Code>dir</Code> on the{" "}
      <Code>html</Code> element, as the{" "}
      <Link to="/docs/right-to-left">Right to left</Link> guide shows.
    </P>
  </>
);

const LanguagePreview = () => {
  const { language, setLanguage } = useSettings();

  return (
    <Card className="gap-6">
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Component language</legend>
        {languages.map((item) => (
          <Button
            key={item.code}
            lang={item.code}
            size="sm"
            variant={item.code === language.code ? "primary" : "secondary"}
            aria-pressed={item.code === language.code}
            onClick={() => {
              setLanguage(item.code);
            }}
          >
            {item.name}
          </Button>
        ))}
      </fieldset>
      <div lang={language.code} className="flex flex-col gap-4">
        <PasswordInput aria-label="Password" defaultValue="bloopy123" />
        <DatePicker sheet={false} />
        <p className="font-display text-3xl font-semibold">
          <NumberTicker value={1_234_567.5} cue={false} />
        </p>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#translate" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#translate" active>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#translate">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#translate" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </Card>
  );
};

const Translate = () => (
  <>
    <P>
      Every word that a Bloopy component shows or says, such as the Close button
      of a dialog, the name of a spinner, or “Page 2 of 9”, comes from one
      place: <Code>LocaleProvider</Code>, which <Code>BloopyProvider</Code> sets
      up for you. Without it, components speak English, as they always did.
      Numbers and dates follow its <Code>locale</Code> too.
    </P>
    <H2>Try it</H2>
    <P>
      Pick a language. The globe button in the header does the same for every
      demo on the site. Arabic also turns the site right to left.
    </P>
    <LanguagePreview />
    <H2>Set it up</H2>
    <P>
      Add a language pack. It brings <Code>LocaleProvider</Code> with it. The
      packs are Indonesian (<Code>id</Code>), Spanish (<Code>es</Code>),
      Brazilian Portuguese (<Code>pt-br</Code>), French (<Code>fr</Code>),
      German (<Code>de</Code>), Japanese (<Code>ja</Code>), Simplified Chinese (
      <Code>zh-cn</Code>), and Arabic (<Code>ar</Code>).
    </P>
    <CodeBlock language="shell" code={installCommand("locale-id")} />
    <P>
      Then pass the language tag and the pack to the <Code>BloopyProvider</Code>{" "}
      around your app:
    </P>
    <CodeBlock
      code={`// index.html: <html lang="id">

import { BloopyProvider } from "@/components/ui/provider";
import { idMessages } from "@/lib/locales/id";

export const App = () => (
  <BloopyProvider locale="id" messages={idMessages}>
    {/* your app */}
  </BloopyProvider>
);`}
    />
    <List
      items={[
        "`locale` is a BCP 47 tag, such as `id`, `pt-BR`, or `ar`. `NumberTicker`, `AvatarGroup`, `Chart`, `Progress`, `Meter`, `Slider`, `NumberStepper`, and the `DatePicker` trigger format numbers and dates with it. Without it, they use the browser's language.",
        '`messages` holds the words. A component\'s own prop still wins, so `<Spinner label="Saving" />` says "Saving" in every language.',
        "Set `lang` on the `html` element too, so screen readers pick the right voice.",
        "English needs no pack. It is built into `LocaleProvider`, as `enMessages`.",
        "`BloopyProvider` passes `locale` and `messages` to a `LocaleProvider`. You can also use `LocaleProvider` on its own, from `@/lib/locale`.",
      ]}
    />
    <H2>Arabic and right to left</H2>
    <P>
      Arabic reads right to left. Pass <Code>direction=&quot;rtl&quot;</Code>{" "}
      with the pack, as the <Link to="/docs/right-to-left">Right to left</Link>{" "}
      guide shows:
    </P>
    <CodeBlock
      code={`// index.html: <html lang="ar" dir="rtl">

import { BloopyProvider } from "@/components/ui/provider";
import { arMessages } from "@/lib/locales/ar";

export const App = () => (
  <BloopyProvider direction="rtl" locale="ar" messages={arMessages}>
    {/* your app */}
  </BloopyProvider>
);`}
    />
    <H2>The calendar</H2>
    <P>
      The month and the weekdays of <Code>Calendar</Code> and{" "}
      <Code>DatePicker</Code> come from react-day-picker. Pass its own locale to
      the calendar. Its locales also translate the arrow buttons.
    </P>
    <CodeBlock
      code={`import { id } from "react-day-picker/locale";

<DatePicker calendarProps={{ locale: id }} />;`}
    />
    <H2>Change one word</H2>
    <P>
      Pass only the keys you want. They go over the pack of the provider around
      it, or over English. Providers nest, so one screen can use its own words.
    </P>
    <CodeBlock
      code={`<LocaleProvider
  messages={{
    hearts: { label: "Energy", value: (left, max) => \`\${left} of \${max} energy\` },
    celebration: { action: "Keep going" },
  }}
>
  {/* your app */}
</LocaleProvider>`}
    />
    <H2>Write a new pack</H2>
    <P>
      A pack is a <Code>Messages</Code> object. Copy <Code>enMessages</Code>{" "}
      from <Code>lib/locale.tsx</Code> into a new file, and translate each word.
      Give it the <Code>Messages</Code> type, so TypeScript tells you when a key
      is missing.
    </P>
    <CodeBlock
      code={`import type { Messages } from "@/lib/locale";

const rules = new Intl.PluralRules("nl");

export const nlMessages: Messages = {
  // ...every group, as in enMessages
  rating: {
    item: (value) => \`\${value} \${rules.select(value) === "one" ? "ster" : "sterren"}\`,
    value: (value, max) => \`\${value} van \${max} sterren\`,
  },
};`}
    />
    <List
      items={[
        "A word with a number in it is a function. Put the number where your language wants it.",
        "Pick the plural with `Intl.PluralRules`. Some languages have more than two forms: Arabic has six.",
        "Keep words short and friendly. Buttons are small, and Bloopy is playful.",
        "The name of a button contains the word on it, such as Show and Show password, so voice control can match it.",
      ]}
    />
    <H2>Review</H2>
    <P>
      The packs other than English and Indonesian want a review by native
      speakers. If a word sounds wrong in your language, open an issue or a pull
      request on GitHub.
    </P>
  </>
);

const reactHookFormSample = `import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel, Input } from "@/components/ui/field";
import { Form } from "@/components/ui/form";
import { PasswordInput } from "@/components/ui/input-group";

interface SignUpValues {
  username: string;
  password: string;
}

export const SignUp = () => {
  const { control, handleSubmit, setError, formState } = useForm<SignUpValues>({
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = async (values: SignUpValues) => {
    // Your server returns errors keyed by field name, such as { username: "That username is taken." }
    const errors = await signUp(values);

    for (const [name, message] of Object.entries(errors)) {
      setError(name as keyof SignUpValues, { type: "server", message });
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="username"
        control={control}
        rules={{ required: "Pick a username." }}
        render={({ field, fieldState }) => (
          <Field name={field.name} invalid={fieldState.invalid} touched={fieldState.isTouched} dirty={fieldState.isDirty}>
            <FieldLabel>Username</FieldLabel>
            <Input
              ref={field.ref}
              value={field.value}
              onBlur={field.onBlur}
              onValueChange={field.onChange}
              autoComplete="username"
            />
            <FieldError match={fieldState.invalid}>{fieldState.error?.message}</FieldError>
          </Field>
        )}
      />
      <Controller
        name="password"
        control={control}
        rules={{
          required: "Choose a password.",
          minLength: { value: 8, message: "Use at least 8 characters." },
        }}
        render={({ field, fieldState }) => (
          <Field name={field.name} invalid={fieldState.invalid} touched={fieldState.isTouched} dirty={fieldState.isDirty}>
            <FieldLabel>Password</FieldLabel>
            <PasswordInput
              ref={field.ref}
              value={field.value}
              onBlur={field.onBlur}
              onValueChange={field.onChange}
              autoComplete="new-password"
            />
            <FieldError match={fieldState.invalid}>{fieldState.error?.message}</FieldError>
          </Field>
        )}
      />
      <Button type="submit" block disabled={formState.isSubmitting}>
        {formState.isSubmitting ? "Creating account…" : "Create account"}
      </Button>
    </Form>
  );
};`;

const tanStackFormSample = `import { useForm } from "@tanstack/react-form";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel, Input } from "@/components/ui/field";
import { PasswordInput } from "@/components/ui/input-group";

export const SignUp = () => {
  const form = useForm({
    defaultValues: { username: "", password: "" },
    validators: {
      // Runs on submit. Your server returns errors keyed by field name.
      onSubmitAsync: async ({ value }) => {
        const errors = await signUp(value);

        return Object.keys(errors).length > 0 ? { fields: errors } : undefined;
      },
    },
    onSubmit: () => {
      // The server accepted the sign-up. Go to the next screen.
    },
  });

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field
        name="username"
        validators={{ onChange: ({ value }) => (value === "" ? "Pick a username." : undefined) }}
      >
        {(field) => (
          <Field
            name={field.name}
            invalid={!field.state.meta.isValid}
            touched={field.state.meta.isTouched}
            dirty={field.state.meta.isDirty}
          >
            <FieldLabel>Username</FieldLabel>
            <Input
              value={field.state.value}
              onBlur={field.handleBlur}
              onValueChange={field.handleChange}
              autoComplete="username"
            />
            <FieldError match={!field.state.meta.isValid}>
              {field.state.meta.errors.join(" ")}
            </FieldError>
          </Field>
        )}
      </form.Field>
      <form.Field
        name="password"
        validators={{
          onChange: ({ value }) => (value.length < 8 ? "Use at least 8 characters." : undefined),
        }}
      >
        {(field) => (
          <Field
            name={field.name}
            invalid={!field.state.meta.isValid}
            touched={field.state.meta.isTouched}
            dirty={field.state.meta.isDirty}
          >
            <FieldLabel>Password</FieldLabel>
            <PasswordInput
              value={field.state.value}
              onBlur={field.handleBlur}
              onValueChange={field.handleChange}
              autoComplete="new-password"
            />
            <FieldError match={!field.state.meta.isValid}>
              {field.state.meta.errors.join(" ")}
            </FieldError>
          </Field>
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" block disabled={isSubmitting}>
            {isSubmitting ? "Creating account…" : "Create account"}
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
};`;

const Forms = () => (
  <>
    <P>
      Bloopy forms are native forms. The browser checks each field with rules
      such as <Code>required</Code> and <Code>minLength</Code>, and Base UI
      connects each error to its field. You need no form library. If your app
      already uses one, Bloopy works with it too.
    </P>
    <H2>Sign up with Bloopy alone</H2>
    <List
      items={[
        "Wrap the fields in a `Form`, and give each `Field` a `name`. `onFormSubmit` gets the values as an object, and runs only when every field is valid.",
        "Add a `FieldError` with `match` for each rule, such as `valueMissing` or `tooShort`, to say what to fix.",
        "When the server rejects a value, pass its errors to `errors`, keyed by name. A `FieldError` without `match` shows the message, and focus moves to the field. The error goes away when the person changes the field.",
      ]}
    />
    <P>Try it: the username &ldquo;bloop&rdquo; is taken.</P>
    <DemoFrame name="form" />
    <H2>With React Hook Form</H2>
    <P>
      Wrap each field in a <Code>Controller</Code>. Pass its state to{" "}
      <Code>Field</Code>, its value and handlers to the input, and its error to{" "}
      <Code>FieldError</Code>. Show server errors with <Code>setError</Code>.
      Pass <Code>ref</Code> so React Hook Form can focus the first invalid
      field.
    </P>
    <CodeBlock code={reactHookFormSample} />
    <H2>With TanStack Form</H2>
    <P>
      Render each field with <Code>form.Field</Code> and pass its state to{" "}
      <Code>Field</Code> in the same way. Return server errors from an{" "}
      <Code>onSubmitAsync</Code> validator. TanStack Form submits the form
      itself, so use a plain <Code>form</Code> element, not <Code>Form</Code>.
    </P>
    <CodeBlock code={tanStackFormSample} />
    <H2>Tips</H2>
    <List
      items={[
        "Check on submit first, then on each change. Errors that appear while people are still typing feel like nagging.",
        'Write errors that say how to fix the value: "Use at least 8 characters", not "Invalid password".',
        "Group long forms with `Fieldset` and `FieldsetLegend`, and lists of checkboxes with `CheckboxGroup`.",
        "Use `autoComplete` on every input, so phones and password managers can fill it.",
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
        "`DESIGN.md` in the repository holds the rules for every screen, and points to one short file in `design/` for each task: which variant to use where, which tokens to use, and what not to do.",
        "The `bloopy` agent skill teaches an agent to set up Bloopy, pick the right component, and keep the style.",
        "The Bloopy lint rules check the code an agent writes, and each warning says how to fix it. See Lint rules.",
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
    <CodeBlock language="json" code={registriesConfig} />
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
      language="text"
      title="Prompt"
      code={`Use Bloopy for the UI. Read ${__SITE_URL__}/llms.txt first.
Install components with the shadcn CLI and follow the rules in DESIGN.md and the design/ file for each task.`}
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

const lintConfig = `// vite.config.ts, with Vite+
import { recommended, shadcnLint } from "@bloopy/ui/oxlint";
import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: { extends: [recommended, shadcnLint] },
});`;

const oxlintrc = `{
  "jsPlugins": ["@bloopy/ui/oxlint", "@shadcn/lint"],
  "rules": {
    "bloopy/logical-sides": "warn",
    "bloopy/no-onclick-navigation": "warn",
    "bloopy/prefer-bloopy-input": "warn",
    "shadcn/no-arbitrary-values": [
      "warn",
      {
        "allow": [
          "layout",
          "rounded-[calc(var(--radius-lg)+0.75rem)]",
          "rounded-[calc(var(--radius-lg)+1.25rem)]",
          "rounded-[calc(var(--radius-xl)-4px)]"
        ]
      }
    ],
    "shadcn/no-raw-colors": "warn",
    "shadcn/no-unknown-classes": "warn"
  }
}`;

const eslintConfig = `// eslint.config.js
import bloopy, { recommended, shadcnLint } from "@bloopy/ui/oxlint";
import { plugin as shadcn } from "@shadcn/lint";

export default [
  {
    plugins: { bloopy, shadcn },
    rules: { ...recommended.rules, ...shadcnLint.rules },
  },
];`;

const lintRules = [
  {
    after: `<DatePicker label="Start date" />
<PasswordInput />`,
    before: `<input type="date" />
<input type="password" />`,
    id: "prefer-bloopy-input",
    summary:
      'Flags an `input` with `type` `date`, `time`, `color`, `file`, `number`, or `password`, and a bare `select`. The warning names the Bloopy component that does the job, from the "Pick the right component" table in `design/components.md`.',
  },
  {
    after: `<a href="/lessons" className={buttonStyles()}>Lessons</a>
<Button asChild><Link to="/lessons">Lessons</Link></Button>`,
    before: `<Button onClick={() => navigate("/lessons")}>Lessons</Button>`,
    id: "no-onclick-navigation",
    summary:
      "Flags a `Button` or `IconButton` whose inline `onClick` calls `navigate`, `router.push`, or `history.push`, or sets `location`. A link does that job: it opens in a new tab, and it shows where it goes.",
  },
  {
    after: `<div className="ps-4 text-start">…</div>`,
    before: `<div className="pl-4 text-left">…</div>`,
    id: "logical-sides",
    summary:
      "Flags a physical side, such as `pl-4`, `-left-2`, `border-r`, or `text-left`, and names the logical class to use. A class behind an `rtl:` or `ltr:` variant is physical on purpose, so it passes.",
  },
];

const LintRules = () => (
  <>
    <P>
      Bloopy has lint rules that check how an app uses it. Each rule turns a
      rule in <Code>DESIGN.md</Code> or <Code>design/</Code> into a warning, so
      an agent or a person sees the mistake while they write the code, with the
      fix in the message. The rules work in Oxlint and in ESLint.
    </P>
    <P>
      Bloopy&apos;s own rules check what is special to Bloopy. For hardcoded
      colors and values, Bloopy uses{" "}
      <a
        href="https://github.com/shadcn-ui/lint"
        className="focus-ring text-primary-ink rounded font-semibold underline underline-offset-2"
      >
        @shadcn/lint
      </a>
      , which reads your theme and suggests the right token. The{" "}
      <Code>shadcnLint</Code> config sets it up for Bloopy.
    </P>
    <P>
      The rules ship in the <Code>@bloopy/ui</Code> npm package from v1. Until
      then, they check the site and the blocks in the Bloopy repository.
    </P>
    <H2>Turn them on</H2>
    <P>
      Install <Code>@shadcn/lint</Code> as a dev dependency. The{" "}
      <Code>recommended</Code> config turns every Bloopy rule on as a warning,
      and <Code>shadcnLint</Code> does the same for the rules of{" "}
      <Code>@shadcn/lint</Code> that fit Bloopy. Set a rule to{" "}
      <Code>&quot;error&quot;</Code> in your own <Code>rules</Code> to make it
      fail the build.
    </P>
    <CodeBlock language="ts" code={lintConfig} />
    <P>
      With an <Code>.oxlintrc.json</Code> file:
    </P>
    <CodeBlock language="json" code={oxlintrc} />
    <P>With ESLint:</P>
    <CodeBlock language="js" code={eslintConfig} />
    {lintRules.map((rule) => (
      <section key={rule.id} className="flex flex-col gap-3">
        <H2 id={rule.id}>
          <Code>bloopy/{rule.id}</Code>
        </H2>
        <P>
          <Inline text={rule.summary} />
        </P>
        <CodeBlock language="tsx" title="Flagged" code={rule.before} />
        <CodeBlock language="tsx" title="Fixed" code={rule.after} />
      </section>
    ))}
    <H2 id="colors-and-values">Colors and values</H2>
    <P>
      <Code>shadcnLint</Code> turns on three rules of <Code>@shadcn/lint</Code>.{" "}
      <Code>shadcn/no-raw-colors</Code> flags Tailwind&apos;s own palette, such
      as <Code>bg-red-500</Code>. <Code>shadcn/no-arbitrary-values</Code> flags
      values such as <Code>bg-[#58cc02]</Code> and <Code>rounded-[12px]</Code>,
      but allows layout values and Bloopy&apos;s nested corners.{" "}
      <Code>shadcn/no-unknown-classes</Code> flags classes that Tailwind cannot
      build, such as <Code>flex-cols</Code>. Each warning names the token to
      use.
    </P>
    <CodeBlock
      language="tsx"
      title="Flagged"
      code={`<Badge className="bg-red-500">Late</Badge>
<Card className="rounded-[12px]">…</Card>`}
    />
    <CodeBlock
      language="tsx"
      title="Fixed"
      code={`<Badge tone="destructive">Late</Badge>
<Card className="rounded-md">…</Card>`}
    />
    <P>
      <Code>shadcnLint</Code> leaves <Code>shadcn/no-restyle</Code> off. Bloopy
      parts take padding, gaps, and shapes from the app, such as{" "}
      <Code>p-4</Code> on a <Code>Card</Code>, and that rule refuses them.
    </P>
    <H2>Fix a warning</H2>
    <List
      items={[
        "Change a prop, such as `tone` or `variant`, or use a theme token.",
        "To change a part's layout, use width, margin, and position classes, or wrap the part.",
        "To change the look everywhere, change the theme in the theme editor.",
        "Do not edit the component's source to silence a rule. When a rule is wrong for your code, turn it off on that line, and say why in the comment.",
      ]}
    />
  </>
);

const guidePages = {
  forms: {
    body: Forms,
    lede: "Build forms that check their fields and show server errors, with Bloopy alone or with React Hook Form or TanStack Form.",
    title: "Forms",
  },
  "lint-rules": {
    body: LintRules,
    lede: "Lint rules that catch the mistakes agents and people make with Bloopy, and tell them the fix.",
    title: "Lint rules",
  },
  "for-agents": {
    body: ForAgents,
    lede: "Everything an AI agent needs to build with Bloopy and keep the style right.",
    title: "For AI agents",
  },
  translate: {
    body: Translate,
    lede: "Show every component's words in your people's language, with a provider and a language pack.",
    title: "Translate Bloopy",
  },
  "right-to-left": {
    body: RightToLeft,
    lede: "Mirror every component for languages that read right to left.",
    title: "Right to left",
  },
  "safe-areas": {
    body: SafeAreas,
    lede: "Keep content clear of the notch, the rounded corners, and the home indicator on a phone.",
    title: "Safe areas",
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
