/**
 * The content of each component page. Demos live in `src/demos`, one file per demo, and each
 * page lists its demos by file name.
 */

/** One prop in the API reference. */
interface PropDoc {
  name: string;
  /** The TypeScript type, as people write it, for example `"sm" | "md" | "lg"`. */
  type: string;
  /** The default value as code, for example `"md"` or `true`. Leave it out when there is none. */
  default?: string;
  description: string;
}

/** One part that people import, such as `Button` or `SheetContent`. */
export interface PartDoc {
  name: string;
  /** What the part is for. Use it for compound components. */
  description?: string;
  /** The Base UI part it wraps, for example `Switch.Root`. Its props pass through. */
  baseUi?: string;
  /** The props that Bloopy adds or changes, and the props people need most. */
  props: PropDoc[];
}

/** One row of the keyboard table. */
export interface KeyDoc {
  /** The keys, for example `Space` or `ArrowUp ArrowDown`. Separate alternatives with a space. */
  keys: string;
  action: string;
}

export interface ComponentDoc {
  /** One or two sentences under the title. */
  lede: string;
  /** The registry item to install. */
  item: string;
  /** Demo file names in `src/demos`, without the extension. */
  demos: string[];
  /** Short rules for using the component well. */
  notes: string[];
  /** The Base UI docs page that the passthrough props come from, for example `switch`. */
  baseUi?: string;
  /** The API reference: one entry for each part people import. */
  api?: PartDoc[];
  /** The keys that work on the component. Leave it empty when the component does not take focus. */
  keyboard?: KeyDoc[];
  /** What screen reader and keyboard users get, and what the app must provide. */
  accessibility?: string[];
}

