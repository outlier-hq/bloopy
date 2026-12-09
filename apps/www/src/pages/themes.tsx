import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Chip, ChipGroup } from "@/components/ui/chip";
import { Choice, ChoiceGroup } from "@/components/ui/choice-group";
import { Field, FieldLabel, Input } from "@/components/ui/field";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Segment, SegmentedControl } from "@/components/ui/segmented-control";
import { Slider } from "@/components/ui/slider";
import { StreakCounter } from "@/components/ui/streak";
import { Switch } from "@/components/ui/switch";
import { XpBar } from "@/components/ui/xp-bar";
import { cn } from "@/lib/utils";

import { CodeBlock, installCommand } from "../components/code-block.tsx";
import { Code, H1, H2, Lede, P } from "../components/prose.tsx";
import { Link } from "../lib/router.tsx";
import { useSettings } from "../lib/settings.tsx";
import { presetColors, presetDescription } from "../lib/theme-details.ts";
import {
  candies,
  candyRoles,
  findCandy,
  depthRange,
  findPreset,
  presetDefaults,
  presets,
  radiusRange,
  tweakCss,
} from "../lib/theme.ts";
import type { Preset, ThemeChoice } from "../lib/theme.ts";

const candyDot = {
  bubblegum: "bg-bubblegum [--chunky-edge:var(--bubblegum-edge)]",
  cherry: "bg-cherry [--chunky-edge:var(--cherry-edge)]",
  grape: "bg-grape [--chunky-edge:var(--grape-edge)]",
  lemon: "bg-lemon [--chunky-edge:var(--lemon-edge)]",
  mint: "bg-mint [--chunky-edge:var(--mint-edge)]",
  sky: "bg-sky [--chunky-edge:var(--sky-edge)]",
  tangerine: "bg-tangerine [--chunky-edge:var(--tangerine-edge)]",
} as const;

/* A small picture of a preset: its primary color on its background. Colors come from its CSS. */
const PresetSwatch = ({ preset }: { preset: Preset }) => (
  <>
    {(["light", "dark"] as const).map((mode) => {
      const colors = presetColors(preset, mode);

      return (
        <span
          key={mode}
          aria-hidden="true"
          className={cn(
            "size-10 shrink-0 items-center justify-center rounded-lg border-2",
            mode === "light" ? "flex dark:hidden" : "hidden dark:flex"
          )}
          style={{
            backgroundColor: colors.background,
            borderColor: colors.border,
          }}
        >
          <span
            className="size-5 rounded-full"
            style={{
              backgroundColor: colors.primary,
              boxShadow: `0 3px 0 0 ${colors.primaryEdge}`,
            }}
          />
        </span>
      );
    })}
  </>
);

const Control = ({
  id,
  title,
  value,
  children,
}: {
  id: string;
  title: string;
  value?: string;
  children: ReactNode;
}) => (
  <div className="flex flex-col gap-3">
    <p id={id} className="flex justify-between gap-3 font-extrabold">
      {title}
      {value === undefined ? null : (
        <span className="text-primary-ink tabular-nums">{value}</span>
      )}
    </p>
    {children}
  </div>
);

const Controls = ({
  choice,
  onChange,
}: {
  choice: ThemeChoice;
  onChange: (choice: ThemeChoice) => void;
}) => {
  const preset = findPreset(choice.preset);
  const defaults = presetDefaults(preset);
  const radius = choice.radius ?? defaults.radius;
  const depth = choice.depth ?? defaults.depth;

  const tweaked =
    choice.primary !== undefined ||
    choice.radius !== undefined ||
    choice.depth !== undefined;

  const role =
    choice.primary === undefined ? undefined : candyRoles[choice.primary];

  return (
    <Card className="gap-7">
      <Control id="preset-label" title="Preset">
        <ChoiceGroup
          aria-labelledby="preset-label"
          value={preset.item}
          onValueChange={(item) => {
            onChange({ ...choice, preset: item });
          }}
        >
          {presets.map((option) => (
            <Choice key={option.item} value={option.item}>
              <span className="flex items-center gap-3">
                <PresetSwatch preset={option} />
                <span className="flex flex-col">
                  {option.title}
                  <span className="text-muted-foreground text-sm font-semibold">
                    {presetDescription(option)}
                  </span>
                </span>
              </span>
            </Choice>
          ))}
        </ChoiceGroup>
      </Control>

      <Control id="primary-label" title="Primary color">
        <ChoiceGroup
          aria-labelledby="primary-label"
          aria-describedby={role === undefined ? undefined : "primary-note"}
          className="grid-cols-2"
          value={choice.primary ?? "preset"}
          onValueChange={(value) => {
            onChange({
              ...choice,
              primary: findCandy(value),
            });
          }}
        >
          <Choice value="preset" className="col-span-2">
            {`${preset.title}'s own`}
          </Choice>
          {candies.map((candy) => (
            <Choice key={candy} value={candy} className="capitalize">
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "chunky-static size-6 shrink-0 rounded-full [--chunky-depth:var(--press-depth-sm)]",
                    candyDot[candy]
                  )}
                />
                {candy}
              </span>
            </Choice>
          ))}
        </ChoiceGroup>
        {role === undefined ? null : (
          <p
            id="primary-note"
            className="text-muted-foreground text-sm font-semibold"
          >
            Bloopy also uses{" "}
            <span className="capitalize">{choice.primary}</span> for {role}.
            Check that your main action still stands out.
          </p>
        )}
      </Control>

      <Control id="radius-label" title="Roundness" value={`${radius * 16}px`}>
        <Slider
          aria-labelledby="radius-label"
          thumbLabel="Corner radius"
          value={radius}
          {...radiusRange}
          onValueChange={(value) => {
            onChange({ ...choice, radius: value });
          }}
        />
      </Control>

      <Control id="depth-label" title="Press depth" value={`${depth}px`}>
        <Slider
          aria-labelledby="depth-label"
          thumbLabel="Press depth"
          value={depth}
          {...depthRange}
          onValueChange={(value) => {
            onChange({ ...choice, depth: value });
          }}
        />
      </Control>

      <Button
        variant="secondary"
        disabled={!tweaked}
        onClick={() => {
          onChange({ preset: choice.preset });
        }}
      >
        Undo my tweaks
      </Button>
    </Card>
  );
};

const Preview = () => {
  const [goal, setGoal] = useState("regular");
  const [topics, setTopics] = useState(["Food", "Music"]);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card className="gap-4 sm:col-span-2">
        <div className="flex items-center justify-between gap-3">
          <Badge tone="info">Unit 3</Badge>
          <StreakCounter count={12} size="sm" />
        </div>
        <h3 className="font-display text-2xl font-semibold">
          Ordering at a café
        </h3>
        <XpBar value={60} max={100} level={4} />
        <div className="flex flex-wrap gap-3">
          <Button>Continue</Button>
          <Button variant="secondary">Practice</Button>
          <Button variant="ghost">Skip</Button>
        </div>
      </Card>

      <Card className="gap-4">
        <ChoiceGroup aria-label="Pick the word for apple" defaultValue="b">
          <Choice value="a" marker="A">
            la pera
          </Choice>
          <Choice value="b" marker="B">
            la manzana
          </Choice>
        </ChoiceGroup>
        <Button variant="success" block>
          Check
        </Button>
      </Card>

      <Card className="gap-5">
        <label className="flex items-center justify-between gap-3 font-bold">
          Sound effects <Switch defaultChecked />
        </label>
        <label className="flex items-center gap-3 font-bold">
          <Checkbox defaultChecked /> Remind me at 7 PM
        </label>
        <Field>
          <FieldLabel>Display name</FieldLabel>
          <Input placeholder="Bloop" />
        </Field>
      </Card>

      <Card className="gap-4">
        <p id="preview-goal" className="font-extrabold">
          Daily goal
        </p>
        <SegmentedControl
          aria-labelledby="preview-goal"
          value={goal}
          onValueChange={setGoal}
        >
          <Segment value="casual">Casual</Segment>
          <Segment value="regular">Regular</Segment>
          <Segment value="serious">Serious</Segment>
        </SegmentedControl>
        <ChipGroup aria-label="Topics" value={topics} onValueChange={setTopics}>
          {["Travel", "Food", "Music"].map((topic) => (
            <Chip key={topic} value={topic}>
              {topic}
            </Chip>
          ))}
        </ChipGroup>
      </Card>

      <Card className="items-center justify-center gap-4">
        <ProgressRing value={15} max={20} tone="xp" label="Daily goal">
          15/20
        </ProgressRing>
        <div className="flex flex-wrap justify-center gap-2">
          <Badge tone="success">Correct</Badge>
          <Badge variant="solid" tone="xp">
            +20 XP
          </Badge>
          <Badge>New</Badge>
        </div>
      </Card>

      <Alert tone="info" className="sm:col-span-2">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Tip</AlertTitle>
          <AlertDescription>
            Say each word out loud. It helps you remember it.
          </AlertDescription>
        </AlertContent>
      </Alert>
    </div>
  );
};