const docs = {
  achievement: {
    demos: ["achievement"],
    item: "achievement",
    lede: "Medals for milestones. A locked achievement is gray, shows a lock, and can show progress.",
    notes: [
      "`AchievementBadge` is the medal alone. `Achievement` is a row with the medal, a title, and a description.",
      "Pass `progress` from 0 to 1 to show how close a locked achievement is.",
      "A badge that changes from locked to unlocked pops in with a shine.",
    ],
  },
  avatar: {
    demos: ["avatar"],
    item: "avatar",
    lede: "A round picture with a chunky ring. Without a picture, it shows initials on a color picked from the name.",
    notes: [
      "Pass `name` always. Screen readers read it, and it picks the fallback color.",
      "Pass `src` for a picture. The initials show while it loads or when it fails.",
    ],
  },
  badge: {
    demos: ["badge"],
    item: "badge",
    lede: "A small pill for a status, a count, or a label. It does not press.",
    notes: [
      "Use `soft` for most labels and `solid` for counts and rewards that need to stand out.",
      "Use the `xp` and `streak` tones only for XP and streaks, so they keep their meaning.",
    ],
  },
  button: {
    demos: ["button", "button-sizes"],
    item: "button",
    lede: "The button that started it all. It sinks into its edge when you press it and springs back when you let go.",
    notes: [
      "Use one `primary` button per screen for the main action.",
      "Use `IconButton` for a button with only an icon, and give it an `aria-label`.",
      "Pass `block` to fill the width, for example at the bottom of a phone screen.",
      "Use `buttonStyles()` to style a link as a button.",
      "The press works with touch, mouse, and keyboard (Space and Enter).",
    ],
    baseUi: "button",
    api: [
      {
        name: "Button",
        baseUi: "Button",
        props: [
          {
            name: "variant",
            type: '"primary" | "secondary" | "soft" | "success" | "warning" | "info" | "destructive" | "ghost"',
            default: '"primary"',
            description: "The color and weight of the button.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"',
            default: '"md"',
            description:
              "The height, padding, and press depth. The icon sizes are round.",
          },
          {
            name: "block",
            type: "boolean",
            default: "false",
            description:
              "Stretches the button to the full width of its container.",
          },
          {
            name: "cue",
            type: "FeedbackCue | false",
            default: '"press"',
            description:
              "The feedback cue to play on press. Pass `false` for none.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Turns the button gray and stops presses.",
          },
        ],
      },
      {
        name: "IconButton",
        description:
          "A round button that holds only an icon. It takes every `Button` prop except `size` and `block`.",
        props: [
          {
            name: "aria-label",
            type: "string",
            description:
              "Required. The accessible name, because an icon alone does not say what the button does.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "The diameter: 40, 48, or 56 pixels.",
          },
        ],
      },
      {
        name: "buttonStyles",
        description:
          "A function that returns the button classes, for an element that is not a `Button`, such as a link.",
        props: [
          {
            name: "options",
            type: "{ variant?, size?, block? }",
            description: "The same options as the `Button` props.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: "Space Enter",
        action: "Presses the button. It sinks while the key is down.",
      },
      { keys: "Tab", action: "Moves focus to the next control." },
    ],
    accessibility: [
      "Renders a native `button` element, so screen readers announce it as a button.",
      "A disabled button stays in the tab order with `aria-disabled` when you pass `focusableWhenDisabled`.",
      "Give an `IconButton` an `aria-label`. TypeScript requires it.",
    ],
  },
  card: {
    demos: ["card"],
    item: "card",
    lede: "A soft, raised surface that groups content.",
    notes: [
      "Cards do not press. For a card people tap, put a `Button` inside it or use `Choice`.",
      "Compose with `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`.",
    ],
  },
  celebration: {
    demos: ["celebration"],
    item: "celebration",
    lede: "A full-screen moment for a big win. It bursts confetti and plays the level-up cue when it opens.",
    notes: [
      "Use it rarely, for a level up or a finished course, so it stays special.",
      "Pass `art` to replace the cheering mascot, and children for stats.",
      "With reduced motion, it opens without confetti or bounce.",
    ],
  },
  checkbox: {
    demos: ["checkbox"],
    item: "checkbox",
    lede: "A square that pops a check mark in when you tick it.",
    notes: [
      "Wrap it in a `label` with its text, so the whole row is a large target.",
      "It plays the toggle cues when feedback is on.",
    ],
  },
  "choice-group": {
    demos: ["choice-group"],
    item: "choice-group",
    lede: "Big answer tiles for quizzes and pickers. It is a radio group, so it works with arrow keys.",
    notes: [
      "Set `status` to `correct` or `incorrect` after the person checks their answer. A wrong answer shakes.",
      "Use `marker` for a number or a letter in front of each choice.",
      "Label the group with `aria-labelledby` that points at the question.",
    ],
  },
  confetti: {
    demos: ["confetti"],
    item: "confetti",
    lede: "A burst of candy confetti. It is a function, not a component, so call it from any event.",
    notes: [
      "Pass `from` with an element to burst from its center, or `origin` with fractions of the viewport.",
      "It uses the theme colors by default and does nothing when the person prefers reduced motion.",
    ],
  },
  dialog: {
    demos: ["dialog"],
    item: "dialog",
    lede: "A card that pops in over the page for a question that needs an answer.",
    notes: [
      "Always give it a `DialogTitle`.",
      "Put the safe choice first in `DialogFooter`.",
      "On phones, think about a `Sheet` instead. It is easier to reach.",
    ],
  },
  field: {
    demos: ["field"],
    item: "field",
    lede: "A text input with its label, a description, and errors. Errors shake once to get attention.",
    notes: [
      "Wrap each input in a `Field`. It connects the label, description, and errors for screen readers.",
      "`FieldError` takes `match`, such as `valueMissing`, to show a message for one kind of error.",
      "Inputs use 16 pixel text, so phones do not zoom in when you tap them.",
    ],
  },
  mascot: {
    demos: ["mascot"],
    item: "mascot",
    lede: "Bloop, a friendly blob. Use Bloop to cheer people on, to fill empty states, or to say sorry.",
    notes: [
      "Pick a `mood`: happy, cheer, wow, sad, or sleepy.",
      "Pass `label` when Bloop means something. Leave it out when Bloop is decoration.",
      "`animated` makes Bloop float and blink. It stops with reduced motion.",
    ],
  },
  popover: {
    demos: ["popover"],
    item: "popover",
    lede: "A bubble with a tail for extra detail next to its trigger.",
    notes: [
      "Use a popover for content people read or interact with. For a short label, use a tooltip.",
    ],
  },
  progress: {
    demos: ["progress"],
    item: "progress",
    lede: "A thick, round bar with a glossy stripe. It springs forward when the value changes.",
    notes: [
      "Pass `label` for a visible label, or `aria-label` when there is none.",
      "Pick a `tone` that matches what the bar counts.",
    ],
  },
  "radio-group": {
    demos: ["radio-group"],
    item: "radio-group",
    lede: "A set of round options where only one can be on.",
    notes: [
      "Label the group with `aria-labelledby` and wrap each `Radio` in a `label`.",
      "For big answer tiles, use the choice group instead.",
    ],
  },
  sheet: {
    demos: ["sheet"],
    item: "sheet",
    lede: "A panel that slides up from the bottom. Swipe it down to close it.",
    notes: [
      "Sheets are the best overlay on phones, because thumbs can reach them.",
      "The sheet keeps clear of the home indicator on phones with no home button.",
    ],
  },
  slider: {
    demos: ["slider"],
    item: "slider",
    lede: "A thick track with a big round thumb. It ticks as you drag when feedback is on.",
    notes: ["Pass `thumbLabel` when the slider has no visible label."],
  },
  streak: {
    demos: ["streak"],
    item: "streak",
    lede: "A flame and a day count, and a week of days. The flame wiggles when the streak grows.",
    notes: [
      "Set `active` to false while today still needs a lesson. The flame turns gray.",
      "`StreakWeek` takes one entry per day, oldest first, and the index of today.",
    ],
  },
  switch: {
    demos: ["switch"],
    item: "switch",
    lede: "A pill with a knob that squishes as it slides.",
    notes: [
      "Use a switch for a setting that takes effect right away. In a form that people submit, use a checkbox.",
    ],
    baseUi: "switch",
    api: [
      {
        name: "Switch",
        baseUi: "Switch.Root",
        props: [
          {
            name: "checked",
            type: "boolean",
            description: "Whether the switch is on, when you control it.",
          },
          {
            name: "defaultChecked",
            type: "boolean",
            default: "false",
            description:
              "Whether the switch starts on, when it controls itself.",
          },
          {
            name: "onCheckedChange",
            type: "(checked: boolean, details) => void",
            description: "Called when the switch turns on or off.",
          },
          {
            name: "cue",
            type: "boolean",
            default: "true",
            description:
              "Plays the toggle sound when the switch changes. Needs a `FeedbackProvider`.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Dims the switch and stops changes.",
          },
          {
            name: "name",
            type: "string",
            description: "The field name, when the switch is part of a form.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: "Space", action: "Turns the switch on or off." },
      { keys: "Tab", action: "Moves focus to the next control." },
    ],
    accessibility: [
      "Has the `switch` role, and screen readers announce whether it is on.",
      "Give it a name: wrap it in a `label` with its text, or pass `aria-label`.",
    ],
  },
  "tab-bar": {
    demos: ["tab-bar"],
    item: "tab-bar",
    lede: "The bottom navigation of a phone app. The active icon sits in a soft bubble.",
    notes: [
      "Use three to five items.",
      'Give the bar an `aria-label`, such as "Main". The active item gets `aria-current`.',
      "Place it at the bottom of the screen. It keeps clear of the home indicator.",
    ],
  },
  tabs: {
    demos: ["tabs"],
    item: "tabs",
    lede: "A pill of tabs with a bubble that springs to the active tab.",
    notes: [
      "Use tabs to switch between views of the same thing, such as time ranges.",
    ],
  },
  toast: {
    demos: ["toast"],
    item: "toast",
    lede: "A message that pops up at the top, then goes away. It plays a cue that matches its type.",
    notes: [
      "Render one `<Toaster />` near the root of the app. Then call `toast()` from anywhere.",
      "Types: default, success, error, info, and reward.",
      "Swipe a toast up to close it.",
    ],
  },
  tooltip: {
    demos: ["tooltip"],
    item: "tooltip",
    lede: "A dark bubble that names a control. It shows on hover and on keyboard focus.",
    notes: [
      "Wrap the app, or a part of it, in a `TooltipProvider`.",
      "Touch screens have no hover, so do not hide important information in a tooltip.",
    ],
  },
  "xp-bar": {
    demos: ["xp-bar"],
    item: "xp-bar",
    lede: "An experience bar. When XP goes up, the fill springs forward, a shine sweeps across, and a +XP chip floats up.",
    notes: [
      "Pass `level` to show it in a star at the start.",
      "Pass `cue` to play the reward cue when XP goes up.",
    ],
  },
} satisfies Record<string, ComponentDoc>;

export const componentDocs = new Map<string, ComponentDoc>(
  Object.entries(docs)
);