const linkClass =
  "focus-ring text-primary-ink rounded font-bold underline underline-offset-2";

const UseIt = ({ choice }: { choice: ThemeChoice }) => {
  const preset = findPreset(choice.preset);
  const css = tweakCss(choice);

  return (
    <section aria-labelledby="use-it" className="flex flex-col gap-4">
      <H2 id="use-it">Use it in your app</H2>
      {preset.item === "theme" ? (
        <P>
          Start from the Bloopy theme. If you added all of Bloopy, you have it
          already.
        </P>
      ) : (
        <P>
          Add the {preset.title} preset. It adds the Bloopy theme first if your
          app does not have it yet.
        </P>
      )}
      <CodeBlock language="shell" code={installCommand(preset.item)} />
      {css === "" ? null : (
        <>
          <P>
            Then paste your tweaks into your CSS file, after the line that
            imports Tailwind CSS and the theme.
          </P>
          <CodeBlock language="css" code={css} />
        </>
      )}
      <P>
        Your choice stays on this site while you browse, so you can try it on
        every component in the{" "}
        <Link to="/docs/button" className={linkClass}>
          docs
        </Link>
        . Pick Bloopy and undo your tweaks to go back. To change more tokens,
        read the{" "}
        <Link to="/docs/theme" className={linkClass}>
          theme guide
        </Link>
        .
      </P>
    </section>
  );
};

/** The theme editor: pick a preset, tune it, see the whole site change, and copy the result. */
// The default export lets app.tsx load this page only when someone opens it.
const ThemesPage = () => {
  const { themeChoice, setThemeChoice } = useSettings();

  useEffect(() => {
    document.title = "Themes | Bloopy";
  }, []);

  return (
    <main
      id="main"
      className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10"
    >
      <header className="flex flex-col gap-3">
        <H1>Themes</H1>
        <Lede>
          Pick a preset, then tune the color, the corners, and the press. The
          whole site changes as you go.
        </Lede>
      </header>
      <div className="grid items-start gap-6 lg:grid-cols-[24rem_1fr]">
        <Controls choice={themeChoice} onChange={setThemeChoice} />
        <div className="flex min-w-0 flex-col gap-8">
          <Preview />
          <UseIt choice={themeChoice} />
        </div>
      </div>
      <P className="text-muted-foreground text-sm">
        Presets change the surfaces, the primary color, and the shape. The candy
        palette, the <Code>success</Code>, <Code>warning</Code>, and{" "}
        <Code>destructive</Code> roles, and the motion stay the same, so
        feedback looks the same in every theme.
      </P>
    </main>
  );
};

export default ThemesPage;
